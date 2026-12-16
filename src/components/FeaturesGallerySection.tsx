import type { EnjibimContent } from '../content/cms-runtime';
import type { UiCopy } from '../content/uiCopy';
import { GalleryCard } from './GalleryCard';
import type { LightboxShot } from './ImageLightbox';

export interface FeaturesGallerySectionProps {
  content: EnjibimContent;
  ui: UiCopy;
  onOpenLightbox: (items: LightboxShot[], index: number) => void;
}

export function FeaturesGallerySection({
  content,
  ui,
  onOpenLightbox,
}: FeaturesGallerySectionProps) {
  const { FEATURES } = content;

  return (
    <section className="section soft visual-features" id="features">
      <div className="wrap">
        <div className="heading" data-motion="up">
          <div className="eyebrow">{FEATURES.eyebrow}</div>
          <h2>{FEATURES.title}</h2>
          <p>{FEATURES.subtitle}</p>
        </div>

        <div className="enji-gallery-grid">
          {FEATURES.cards.map((card, idx) => (
            <GalleryCard
              key={card.id}
              card={card}
              ctaLabel={FEATURES.ctaLabel}
              ui={ui}
              motionIndex={idx}
              onOpenLightbox={onOpenLightbox}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
