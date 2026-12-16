import { useEffect, useRef } from 'react';
import { resolvePublicAsset } from '../content/cms-runtime';
import type { UiCopy } from '../content/uiCopy';

export interface LightboxShot {
  src: string;
  label: string;
  credit?: string;
}

export interface ImageLightboxProps {
  items: LightboxShot[] | null;
  pos: number;
  ui: UiCopy;
  onStep: (delta: number) => void;
  onClose: () => void;
}

export function ImageLightbox({ items, pos, ui, onStep, onClose }: ImageLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (items && items.length > 0) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [items]);

  const active = items && items.length > 0 ? items[pos % items.length] : null;
  const total = items ? items.length : 0;

  return (
    <dialog
      ref={dialogRef}
      className="enji-lightbox"
      id="enjiLightbox"
      aria-label={ui.gallery.lightboxAriaLabel}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          onStep(-1);
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          onStep(1);
        }
      }}
    >
      <div className="enji-lightbox-head">
        <div className="enji-lightbox-titlewrap">
          <strong id="enjiLightTitle">{active ? active.label : ''}</strong>
          {active?.credit ? <span className="enji-lightbox-badge">{active.credit}</span> : null}
        </div>
        <button
          type="button"
          id="enjiLightClose"
          aria-label={ui.gallery.closeLightboxLabel}
          onClick={onClose}
        >
          ×
        </button>
      </div>

      {active ? (
        <img id="enjiLightImage" src={resolvePublicAsset(active.src)} alt={active.label} />
      ) : null}

      <div className="enji-lightbox-nav">
        <button
          type="button"
          id="enjiLightPrev"
          aria-label={ui.gallery.prevImageLabel}
          disabled={total < 2}
          onClick={() => onStep(-1)}
        >
          ‹
        </button>
        <span id="enjiLightCount">{total > 0 ? `${pos + 1} / ${total}` : ''}</span>
        <button
          type="button"
          id="enjiLightNext"
          aria-label={ui.gallery.nextImageLabel}
          disabled={total < 2}
          onClick={() => onStep(1)}
        >
          ›
        </button>
      </div>
    </dialog>
  );
}
