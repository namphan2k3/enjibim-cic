import type { UiCopy } from '../content/uiCopy';

export interface MobileActionBarProps {
  ui: UiCopy;
  onOpenTrial: () => void;
  onOpenManual: () => void;
}

export function MobileActionBar({ ui, onOpenTrial, onOpenManual }: MobileActionBarProps) {
  const handleConsult = () => {
    const w = window as unknown as { CIC_BS3?: { open?: () => void } };
    if (w.CIC_BS3?.open) {
      w.CIC_BS3.open();
      return;
    }
    const contactEl = document.getElementById('contact');
    contactEl?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="enji-mobile-bar" role="region" aria-label={ui.common.mobileBarAriaLabel}>
      <div className="enji-mobile-bar-inner">
        <button type="button" className="enji-mobile-btn fx-btn" onClick={handleConsult}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" aria-hidden="true">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
          <span>{ui.common.mobileConsultLabel}</span>
        </button>

        <button type="button" className="enji-mobile-btn fx-btn" onClick={onOpenManual}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" aria-hidden="true">
            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
          </svg>
          <span>{ui.common.mobileDocsLabel}</span>
        </button>

        <button type="button" className="enji-mobile-btn primary fx-btn fx-shine" onClick={onOpenTrial}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
          <span>{ui.common.mobileTrialLabel}</span>
        </button>
      </div>
    </div>
  );
}
