import { Fragment } from 'react';
import { resolvePublicAsset, type EnjibimContent } from '../content/cms-runtime';
import { motionDelay } from '../lib/motion';

export interface EcosystemSectionProps {
  content: EnjibimContent;
}

export function EcosystemSection({ content }: EcosystemSectionProps) {
  const { ECOSYSTEM } = content;

  return (
    <section className="section related-products" id="products" aria-labelledby="products-title">
      <div className="wrap">
        <div className="product-head" data-motion="up">
          <div className="eyebrow">{ECOSYSTEM.eyebrow}</div>
          <h2 id="products-title">{ECOSYSTEM.title}</h2>
          <p>{ECOSYSTEM.subtitle}</p>
        </div>

        <div className="related-grid">
          {ECOSYSTEM.items.map((item, idx) => {
            const isAdc = item.id === 'enjiadc';
            return (
              <article
                key={item.id}
                className="related-card fx-lift"
                data-motion="zoom"
                style={motionDelay(idx * 120)}
              >
                {isAdc ? (
                  <div className="product-symbol product-brand adc-brand fx-icon" aria-label={item.name}>
                    <img src={resolvePublicAsset(item.logo)} alt="" loading="lazy" />
                    <span className="adc-wordmark">
                      enji<b>ADC</b>
                    </span>
                  </div>
                ) : (
                  <div className="product-symbol product-brand fx-icon">
                    <img src={resolvePublicAsset(item.logo)} alt={item.name} loading="lazy" />
                  </div>
                )}

                <p>{item.desc}</p>

                {item.components.length > 0 ? (
                  <div className="product-components">
                    {item.components.map((comp, cIdx) => (
                      <Fragment key={comp}>
                        {cIdx > 0 ? ' + ' : ''}
                        <span>{comp}</span>
                      </Fragment>
                    ))}
                  </div>
                ) : null}

                {item.href ? (
                  <a
                    className="product-link enji-link-underline"
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {item.linkLabel} <span aria-hidden="true">→</span>
                  </a>
                ) : (
                  <span className="product-unavailable">{item.unavailableText}</span>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
