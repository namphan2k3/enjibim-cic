import fs from 'node:fs/promises';
import path from 'node:path';
import { validateSnapshot } from '../shared/content-contract.js';

const root = path.resolve(import.meta.dirname, '..');
const ENABLED_LOCALES = ['vi'];

const defaultsByLocale = {};
for (const loc of ENABLED_LOCALES) {
  defaultsByLocale[loc] = JSON.parse(
    await fs.readFile(path.join(root, `src/content/defaults.${loc}.json`), 'utf8'),
  );
}

const file = process.env.SITE_SNAPSHOT_FILE;
const url = process.env.SITE_CONTENT_URL;

let rawSnap = null;
let source = 'bundled';

if (file) {
  rawSnap = JSON.parse(await fs.readFile(file, 'utf8'));
  source = 'file';
} else if (url) {
  if (new URL(url).protocol !== 'https:') throw new Error('SITE_CONTENT_URL must use HTTPS');
  const response = await fetch(url, { redirect: 'error', signal: AbortSignal.timeout(15_000) });
  if (!response.ok) throw new Error(`Content endpoint: ${response.status}`);
  const text = await response.text();
  if (text.length > 500_000) throw new Error('Manifest too large');
  rawSnap = JSON.parse(text);
  source = 'erp';
}

if (source !== 'bundled') {
  if (rawSnap?.approval !== 'approved' && process.env.SITE_ALLOW_DRAFT !== '1') {
    throw new Error('Only approved content can be built.');
  }
}

const production = process.env.VERCEL === '1' || process.env.LANDING_ENV === 'production';
if (production && process.env.SITE_ALLOW_DRAFT === '1') {
  throw new Error('Draft preview cannot be deployed to production');
}
if (
  process.env.LANDING_ENV === 'production' &&
  (source === 'bundled' || rawSnap?.approval !== 'approved' || !rawSnap?.version)
) {
  throw new Error('Production requires a versioned approved ERP snapshot');
}

const locales = {};
for (const loc of ENABLED_LOCALES) {
  const candidateContent =
    rawSnap?.locales?.[loc] ||
    (loc === 'vi' && rawSnap?.content ? rawSnap.content : null) ||
    defaultsByLocale[loc].content;

  const validated = validateSnapshot(
    {
      schemaVersion: 1,
      template: 'enjibim-v1',
      content: candidateContent,
    },
    defaultsByLocale.vi,
  );
  locales[loc] = validated.content;
}

const published = {
  schemaVersion: 1,
  template: 'enjibim-v1',
  version: rawSnap?.version || null,
  approval: rawSnap?.approval || 'bundled',
  locales,
};

await fs.writeFile(
  path.join(root, 'src/content/published.json'),
  JSON.stringify(published, null, 2) + '\n',
);
await fs.writeFile(
  path.join(root, '.cms-release.json'),
  JSON.stringify(
    {
      source,
      template: 'enjibim-v1',
      schemaVersion: 1,
      version: rawSnap?.version || null,
      approval: rawSnap?.approval || 'bundled',
    },
    null,
    2,
  ),
);

console.log(`CMS enjiBIM: ${source}, version ${rawSnap?.version || 'bundled'}, locales: ${ENABLED_LOCALES.join('/')}`);
