// Cổng kiểm nội dung trước khi chốt phát hành. Không ghi gì, không gọi mạng.
//   node scripts/preflight-release.mjs                         -> kiểm src/content/published.json (+ dist nếu có)
//   node scripts/preflight-release.mjs --snapshot snap.json    -> kiểm một snapshot lấy từ ERP
//   thêm --production để áp luật nghiêm hơn cho bản phát hành chính
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { assertNoConfidentialPricing } from '../shared/content-contract.js';

const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const option = (name) => (args.includes(name) ? args[args.indexOf(name) + 1] : undefined);
const root = path.resolve(import.meta.dirname, '..');
const production = flag('--production');

const blockers = [];
const warnings = [];
const block = (locale, where, message) => blockers.push(`[${locale}] ${where}: ${message}`);
const warn = (locale, where, message) => warnings.push(`[${locale}] ${where}: ${message}`);

function loadLocales() {
  const file = option('--snapshot') || path.join(root, 'src/content/published.json');
  const raw = JSON.parse(fs.readFileSync(file, 'utf8'));
  if (raw.locales) return { source: file, locales: raw.locales };
  return { source: file, locales: { vi: raw.content } };
}

const walk = (node, visit, trail = '') => {
  if (Array.isArray(node)) node.forEach((v, i) => walk(v, visit, `${trail}[${i}]`));
  else if (node && typeof node === 'object') {
    for (const [k, v] of Object.entries(node)) walk(v, visit, trail ? `${trail}.${k}` : k);
  } else visit(node, trail);
};

const FORBIDDEN_PATTERNS = [
  { re: /forms\.gle|docs\.google\.com\/(forms|spreadsheets)/i, msg: 'còn liên kết Google Form/Sheet' },
  { re: /ladipage\.net/i, msg: 'còn liên kết LadiPage CDN' },
  { re: /cdn\.jsdelivr\.net/i, msg: 'còn phụ thuộc jsDelivr CDN' },
  { re: /images\.pexels\.com/i, msg: 'còn hotlink ảnh trực tiếp images.pexels.com' },
  { re: /form minh họa|prototype thiết kế|chưa kết nối hệ thống/i, msg: 'còn văn bản mẫu Prototype/Demo' },
  { re: /lorem ipsum|\bTODO\b|\bTBD\b|example\.(com|vn)|__[A-Z_]+__/i, msg: 'có nội dung giữ chỗ' },
];

const LOCAL_ASSET_KEYS = new Set(['image', 'logo', 'logoMark', 'adcIcon', 'bgImage', 'src', 'pdfUrl']);

const { source, locales } = loadLocales();
console.log(`Nguồn nội dung: ${path.relative(root, source) || source}`);

for (const [loc, c] of Object.entries(locales)) {
  if (!c) {
    block(loc, 'locale', 'thiếu nội dung');
    continue;
  }

  walk(c, (value, trail) => {
    if (typeof value !== 'string') return;
    for (const pat of FORBIDDEN_PATTERNS) {
      if (pat.re.test(value)) block(loc, trail, `${pat.msg}: "${value.slice(0, 60)}"`);
    }
    const key = trail.split('.').at(-1)?.replace(/\[\d+\]$/, '') || '';
    if (LOCAL_ASSET_KEYS.has(key) && value.startsWith('/')) {
      const target = path.join(root, 'public', value.slice(1));
      if (!fs.existsSync(target)) {
        block(loc, trail, `tệp tài nguyên không tồn tại trong public/: ${value}`);
      }
    }
  });

  try {
    assertNoConfidentialPricing(c);
  } catch (e) {
    block(loc, 'giá', e.message);
  }

  const installers = c.TRIAL_THANKS?.installers || [];
  if (!installers.length) {
    warn(loc, 'TRIAL_THANKS.installers', 'chưa khai báo cấu hình bộ cài');
  }
  installers.forEach((it, i) => {
    const at = `TRIAL_THANKS.installers[${i}] (${it.id})`;
    if (!it.downloadUrl) {
      warn(loc, at, 'downloadUrl đang để trống (trang /cam-on/ sẽ hiển thị thông báo chờ CSKH gửi bộ cài)');
    } else if (!/^https:\/\//i.test(it.downloadUrl)) {
      block(loc, at, 'downloadUrl phải bắt đầu bằng https://');
    }
    if (it.fileName && !/^[A-Za-z0-9._-]{1,200}$/.test(it.fileName)) {
      block(loc, at, 'fileName không hợp lệ');
    }
  });

  if ((c.SEO?.title || '').length > 70) warn(loc, 'SEO.title', `dài ${c.SEO.title.length} ký tự (>70)`);
  if ((c.SEO?.description || '').length > 170) warn(loc, 'SEO.description', `dài ${c.SEO.description.length} ký tự (>170)`);
}

const dist = path.join(root, 'dist');
if (fs.existsSync(path.join(dist, 'release.json'))) {
  const manifest = JSON.parse(fs.readFileSync(path.join(dist, 'release.json'), 'utf8'));
  const index = fs.readFileSync(path.join(dist, 'index.html'));
  if (manifest.indexSha256 !== createHash('sha256').update(index).digest('hex')) {
    block('dist', 'release.json', 'indexSha256 không khớp index.html');
  }
  for (const aux of [
    'reader.html',
    'thank-you.html',
    'cam-on/index.html',
    'cam-on/dung-thu/index.html',
    'cam-on/tu-van/index.html',
    'cam-on/tai-lieu/index.html',
  ]) {
    const auxPath = path.join(dist, aux);
    if (!fs.existsSync(auxPath)) {
      block('dist', aux, 'thiếu tệp trang phụ sau build');
      continue;
    }
    const auxHtml = fs.readFileSync(auxPath, 'utf8');
    if (!/name="robots"[^>]*noindex,nofollow/i.test(auxHtml)) {
      block('dist', aux, 'thiếu thẻ noindex,nofollow');
    }
  }
  if (production) {
    if (manifest.approval !== 'approved' || !Number.isInteger(manifest.version)) {
      block('dist', 'release.json', `chưa phải bản đã duyệt (approval=${manifest.approval}, version=${manifest.version})`);
    }
    const indexHtml = index.toString('utf8');
    if (/name="robots"[^>]*noindex/i.test(indexHtml)) {
      block('dist', 'index.html', 'có thẻ noindex trong bản production');
    }
    if (!/rel="canonical" href="https:\/\/enjibim\.vn\//.test(indexHtml)) {
      warn('dist', 'index.html', 'canonical không trỏ về https://enjibim.vn/');
    }
  }
} else {
  warn('dist', '-', 'chưa có dist/, bỏ qua kiểm bản dựng (chạy npm run build trước)');
}

console.log(`\nBLOCKER: ${blockers.length}   CẢNH BÁO: ${warnings.length}`);
for (const b of blockers) console.log(`  ✖ ${b}`);
for (const w of warnings) console.log(`  ! ${w}`);
if (!blockers.length) console.log('Đạt: không còn blocker.');
process.exit(blockers.length ? 1 : 0);
