/**
 * Enquiry source identification: remembers the first landing page, referrer and
 * UTM / click-id parameters for the session so every lead records where it came from.
 */
const KEY = 'ms_attribution';
const PARAMS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'fbclid'];

export function captureAttribution() {
  if (typeof window === 'undefined') return;
  try {
    if (sessionStorage.getItem(KEY)) return;
    const q = new URLSearchParams(window.location.search);
    const data: Record<string, string> = { landing_page: window.location.pathname };
    if (document.referrer && !document.referrer.startsWith(window.location.origin)) data.referrer = document.referrer.slice(0, 120);
    for (const p of PARAMS) {
      const v = q.get(p);
      if (v) data[p] = v.slice(0, 120);
    }
    sessionStorage.setItem(KEY, JSON.stringify(data));
  } catch {
    /* storage unavailable (private mode) — attribution is best-effort */
  }
}

export function getAttribution(): Record<string, string> | undefined {
  try {
    const raw = sessionStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : undefined;
  } catch {
    return undefined;
  }
}
