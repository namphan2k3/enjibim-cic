import type { ThankYouCopyBundle, ThankYouVariantCopy } from '../content/thankYouCopy';
import type { UiCopy } from '../content/uiCopy';
import type { FormThanksSession } from '../services/leadService';

export interface ThankYouHeroProps {
  variant: ThankYouVariantCopy;
  copyBundle: ThankYouCopyBundle;
  ui: UiCopy;
  session: FormThanksSession | null;
  subtitleNote?: string;
  previewMode: boolean;
}

export function ThankYouHero({
  variant,
  copyBundle,
  ui,
  session,
  subtitleNote,
  previewMode,
}: ThankYouHeroProps) {
  const greetingText = session?.name
    ? `${variant.subtitlePrefix}${session.name}${variant.subtitleSuffix}`
    : variant.subtitleNoName;

  const ctaHref =
    variant.primaryCta && previewMode && variant.primaryCta.href.startsWith('/')
      ? `${variant.primaryCta.href}?cms-preview=1`
      : variant.primaryCta?.href;

  return (
    <section className="ty-hero-band" aria-labelledby="ty-hero-heading">
      <div className="ty-wrap">
        {previewMode ? (
          <div className="ty-preview-pill">{ui.thankYou.previewBannerNote}</div>
        ) : null}

        <div className="ty-eyebrow">{variant.eyebrow}</div>
        <h1 id="ty-hero-heading" className="ty-hero-title">
          {variant.headline}
        </h1>
        <p className="ty-hero-lead">{greetingText}</p>
        {subtitleNote ? <p className="ty-hero-note">{subtitleNote}</p> : null}

        {session ? (
          <dl className="ty-meta-strip">
            {session.selectedOption ? (
              <div className="ty-meta-chip">
                <dt>{variant.optionLabel}:</dt>
                <dd>{session.selectedOption}</dd>
              </div>
            ) : null}
            {session.secondaryOption ? (
              <div className="ty-meta-chip">
                <dt>{variant.secondaryOptionLabel}:</dt>
                <dd>{session.secondaryOption}</dd>
              </div>
            ) : null}
            {session.company ? (
              <div className="ty-meta-chip">
                <dt>{copyBundle.companyLabel}:</dt>
                <dd>{session.company}</dd>
              </div>
            ) : null}
            {session.email ? (
              <div className="ty-meta-chip">
                <dt>{copyBundle.emailLabel}:</dt>
                <dd>{session.email}</dd>
              </div>
            ) : null}
            {session.submissionId ? (
              <div className="ty-meta-chip">
                <dt>{ui.thankYou.referenceCodeLabel}:</dt>
                <dd>{session.submissionId}</dd>
              </div>
            ) : null}
          </dl>
        ) : null}

        {variant.primaryCta && ctaHref ? (
          <div className="ty-hero-actions">
            <a className="ty-btn ty-btn-lg" href={ctaHref}>
              {variant.primaryCta.label}
            </a>
          </div>
        ) : null}
      </div>
    </section>
  );
}
