/**
 * Base-path helpers. The site normally lives at the domain root ("/"), but a preview
 * build can live in a sub-folder (e.g. GitHub Pages: "/metaspacesnew/"). Set by
 * BASE_PATH at build time (see vite.config.ts).
 */
export const BASE = import.meta.env.BASE_URL || '/';

/** Prefixes a root-relative public file path ("/images/x.webp") with the base path. */
export const asset = (p: string) => BASE + p.replace(/^\//, '');

/** React Router basename ("" at the root, "/metaspacesnew" in a sub-folder). */
export const ROUTER_BASENAME = BASE.replace(/\/$/, '');
