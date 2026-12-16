import type { EnjibimContent } from '../content/cms-runtime';
import { motionDelay } from '../lib/motion';

export interface VersionsSectionProps {
  content: EnjibimContent;
}

export function VersionsSection({ content }: VersionsSectionProps) {
  const { VERSIONS } = content;

  return (
    <section className="section" id="versions" aria-labelledby="versions-title">
      <div className="wrap">
        <div className="heading" data-motion="up">
          <div className="eyebrow">{VERSIONS.eyebrow}</div>
          <h2 id="versions-title">{VERSIONS.title}</h2>
          <p>{VERSIONS.subtitle}</p>
        </div>

        <div className="version-list">
          {VERSIONS.items.map((item, idx) => (
            <article
              key={item.id}
              className="version-entry fx-lift"
              data-version={item.year}
              data-motion="up"
              style={motionDelay((idx % 4) * 90)}
            >
              <div className="version-mark">
                <small>{item.eyebrow}</small>
                <strong className="fx-icon">{item.year}</strong>
                <span>{item.badgeLabel}</span>
              </div>
              <div className="version-copy">
                <time dateTime={item.date}>{item.dateLabel}</time>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
                <a
                  className="enji-link-underline"
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {item.linkLabel} <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
