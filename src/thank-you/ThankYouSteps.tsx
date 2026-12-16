import type { EnjibimContent } from '../content/cms-runtime';
import type {
  ThankYouCopyBundle,
  ThankYouStepItem,
  ThankYouVariantCopy,
} from '../content/thankYouCopy';
import type { UiCopy } from '../content/uiCopy';
import type { FormThanksType } from '../services/leadService';

export interface ThankYouStepsProps {
  formType: FormThanksType;
  variant: ThankYouVariantCopy;
  steps: ThankYouStepItem[];
  copyBundle: ThankYouCopyBundle;
  content: EnjibimContent;
  ui: UiCopy;
  previewMode: boolean;
}

function OrangeBullet() {
  return (
    <svg
      className="ty-bullet"
      width="9"
      height="8"
      viewBox="0 0 9 8"
      aria-hidden="true"
    >
      <path d="M2.2 0H9L6.8 8H0L2.2 0Z" fill="#f75e1c" />
    </svg>
  );
}

function buildStepHref(href: string, previewMode: boolean): string {
  if (!previewMode) return href;
  if (href.startsWith('/reader.html')) return '/reader.html?cms-preview=1';
  if (href.startsWith('/#')) return `/?cms-preview=1${href.slice(1)}`;
  return href;
}

export function ThankYouSteps({
  formType,
  variant,
  steps,
  copyBundle,
  content,
  ui,
  previewMode,
}: ThankYouStepsProps) {
  const thanks = content.TRIAL_THANKS;

  return (
    <section className="ty-steps-band" aria-labelledby="ty-steps-heading">
      <div className="ty-wrap">
        <h2 id="ty-steps-heading" className="ty-section-title">
          {variant.stepsHeading}
        </h2>

        <div className="ty-steps-box">
          <ul className="ty-steps-list">
            {steps.map((step) => (
              <li key={step.lead} className="ty-step-item">
                <div className="ty-step-row">
                  <OrangeBullet />
                  <div className="ty-step-content">
                    <strong>{step.lead}</strong>
                    <span>{step.text}</span>
                    {step.linkLabel && step.linkHref ? (
                      <a
                        className="ty-inline-link"
                        href={buildStepHref(step.linkHref, previewMode)}
                        target={step.external ? '_blank' : undefined}
                        rel={step.external ? 'noopener noreferrer' : undefined}
                      >
                        {step.linkLabel}
                      </a>
                    ) : null}
                  </div>
                </div>

                {step.subItems?.length ? (
                  <ul className="ty-substeps-list">
                    {step.subItems.map((sub) => (
                      <li key={sub} className="ty-substep-item">
                        <OrangeBullet />
                        <span>{sub}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ul>
        </div>

        {formType === 'trial' ? (
          <div className="ty-installer-panel">
            <h3 className="ty-installer-heading">{thanks.pendingTitle}</h3>
            <div className="ty-installer-grid">
              {thanks.installers.map((item) => {
                const hasDownload = Boolean(item.downloadUrl);
                return (
                  <article key={item.id} className="ty-installer-card">
                    <div className="ty-installer-info">
                      <h4>{item.label}</h4>
                      <div className="ty-specs">
                        <span>
                          <strong>{ui.thankYou.osLabel}:</strong> {item.os}
                        </span>
                        <span>
                          <strong>{ui.thankYou.versionLabel}:</strong> {item.version}
                        </span>
                        {item.fileSize ? (
                          <span>
                            <strong>{ui.thankYou.fileSizeLabel}:</strong> {item.fileSize}
                          </span>
                        ) : null}
                        <span>
                          <strong>{ui.thankYou.requirementsLabel}:</strong> {item.requirements}
                        </span>
                      </div>
                    </div>

                    <div className="ty-installer-cta">
                      {hasDownload ? (
                        <a
                          className="ty-btn"
                          href={item.downloadUrl}
                          download={item.fileName || undefined}
                          onClick={() => {
                            window.dispatchEvent(
                              new CustomEvent('enjibim_installer_download_click', {
                                detail: { installerId: item.id },
                              }),
                            );
                            window.dataLayer?.push({
                              event: 'enjibim_installer_download_click',
                              installerId: item.id,
                            });
                          }}
                        >
                          {ui.thankYou.downloadButtonLabel}
                          {item.fileSize ? ` (${item.fileSize})` : ''}
                        </a>
                      ) : (
                        <div className="ty-pending-note" role="status">
                          {thanks.pendingMessage}
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        ) : null}

        <div className="ty-fallback-block">
          <p className="ty-fallback-q">{variant.fallbackTitle}</p>
          <p className="ty-fallback-p">
            {variant.fallbackBodyBeforeLink}
            <a
              className="ty-inline-link"
              href={copyBundle.fallbackWebsiteHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              {copyBundle.fallbackWebsiteLabel}
            </a>
            {variant.fallbackBodyAfterLink}
          </p>
          <p className="ty-fallback-signoff">{variant.fallbackSignOff}</p>
        </div>
      </div>
    </section>
  );
}
