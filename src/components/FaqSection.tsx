import type { EnjibimContent } from '../content/cms-runtime';
import { motionDelay } from '../lib/motion';

export interface FaqSectionProps {
  content: EnjibimContent;
  onOpenTrial: () => void;
}

export function FaqSection({ content, onOpenTrial }: FaqSectionProps) {
  const { FAQ } = content;

  return (
    <section className="section" id="faq" aria-labelledby="faq-title">
      <div className="wrap">
        <div className="heading" data-motion="up">
          <div className="eyebrow">{FAQ.eyebrow}</div>
          <h2 id="faq-title">{FAQ.title}</h2>
          <p>{FAQ.subtitle}</p>
        </div>

        <div className="faq-list">
          {FAQ.items.map((item, idx) => (
            <details
              key={item.id}
              className="faq-item"
              data-motion="up"
              style={motionDelay((idx % 4) * 70)}
            >
              <summary>{item.question}</summary>
              <div className="faq-answer">
                {item.answerBefore}
                {item.actionType === 'trial' ? (
                  <a
                    href="#trialdialog"
                    data-trial-open=""
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenTrial();
                    }}
                  >
                    {item.actionLabel}
                  </a>
                ) : null}
                {item.actionType === 'contact' ? (
                  <a href="#contact">{item.actionLabel}</a>
                ) : null}
                {item.answerAfter}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
