import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pkgDir = path.join(root, 'node_modules/pdfjs-dist');
const outDir = path.join(root, 'public/pdfjs');

async function exists(target) {
  return Boolean(await fs.stat(target).catch(() => null));
}

async function main() {
  if (!(await exists(pkgDir))) {
    console.log('copy-pdfjs: node_modules/pdfjs-dist not installed yet; skipping.');
    return;
  }

  const workerSrc = path.join(pkgDir, 'build/pdf.worker.min.mjs');
  const cmapsSrc = path.join(pkgDir, 'cmaps');
  const fontsSrc = path.join(pkgDir, 'standard_fonts');

  await fs.mkdir(outDir, { recursive: true });
  await fs.copyFile(workerSrc, path.join(outDir, 'pdf.worker.min.mjs'));
  await fs.cp(cmapsSrc, path.join(outDir, 'cmaps'), { recursive: true, force: true });
  await fs.cp(fontsSrc, path.join(outDir, 'standard_fonts'), { recursive: true, force: true });

  console.log('copy-pdfjs: copied pdf.worker.min.mjs, cmaps, and standard_fonts to public/pdfjs/.');
}

main().catch((err) => {
  console.error('copy-pdfjs failed:', err);
  process.exitCode = 1;
});
