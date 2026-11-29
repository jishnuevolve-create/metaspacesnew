/**
 * Static prerendering (SSG). Renders every route to its own .html file at the
 * SAME URL the old site used (about.html, modular-kitchen.html, …) so search
 * engines get complete HTML, existing rankings carry over and Hostinger can
 * serve plain files. Also writes sitemap.xml and 404.html.
 */
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');
const SSR = path.join(ROOT, 'dist-ssr');
const SITE_URL = (process.env.VITE_SITE_URL || 'https://metaspaces.in').replace(/\/$/, '');

/** Route → page source file, for <link rel="modulepreload"> of the right chunk. */
function pageSourceFor(route) {
  const map = {
    '/': 'HomePage', '/about.html': 'AboutPage', '/services.html': 'ServicesPage', '/projects.html': 'ProjectsPage',
    '/testimonials.html': 'TestimonialsPage', '/locations.html': 'LocationsPage', '/interior-price-estimator.html': 'EstimatorPage',
    '/faq.html': 'FaqPage', '/contact.html': 'ContactPage', '/consultation.html': 'ConsultationPage',
    '/privacy-policy.html': 'LegalPage', '/terms-and-conditions.html': 'LegalPage', '/404.html': 'NotFoundPage',
  };
  if (map[route]) return `src/pages/${map[route]}.tsx`;
  if (route.startsWith('/projects/')) return 'src/pages/ProjectPage.tsx';
  return 'src/pages/ServicePage.tsx';
}

function collectImports(manifest, key, seen = new Set()) {
  const entry = manifest[key];
  if (!entry || seen.has(key)) return seen;
  seen.add(key);
  for (const imp of entry.imports || []) collectImports(manifest, imp, seen);
  return seen;
}

const outFile = (route) => (route === '/' ? 'index.html' : route.replace(/^\//, ''));

async function main() {
  const template = await readFile(path.join(DIST, 'index.html'), 'utf8');
  const manifest = JSON.parse(await readFile(path.join(DIST, '.vite', 'manifest.json'), 'utf8'));
  const { render, prerenderRoutes, buildEstimatorLabels, buildInfo } = await import(pathToFileURL(path.join(SSR, 'entry-server.js')).href);
  const BASE = buildInfo.base; // "/" or e.g. "/metaspacesnew/"
  const routes = prerenderRoutes();
  const entryKey = 'index.html';
  const alreadyLoaded = collectImports(manifest, entryKey);

  const all = [...routes.map((r) => r.path), '/404.html'];
  for (const route of all) {
    const { html, head } = await render(route === '/404.html' ? '/__not-found__' : route);
    const pageKey = pageSourceFor(route);
    const preload = [...collectImports(manifest, pageKey)]
      .filter((k) => !alreadyLoaded.has(k) && manifest[k]?.file)
      .map((k) => `<link rel="modulepreload" crossorigin href="${BASE}${manifest[k].file}">`)
      .join('\n    ');
    const css = [...collectImports(manifest, pageKey)]
      .flatMap((k) => manifest[k]?.css || [])
      .filter((c) => !template.includes(c))
      .map((c) => `<link rel="stylesheet" crossorigin href="${BASE}${c}">`)
      .join('\n    ');
    const page = template
      .replace('<!--app-head-->', [head, preload, css].filter(Boolean).join('\n    '))
      .replace('<!--app-html-->', html);
    const file = path.join(DIST, outFile(route));
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, page);
    console.log('  prerendered', route.padEnd(48), '→', outFile(route));
  }

  const today = new Date().toISOString().slice(0, 10);
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map((r) => `  <url><loc>${SITE_URL}${r.path}</loc><lastmod>${today}</lastmod><changefreq>${r.changefreq}</changefreq><priority>${r.priority.toFixed(1)}</priority></url>`)
  .join('\n')}
</urlset>
`;
  await writeFile(path.join(DIST, 'sitemap.xml'), sitemap);
  if (buildInfo.noindex) {
    // Preview copy: keep it out of search engines so it never competes with metaspaces.in.
    await writeFile(path.join(DIST, 'robots.txt'), 'User-agent: *\nDisallow: /\n');
    await rm(path.join(DIST, 'sitemap.xml'), { force: true });
  }
  // GitHub Pages: serve files as-is (no Jekyll processing).
  await writeFile(path.join(DIST, '.nojekyll'), '');
  await mkdir(path.join(DIST, 'api'), { recursive: true });
  await writeFile(path.join(DIST, 'api', 'estimator-labels.json'), JSON.stringify(buildEstimatorLabels(), null, 2));
  await rm(SSR, { recursive: true, force: true });
  await rm(path.join(DIST, '.vite'), { recursive: true, force: true });
  console.log(`\n✓ ${all.length} pages prerendered, sitemap.xml written (${routes.length} URLs).`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
