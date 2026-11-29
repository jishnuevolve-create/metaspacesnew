import { StrictMode } from 'react';
import { renderToPipeableStream, renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { HelmetProvider, type HelmetServerState } from 'react-helmet-async';
import { Writable } from 'node:stream';
import { AppRoutes, prerenderRoutes } from './routes';

export { prerenderRoutes };
export { buildEstimatorLabels } from './config/estimatorLabels';

const tree = (url: string, context: { helmet?: HelmetServerState }) => (
  <StrictMode>
    <HelmetProvider context={context}>
      <StaticRouter location={url}>
        <AppRoutes />
      </StaticRouter>
    </HelmetProvider>
  </StrictMode>
);

/**
 * Pass 1 streams the route only to resolve every React.lazy() page chunk.
 * Pass 2 renders the now-resolved tree with renderToString, which produces a
 * plain JS string (React 18's byte stream can corrupt multi-byte characters
 * such as ₹ and – at its internal buffer boundaries).
 */
function warmUp(url: string) {
  return new Promise<void>((resolve, reject) => {
    const stream = renderToPipeableStream(tree(url, {}), {
      onAllReady() {
        stream.pipe(new Writable({ write: (_c, _e, cb) => cb() })).on('finish', () => resolve());
      },
      onError: reject,
    });
  });
}

export async function render(url: string): Promise<{ html: string; head: string }> {
  await warmUp(url);
  const context: { helmet?: HelmetServerState } = {};
  const html = renderToString(tree(url, context));
  if (html.includes('<!--$!-->')) throw new Error(`Suspense fallback rendered for ${url} — a lazy chunk did not resolve`);
  const h = context.helmet!;
  // prioritizeSeoTags moves title/description/canonical/OG/JSON-LD into `priority`.
  const head = [h.title.toString(), h.priority.toString(), h.meta.toString(), h.link.toString(), h.script.toString()].filter(Boolean).join('\n    ');
  return { html, head };
}
