# Metaspaces — Content Inventory & URL Map

Audit of https://metaspaces.in/ taken on 29 Nov 2026. The live site is the source of truth; all copy, titles,
meta descriptions, FAQs, testimonials, locations and prices in the rebuild come from it unless noted.

## 1. URL map

Every existing URL is kept exactly as it was (static `.html` files are generated at build time), so no
redirects are needed for live pages.

| Existing URL | Status | New layout | Notes |
|---|---|---|---|
| `/` (also `/index.html`) | Retained | Redesigned | `/index.html` → `/` 301 in `.htaccess` (canonical was already `/`) |
| `/about.html` | Retained | Redesigned | |
| `/services.html` | Retained | Redesigned | |
| `/modular-kitchen.html` | Retained | Redesigned | Shared service template |
| `/wardrobes.html` | Retained | Redesigned | Shared service template |
| `/living-room.html` | Retained | Redesigned | Shared service template |
| `/bedroom.html` | Retained | Redesigned | Shared service template |
| `/full-home.html` | Retained | Redesigned | Shared service template |
| `/projects.html` | Retained | Redesigned | Now filterable + links to project pages |
| `/testimonials.html` | Retained | Redesigned | Includes the 3 existing video testimonials |
| `/locations.html` | Retained | Redesigned | Single strong page (no thin per-locality pages) |
| `/faq.html` | Retained | Redesigned | |
| `/contact.html` | Retained | Redesigned | |
| `/consultation.html` | Retained | Redesigned | |
| — | **New** | New | `/interior-price-estimator.html` |
| — | **New** | New | `/projects/<slug>.html` (9 project pages) |
| — | **New** | New | `/privacy-policy.html`, `/terms-and-conditions.html` (old site 404'd on these) |

## 2. SEO elements preserved

* All existing `<title>` and meta descriptions are reused verbatim (see `src/data/pages.ts`).
* H1s preserved, e.g. "Modular kitchen design in Bangalore", "Full home interiors in Bangalore".
* Meta keywords from the homepage (home interiors Bangalore, interior designers in Bangalore, best interior
  designers in Bangalore, modular kitchen Bangalore, 2BHK/3BHK interior design Bangalore, villa interiors…).
* JSON-LD: `HomeAndConstructionBusiness` (same address, phone, email, hours, areaServed, sameAs,
  parentOrganization Seasun Group), `FAQPage`, `BreadcrumbList`, `WebSite`. Added `Service` per service page.
* **Removed** the `aggregateRating` (4.7 / 37) from the business schema: Google treats ratings a business marks up
  about itself as self-serving and not eligible. The visible "rated 4.7★ across 37 Google reviews" line stays on the
  testimonials page with the link to Google.
* All 46 Bangalore localities kept, in the same order, in the locations page, footer and schema `areaServed`.

## 3. Business facts used (verified from the live site)

| Fact | Value |
|---|---|
| Brand | Metaspaces (Metaspaces Interiors), a Seasun Group company |
| Tagline (logo) | Innovative Interior for Inspired Lives |
| Furniture support | Seasun Group / Radian Ergo |
| Phone / WhatsApp | +91 86180 08947 |
| Email | crm@metaspaces.in |
| Studio | Adorno Arcade, Adorno Bhavan Road, TC Palya, Krishnarajapuram, Kithiganur, Bengaluru 560036 |
| Hours | Monday – Sunday, 10:00 AM – 7:00 PM |
| Social | facebook.com/Metaspacesinterior, instagram.com/metaspaces_interiors |
| Published prices | Kitchen Essential ₹1.5L+, Premium ₹2.5L+, Luxe ₹4L+; 2BHK Essential ₹4–6L; 3BHK Premium ₹7–12L; Villa custom; "Full Home Interiors Starting ₹3.99 Lakh*" (limited-period offer) |
| Claims | "Join 500+ happy Bangalore homeowners"; "rated 4.7★ across 37 Google reviews"; projects take 6–10 weeks after sign-off |
| Testimonials | Manu Abraham, Karthika Harindran, Deepa T P (Google reviews) + 3 video testimonials |

## 4. Content the client needs to supply or confirm

These are **not** invented in the build. They are marked with `TODO(client)` in the data files.

1. **Project details** — the old gallery had 9 photos with no names, locations or scope. The rebuild gives each a
   descriptive title based on what the photo shows ("Sage green L-shaped kitchen") and the location "Bangalore".
   Replace with real project names, localities, BHK and scope in `src/data/projects.ts`.
2. **Estimator pricing** — `src/config/pricing.ts` holds *sample* figures calibrated against the ranges published on the
   live site. Every estimate is labelled "indicative sample estimate" until Metaspaces signs off its own rates.
3. **₹3.99 Lakh offer** — confirm whether it is still running and what the asterisk refers to.
4. **Privacy policy / terms** — drafted to match what the site actually does (lead forms, WhatsApp, analytics). Review
   with your legal adviser before launch.
5. **Analytics IDs** — the old 404 page carries GA4 `G-9Q6H0QETRF`. Confirm whether to keep it; set IDs in `.env`.
6. **Video testimonial names** — the three videos have no names on the old site; they are captioned generically.

## 5. Old-site behaviour replaced

* Forms only opened WhatsApp (nothing was stored). The rebuild stores every enquiry server-side
  (`public/api/lead.php` on Hostinger: validation, spam protection, email to `crm@metaspaces.in`, CSV log) and still
  offers WhatsApp as a second channel.
* The 4-slide hero carousel is replaced by a single editorial hero (better LCP); the four slide headlines are reused
  as section headings.
