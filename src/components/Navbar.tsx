import { useEffect, useRef, useState } from 'react';
import { resolvePublicAsset, type EnjibimContent } from '../content/cms-runtime';
import type { UiCopy } from '../content/uiCopy';

export interface NavbarProps {
  content: EnjibimContent;
  ui: UiCopy;
  onOpenTrial: () => void;
  previewMode?: boolean;
}

function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = barRef.current;
      if (!el) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      el.style.transform = `scaleX(${ratio})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div aria-hidden="true" className="nav-scroll-progress">
      <div ref={barRef} className="nav-scroll-progress-bar" style={{ transform: 'scaleX(0)' }} />
    </div>
  );
}

function useActiveSection(hrefs: string[]): string {
  const [active, setActive] = useState('');
  const key = hrefs.join('|');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const ids = hrefs.filter((h) => h.startsWith('#')).map((h) => h.slice(1));
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.4;
      let current = '';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (
          el &&
          el.tagName !== 'DIALOG' &&
          el.getBoundingClientRect().height > 0 &&
          el.getBoundingClientRect().top <= line
        ) {
          current = `#${id}`;
        }
      }
      setActive((prev) => (prev === current ? prev : current));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return active;
}

export function Navbar({ content, ui, onOpenTrial, previewMode = false }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const activeHref = useActiveSection(content.NAV.items.map((item) => item.href));

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node | null;
      if (target && headerRef.current && !headerRef.current.contains(target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [menuOpen]);

  return (
    <header ref={headerRef} className="top">
      <div className="wrap nav">
        <a
          href="/"
          onClick={(e) => {
            setMenuOpen(false);
            if (previewMode) {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
        >
          <img
            alt={content.BRAND.product}
            className="logo"
            src={resolvePublicAsset(content.BRAND.logo)}
          />
        </a>

        <nav
          className={`navlinks${menuOpen ? ' open fx-drop' : ''}`}
          id="nav"
          aria-label={ui.common.mainNavAriaLabel}
        >
          {content.NAV.items.map((item) => {
            const isCurrent = activeHref === item.href;
            if (item.id === 'trial') {
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={isCurrent ? 'location' : undefined}
                  data-trial-open=""
                  onClick={(e) => {
                    e.preventDefault();
                    setMenuOpen(false);
                    onOpenTrial();
                  }}
                >
                  {item.label}
                </a>
              );
            }
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isCurrent ? 'location' : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <a className="button desktop-cta fx-btn fx-shine" href={content.NAV.ctaHref}>
          {content.NAV.ctaLabel}
        </a>

        <button
          type="button"
          aria-label={menuOpen ? ui.common.closeMenuLabel : ui.common.openMenuLabel}
          aria-expanded={menuOpen}
          className="menu"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>
      <ScrollProgress />
    </header>
  );
}
