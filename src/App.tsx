import { useCallback, useEffect, useState } from 'react';
import {
  detectLocaleFromPath,
  getLocaleContent,
  type EnjibimContent,
} from './content/cms-runtime';
import { getUiCopy, type Locale } from './content/uiCopy';
import { startScrollReveal } from './lib/motion';
import { clearAllFormThanksSessions } from './services/leadService';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ExchangeSection } from './components/ExchangeSection';
import { WorkflowStrip } from './components/WorkflowStrip';
import { OverviewSection } from './components/OverviewSection';
import { FeaturesGallerySection } from './components/FeaturesGallerySection';
import { EcosystemSection } from './components/EcosystemSection';
import { SupportSection } from './components/SupportSection';
import { VersionsSection } from './components/VersionsSection';
import { ContactSection } from './components/ContactSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { ImageLightbox, type LightboxShot } from './components/ImageLightbox';
import { MobileActionBar } from './components/MobileActionBar';
import { TrialModal } from './components/TrialModal';
import { SupportDocModal } from './components/SupportDocModal';

export interface AppProps {
  initialLocale?: Locale;
}

export function App({ initialLocale }: AppProps) {
  const [locale] = useState<Locale>(() => initialLocale || detectLocaleFromPath());
  const [previewMode, setPreviewMode] = useState(false);
  const [content, setContent] = useState<EnjibimContent>(() =>
    getLocaleContent(initialLocale || detectLocaleFromPath()),
  );
  const ui = getUiCopy(locale);

  const [trialOpen, setTrialOpen] = useState(false);
  const [supportOpen, setSupportOpen] = useState(false);
  const [supportResourceId, setSupportResourceId] = useState(
    content.SUPPORT_MODAL.resources[0]?.id || 'enjibim-manual',
  );
  const [selectedNeed, setSelectedNeed] = useState(content.CONTACT.needs[0] || '');
  const [lightboxState, setLightboxState] = useState<{
    items: LightboxShot[] | null;
    pos: number;
  }>({ items: null, pos: 0 });

  useEffect(() => {
    const isPreview =
      typeof window !== 'undefined' &&
      new URLSearchParams(window.location.search).get('cms-preview') === '1';
    setPreviewMode(isPreview);
    if (!isPreview) return;

    window.__CIC_PREVIEW_MODE = true;
    const allowedOrigins = String(import.meta.env.VITE_CMS_PREVIEW_ORIGINS || '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const onMessage = (event: MessageEvent) => {
      if (allowedOrigins.length && !allowedOrigins.includes(event.origin)) return;
      if (event.data?.type === 'cic-preview-content' && event.data?.snapshot) {
        window.__CIC_PREVIEW_CONTENT = event.data.snapshot;
        setContent(getLocaleContent(locale));
      }
    };
    window.addEventListener('message', onMessage);
    window.parent?.postMessage({ type: 'cic-preview-ready' }, '*');
    return () => window.removeEventListener('message', onMessage);
  }, [locale]);

  useEffect(() => {
    setContent(getLocaleContent(locale));
  }, [locale]);

  useEffect(() => startScrollReveal(), []);

  useEffect(() => {
    clearAllFormThanksSessions();
    window.addEventListener('pageshow', clearAllFormThanksSessions);
    return () => window.removeEventListener('pageshow', clearAllFormThanksSessions);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const checkHash = () => {
      if (window.location.hash === '#trialdialog') setTrialOpen(true);
    };
    checkHash();
    window.addEventListener('hashchange', checkHash);
    return () => window.removeEventListener('hashchange', checkHash);
  }, []);

  useEffect(() => {
    if (previewMode || typeof window === 'undefined') return;
    const erpOrigin = String(import.meta.env.VITE_BS3_ERP_ORIGIN || '').trim().replace(/\/+$/, '');
    if (!erpOrigin) return;
    if (document.querySelector('script[data-cic-bs3-loaded="1"]')) return;
    const script = document.createElement('script');
    script.async = true;
    script.src = `${erpOrigin}/bs3-widget.js`;
    script.setAttribute('data-cic-bs3-loaded', '1');
    script.setAttribute('data-site', 'cic-ldp-enjibim');
    script.setAttribute('data-product', 'Phần mềm enjiBIM');
    document.body.appendChild(script);
  }, [previewMode]);

  const handleOpenManual = useCallback((resourceId: string) => {
    setSupportResourceId(resourceId);
    setSupportOpen(true);
  }, []);

  const handleOpenLightbox = useCallback((items: LightboxShot[], index: number) => {
    setLightboxState({ items, pos: index });
  }, []);

  const handleStepLightbox = useCallback((delta: number) => {
    setLightboxState((prev) => {
      if (!prev.items || prev.items.length === 0) return prev;
      return {
        ...prev,
        pos: (prev.pos + delta + prev.items.length) % prev.items.length,
      };
    });
  }, []);

  const handleCloseLightbox = useCallback(() => {
    setLightboxState({ items: null, pos: 0 });
  }, []);

  return (
    <>
      <Navbar
        content={content}
        ui={ui}
        onOpenTrial={() => setTrialOpen(true)}
        previewMode={previewMode}
      />

      <main id="top">
        <HeroSection content={content} onOpenTrial={() => setTrialOpen(true)} />
        <ExchangeSection content={content} />
        <WorkflowStrip content={content} />
        <OverviewSection content={content} ui={ui} onOpenLightbox={handleOpenLightbox} />
        <FeaturesGallerySection content={content} ui={ui} onOpenLightbox={handleOpenLightbox} />
        <EcosystemSection content={content} />
        <SupportSection
          content={content}
          onOpenManual={handleOpenManual}
          onSelectSupportNeed={setSelectedNeed}
        />
        <VersionsSection content={content} />
        <ContactSection
          content={content}
          ui={ui}
          selectedNeed={selectedNeed}
          onChangeNeed={setSelectedNeed}
          previewMode={previewMode}
        />
        <FaqSection content={content} onOpenTrial={() => setTrialOpen(true)} />
      </main>

      <Footer content={content} ui={ui} />

      <button
        type="button"
        className="enji-fab-trial fx-btn fx-shine fx-pulse"
        aria-label={ui.common.floatingTrialLabel}
        title={ui.common.floatingTrialLabel}
        onClick={() => setTrialOpen(true)}
      >
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
          <path d="M10 3v9m0 0-3.5-3.5M10 12l3.5-3.5M4 14.5v1A1.5 1.5 0 0 0 5.5 17h9a1.5 1.5 0 0 0 1.5-1.5v-1" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <MobileActionBar
        ui={ui}
        onOpenTrial={() => setTrialOpen(true)}
        onOpenManual={() => handleOpenManual(content.SUPPORT.manualCard.resourceId)}
      />

      <ImageLightbox
        items={lightboxState.items}
        pos={lightboxState.pos}
        ui={ui}
        onStep={handleStepLightbox}
        onClose={handleCloseLightbox}
      />

      <TrialModal
        open={trialOpen}
        onClose={() => setTrialOpen(false)}
        content={content}
        ui={ui}
        previewMode={previewMode}
      />

      <SupportDocModal
        open={supportOpen}
        initialResourceId={supportResourceId}
        onClose={() => setSupportOpen(false)}
        content={content}
        ui={ui}
        previewMode={previewMode}
      />
    </>
  );
}

export default App;
