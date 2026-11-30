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
const web3formsKey = read('VITE_WEB3FORMS_KEY');

export const ENV = {
  /** True when enquiries really reach an inbox (server endpoint, or relay on a preview). */
  formsLive: !previewMode || !!web3formsKey,
  gtmId: read('VITE_GTM_ID'),
  ga4Id: read('VITE_GA4_ID'),
  metaPixelId: read('VITE_META_PIXEL_ID'),
  leadEndpoint: read('VITE_LEAD_ENDPOINT') ?? asset('/api/lead.php'),
  /**
   * Static preview hosting with no PHP (e.g. GitHub Pages). Without a relay, forms
   * are not sent and the UI says so; with VITE_WEB3FORMS_KEY they go via Web3Forms.
   */
  previewMode,
  /**
   * Preview builds only: Web3Forms access key that emails enquiries to its inbox
   * (see services/formRelay.ts). Public by design — it can only send to that inbox.
   */
  web3formsKey,
  /** Keep a preview copy out of search engines (duplicate of metaspaces.in). */
  noindex: read('VITE_NOINDEX') === 'true',
} as const;
