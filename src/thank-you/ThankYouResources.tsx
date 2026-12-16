import type { ThankYouResourceCard } from '../content/thankYouCopy';

export interface ThankYouResourcesProps {
  heading: string;
  cards: ThankYouResourceCard[];
  previewMode: boolean;
}

function ResourceIcon({ kind }: { kind: ThankYouResourceCard['icon'] }) {
  if (kind === 'manual') {
    return (
      <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
        <path d="M9 5h12l7 7v19H9a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z" strokeLinejoin="round" />
        <path d="M21 5v7h7M13 18h10M13 23h8" strokeLinecap="round" />
      </svg>
    );
  }
  if (kind === 'features') {
    return (
      <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
        <path d="M18 4 30 11v14L18 32 6 25V11l12-7Z" strokeLinejoin="round" />
        <path d="M18 18 30 11M18 18 6 11M18 18v14" strokeLinejoin="round" />
      </svg>
    );
  }
  if (kind === 'trial') {
    return (
      <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
        <circle cx="18" cy="18" r="12" />
        <path d="M15 13.5 23.5 18 15 22.5v-9Z" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
      <rect x="6" y="7" width="24" height="22" rx="3" />
      <path d="M12 15h12M12 21h7" strokeLinecap="round" />
      <circle cx="24" cy="21" r="2" />
    </svg>
  );
}

function buildCardHref(href: string, previewMode: boolean): string {
  if (!previewMode) return href;
  if (href.startsWith('/reader.html')) return '/reader.html?cms-preview=1';
  if (href.startsWith('/#')) return `/?cms-preview=1${href.slice(1)}`;
  return href;
}

export function ThankYouResources({ heading, cards, previewMode }: ThankYouResourcesProps) {
  return (
    <section className="ty-resources-band" aria-labelledby="ty-resources-heading">
      <div className="ty-wrap">
        <h2 id="ty-resources-heading" className="ty-resources-title">
          {heading}
        </h2>
        <div className="ty-dashed-divider" aria-hidden="true" />

        <div className="ty-resource-grid">
          {cards.map((card) => (
            <a
              key={card.id}
              className="ty-resource-card"
              href={buildCardHref(card.href, previewMode)}
            >
              <div className="ty-resource-icon">
                <ResourceIcon kind={card.icon} />
              </div>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
              <span className="ty-resource-link">{card.ctaLabel}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
