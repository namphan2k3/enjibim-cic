import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import tailwindConfig from '../tailwind.config.js';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const srcDir = path.join(rootDir, 'src');

function collectFiles(dir, exts = ['.ts', '.tsx']) {
  if (!fs.existsSync(dir)) return [];
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...collectFiles(full, exts));
    else if (entry.isFile() && exts.includes(path.extname(entry.name))) out.push(full);
  }
  return out;
}

test('1. Design tokens in tailwind.config.js match enjiBIM palette', () => {
  const colors = tailwindConfig.theme.extend.colors;
  assert.equal(colors.brand[500], '#f75e1c');
  assert.equal(colors.brand[400], '#fd9511');
  assert.equal(colors.ink.DEFAULT, '#32373b');
  assert.equal(colors.ink.muted, '#637078');
  assert.equal(colors.line, '#e4e7e9');
  assert.equal(colors.surface, '#f7f8fa');
  assert.equal(colors.danger, '#dd2a2c');
});

test('2. Raw prototype backups exist with exact original byte lengths', () => {
  const indexRaw = path.join(rootDir, 'docs/prototype/index.raw.html');
  const readerRaw = path.join(rootDir, 'docs/prototype/reader.raw.html');
  assert.equal(fs.existsSync(indexRaw), true);
  assert.equal(fs.existsSync(readerRaw), true);
  assert.equal(fs.statSync(indexRaw).size, 151464);
  assert.equal(fs.statSync(readerRaw).size, 21752);
});

test('3. Hard limit <= 450 lines per .ts/.tsx file in src/**', () => {
  const files = collectFiles(srcDir);
  const violations = [];
  for (const file of files) {
    const lineCount = fs.readFileSync(file, 'utf8').split(/\r?\n/).length;
    if (lineCount > 450) {
      violations.push(`${path.relative(rootDir, file)} (${lineCount} lines)`);
    }
  }
  assert.deepEqual(violations, []);
});

test('4. Anti-cramming check in src/** (.ts/.tsx)', () => {
  const files = collectFiles(srcDir);
  const violations = [];
  for (const file of files) {
    const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/);
    lines.forEach((line, idx) => {
      const trimmed = line.trim();
      if (trimmed.length > 320 && trimmed.includes('</')) {
        violations.push(`${path.relative(rootDir, file)}:${idx + 1} (crammed JSX line)`);
      }
      const withoutStrings = trimmed.replace(/'[^']*'|"[^"]*"/g, '""');
      if (!trimmed.startsWith('for') && (withoutStrings.match(/;/g) || []).length > 3) {
        violations.push(`${path.relative(rootDir, file)}:${idx + 1} (multiple statements on 1 line)`);
      }
    });
  }
  assert.deepEqual(violations, []);
});

test('5. UI components do not import defaults.*.json or published.json directly', () => {
  const uiFiles = [
    ...collectFiles(path.join(srcDir, 'components')),
    ...collectFiles(path.join(srcDir, 'reader')),
    ...collectFiles(path.join(srcDir, 'thank-you')),
  ];
  const forbiddenImport = /from\s+['"][^'"]*(?:defaults\.[a-z]+\.json|published\.json)['"]/;
  const violations = uiFiles
    .filter((f) => forbiddenImport.test(fs.readFileSync(f, 'utf8')))
    .map((f) => path.relative(rootDir, f));
  assert.deepEqual(violations, []);
});

test('6. Forbidden browser dialogs, external CDNs, and large inline base64 in src/**', () => {
  const files = collectFiles(srcDir);
  const forbiddenPatterns = [
    /\bwindow\.(?:alert|confirm|prompt)\s*\(/,
    /ladipage\.net/i,
    /forms\.gle/i,
    /docs\.google\.com\/forms/i,
    /cdn\.jsdelivr\.net/i,
    /images\.pexels\.com/i,
    /data:image\/[^;]+;base64,[A-Za-z0-9+/=]{501,}/,
  ];
  const violations = [];
  for (const file of files) {
    const content = fs.readFileSync(file, 'utf8');
    for (const pat of forbiddenPatterns) {
      if (pat.test(content)) {
        violations.push(`${path.relative(rootDir, file)} matches ${pat}`);
      }
    }
  }
  assert.deepEqual(violations, []);
});

test('7. Auxiliary pages (reader.html & thank-you.html) enforce noindex,nofollow', () => {
  for (const rel of ['reader.html', 'thank-you.html']) {
    const html = fs.readFileSync(path.join(rootDir, rel), 'utf8');
    assert.match(html, /<meta\s+name="robots"\s+content="noindex,nofollow"\s*\/?>/i);
  }
});
