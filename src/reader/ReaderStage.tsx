import type { RefObject } from 'react';
import type { UiCopy } from '../content/uiCopy';
import type { PDFDocumentProxy } from './pdfEngine';
import { PdfPageSheet } from './PdfPageSheet';
import type { ReaderHotspot } from './TocHotspots';

export interface ReaderStageProps {
  stageRef: RefObject<HTMLElement | null>;
  doc: PDFDocumentProxy | null;
  docReady: boolean;
  loadingText: string;
  total: number;
  baseWidth: number;
  baseHeight: number;
  scale: number;
  originalPage: ((n: number) => number) | null;
  noticePage: number | null;
  hotspots: ReaderHotspot[];
  ui: UiCopy;
  registerPageEl: (pageNum: number, el: HTMLElement | null) => void;
  onSelectHotspot: (hs: ReaderHotspot) => void;
  onDismissNotice: () => void;
}

export function ReaderStage({
  stageRef,
  doc,
  docReady,
  loadingText,
  total,
  baseWidth,
  baseHeight,
  scale,
  originalPage,
  noticePage,
  hotspots,
  ui,
  registerPageEl,
  onSelectHotspot,
  onDismissNotice,
}: ReaderStageProps) {
  const pageNumbers = docReady && doc ? Array.from({ length: total }, (_, i) => i + 1) : [];

  return (
    <section ref={stageRef} id="stage" className="stage" aria-label={ui.reader.stageAriaLabel}>
      <div className="status" id="loading" role="status" hidden={docReady}>
        {loadingText}
      </div>

      {docReady && doc ? (
        <div className="pages-stack">
          {pageNumbers.map((pageNum) => (
            <PdfPageSheet
              key={pageNum}
              doc={doc}
              pageNum={pageNum}
              total={total}
              originalPageNum={originalPage ? originalPage(pageNum) : null}
              baseWidth={baseWidth}
              baseHeight={baseHeight}
              scale={scale}
              stageRef={stageRef}
              hotspots={hotspots}
              noticePage={noticePage}
              ui={ui}
              registerPageEl={registerPageEl}
              onSelectHotspot={onSelectHotspot}
              onDismissNotice={onDismissNotice}
            />
          ))}
        </div>
      ) : null}
    </section>
  );
}
