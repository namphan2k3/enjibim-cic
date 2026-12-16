import defaultsVi from './defaults.vi.json';
import published from './published.json';
import type { Locale } from './uiCopy';

export type EnjibimContent = typeof defaultsVi.content;

export interface EnjibimSnapshot {
  schemaVersion: number;
  template: string;
  version?: number | null;
  approval?: string;
  locales?: Partial<Record<Locale, EnjibimContent>>;
  content?: EnjibimContent;
}

declare global {
  interface Window {
    __CIC_PREVIEW_CONTENT?: {
      schemaVersion: number;
      template: string;
      content?: EnjibimContent;
      locales?: Partial<Record<Locale, EnjibimContent>>;
    };
    __CIC_PREVIEW_MODE?: boolean;
  }
}

export function detectLocaleFromPath(pathname?: string): Locale {
  const pathStr = pathname ?? (typeof window !== 'undefined' ? window.location.pathname : '/');
  void pathStr;
  return 'vi';
}

export function localeBasePath(locale: Locale): string {
  void locale;
  return '/';
}

export function resolvePublicAsset(url: string): string {
  if (!url || !url.startsWith('/') || url.startsWith('//')) return url;
  const rawBase =
    typeof import.meta !== 'undefined' &&
    import.meta.env &&
    typeof import.meta.env.BASE_URL === 'string'
      ? import.meta.env.BASE_URL
      : '/';
  const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;
  return `${base}${url.replace(/^\/+/, '')}`;
}

const DEFAULTS_BY_LOCALE: Record<Locale, EnjibimContent> = {
  vi: defaultsVi.content,
};

export function getLocaleContent(locale: Locale = 'vi'): EnjibimContent {
  if (typeof window !== 'undefined' && window.__CIC_PREVIEW_CONTENT) {
    const preview = window.__CIC_PREVIEW_CONTENT;
    if (preview.locales?.[locale]) return preview.locales[locale] as EnjibimContent;
    if (preview.content) return preview.content;
  }
  const snap = published as unknown as EnjibimSnapshot;
  if (snap?.locales?.[locale]) return snap.locales[locale] as EnjibimContent;
  if (snap?.content) return snap.content;
  return DEFAULTS_BY_LOCALE[locale] || defaultsVi.content;
}
