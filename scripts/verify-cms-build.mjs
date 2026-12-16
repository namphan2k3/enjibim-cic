import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';

const root = path.resolve(import.meta.dirname, '..');
const tmpDir = path.join(root, '.tmp-cms-test');
await fs.mkdir(tmpDir, { recursive: true });

try {
  const vi = JSON.parse(await fs.readFile(path.join(root, 'src/content/defaults.vi.json'), 'utf8'));

  // 1. Chặn nháp (draft)
  const draftSnap = path.join(tmpDir, 'draft.json');
  await fs.writeFile(
    draftSnap,
    JSON.stringify({
      schemaVersion: 1,
      template: 'enjibim-v1',
      approval: 'draft',
      version: 2,
      locales: { vi: vi.content },
    }),
  );
  assert.throws(
    () =>
      execFileSync(process.execPath, ['scripts/prepare-content.mjs'], {
        cwd: root,
        env: { ...process.env, SITE_SNAPSHOT_FILE: draftSnap, SITE_ALLOW_DRAFT: '' },
        stdio: 'pipe',
      }),
    'Draft snapshot must be rejected',
  );
  console.log('PASS 1: Draft snapshot rejected.');

  // 2. Chặn bảng giá niêm yết lộ ra ngoài
  const pricedVi = structuredClone(vi.content);
  pricedVi.CONTACT.subtitle = 'Giá niêm yết chính thức: 12.500.000 VNĐ/năm';
  const pricedSnap = path.join(tmpDir, 'priced.json');
  await fs.writeFile(
    pricedSnap,
    JSON.stringify({
      schemaVersion: 1,
      template: 'enjibim-v1',
      approval: 'approved',
      version: 3,
      locales: { vi: pricedVi },
    }),
  );
  assert.throws(
    () =>
      execFileSync(process.execPath, ['scripts/prepare-content.mjs'], {
        cwd: root,
        env: { ...process.env, SITE_SNAPSHOT_FILE: pricedSnap },
        stdio: 'pipe',
      }),
    'Confidential pricing must be rejected',
  );
  console.log('PASS 2: Confidential pricing blocked.');

  // 3. Chặn URL không an toàn
  const unsafeVi = structuredClone(vi.content);
  unsafeVi.TRIAL_THANKS.installers[0].downloadUrl = 'http://example.com/enjibim-setup.exe';
  const unsafeSnap = path.join(tmpDir, 'unsafe.json');
  await fs.writeFile(
    unsafeSnap,
    JSON.stringify({
      schemaVersion: 1,
      template: 'enjibim-v1',
      approval: 'approved',
      version: 4,
      locales: { vi: unsafeVi },
    }),
  );
  assert.throws(
    () =>
      execFileSync(process.execPath, ['scripts/prepare-content.mjs'], {
        cwd: root,
        env: { ...process.env, SITE_SNAPSHOT_FILE: unsafeSnap },
        stdio: 'pipe',
      }),
    'Non-HTTPS installer downloadUrl must be rejected',
  );
  console.log('PASS 3: Unsafe installer URL blocked.');

  // 4. Build đầy đủ từ approved snapshot -> kiểm tra prerender HTML, JSON-LD, noindex & hash
  const approvedSnap = path.join(tmpDir, 'approved.json');
  const modVi = structuredClone(vi.content);
  modVi.HERO.line1 = 'enjiBIM Test Marker';
  await fs.writeFile(
    approvedSnap,
    JSON.stringify({
      schemaVersion: 1,
      template: 'enjibim-v1',
      approval: 'approved',
      version: 9,
      locales: { vi: modVi },
    }),
  );

  execFileSync(process.execPath, ['scripts/prepare-content.mjs'], {
    cwd: root,
    env: { ...process.env, SITE_SNAPSHOT_FILE: approvedSnap },
    stdio: 'pipe',
  });
  execFileSync(process.execPath, ['node_modules/vite/bin/vite.js', 'build'], {
    cwd: root,
    stdio: 'pipe',
  });
  execFileSync(process.execPath, ['scripts/prerender.mjs'], {
    cwd: root,
    env: { ...process.env, SITE_PUBLIC_ORIGIN: 'https://enjibim.vn' },
    stdio: 'pipe',
  });

  const htmlVi = await fs.readFile(path.join(root, 'dist/index.html'), 'utf8');
  const htmlReader = await fs.readFile(path.join(root, 'dist/reader.html'), 'utf8');
  const htmlCamOn = await fs.readFile(path.join(root, 'dist/cam-on/index.html'), 'utf8');
  const sitemap = await fs.readFile(path.join(root, 'dist/sitemap.xml'), 'utf8');
  const release = JSON.parse(await fs.readFile(path.join(root, 'dist/release.json'), 'utf8'));

  assert(htmlVi.includes('enjiBIM Test Marker'), 'VI HTML missing updated marker');
  assert(htmlVi.includes('<style data-inline-main-css>'), 'VI HTML missing inline critical CSS');
  assert(htmlVi.includes('<link rel="canonical" href="https://enjibim.vn/"/>'), 'Missing canonical');
  assert(htmlVi.includes('"@type":"SoftwareApplication"'), 'Missing SoftwareApplication JSON-LD');
  assert(htmlVi.includes('"@type":"Organization"'), 'Missing Organization JSON-LD');
  assert(htmlVi.includes('"@type":"FAQPage"'), 'Missing FAQPage JSON-LD');
  assert(!sitemap.includes('reader.html'), 'sitemap.xml must exclude reader.html');
  assert(!sitemap.includes('cam-on'), 'sitemap.xml must exclude /cam-on/');
  assert(/name="robots"[^>]*noindex,nofollow/i.test(htmlReader), 'reader.html must enforce noindex,nofollow');
  assert(/name="robots"[^>]*noindex,nofollow/i.test(htmlCamOn), '/cam-on/ must enforce noindex,nofollow');
  assert.equal(
    release.indexSha256,
    createHash('sha256').update(Buffer.from(htmlVi, 'utf8')).digest('hex'),
    'release.json indexSha256 mismatch',
  );
  console.log('PASS 4: Full approved CMS build, prerender, JSON-LD, noindex & SHA-256 verified.');
} finally {
  // Khôi phục bundled snapshot sạch và dựng lại dist sạch
  execFileSync(process.execPath, ['scripts/prepare-content.mjs'], { cwd: root, stdio: 'pipe' });
  execFileSync(process.execPath, ['node_modules/vite/bin/vite.js', 'build'], { cwd: root, stdio: 'pipe' });
  execFileSync(process.execPath, ['scripts/prerender.mjs'], { cwd: root, stdio: 'pipe' });
  await fs.rm(tmpDir, { recursive: true, force: true });
}
