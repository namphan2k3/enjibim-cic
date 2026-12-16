import type { FormEvent, RefObject } from 'react';
import type { EnjibimContent } from '../content/cms-runtime';
import type { UiCopy } from '../content/uiCopy';

export interface ReaderTocEntry {
  id: string;
  title: string;
  page: number;
  topicY: number;
  level?: number;
}

export interface SearchHit {
  page: number;
  originalPage: number;
  count: number;
  before: string;
  match: string;
  after: string;
}

export interface ReaderSidebarProps {
  activeTab: 'toc' | 'search';
  current: number;
  selectedTopic: number;
  tocItems: ReaderTocEntry[];
  chapters: EnjibimContent['READER_CONFIG']['chapters'];
  originalPage: ((n: number) => number) | null;
  query: string;
  searchSummary: string;
  searchHits: SearchHit[];
  queryInputRef: RefObject<HTMLInputElement | null>;
  ui: UiCopy;
  onSelectTab: (tab: 'toc' | 'search') => void;
  onCloseSide: () => void;
  onOpenTopic: (topicIndex: number) => void;
  onChangeQuery: (q: string) => void;
  onSubmitSearch: (e: FormEvent) => void;
  onSelectSearchResult: (page: number) => void;
}

export function ReaderSidebar({
  activeTab,
  current,
  selectedTopic,
  tocItems,
  chapters,
  originalPage,
  query,
  searchSummary,
  searchHits,
  queryInputRef,
  ui,
  onSelectTab,
  onCloseSide,
  onOpenTopic,
  onChangeQuery,
  onSubmitSearch,
  onSelectSearchResult,
}: ReaderSidebarProps) {
  const firstMatchingIndex = tocItems.findIndex((t) => t.page === current);

  return (
    <>
      <button
        type="button"
        className="overlay-shade"
        id="shade"
        aria-label={ui.reader.closeDrawerLabel}
        onClick={onCloseSide}
      />

      <aside className="sidebar" id="sidebar">
        <div className="tabs">
          <button
            id="tabtoc"
            type="button"
            className={activeTab === 'toc' ? 'active' : undefined}
            onClick={() => onSelectTab('toc')}
          >
            {ui.reader.tocTabLabel}
          </button>
          <button
            id="tabsearch"
            type="button"
            className={activeTab === 'search' ? 'active' : undefined}
            onClick={() => onSelectTab('search')}
          >
            {ui.reader.searchTabLabel}
          </button>
          <button
            type="button"
            className="mobile-side-close"
            id="closeside"
            aria-label={ui.common.closeLabel}
            onClick={onCloseSide}
          >
            ×
          </button>
        </div>

        <div className="panel" id="tocpanel" hidden={activeTab !== 'toc'}>
          <h2>{ui.reader.tocHeading}</h2>
          <p className="sub">{ui.reader.tocSub}</p>
          {tocItems.length > 0 ? (
            <div className="toc" id="toc">
              {tocItems.map((item, i) => {
                const isCurrent =
                  selectedTopic >= 0 ? i === selectedTopic : i === firstMatchingIndex;
                const classes = [
                  isCurrent ? 'current' : '',
                  item.level && item.level > 0 ? 'toc-nested' : '',
                ]
                  .filter(Boolean)
                  .join(' ');
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={classes || undefined}
                    onClick={() => onOpenTopic(i)}
                  >
                    <div>{item.title}</div>
                    <span>{originalPage ? originalPage(item.page) : item.page}</span>
                  </button>
                );
              })}
            </div>
          ) : (
            <p className="sub">{ui.reader.tocEmptyNote}</p>
          )}

          {chapters.length > 0 ? (
            <div className="chapter-list">
              <h2>{ui.reader.chaptersHeading}</h2>
              <p>{ui.reader.chaptersSub}</p>
              {chapters.map((ch) => (
                <div key={ch.id}>
                  {ch.title} <span>{ch.page}</span>
                </div>
              ))}
            </div>
          ) : null}
        </div>

        <div className="panel" id="searchpanel" hidden={activeTab !== 'search'}>
          <h2>{ui.reader.searchHeading}</h2>
          <p className="sub">{ui.reader.searchSub}</p>
          <form className="findrow" id="searchform" onSubmit={onSubmitSearch}>
            <input
              ref={queryInputRef}
              id="query"
              type="search"
              placeholder={ui.reader.searchPlaceholder}
              aria-label={ui.reader.searchTabLabel}
              required
              value={query}
              onChange={(e) => onChangeQuery(e.target.value)}
            />
            <button className="primary" type="submit">
              {ui.reader.searchButtonLabel}
            </button>
          </form>
          <div id="summary" className="search-summary" role="status">
            {searchSummary}
          </div>
          <div id="results" className="results">
            {searchHits.map((hit) => (
              <button
                key={hit.page}
                type="button"
                className="result"
                onClick={() => onSelectSearchResult(hit.page)}
              >
                <strong>
                  {ui.reader.pageLabel} {hit.page}
                  {originalPage ? ` · ${ui.reader.originalPageLabel} ${hit.originalPage}` : ''} ·{' '}
                  {hit.count} {ui.reader.resultCountLabel}
                </strong>
                <span className="snippet">
                  {hit.before}
                  <mark>{hit.match}</mark>
                  {hit.after}
                </span>
              </button>
            ))}
          </div>
        </div>
      </aside>
    </>
  );
}
