/**
 * Public, build-time configuration. Only non-secret IDs belong here — anything
 * prefixed VITE_ is shipped to the browser. Secrets (SMTP, webhooks) live in
 * public/api/config.php on the server and never reach the frontend.
 */
const read = (key: string) => {
  const v = (import.meta.env as Record<string, string | undefined>)[key];
  return v && v.trim() ? v.trim() : undefined;
};

export const ENV = {
  gtmId: read('VITE_GTM_ID'),
  ga4Id: read('VITE_GA4_ID'),
  metaPixelId: read('VITE_META_PIXEL_ID'),
  leadEndpoint: read('VITE_LEAD_ENDPOINT') ?? '/api/lead.php',
} as const;
