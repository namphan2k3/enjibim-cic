import { useEffect, useState } from 'react';
import type { UiCopy } from '../content/uiCopy';

export interface ReaderToolbarProps {
  sideOpen: boolean;
  current: number;
  total: number;
  scaleChoice: string;
  isFullscreen: boolean;
  ui: UiCopy;
  onToggleSide: () => void;
  onOpenFind: () => void;
  onGoPage: (page: number) => void;
  onChangeScale: (scale: string) => void;
  onStepZoom: (dir: 1 | -1) => void;
  onToggleFullscreen: () => void;
}

const ZOOM_STEPS = ['0.5', '0.75', '1', '1.25', '1.5', '2', '2.5', '3'];

export function ReaderToolbar({
  sideOpen,
  current,
  total,
  scaleChoice,
  isFullscreen,
  ui,
  onToggleSide,
  onOpenFind,
  onGoPage,
  onChangeScale,
  onStepZoom,
  onToggleFullscreen,
}: ReaderToolbarProps) {
  const [pageInput, setPageInput] = useState(String(current));

  useEffect(() => {
    setPageInput(String(current));
  }, [current]);

  const commitPage = () => {
    const num = Number(pageInput);
    if (Number.isFinite(num)) onGoPage(num);
  };

  return (
    <div className="toolbar" aria-label={ui.reader.toolbarAriaLabel}>
      <button
        id="side"
        type="button"
        aria-controls="sidebar"
        aria-expanded={sideOpen}
        onClick={onToggleSide}
      >
        {ui.reader.sidebarBtnLabel}
      </button>
      <button id="find" type="button" onClick={onOpenFind}>
        {ui.reader.findBtnLabel}
      </button>

      <span className="separator" />

      <button
        id="prev"
        type="button"
        aria-label={ui.reader.prevPageLabel}
        disabled={current <= 1}
        onClick={() => onGoPage(current - 1)}
      >
        ‹
      </button>
      <input
        id="page"
        type="number"
        min={1}
        max={total}
        value={pageInput}
        aria-label={ui.reader.pageInputAriaLabel}
        onChange={(e) => setPageInput(e.target.value)}
        onBlur={commitPage}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            commitPage();
            (e.target as HTMLInputElement).blur();
          }
        }}
      />
      <span className="counter">
        / <span id="total">{total}</span>
      </span>
      <button
        id="next"
        type="button"
        aria-label={ui.reader.nextPageLabel}
        disabled={current >= total}
        onClick={() => onGoPage(current + 1)}
      >
        ›
      </button>

      <span className="separator" />

      <button id="minus" type="button" aria-label={ui.reader.zoomOutLabel} onClick={() => onStepZoom(-1)}>
        −
      </button>
      <select
        id="zoom"
        aria-label={ui.reader.zoomSelectAriaLabel}
        value={scaleChoice}
        onChange={(e) => onChangeScale(e.target.value)}
      >
        <option value="fit">{ui.reader.zoomFitLabel}</option>
        <option value="page">{ui.reader.zoomPageLabel}</option>
        {ZOOM_STEPS.map((step) => (
          <option key={step} value={step}>
            {Math.round(Number(step) * 100)}%
          </option>
        ))}
      </select>
      <button id="plus" type="button" aria-label={ui.reader.zoomInLabel} onClick={() => onStepZoom(1)}>
        +
      </button>

      <span className="separator" />

      <button id="fullscreen" type="button" onClick={onToggleFullscreen}>
        {isFullscreen ? ui.reader.fullscreenExitLabel : ui.reader.fullscreenEnterLabel}
      </button>
    </div>
  );
}
