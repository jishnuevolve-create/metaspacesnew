# Metaspaces — premium website

React + Vite + TypeScript + Tailwind site for [metaspaces.in](https://metaspaces.in), **prerendered to static
HTML** at the same URLs as the old site and deployable to Hostinger shared hosting. Includes a multi-step
Interior Price Estimator and a PHP enquiry endpoint.

## Quick start

```bash
npm install
npm run dev          # http://localhost:5173 — forms post to a local dev API (.dev-leads/leads.jsonl)
npm test             # estimator pricing-engine tests (vitest)
npm run build        # typecheck → client build → SSR build → prerender 27 pages + sitemap.xml → dist/
npm run preview      # serve dist/ at http://localhost:4173
npm run images       # only when photos in assets-src/ change → public/images/*.webp + manifest
```

Deployment to Hostinger: see **[docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)**.
Making changes with Claude (for the Metaspaces team): see **[docs/HANDOVER.md](docs/HANDOVER.md)**.
Content audit, URL map and what the client must confirm: **[docs/CONTENT-INVENTORY.md](docs/CONTENT-INVENTORY.md)**.

## How it is built

| Concern | Where |
|---|---|
| Routes (every page lazy-loaded) | `src/routes.tsx` |
| Prerender (SSG) + sitemap | `src/entry-server.tsx`, `scripts/prerender.mjs` |
| Page SEO titles/descriptions (copied from the old site) | `src/data/pages.ts` |
| JSON-LD builders | `src/utils/seo.ts`, head tags in `src/components/seo/Seo.tsx` |
| Business facts (phone, address, hours, offer) | `src/config/site.ts` |
| Content (services, projects, FAQs, testimonials, localities) | `src/data/*.ts` |
| **Estimator pricing — edit numbers here only** | `src/config/pricing.ts` |
| Estimator engine (pure, tested) | `src/utils/estimator.ts`, `src/utils/estimator.test.ts` |
| Estimator UI state | `src/hooks/useEstimator.ts`, `src/components/estimator/*` |
| Lead form, validation schema | `src/components/forms/LeadForm.tsx`, `src/services/leadSchema.ts` |
| Lead submission / WhatsApp / analytics | `src/services/{leads,whatsapp,analytics}.ts` |
| Server-side lead handler (Hostinger PHP) | `public/api/lead.php` (+ `config.sample.php`) |
| Design tokens | `src/styles/tokens.css`, `tailwind.config.js` |

### Updating estimator prices

Open `src/config/pricing.ts`. Every rate is a `[min, max]` rupee range at the Essential finish for an apartment.
Change numbers, keep the structure, run `npm test` (the "lands near published ranges" test will flag big
changes — update its bounds if your new rates are intentional), then rebuild. When the rates are Metaspaces'
official figures, set `isSample: false` and the "sample estimate" labels disappear.

### Adding a project

Add photos to `assets-src/`, list them in `scripts/optimize-images.mjs`, run `npm run images`, then add an entry
to `src/data/projects.ts`. A page is generated at `/projects/<slug>.html` and added to the sitemap automatically.

### Analytics events

Pushed to `dataLayer` (GTM) and sent to GA4 / Meta Pixel when configured. Conversions fire only after the server
confirms a submission.

`consultation_submit`, `contact_submit`, `service_enquiry_submit`, `estimate_enquiry_submit`, `estimator_start`,
`estimator_step`, `estimator_complete`, `whatsapp_click`, `phone_click`, `email_click` (each click event carries a
`placement`, e.g. `header`, `mobile-dock`, `floating`). Every lead also stores its form `source`, page, landing page,
referrer and UTM / gclid / fbclid parameters.
