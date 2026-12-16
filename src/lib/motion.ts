import type { CSSProperties } from 'react';

declare global {
  interface Window {
    __enjiFx?: boolean;
  }
}

export function startScrollReveal(): () => void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return () => {};
  window.__enjiFx = true;

  const root = document.documentElement;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    root.classList.remove('fx-on');
    return () => {};
  }
  if (!('IntersectionObserver' in window)) {
    root.classList.remove('fx-on');
    return () => {};
  }

  root.classList.add('motion-ready');

  const markShown = (el: HTMLElement) => {
    if (!el.hasAttribute('data-shown')) {
      el.setAttribute('data-shown', '');
    }
    if (!el.classList.contains('motion-in')) {
      el.classList.add('motion-in');
      window.setTimeout(() => el.classList.add('motion-done'), 1150);
    }
  };

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        markShown(el);
        io.unobserve(el);
      }
    },
    { threshold: 0.08, rootMargin: '0px 0px -6% 0px' },
  );

  const scan = () => {
    document
      .querySelectorAll<HTMLElement>('[data-motion]:not([data-shown])')
      .forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom >= 0) {
          el.setAttribute('data-shown', '');
          el.classList.add('motion-in', 'motion-done');
        } else {
          io.observe(el);
        }
      });
  };
  scan();

  const contact = document.getElementById('contact');
  let bgObserver: IntersectionObserver | null = null;
  if (contact) {
    bgObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          contact.classList.add('contact-in');
          bgObserver?.disconnect();
        }
      },
      { threshold: 0.08 },
    );
    bgObserver.observe(contact);
  }

  const onFocusIn = (e: FocusEvent) => {
    const target = e.target as HTMLElement | null;
    const el = target?.closest<HTMLElement>('[data-motion]');
    if (el) {
      el.setAttribute('data-shown', '');
      el.classList.add('motion-in', 'motion-done');
      io.unobserve(el);
    }
  };
  document.addEventListener('focusin', onFocusIn);

  let queued = false;
  const mo = new MutationObserver(() => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      scan();
    });
  });
  mo.observe(document.body, { childList: true, subtree: true });

  return () => {
    io.disconnect();
    bgObserver?.disconnect();
    mo.disconnect();
    document.removeEventListener('focusin', onFocusIn);
  };
}

export const motionDelay = (ms: number): CSSProperties =>
  ({ '--motion-delay': `${Math.min(Math.round(ms), 320)}ms` }) as CSSProperties;
