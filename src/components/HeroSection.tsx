import { resolvePublicAsset, type EnjibimContent } from '../content/cms-runtime';

export interface HeroSectionProps {
  content: EnjibimContent;
  onOpenTrial: () => void;
}

export function HeroSection({ content, onOpenTrial }: HeroSectionProps) {
  const { HERO } = content;

  return (
    <section className="hero hero-overlay" aria-label={HERO.eyebrow}>
      <div className="hero-banner">
        <img
          className="hero-bg"
          src={resolvePublicAsset(HERO.bgImage)}
          alt={HERO.bgAlt}
          fetchPriority="high"
          width={2000}
          height={1333}
        />
        <div className="hero-shade" aria-hidden="true" />
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <div className="eyebrow hero-kicker">
              <i aria-hidden="true" /> {HERO.eyebrow}
            </div>
            <h1>
              <span className="headline-line">{HERO.line1}</span>
              <span className="headline-line accent">{HERO.line2}</span>
            </h1>
            <p>{HERO.description}</p>
            <div className="actions">
              <a
                className="button fx-btn fx-shine"
                href="#trialdialog"
                data-trial-open=""
                onClick={(e) => {
                  e.preventDefault();
                  onOpenTrial();
                }}
              >
                {HERO.primaryCta}
              </a>
              <a className="button outline fx-btn" href="#features">
                {HERO.secondaryCta} <span aria-hidden="true">→</span>
              </a>
            </div>
            <div className="mini hero-topics">
              {HERO.topics.map((topic) => (
                <span key={topic}>{topic}</span>
              ))}
            </div>
          </div>
        </div>
        {HERO.creditLabel && HERO.creditHref ? (
          <div className="hero-credit">
            <a href={HERO.creditHref} target="_blank" rel="noopener noreferrer">
              {HERO.creditLabel} ↗
            </a>
          </div>
        ) : null}
      </div>
    </section>
  );
}
