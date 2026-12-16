import { build } from 'esbuild';
import fs from 'node:fs/promises';
import path from 'node:path';
import { Module } from 'node:module';
import { createHash } from 'node:crypto';

const root = path.resolve(import.meta.dirname, '..');

const result = await build({
  stdin: {
    contents: `import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './src/App';
export default (locale) => renderToString(React.createElement(App, { initialLocale: locale }));`,
    resolveDir: root,
  },
  bundle: true,
  packages: 'external',
  platform: 'node',
  format: 'cjs',
  write: false,
  logOverride: { 'empty-import-meta': 'silent' },
  define: { 'process.env.NODE_ENV': '"production"' },
});

const renderer = new Module(path.join(root, '.cms-render.cjs'));
renderer.filename = path.join(root, '.cms-render.cjs');
renderer.paths = Module._nodeModulePaths(root);
renderer._compile(result.outputFiles[0].text, renderer.filename);
const render = renderer.exports.default;

const snapshot = JSON.parse(await fs.readFile(path.join(root, 'src/content/published.json'), 'utf8'));
const baseHtml = await fs.readFile(path.join(root, 'dist/index.html'), 'utf8');

const esc = (value) =>
  String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const stylesheetMatch = baseHtml.match(/<link rel="stylesheet" crossorigin href="(\/assets\/[^" ]+\.css)">/);
const inlineMatch = baseHtml.match(/<style data-inline-main-css>([\s\S]*?)<\/style>/);
if (!stylesheetMatch && !inlineMatch) throw new Error('Built stylesheet was not found');
const css = stylesheetMatch
  ? await fs.readFile(path.join(root, 'dist', stylesheetMatch[1].slice(1)), 'utf8')
  : inlineMatch[1];

const origin = (process.env.SITE_PUBLIC_ORIGIN || 'https://enjibim.vn').replace(/\/+$/, '');
const originUrl = new URL(origin);
if (originUrl.protocol !== 'https:') throw new Error('SITE_PUBLIC_ORIGIN must use HTTPS');

const ROUTE_CONFIG = [
  { locale: 'vi', htmlLang: 'vi', outFile: 'dist/index.html', pathSuffix: '/' },
];

const hreflangLinks =
  ROUTE_CONFIG.length > 1
    ? ROUTE_CONFIG.map(
        (c) => `<link rel="alternate" hreflang="${esc(c.htmlLang)}" href="${esc(originUrl.origin + c.pathSuffix)}"/>`,
      ).join('') + `<link rel="alternate" hreflang="x-default" href="${esc(originUrl.origin)}/"/>`
    : '';

let primaryIndexHtml = '';

for (const cfg of ROUTE_CONFIG) {
  const locContent = snapshot.locales?.[cfg.locale] || snapshot.locales?.vi;
  if (!locContent) throw new Error(`Missing content for locale ${cfg.locale}`);

  const rendered = `<!--cms-root-start--><div id="root">${render(cfg.locale)}</div><!--cms-root-end-->`;
  let html = baseHtml.replace(/<html lang="[^"]*">/i, `<html lang="${cfg.htmlLang}">`);

  if (stylesheetMatch) html = html.replace(stylesheetMatch[0], '');
  if (inlineMatch) html = html.replace(inlineMatch[0], '');
  html = html.replace(/(<meta charset="utf-8"\s*\/>)/i, `$1<style data-inline-main-css>${css}</style>`);

  html = html.includes('<!--cms-root-start-->')
    ? html.replace(/<!--cms-root-start-->[\s\S]*?<!--cms-root-end-->/, rendered)
    : html.replace('<div id="root"></div>', rendered);

  html = html.replace(/<!--cms-head-start-->[\s\S]*?<!--cms-head-end-->/, '');
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(locContent.SEO.title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"[\s\S]*?\/>/i,
    `<meta name="description" content="${esc(locContent.SEO.description)}" />`,
  );

  const canonical = `${originUrl.origin}${cfg.pathSuffix}`;
  const ogImage = esc(new URL(locContent.SEO.image || '/images/hero-architecture.jpg', originUrl.origin).href);

  const softwareSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: locContent.BRAND.product,
    applicationCategory: 'DesignApplication',
    operatingSystem: 'Windows 10/11',
    description: locContent.SEO.description,
    url: canonical,
    publisher: {
      '@type': 'Organization',
      name: locContent.BRAND.company,
      url: locContent.BRAND.websiteHref,
    },
  };

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: locContent.BRAND.company,
    url: locContent.BRAND.websiteHref,
    logo: new URL(locContent.BRAND.logo, originUrl.origin).href,
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: (locContent.FAQ?.items || []).map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: `${item.answerBefore || ''}${item.actionLabel || ''}${item.answerAfter || ''}`.trim(),
      },
    })),
  };

  const headExtra =
    `<!--cms-head-start-->` +
    `<link rel="canonical" href="${esc(canonical)}"/>` +
    hreflangLinks +
    `<meta property="og:type" content="website"/>` +
    `<meta property="og:title" content="${esc(locContent.SEO.title)}"/>` +
    `<meta property="og:description" content="${esc(locContent.SEO.description)}"/>` +
    `<meta property="og:url" content="${esc(canonical)}"/>` +
    `<meta property="og:image" content="${ogImage}"/>` +
    `<meta name="twitter:card" content="summary_large_image"/>` +
    `<meta name="twitter:image" content="${ogImage}"/>` +
    `<script type="application/ld+json">${JSON.stringify(softwareSchema)}</script>` +
    `<script type="application/ld+json">${JSON.stringify(organizationSchema)}</script>` +
    `<script type="application/ld+json">${JSON.stringify(faqSchema)}</script>` +
    `<!--cms-head-end-->`;

  html = html.replace('</head>', `${headExtra}</head>`);

  const targetPath = path.join(root, cfg.outFile);
  await fs.mkdir(path.dirname(targetPath), { recursive: true });
  await fs.writeFile(targetPath, html);
  if (cfg.locale === 'vi') primaryIndexHtml = html;
}

const thankYouHtml = await fs.readFile(path.join(root, 'dist/thank-you.html'), 'utf8');
const THANK_YOU_ROUTES = [
  { outFile: 'dist/cam-on/index.html', title: 'Cảm ơn đã đăng ký dùng thử | enjiBIM' },
  { outFile: 'dist/cam-on/dung-thu/index.html', title: 'Cảm ơn đã đăng ký dùng thử | enjiBIM' },
  { outFile: 'dist/cam-on/tu-van/index.html', title: 'Cảm ơn đã đăng ký tư vấn | enjiBIM' },
  { outFile: 'dist/cam-on/tai-lieu/index.html', title: 'Tài liệu hướng dẫn đã sẵn sàng | enjiBIM' },
];
for (const ty of THANK_YOU_ROUTES) {
  const target = path.join(root, ty.outFile);
  await fs.mkdir(path.dirname(target), { recursive: true });
  await fs.writeFile(target, thankYouHtml.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(ty.title)}</title>`));
}

await fs.writeFile(
  path.join(root, 'dist/robots.txt'),
  `User-agent: *\nAllow: /\nDisallow: /reader.html\nDisallow: /cam-on/\nDisallow: /thank-you.html\nSitemap: ${originUrl.origin}/sitemap.xml\n`,
);

await fs.writeFile(
  path.join(root, 'dist/sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${ROUTE_CONFIG.map(
    (c) => `<url><loc>${esc(originUrl.origin + c.pathSuffix)}</loc></url>`,
  ).join('')}</urlset>`,
);

await fs.copyFile(path.join(root, '.cms-release.json'), path.join(root, 'dist/cms-release.json'));
const cms = JSON.parse(await fs.readFile(path.join(root, '.cms-release.json'), 'utf8'));
await fs.writeFile(
  path.join(root, 'dist/release.json'),
  JSON.stringify(
    {
      ...cms,
      version: cms.version || 'staging-bundled',
      mode: process.env.LANDING_ENV || 'local',
      indexSha256: createHash('sha256').update(primaryIndexHtml).digest('hex'),
    },
    null,
    2,
  ),
);

console.log('Prerendered enjiBIM (/, /cam-on/*, SEO, JSON-LD, robots.txt, sitemap.xml, release.json) successfully.');
