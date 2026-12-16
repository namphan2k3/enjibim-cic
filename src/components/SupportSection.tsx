import { Fragment } from 'react';
import { resolvePublicAsset, type EnjibimContent } from '../content/cms-runtime';
import { motionDelay } from '../lib/motion';

export interface SupportSectionProps {
  content: EnjibimContent;
  onOpenManual: (resourceId: string) => void;
  onSelectSupportNeed: (need: string) => void;
}

export function SupportSection({
  content,
  onOpenManual,
  onSelectSupportNeed,
}: SupportSectionProps) {
  const { SUPPORT, BRAND } = content;
  const { manualCard, videoCard, helpBanner } = SUPPORT;
  const bookTitleLines = manualCard.bookTitle.split('\n');

  return (
    <section className="section support support-v20" id="support">
      <div className="wrap">
        <div className="heading" data-motion="up">
          <div className="eyebrow">{SUPPORT.eyebrow}</div>
          <h2>{SUPPORT.title}</h2>
          <p>{SUPPORT.subtitle}</p>
        </div>

        <div className="support-library">
          <article
            className="support-library-card resource fx-lift"
            data-cat="guide"
            data-resource-id={manualCard.resourceId}
            data-motion="up"
            style={motionDelay(0)}
          >
            <div className="support-illustration manual-illustration" aria-hidden="true">
              <div className="support-orbit" />
              <div className="manual-book">
                <div className="manual-spine" />
                <img src={resolvePublicAsset(BRAND.logo)} alt="" loading="lazy" />
                <div className="manual-kicker">{manualCard.bookKicker}</div>
                <div className="manual-cover-title">
                  {bookTitleLines.map((line, i) => (
                    <Fragment key={line}>
                      {i > 0 ? <br /> : null}
                      {line}
                    </Fragment>
                  ))}
                </div>
                <svg className="support-book-lines" viewBox="0 0 250 190" aria-hidden="true" fill="none">
                  <g stroke="#f0a778" strokeWidth="1.2" opacity=".65">
                    <path d="M40 125l100-54 73 42-100 54zM40 125v-48l100-54 73 42v48M140 23v48M113 167v-49M40 77l73 41 100-53M65 63v49m25-63v49m25-62v49m50-48v49m24-35v49" />
                    <path
                      d="M40 100l73 42 100-54M66 139l100-54M91 154l100-54"
                      strokeDasharray="3 3"
                    />
                  </g>
                </svg>
                <div className="manual-cover-bottom">{manualCard.bookFooter}</div>
              </div>
              <div className="manual-tag">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                  <path d="M6 3h8l4 4v14H6zM14 3v5h5M9 13h6M9 17h6" />
                </svg>
                {manualCard.badgeLabel}
              </div>
            </div>

            <div className="support-card-body">
              <div className="support-type">
                <span className="support-type-dot" />
                {manualCard.typeLabel}
              </div>
              <h3>{manualCard.title}</h3>
              <p>{manualCard.description}</p>
              <button
                className="button fx-btn fx-shine"
                type="button"
                onClick={() => onOpenManual(manualCard.resourceId)}
              >
                {manualCard.ctaLabel} <span aria-hidden="true">→</span>
              </button>
            </div>
          </article>

          <article
            className="support-library-card resource support-video-public fx-lift"
            data-cat="video"
            data-motion="up"
            style={motionDelay(110)}
          >
            <div className="support-youtube-slot" aria-label={videoCard.placeholderTitle}>
              {videoCard.youtubeEmbedUrl ? (
                <iframe
                  src={videoCard.youtubeEmbedUrl}
                  title={videoCard.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <div className="youtube-placeholder">
                  <svg className="fx-icon" viewBox="0 0 80 56" aria-hidden="true">
                    <rect x="0" y="0" width="80" height="56" rx="13" fill="#f75e1c" />
                    <path d="M32 15L55 28 32 41Z" fill="white" />
                  </svg>
                  <strong>{videoCard.placeholderTitle}</strong>
                  <span>{videoCard.placeholderNote}</span>
                </div>
              )}
            </div>

            <div className="support-card-body">
              <div className="support-type">
                <span className="support-type-dot" />
                {videoCard.typeLabel}
              </div>
              <h3>{videoCard.title}</h3>
              <p>{videoCard.description}</p>
            </div>
          </article>
        </div>

        <div className="version-shortcut">
          {SUPPORT.shortcuts.map((shortcut) => (
            <a key={shortcut.id} href={shortcut.href}>
              {shortcut.label} →
            </a>
          ))}
        </div>

        <div className="support-help" data-motion="up">
          <div>
            <strong>{helpBanner.title}</strong>
            <p>{helpBanner.description}</p>
          </div>
          <a
            className="button outline fx-btn"
            href="#contact"
            onClick={() => onSelectSupportNeed(helpBanner.presetNeed)}
          >
            {helpBanner.ctaLabel} <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
