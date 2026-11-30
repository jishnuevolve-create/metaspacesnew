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

const previewMode = read('VITE_PREVIEW_MODE') === 'true';
const relayEmail = read('VITE_PREVIEW_RELAY_EMAIL');

export const ENV = {
  /** True when enquiries really reach an inbox (server endpoint, or relay on a preview). */
  formsLive: !previewMode || !!relayEmail,
  gtmId: read('VITE_GTM_ID'),
  ga4Id: read('VITE_GA4_ID'),
  metaPixelId: read('VITE_META_PIXEL_ID'),
  leadEndpoint: read('VITE_LEAD_ENDPOINT') ?? asset('/api/lead.php'),
  /**
   * Static preview hosting with no PHP (e.g. GitHub Pages). Without a relay, forms
   * are not sent and the UI says so; with VITE_PREVIEW_RELAY_EMAIL they go via FormSubmit.
   */
  previewMode,
  /**
   * Preview builds only: inbox that receives enquiries through the FormSubmit relay
   * (see services/formRelay.ts). Public by nature — it appears in the site code.
   */
  relayEmail,
  /** Keep a preview copy out of search engines (duplicate of metaspaces.in). */
  noindex: read('VITE_NOINDEX') === 'true',
} as const;
