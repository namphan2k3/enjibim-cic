import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import { getLocaleContent, resolvePublicAsset, type EnjibimContent } from '../content/cms-runtime';
import { getUiCopy } from '../content/uiCopy';
import { hasManualAccessSession } from '../services/leadService';
import {
  attachPreviewSnapshotListener,
  computePageScrollTop,
  computeReaderScale,
  findClosestVisiblePage,
  loadPdfWithMetadata,
  searchPdfDocument,
  toggleWorkspaceFullscreen,
  type PDFDocumentProxy,
  type PdfOutlineItem,
} from './pdfEngine';
import { ReaderGate } from './ReaderGate';
import { ReaderToolbar } from './ReaderToolbar';
import { ReaderSidebar, type ReaderTocEntry, type SearchHit } from './ReaderSidebar';
import { ReaderStage } from './ReaderStage';
import type { ReaderHotspot } from './TocHotspots';

const ZOOM_STEPS = [0.5, 0.75, 1, 1.25, 1.5, 2, 2.5, 3];
const isMobileViewport = () =>
  typeof window !== 'undefined' && window.matchMedia('(max-width: 720px)').matches;

export function ReaderApp() {
  const [content, setContent] = useState<EnjibimContent>(() => getLocaleContent('vi'));
  const ui = getUiCopy('vi');
  const cfg = content.READER_CONFIG;

  const [previewMode, setPreviewMode] = useState(false);
  const [allowed, setAllowed] = useState(false);
  const [doc, setDoc] = useState<PDFDocumentProxy | null>(null);
  const [docReady, setDocReady] = useState(false);
  const [current, setCurrent] = useState(1);
  const [total, setTotal] = useState(cfg.pageCount);
  const [fileSizeLabel, setFileSizeLabel] = useState('');
  const [pdfOutline, setPdfOutline] = useState<PdfOutlineItem[]>([]);
  const [baseSize, setBaseSize] = useState({ width: 595, height: 842 });
  const [scaleChoice, setScaleChoice] = useState('fit');
  const [actualScale, setActualScale] = useState(1);
  const [sideOpen, setSideOpen] = useState(() => !isMobileViewport());
  const [activeTab, setActiveTab] = useState<'toc' | 'search'>('toc');
  const [selectedTopic, setSelectedTopic] = useState(-1);
  const [loadingText, setLoadingText] = useState(ui.reader.loadingStatus);
  const [footStatus, setFootStatus] = useState(ui.reader.loadingStatus);
  const [noticePage, setNoticePage] = useState<number | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [query, setQuery] = useState('');
  const [searchSummary, setSearchSummary] = useState(
    `${ui.reader.searchInitialPrefix} ${cfg.pageCount} ${ui.reader.searchInitialSuffix}`,
  );
  const [searchHits, setSearchHits] = useState<SearchHit[]>([]);

  const workspaceRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLElement>(null);
  const queryInputRef = useRef<HTMLInputElement>(null);
  const pageElsRef = useRef<Map<number, HTMLElement>>(new Map());
  const programmaticScrollUntilRef = useRef(0);
  const hasSearchedRef = useRef(false);
  const searchSeqRef = useRef(0);
  const textCacheRef = useRef<Map<number, string>>(new Map());
  const currentRef = useRef(1);
  const totalRef = useRef(cfg.pageCount);
  const baseSizeRef = useRef({ width: 595, height: 842 });
  const scaleChoiceRef = useRef('fit');
  const actualScaleRef = useRef(1);
  const docRef = useRef<PDFDocumentProxy | null>(null);

  currentRef.current = current;
  totalRef.current = total;
  baseSizeRef.current = baseSize;
  scaleChoiceRef.current = scaleChoice;
  actualScaleRef.current = actualScale;
  docRef.current = doc;

  const isConfiguredSample = docReady && doc !== null && doc.numPages === cfg.pageCount;
  const effectiveTocItems: ReaderTocEntry[] =
    isConfiguredSample && cfg.tocItems.length > 0 ? cfg.tocItems : pdfOutline;
  const effectiveChapters = isConfiguredSample ? cfg.chapters : [];
  const effectiveHotspots = isConfiguredSample ? cfg.hotspots : [];
  const effectiveOffset = isConfiguredSample ? cfg.originalPageOffset : 0;

  const originalPageFn =
    effectiveOffset > 0
      ? (n: number) => (n === 1 ? 1 : n + effectiveOffset)
      : null;

  const registerPageEl = useCallback((pageNum: number, el: HTMLElement | null) => {
    if (el) pageElsRef.current.set(pageNum, el);
    else pageElsRef.current.delete(pageNum);
  }, []);

  const recomputeScale = useCallback((choiceOverride?: string) => {
    const stage = stageRef.current;
    if (!stage) return actualScaleRef.current;
    const next = computeReaderScale({
      baseWidth: baseSizeRef.current.width,
      baseHeight: baseSizeRef.current.height,
      stage,
      choice: choiceOverride ?? scaleChoiceRef.current,
      isMobile: isMobileViewport(),
    });
    actualScaleRef.current = next;
    setActualScale(next);
    return next;
  }, []);

  const scrollToPage = useCallback(
    (
      pageNum: number,
      options?: { topicOffset?: number; topicIndex?: number; smooth?: boolean; scaleOverride?: number },
    ) => {
      const clamped = Math.max(1, Math.min(totalRef.current, Math.round(Number(pageNum) || 1)));
      setCurrent(clamped);
      currentRef.current = clamped;
      if (options?.topicIndex !== undefined) setSelectedTopic(options.topicIndex);
      setNoticePage(null);

      const stage = stageRef.current;
      const pageEl = pageElsRef.current.get(clamped);
      if (!stage || !pageEl) return;

      const scaleForOffset = options?.scaleOverride ?? actualScaleRef.current;
      const targetTop = computePageScrollTop(stage, pageEl, scaleForOffset, options?.topicOffset);

      programmaticScrollUntilRef.current = Date.now() + 650;
      stage.scrollTo({
        top: targetTop,
        left: 0,
        behavior: options?.smooth ? 'smooth' : 'auto',
      });
    },
    [],
  );

  useEffect(() => {
    const isPreview =
      typeof window !== 'undefined' &&
      new URLSearchParams(window.location.search).get('cms-preview') === '1' &&
      window.self !== window.top;
    setPreviewMode(isPreview);
    setAllowed(isPreview || hasManualAccessSession());
    if (!isPreview) return;
    return attachPreviewSnapshotListener(() => setContent(getLocaleContent('vi')));
  }, []);

  useEffect(() => {
    if (!allowed) return;
    let cancelled = false;
    textCacheRef.current.clear();

    loadPdfWithMetadata(cfg.pdfUrl, (loaded, totalBytes) => {
      if (cancelled) return;
      const pct = totalBytes ? ` · ${Math.min(100, Math.round((loaded / totalBytes) * 100))}%` : '';
      setFootStatus(`${ui.reader.loadingDataLabel}${pct}`);
    })
      .then((res) => {
        if (cancelled) return;
        baseSizeRef.current = res.baseSize;
        setBaseSize(res.baseSize);
        setDoc(res.doc);
        docRef.current = res.doc;
        setTotal(res.pageCount);
        totalRef.current = res.pageCount;
        setFileSizeLabel(res.fileSizeLabel);
        setPdfOutline(res.outline);
        if (!hasSearchedRef.current) {
          setSearchSummary(
            `${ui.reader.searchInitialPrefix} ${res.pageCount} ${ui.reader.searchInitialSuffix}`,
          );
        }
        recomputeScale(scaleChoiceRef.current);
        setDocReady(true);
      })
      .catch(() => {
        if (cancelled) return;
        setLoadingText(ui.reader.loadErrorStatus);
        setFootStatus(ui.reader.initErrorFooter);
      });

    return () => {
      cancelled = true;
    };
  }, [
    allowed,
    cfg.pdfUrl,
    recomputeScale,
    ui.reader.initErrorFooter,
    ui.reader.loadErrorStatus,
    ui.reader.loadingDataLabel,
    ui.reader.searchInitialPrefix,
    ui.reader.searchInitialSuffix,
  ]);

  useEffect(() => {
    if (!docReady) return;
    const stage = stageRef.current;
    if (!stage) return;

    let frame = 0;
    const syncActivePage = () => {
      frame = 0;
      if (Date.now() < programmaticScrollUntilRef.current) return;
      const bestPage = findClosestVisiblePage(stage, pageElsRef.current, currentRef.current);
      if (bestPage !== currentRef.current) {
        currentRef.current = bestPage;
        setCurrent(bestPage);
        setSelectedTopic(effectiveTocItems.findIndex((item) => item.page === bestPage));
      }
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(syncActivePage);
    };

    stage.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      stage.removeEventListener('scroll', onScroll);
    };
  }, [effectiveTocItems, docReady]);

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
      if (!docRef.current) return;
      const anchorPage = currentRef.current;
      recomputeScale();
      window.requestAnimationFrame(() => scrollToPage(anchorPage, { smooth: false }));
    };

    let resizeTimer: number | undefined;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        if (docRef.current && (scaleChoiceRef.current === 'fit' || scaleChoiceRef.current === 'page')) {
          const anchorPage = currentRef.current;
          recomputeScale();
          window.requestAnimationFrame(() => scrollToPage(anchorPage, { smooth: false }));
        }
      }, 160);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      const activeTag = document.activeElement?.tagName;
      if (activeTag && ['INPUT', 'TEXTAREA', 'SELECT'].includes(activeTag)) return;
      if (e.key === 'ArrowLeft' && docRef.current) scrollToPage(currentRef.current - 1);
      else if (e.key === 'ArrowRight' && docRef.current) scrollToPage(currentRef.current + 1);
      else if (e.key === 'Escape' && document.body.classList.contains('immersive')) {
        document.body.classList.remove('immersive');
        setIsFullscreen(false);
      }
    };

    document.addEventListener('fullscreenchange', onFullscreenChange);
    window.addEventListener('resize', onResize);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('fullscreenchange', onFullscreenChange);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('keydown', onKeyDown);
      window.clearTimeout(resizeTimer);
    };
  }, [recomputeScale, scrollToPage]);

  const handleToggleSide = () => {
    const next = !sideOpen;
    setSideOpen(next);
    if (next) setActiveTab('toc');
    if (doc && scaleChoice === 'fit') {
      const anchorPage = currentRef.current;
      window.requestAnimationFrame(() => {
        recomputeScale();
        window.requestAnimationFrame(() => scrollToPage(anchorPage, { smooth: false }));
      });
    }
  };

  const handleOpenFind = () => {
    setSideOpen(true);
    setActiveTab('search');
    window.setTimeout(() => queryInputRef.current?.focus(), 20);
  };

  const handleOpenTopic = (topicIndex: number) => {
    const item = effectiveTocItems[topicIndex];
    if (!item || !doc) return;
    if (isMobileViewport()) setSideOpen(false);
    scrollToPage(item.page, { topicOffset: item.topicY, topicIndex, smooth: false });
  };

  const handleSelectHotspot = (hs: ReaderHotspot) => {
    if (hs.targetTopicIndex >= 0) {
      setActiveTab('toc');
      handleOpenTopic(hs.targetTopicIndex);
    } else {
      setNoticePage(hs.page);
    }
  };

  const handleChangeScale = (nextChoice: string) => {
    const anchorPage = currentRef.current;
    setScaleChoice(nextChoice);
    scaleChoiceRef.current = nextChoice;
    if (!doc) return;
    const nextScale = recomputeScale(nextChoice);
    window.requestAnimationFrame(() =>
      scrollToPage(anchorPage, { smooth: false, scaleOverride: nextScale }),
    );
  };

  const handleStepZoom = (dir: 1 | -1) => {
    const nextVal =
      dir > 0
        ? ZOOM_STEPS.find((v) => v > actualScale + 0.001) ?? 3
        : [...ZOOM_STEPS].reverse().find((v) => v < actualScale - 0.001) ?? 0.5;
    handleChangeScale(String(nextVal));
  };

  const handleToggleFullscreen = async () => {
    const next = await toggleWorkspaceFullscreen(workspaceRef.current);
    if (next !== null) setIsFullscreen(next);
  };

  const handleSearch = async (e: FormEvent) => {
    e.preventDefault();
    if (!doc) return;
    const term = query.toLocaleLowerCase().replace(/\s+/g, ' ').trim();
    if (!term) return;
    hasSearchedRef.current = true;
    const token = ++searchSeqRef.current;
    await searchPdfDocument({
      doc,
      term,
      cache: textCacheRef.current,
      originalPage: originalPageFn ?? ((n) => n),
      ui,
      isCancelled: () => token !== searchSeqRef.current,
      onProgress: (summary, hits) => {
        setSearchSummary(summary);
        setSearchHits(hits);
      },
    });
  };

  const liveSubtitle = docReady
    ? `${total} ${ui.reader.pagesUnit}${fileSizeLabel ? ` · ${fileSizeLabel}` : ''}`
    : cfg.subtitle;

  const footerLeftText = docReady
    ? `${ui.reader.pageLabel} ${current} / ${total}${
        originalPageFn ? ` · ${ui.reader.originalPageLabel} ${originalPageFn(current)}` : ''
      } · ${Math.round(actualScale * 100)}%`
    : footStatus;

  return (
    <div className="reader-shell">
      <header>
        <a className="reader-brand-link" href={previewMode ? '/?cms-preview=1' : '/'}>
          <img id="readerlogo" src={resolvePublicAsset(content.BRAND.logo)} alt={content.BRAND.product} />
        </a>
        <div className="headtitle">
          <h1>{cfg.title}</h1>
          <small>{liveSubtitle}</small>
        </div>
        <a className="btn" href="/#support">
          {cfg.backLabel}
        </a>
      </header>
      {isConfiguredSample && cfg.note.trim() ? <div className="note">{cfg.note}</div> : null}

      {!allowed ? (
        <ReaderGate title={cfg.gateTitle} message={cfg.gateMessage} ctaLabel={cfg.gateCtaLabel} />
      ) : (
        <main
          ref={workspaceRef}
          id="workspace"
          className={`workspace${sideOpen ? '' : ' sidebar-closed'}`}
        >
          <ReaderToolbar
            sideOpen={sideOpen}
            current={current}
            total={total}
            scaleChoice={scaleChoice}
            isFullscreen={isFullscreen}
            ui={ui}
            onToggleSide={handleToggleSide}
            onOpenFind={handleOpenFind}
            onGoPage={(p) => doc && scrollToPage(p)}
            onChangeScale={handleChangeScale}
            onStepZoom={handleStepZoom}
            onToggleFullscreen={() => void handleToggleFullscreen()}
          />
          <div className="workbody">
            <ReaderSidebar
              activeTab={activeTab}
              current={current}
              selectedTopic={selectedTopic}
              tocItems={effectiveTocItems}
              chapters={effectiveChapters}
              originalPage={originalPageFn}
              query={query}
              searchSummary={searchSummary}
              searchHits={searchHits}
              queryInputRef={queryInputRef}
              ui={ui}
              onSelectTab={(t) => {
                setActiveTab(t);
                if (t === 'search') window.setTimeout(() => queryInputRef.current?.focus(), 20);
              }}
              onCloseSide={() => setSideOpen(false)}
              onOpenTopic={handleOpenTopic}
              onChangeQuery={setQuery}
              onSubmitSearch={(e) => void handleSearch(e)}
              onSelectSearchResult={(p) => {
                if (isMobileViewport()) setSideOpen(false);
                if (doc) scrollToPage(p);
              }}
            />
            <ReaderStage
              stageRef={stageRef}
              doc={doc}
              docReady={docReady}
              loadingText={loadingText}
              total={total}
              baseWidth={baseSize.width}
              baseHeight={baseSize.height}
              scale={actualScale}
              originalPage={originalPageFn}
              noticePage={noticePage}
              hotspots={effectiveHotspots}
              ui={ui}
              registerPageEl={registerPageEl}
              onSelectHotspot={handleSelectHotspot}
              onDismissNotice={() => setNoticePage(null)}
            />
          </div>
          <div className="footerbar">
            <span id="pageinfo" role="status">
              {footerLeftText}
            </span>
            <span>{previewMode ? ui.thankYou.previewBannerNote : ui.reader.footerRightLabel}</span>
          </div>
        </main>
      )}
    </div>
  );
}
