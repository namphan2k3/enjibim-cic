import { useRef, useState } from 'react';
import { resolvePublicAsset, type EnjibimContent } from '../content/cms-runtime';
import type { UiCopy } from '../content/uiCopy';
import { motionDelay } from '../lib/motion';
import type { LightboxShot } from './ImageLightbox';

export type FeatureCardData = EnjibimContent['FEATURES']['cards'][number];

export interface GalleryCardProps {
  card: FeatureCardData;
  ctaLabel: string;
  ui: UiCopy;
  motionIndex?: number;
  onOpenLightbox: (items: LightboxShot[], index: number) => void;
}

export function GalleryCard({
  card,
  ctaLabel,
  ui,
  motionIndex = 0,
  onOpenLightbox,
}: GalleryCardProps) {
  const [current, setCurrent] = useState(0);
  const [flipTick, setFlipTick] = useState(0);
  const touchStartX = useRef(0);

  const items = card.shots;
  const active = items[current] || items[0];

  const show = (nextIndex: number) => {
    const normalized = (nextIndex + items.length) % items.length;
    setCurrent(normalized);
    setFlipTick((t) => t + 1);
  };

  return (
    <article
      className="enji-gallery-card fx-lift"
      data-motion="up"
      style={motionDelay((motionIndex % 4) * 85)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          show(current - 1);
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          show(current + 1);
        }
      }}
    >
      <div className="enji-shot">
        <button
          className="enji-shot-open"
          type="button"
          aria-label={`${ui.gallery.zoomImagePrefix} ${card.title}`}
          onClick={() => onOpenLightbox(items, current)}
        >
          <img
            key={`${active.id}-${flipTick}`}
            src={resolvePublicAsset(active.src)}
            alt={active.label}
            className={flipTick > 0 ? 'enji-flip' : undefined}
            loading="lazy"
            onTouchStart={(e) => {
              touchStartX.current = e.changedTouches[0].clientX;
            }}
            onTouchEnd={(e) => {
              const delta = e.changedTouches[0].clientX - touchStartX.current;
              if (Math.abs(delta) > 45) show(current + (delta < 0 ? 1 : -1));
            }}
          />
        </button>
        {active.credit ? <span className="enji-shot-badge">{active.credit}</span> : null}
      </div>

      <div className="enji-gallery-controls">
        <button
          type="button"
          aria-label={ui.gallery.prevImageLabel}
          onClick={() => show(current - 1)}
        >
          ‹
        </button>

        <div className="enji-thumbs">
          {items.map((shot, idx) => (
            <button
              key={shot.id}
              type="button"
              aria-label={shot.label}
              aria-pressed={idx === current}
              title={shot.label}
              onClick={() => show(idx)}
            >
              <img src={resolvePublicAsset(shot.src)} alt="" loading="lazy" />
            </button>
          ))}
        </div>

        <span className="enji-count" aria-live="polite">
          {current + 1} / {items.length}
        </span>

        <button
          type="button"
          aria-label={ui.gallery.nextImageLabel}
          onClick={() => show(current + 1)}
        >
          ›
        </button>
      </div>

      <div className="enji-gallery-copy">
        <h3>{card.title}</h3>
        <p>{card.desc}</p>
        <a className="enji-link-underline" href="#contact">
          {ctaLabel} →
        </a>
        <div className="enji-gallery-caption" aria-live="polite">
          {active.label}
        </div>
      </div>
    </article>
  );
}
