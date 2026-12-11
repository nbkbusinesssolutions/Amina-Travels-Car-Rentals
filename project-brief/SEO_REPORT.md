# Ameena Travels — Technical & Local SEO Report

Date: 2026-12-11

---

## 1. Metadata, Canonical Origin & Crawlability

- **Centralized Helper (`src/lib/seo.ts`)**: Every route emits unique `<title>`, `meta[name="description"]`, Open Graph (`og:site_name`, `og:title`, `og:description`, `og:type`), and Twitter Card metadata.
- **Origin-Safe Canonicals**: `<link rel="canonical">` and `og:url` stay omitted until `VITE_SITE_URL` is configured at build time (`https://<approved-domain>`), preventing localhost or staging URLs from leaking into production tags.
- **Transactional Exclusion**:
  - `/enquiry` emits both `<meta name="robots" content="noindex, nofollow">` and HTTP `X-Robots-Tag: noindex, nofollow`.
  - Unknown `/fleet/<invalid-id>` emits `<meta name="robots" content="noindex, nofollow">` and invalid-vehicle guidance; unknown top-level paths return HTTP `404` in SSR (`node .output/server/index.mjs`).

---

## 2. Dynamic XML Sitemap (`/sitemap.xml`)

Implemented in `src/lib/seo.ts` (`buildSitemapXml`) and served via `src/server.ts` at `GET /sitemap.xml`:
- Emits **44 indexable URLs**:
  - `/` (1)
  - `/fleet` (1)
  - `/services` (1)
  - Six service pages (`/services/self-drive`, `/services/wedding`, `/services/airport-transfers`, `/services/corporate`, `/services/group-travel`, `/services/motorcycles`) (6)
  - All 35 individual vehicle detail pages (`/fleet/<id>`) (35)
- Strictly excludes `/enquiry` and unknown routes.
- Emits `X-Robots-Tag: noindex` automatically when `SITE_URL` / `VITE_SITE_URL` is unset or localhost.

---

## 3. Local Business Structured Data (`AutoRental`)

Homepage `/` emits Schema.org `@type: "AutoRental"` JSON-LD using strictly owner-verified facts from `src/lib/ameena.ts`:
- **Name**: `Ameena Travels`
- **Address**: `#16-2-492, Palton, New Malakpet, Hyderabad, TS 500036, IN`
- **Telephone / WhatsApp**: `+91 93925 54899`
- **Email**: `book@ameenatravels.online`
- **Area Served**: `Hyderabad`
- **Verified omissions**: Zero `priceRange`, `offers`, `aggregateRating`, `review`, or unverified `openingHours`.

---

## 4. Post-Launch Google Search Console & GBP Actions

1. Verify domain ownership in Google Search Console and submit `https://<approved-domain>/sitemap.xml`.
2. Update Google Business Profile website URL, ensure exact NAP consistency (`Ameena Travels`, `#16-2-492, Palton, New Malakpet, Hyderabad 500036`, `+91 93925 54899`), and add only owner-confirmed opening hours directly in GBP.
