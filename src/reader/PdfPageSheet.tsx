import { useEffect, useRef, useState, type RefObject } from 'react';
import type { UiCopy } from '../content/uiCopy';
import { renderPageAtScale, type PDFDocumentProxy, type RenderTask } from './pdfEngine';
import { TocHotspots, type ReaderHotspot } from './TocHotspots';

export interface PdfPageSheetProps {
  doc: PDFDocumentProxy;
  pageNum: number;
  total: number;
  originalPageNum: number | null;
  baseWidth: number;
  baseHeight: number;
  scale: number;
  stageRef: RefObject<HTMLElement | null>;
  hotspots: ReaderHotspot[];
  noticePage: number | null;
  ui: UiCopy;
  registerPageEl: (pageNum: number, el: HTMLElement | null) => void;
  onSelectHotspot: (hs: ReaderHotspot) => void;
  onDismissNotice: () => void;
}

export function PdfPageSheet({
  doc,
  pageNum,
  total,
  originalPageNum,
  baseWidth,
  baseHeight,
  scale,
  stageRef,
  hotspots,
  noticePage,
  ui,
  registerPageEl,
  onSelectHotspot,
  onDismissNotice,
}: PdfPageSheetProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const taskRef = useRef<RenderTask | null>(null);
  const [nearViewport, setNearViewport] = useState(pageNum <= 2);
  const [pageDim, setPageDim] = useState({ width: baseWidth, height: baseHeight });

  useEffect(() => {
    setPageDim({ width: baseWidth, height: baseHeight });
  }, [baseWidth, baseHeight]);

  useEffect(() => {
    const el = cardRef.current;
    registerPageEl(pageNum, el);
    return () => registerPageEl(pageNum, null);
  }, [pageNum, registerPageEl]);

  useEffect(() => {
    const el = cardRef.current;
    const root = stageRef.current;
    if (!el || !root || !('IntersectionObserver' in window)) {
      setNearViewport(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setNearViewport(true);
          io.disconnect();
        }
      },
      { root, rootMargin: '500px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [stageRef]);

  useEffect(() => {
    if (!nearViewport) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    let cancelled = false;

    if (taskRef.current) {
      try {
        taskRef.current.cancel();
      } catch {
        /* noop */
      }
    }

    renderPageAtScale({
      doc,
      pageNum,
      scale,
      canvas,
      onTaskCreated: (task) => {
        taskRef.current = task;
      },
      isCancelled: () => cancelled,
    })
      .then((dims) => {
        if (cancelled || !dims) return;
        setPageDim((prev) =>
          Math.abs(dims.width - prev.width) > 1 || Math.abs(dims.height - prev.height) > 1
            ? dims
            : prev,
        );
      })
      .catch(() => {
        /* ignore cancelled render tasks */
      });

    return () => {
      cancelled = true;
      if (taskRef.current) {
        try {
          taskRef.current.cancel();
        } catch {
          /* noop */
        }
      }
    };
  }, [doc, pageNum, scale, nearViewport]);

  const widthPx = Math.max(120, Math.round(pageDim.width * scale));
  const heightPx = Math.max(120, Math.round(pageDim.height * scale));
  const hasHotspots = pageNum === 1 && hotspots.length > 0;

  return (
    <div ref={cardRef} className="page-card" data-page={pageNum}>
      <div
        className="page-sheet"
        style={{ width: `${widthPx}px`, height: `${heightPx}px` }}
      >
        <canvas
          ref={canvasRef}
          aria-label={`${ui.reader.pageLabel} ${pageNum}`}
        />
        {hasHotspots ? (
          <TocHotspots hotspots={hotspots} onSelectHotspot={onSelectHotspot} />
        ) : null}
        {hasHotspots && noticePage !== null ? (
          <div className="toc-notice" role="status">
            <button type="button" onClick={onDismissNotice}>
              {ui.common.closeLabel}
            </button>
            {ui.reader.outsideSamplePrefix}
            {noticePage}
            {ui.reader.outsideSampleSuffix}
          </div>
        ) : null}
      </div>
      <div className="page-caption">
        {ui.reader.pageLabel} {pageNum} / {total}
        {originalPageNum !== null ? ` · ${ui.reader.originalPageLabel} ${originalPageNum}` : ''}
      </div>
    </div>
  );
}
