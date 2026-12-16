import { resolvePublicAsset, type EnjibimContent } from '../content/cms-runtime';
import type { UiCopy } from '../content/uiCopy';
import type { LightboxShot } from './ImageLightbox';

export interface OverviewSectionProps {
  content: EnjibimContent;
  ui: UiCopy;
  onOpenLightbox: (items: LightboxShot[], index: number) => void;
}

export function OverviewSection({ content, ui, onOpenLightbox }: OverviewSectionProps) {
  const { OVERVIEW } = content;

  const handleOpen = () => {
    onOpenLightbox([{ src: OVERVIEW.src, label: OVERVIEW.alt }], 0);
  };

  return (
    <section className="section" id="overview">
      <div className="wrap split">
        <div data-motion="left">
          <div className="eyebrow">{OVERVIEW.eyebrow}</div>
          <h2>{OVERVIEW.title}</h2>
          {OVERVIEW.paragraphs.map((text, idx) => (
            <p key={idx}>{text}</p>
          ))}
        </div>

        <figure className="enji-overview-shot" data-motion="right">
          <img
            src={resolvePublicAsset(OVERVIEW.src)}
            alt={OVERVIEW.alt}
            loading="lazy"
            width={962}
            height={538}
            data-enji-zoom={OVERVIEW.imageId}
            tabIndex={0}
            role="button"
            aria-label={ui.gallery.overviewZoomHint}
            onClick={handleOpen}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleOpen();
              }
            }}
          />
          <figcaption>{OVERVIEW.caption}</figcaption>
        </figure>
      </div>
    </section>
  );
}
