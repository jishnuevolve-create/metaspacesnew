/**
 * Public, build-time configuration. Only non-secret IDs belong here — anything
 * prefixed VITE_ is shipped to the browser. Secrets (SMTP, webhooks) live in
 * public/api/config.php on the server and never reach the frontend.
 */
import { asset } from '../utils/paths';

const read = (key: string) => {
  const v = (import.meta.env as Record<string, string | undefined>)[key];
  return v && v.trim() ? v.trim() : undefined;
};

export const ENV = {
  gtmId: read('VITE_GTM_ID'),
  ga4Id: read('VITE_GA4_ID'),
  metaPixelId: read('VITE_META_PIXEL_ID'),
  leadEndpoint: read('VITE_LEAD_ENDPOINT') ?? asset('/api/lead.php'),
  /**
   * Static preview hosting with no PHP (e.g. GitHub Pages). Forms are NOT sent;
   * the UI says so plainly, and the estimator still opens so it can be reviewed.
   */
  previewMode: read('VITE_PREVIEW_MODE') === 'true',
  /** Keep a preview copy out of search engines (duplicate of metaspaces.in). */
  noindex: read('VITE_NOINDEX') === 'true',
} as const;
