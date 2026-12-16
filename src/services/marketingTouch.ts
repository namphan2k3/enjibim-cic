const STORAGE_KEY = 'cic_enjibim_touch';

export interface TouchPayload {
  first: Record<string, string>;
  last: Record<string, string>;
}

function readParams(): Record<string, string> {
  if (typeof window === 'undefined') return {};
  const sp = new URLSearchParams(window.location.search);
  const out: Record<string, string> = {};
  for (const key of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term']) {
    const val = sp.get(key);
    if (val) out[key.replace('utm_', '')] = val.slice(0, 200);
  }
  if (!out.source && document.referrer) {
    try {
      const ref = new URL(document.referrer);
      if (ref.host !== window.location.host) {
        out.source = ref.hostname.replace(/^www\./, '').slice(0, 200);
        out.medium = /google|bing|coccoc|baidu/i.test(ref.hostname) ? 'organic' : 'referral';
      }
    } catch {
      /* noop */
    }
  }
  return out;
}

export function getMarketingTouch(): TouchPayload {
  const current = readParams();
  if (typeof window === 'undefined') return { first: current, last: current };
  try {
    const existing = JSON.parse(window.sessionStorage.getItem(STORAGE_KEY) || 'null');
    const first = existing?.first || current;
    const last = Object.keys(current).length ? current : existing?.last || first;
    const next = { first, last };
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    return next;
  } catch {
    return { first: current, last: current };
  }
}
