import { Fragment } from 'react';
import type { EnjibimContent } from '../content/cms-runtime';
import { motionDelay } from '../lib/motion';
import { DataFlowDiagram } from './DataFlowDiagram';

export interface ExchangeSectionProps {
  content: EnjibimContent;
}

export function ExchangeSection({ content }: ExchangeSectionProps) {
  const { EXCHANGE, BRAND } = content;
  const titleLines = EXCHANGE.title.split('\n');

  return (
    <section className="section exchange" id="exchange">
      <div className="wrap exchange-grid">
        <DataFlowDiagram
          nodes={EXCHANGE.nodes}
          logoMark={BRAND.logoMark}
          brandProduct={BRAND.product}
          diagramAriaLabel={EXCHANGE.diagramAriaLabel}
          replayLabel={EXCHANGE.replayLabel}
        />

        <div>
          <div className="eyebrow" data-motion="right" style={motionDelay(0)}>
            {EXCHANGE.eyebrow}
          </div>
          <h2 data-motion="right" style={motionDelay(75)}>
            {titleLines.map((line, i) => (
              <Fragment key={line}>
                {i > 0 ? <br /> : null}
                {line}
              </Fragment>
            ))}
          </h2>
          <p className="exchange-intro" data-motion="right" style={motionDelay(150)}>
            {EXCHANGE.intro}
          </p>

          {EXCHANGE.groups.map((group, idx) => (
            <div
              key={group.id}
              className="exchange-row"
              data-motion="right"
              style={motionDelay(70 + idx * 70)}
            >
              <span className="exchange-check fx-icon">✓</span>
              <div>
                <h3>{group.title}</h3>
                <p>{group.formats}</p>
              </div>
            </div>
          ))}

          <small className="spec-note" data-motion="up">
            {EXCHANGE.specNote}
          </small>
        </div>
      </div>
    </section>
  );
}
