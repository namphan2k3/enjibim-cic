import { getDocument, GlobalWorkerOptions, type PDFDocumentProxy, type RenderTask } from 'pdfjs-dist';
import { resolvePublicAsset } from '../content/cms-runtime';
import type { UiCopy } from '../content/uiCopy';
import type { SearchHit } from './ReaderSidebar';

export type { PDFDocumentProxy, RenderTask };

export interface PdfOutlineItem {
  id: string;
  title: string;
  page: number;
  topicY: number;
  level: number;
}

export function formatBytesVi(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '';
  if (bytes >= 1024 * 1024) {
    return `${(bytes / (1024 * 1024)).toFixed(1).replace('.', ',')} MB`;
  }
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

export async function extractPdfOutline(
  doc: PDFDocumentProxy,
  fallbackPageHeight: number,
): Promise<PdfOutlineItem[]> {
  const raw = await doc.getOutline().catch(() => null);
  if (!raw?.length) return [];

  const out: PdfOutlineItem[] = [];
  const walk = async (items: NonNullable<typeof raw>, level: number) => {
    for (const item of items) {
      try {
        let dest = item.dest;
        if (typeof dest === 'string') {
          dest = await doc.getDestination(dest);
        }
        if (Array.isArray(dest) && dest[0]) {
          const idx = await doc.getPageIndex(dest[0] as Parameters<PDFDocumentProxy['getPageIndex']>[0]);
          const page = idx + 1;
          const isXyz =
            typeof dest[1] === 'object' &&
            dest[1] !== null &&
            (dest[1] as { name?: string }).name === 'XYZ';
          const topicY =
            isXyz && typeof dest[3] === 'number'
              ? Math.max(0, Math.round(fallbackPageHeight - dest[3]))
              : 0;
          const title = String(item.title || '').trim();
          if (title && page >= 1 && page <= doc.numPages) {
            out.push({ id: `pdf-toc-${out.length}`, title, page, topicY, level });
          }
        }
      } catch {
        /* ignore malformed outline entry */
      }
      if (item.items?.length) {
        await walk(item.items, level + 1);
      }
    }
  };

  await walk(raw, 0);
  return out;
}

let workerConfigured = false;

function ensureWorkerConfigured() {
  if (workerConfigured) return;
  GlobalWorkerOptions.workerSrc = resolvePublicAsset('/pdfjs/pdf.worker.min.mjs');
  workerConfigured = true;
}

export async function loadPdfDocument(
  pdfUrl: string,
  onProgress: (loaded: number, total?: number) => void,
): Promise<PDFDocumentProxy> {
  ensureWorkerConfigured();
  const loadingTask = getDocument({
    url: resolvePublicAsset(pdfUrl),
    disableAutoFetch: true,
    disableStream: true,
    rangeChunkSize: 65536,
    isEvalSupported: false,
    standardFontDataUrl: resolvePublicAsset('/pdfjs/standard_fonts/'),
    cMapUrl: resolvePublicAsset('/pdfjs/cmaps/'),
    cMapPacked: true,
  });
  loadingTask.onProgress = (progress: { loaded: number; total?: number }) => {
    onProgress(progress.loaded, progress.total);
  };
  return loadingTask.promise;
}

export async function extractPageText(
  doc: PDFDocumentProxy,
  pageNum: number,
  cache: Map<number, string>,
): Promise<string> {
  const cached = cache.get(pageNum);
  if (cached !== undefined) return cached;
  const page = await doc.getPage(pageNum);
  const content = await page.getTextContent();
  const txt = content.items
    .map((item) => ('str' in item ? item.str : ''))
    .join(' ')
    .replace(/\s+/g, ' ');
  cache.set(pageNum, txt);
  return txt;
}

export function computeReaderScale(params: {
  baseWidth: number;
  baseHeight: number;
  stage: HTMLElement;
  choice: string;
  isMobile: boolean;
}): number {
  const { baseWidth, baseHeight, stage, choice, isMobile } = params;
  if (choice === 'fit') {
    if (!isMobile) {
      const availW = Math.min(Math.max(320, stage.clientWidth - 48), 920);
      return Math.min(1.55, availW / baseWidth);
    }
    return Math.max(180, stage.clientWidth - 16) / baseWidth;
  }
  if (choice === 'page') {
    const pad = isMobile ? 16 : 48;
    const fitW = Math.max(180, stage.clientWidth - pad) / baseWidth;
    const fitH = Math.max(180, stage.clientHeight - 68) / baseHeight;
    return Math.min(fitW, fitH);
  }
  return Number(choice) || 1;
}

export async function renderPageAtScale(params: {
  doc: PDFDocumentProxy;
  pageNum: number;
  scale: number;
  canvas: HTMLCanvasElement;
  onTaskCreated: (task: RenderTask) => void;
  isCancelled: () => boolean;
}): Promise<{ width: number; height: number } | null> {
  const { doc, pageNum, scale, canvas, onTaskCreated, isCancelled } = params;
  const page = await doc.getPage(pageNum);
  if (isCancelled()) return null;

  const baseVp = page.getViewport({ scale: 1 });
  const vp = page.getViewport({ scale });
  const dpr = Math.min(
    window.devicePixelRatio || 1,
    2,
    Math.sqrt(16_000_000 / (vp.width * vp.height)),
  );

  canvas.width = Math.ceil(vp.width * dpr);
  canvas.height = Math.ceil(vp.height * dpr);
  canvas.style.width = `${vp.width}px`;
  canvas.style.height = `${vp.height}px`;

  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const task = page.render({
    canvasContext: ctx,
    viewport: vp,
    transform: [dpr, 0, 0, dpr, 0, 0],
  });
  onTaskCreated(task);
  await task.promise;
  return isCancelled() ? null : { width: baseVp.width, height: baseVp.height };
}

export async function searchPdfDocument(params: {
  doc: PDFDocumentProxy;
  term: string;
  cache: Map<number, string>;
  originalPage: (n: number) => number;
  ui: UiCopy;
  isCancelled: () => boolean;
  onProgress: (summary: string, hits: SearchHit[]) => void;
}): Promise<void> {
  const { doc, term, cache, originalPage, ui, isCancelled, onProgress } = params;
  let totalHits = 0;
  const matched: SearchHit[] = [];

  for (let n = 1; n <= doc.numPages; n++) {
    if (isCancelled()) return;
    onProgress(`${ui.reader.searchingPageLabel} ${n} / ${doc.numPages}…`, [...matched]);
    try {
      const txt = await extractPageText(doc, n, cache);
      if (isCancelled()) return;
      const lower = txt.toLocaleLowerCase();
      let at = lower.indexOf(term);
      if (at < 0) continue;
      const first = at;
      let count = 0;
      while (at >= 0) {
        count++;
        at = lower.indexOf(term, at + term.length);
      }
      totalHits += count;
      matched.push({
        page: n,
        originalPage: originalPage(n),
        count,
        before: (first > 60 ? '…' : '') + txt.slice(Math.max(0, first - 60), first),
        match: txt.slice(first, first + term.length),
        after:
          txt.slice(first + term.length, first + term.length + 85) +
          (first + term.length + 85 < txt.length ? '…' : ''),
      });
    } catch {
      onProgress(ui.reader.searchPartialError, [...matched]);
    }
  }

  if (!isCancelled()) {
    onProgress(
      totalHits
        ? `${totalHits} ${ui.reader.searchDonePrefix} ${matched.length} ${ui.reader.searchDoneMid} · ${ui.reader.searchDoneSuffix}`
        : ui.reader.searchNoResults,
      matched,
    );
  }
}

export function computePageScrollTop(
  stage: HTMLElement,
  pageEl: HTMLElement,
  scale: number,
  topicOffset?: number,
): number {
  const offsetPx = topicOffset ? topicOffset * scale - 20 : 0;
  return Math.max(
    0,
    stage.scrollTop + pageEl.getBoundingClientRect().top - stage.getBoundingClientRect().top - 12 + offsetPx,
  );
}

export function findClosestVisiblePage(
  stage: HTMLElement,
  pageEls: Map<number, HTMLElement>,
  fallbackPage: number,
): number {
  const stageRect = stage.getBoundingClientRect();
  const targetY = stageRect.top + stageRect.height * 0.28;
  let bestPage = fallbackPage;
  let bestDist = Infinity;

  pageEls.forEach((el, pageNum) => {
    const rect = el.getBoundingClientRect();
    const dist =
      targetY >= rect.top && targetY <= rect.bottom
        ? 0
        : Math.min(Math.abs(targetY - rect.top), Math.abs(targetY - rect.bottom));
    if (dist < bestDist) {
      bestDist = dist;
      bestPage = pageNum;
    }
  });
  return bestPage;
}

export async function loadPdfWithMetadata(
  pdfUrl: string,
  onProgress: (loaded: number, total?: number) => void,
): Promise<{
  doc: PDFDocumentProxy;
  pageCount: number;
  baseSize: { width: number; height: number };
  fileSizeLabel: string;
  outline: PdfOutlineItem[];
}> {
  const doc = await loadPdfDocument(pdfUrl, onProgress);
  const page1 = await doc.getPage(1);
  const vp1 = page1.getViewport({ scale: 1 });
  const [dlInfo, outline] = await Promise.all([
    doc.getDownloadInfo().catch(() => ({ length: 0 })),
    extractPdfOutline(doc, vp1.height),
  ]);
  return {
    doc,
    pageCount: doc.numPages,
    baseSize: { width: vp1.width, height: vp1.height },
    fileSizeLabel: formatBytesVi(dlInfo.length),
    outline,
  };
}

export async function toggleWorkspaceFullscreen(
  workspaceEl: HTMLElement | null,
): Promise<boolean | null> {
  if (document.fullscreenElement) {
    await document.exitFullscreen();
    return null;
  }
  if (document.body.classList.contains('immersive')) {
    document.body.classList.remove('immersive');
    return false;
  }
  try {
    if (workspaceEl?.requestFullscreen) {
      await workspaceEl.requestFullscreen();
      return null;
    }
  } catch {
    /* fallback */
  }
  document.body.classList.add('immersive');
  return true;
}

export function attachPreviewSnapshotListener(onSnapshot: () => void): () => void {
  const allowedOrigins = String(import.meta.env.VITE_CMS_PREVIEW_ORIGINS || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  const onMessage = (event: MessageEvent) => {
    if (allowedOrigins.length && !allowedOrigins.includes(event.origin)) return;
    if (event.data?.type === 'cic-preview-content' && event.data?.snapshot) {
      window.__CIC_PREVIEW_CONTENT = event.data.snapshot;
      onSnapshot();
    }
  };
  window.addEventListener('message', onMessage);
  window.parent?.postMessage({ type: 'cic-preview-ready' }, '*');
  return () => window.removeEventListener('message', onMessage);
}
