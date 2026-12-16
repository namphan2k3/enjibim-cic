import { resolvePublicAsset, type EnjibimContent } from '../content/cms-runtime';
import type { UiCopy } from '../content/uiCopy';

export interface FooterProps {
  content: EnjibimContent;
  ui: UiCopy;
}

export function Footer({ content, ui }: FooterProps) {
  const { BRAND, FOOTER } = content;

  const scrollToTop = () => {
    if (typeof window === 'undefined') return;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="wrap footgrid">
        <div>
          <img
            alt={BRAND.product}
            className="logo"
            src={resolvePublicAsset(BRAND.logo)}
          />
          <div>{FOOTER.companyText}</div>
        </div>
        <div className="foot-actions">
          <button
            type="button"
            className="back-to-top-btn fx-btn"
            onClick={scrollToTop}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" aria-hidden="true">
              <polyline points="18 15 12 9 6 15" />
            </svg>
            {ui.common.backToTopLabel}
          </button>
          <div>
            <a
              className="enji-link-underline"
              href={FOOTER.websiteHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              {FOOTER.websiteLabel}
            </a>
            <br />
            <span className="demo">{FOOTER.legalNote}</span>
          </div>
        </div>
      </div>
      <div className="enji-mobile-spacer" aria-hidden="true" />
    </footer>
  );
}
