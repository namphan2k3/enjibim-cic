import { useEffect, useState } from 'react';
import { getLocaleContent, resolvePublicAsset, type EnjibimContent } from '../content/cms-runtime';
import { getThankYouCopy } from '../content/thankYouCopy';
import { getUiCopy } from '../content/uiCopy';
import {
  claimLeadConversionTracking,
  clearFormThanksSession,
  grantManualAccessSession,
  readFormThanksSession,
  type FormThanksSession,
  type FormThanksType,
} from '../services/leadService';
import { ThankYouHero } from './ThankYouHero';
import { ThankYouResources } from './ThankYouResources';
import { ThankYouSteps } from './ThankYouSteps';

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

function resolveFormTypeFromLocation(): FormThanksType {
  if (typeof window === 'undefined') return 'trial';
  const path = window.location.pathname.toLowerCase();
  if (path.includes('/tu-van')) return 'consultation';
  if (path.includes('/tai-lieu')) return 'support-doc';
  return 'trial';
}

function isEmbeddedCmsPreview(): boolean {
  if (typeof window === 'undefined') return false;
  const isParam = new URLSearchParams(window.location.search).get('cms-preview') === '1';
  return isParam && window.self !== window.top;
}

export function ThankYouApp() {
  const [content, setContent] = useState<EnjibimContent>(() => getLocaleContent('vi'));
  const ui = getUiCopy('vi');
  const copyBundle = getThankYouCopy('vi');
  const thanks = content.TRIAL_THANKS;

  const [formType] = useState<FormThanksType>(() => resolveFormTypeFromLocation());
  const [previewMode] = useState<boolean>(() => isEmbeddedCmsPreview());
  const [session] = useState<FormThanksSession | null>(() => readFormThanksSession(formType));

  const variant = copyBundle.variants[formType];
  const optionOverride =
    variant.optionOverrides[session?.selectedOption || ''] ||
    variant.optionOverrides[session?.secondaryOption || ''];
  const activeSteps = optionOverride?.steps || variant.steps;
  const authorized = Boolean(session || previewMode);
  const homeHref = previewMode ? '/?cms-preview=1' : '/';

  useEffect(() => {
    if (!authorized) {
      window.location.replace(variant.gateCtaHref);
      return;
    }

    if (variant.documentTitle) {
      document.title = variant.documentTitle;
    }

    let cleanupLeave: (() => void) | undefined;
    if (session && !previewMode) {
      if (formType === 'trial' || formType === 'support-doc') {
        grantManualAccessSession();
      }
      const onLeave = () => clearFormThanksSession(formType);
      window.addEventListener('pagehide', onLeave);
      cleanupLeave = () => window.removeEventListener('pagehide', onLeave);

      const submissionId = session.submissionId || '';
      if (claimLeadConversionTracking(formType, submissionId)) {
        const detail = {
          formType,
          submissionId,
          selectedOption: session.selectedOption || '',
        };
        window.dispatchEvent(new CustomEvent('enjibim_thankyou_view', { detail }));
        if (formType === 'trial') {
          window.dispatchEvent(
            new CustomEvent('enjibim_trial_thankyou_view', {
              detail: { submissionId },
            }),
          );
        }
        window.dataLayer?.push({ event: 'enjibim_lead_conversion', ...detail });
        window.dataLayer?.push({ event: 'enjibim_thankyou_view', formType, submissionId });
      }
    }

    if (!previewMode) return cleanupLeave;
    const allowedOrigins = String(import.meta.env.VITE_CMS_PREVIEW_ORIGINS || '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const onMessage = (event: MessageEvent) => {
      if (allowedOrigins.length && !allowedOrigins.includes(event.origin)) return;
      if (event.data?.type === 'cic-preview-content' && event.data?.snapshot) {
        window.__CIC_PREVIEW_CONTENT = event.data.snapshot;
        setContent(getLocaleContent('vi'));
      }
    };
    window.addEventListener('message', onMessage);
    window.parent?.postMessage({ type: 'cic-preview-ready' }, '*');
    return () => {
      cleanupLeave?.();
      window.removeEventListener('message', onMessage);
    };
  }, [authorized, formType, previewMode, session, variant.documentTitle, variant.gateCtaHref]);

  const gateEyebrow = formType === 'trial' ? content.TRIAL_MODAL.eyebrow : variant.gateEyebrow;
  const gateTitle = formType === 'trial' ? thanks.gateTitle : variant.gateTitle;
  const gateMessage = formType === 'trial' ? thanks.gateMessage : variant.gateMessage;
  const gateCtaLabel = formType === 'trial' ? thanks.gateCtaLabel : variant.gateCtaLabel;

  return (
    <div className="ty-shell">
      <header className="ty-top">
        <div className="ty-wrap ty-nav">
          <a href={homeHref} className="ty-brand-link" aria-label={content.BRAND.product}>
            <img
              className="ty-logo"
              src={resolvePublicAsset(content.BRAND.logo)}
              alt={content.BRAND.product}
            />
          </a>
          <a className="ty-btn ty-btn-outline" href={homeHref}>
            {thanks.backHomeLabel}
          </a>
        </div>
      </header>

      <main className="ty-main">
        {!authorized ? (
          <div className="ty-gate-band">
            <div className="ty-wrap">
              <section className="ty-gate" aria-labelledby="ty-gate-title">
                <div className="ty-eyebrow">{gateEyebrow}</div>
                <h1 id="ty-gate-title">{gateTitle}</h1>
                <p>{gateMessage}</p>
                <a className="ty-btn" href={variant.gateCtaHref}>
                  {gateCtaLabel}
                </a>
              </section>
            </div>
          </div>
        ) : (
          <>
            <ThankYouHero
              variant={variant}
              copyBundle={copyBundle}
              ui={ui}
              session={session}
              subtitleNote={optionOverride?.subtitleNote}
              previewMode={previewMode}
            />

            <ThankYouSteps
              formType={formType}
              variant={variant}
              steps={activeSteps}
              copyBundle={copyBundle}
              content={content}
              ui={ui}
              previewMode={previewMode}
            />

            <ThankYouResources
              heading={variant.resourcesHeading}
              cards={variant.resources}
              previewMode={previewMode}
            />
          </>
        )}
      </main>

      <footer className="ty-footer">
        <div className="ty-wrap ty-footgrid">
          <div>
            <a href={homeHref}>
              <img
                className="ty-logo"
                src={resolvePublicAsset(content.BRAND.logo)}
                alt={content.BRAND.product}
              />
            </a>
            <div>{content.FOOTER.companyText}</div>
          </div>
          <div className="ty-footright">
            <a href={content.FOOTER.websiteHref} target="_blank" rel="noopener noreferrer">
              {content.FOOTER.websiteLabel}
            </a>
            <br />
            <span className="ty-legal">{content.FOOTER.legalNote}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default ThankYouApp;
