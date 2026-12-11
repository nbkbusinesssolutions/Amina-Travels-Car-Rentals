# Ameena Travels — Live Netlify Performance & Production Verification Report

Audit Date: 2026-12-11
Audited URL: `https://vocal-crisp-73f6a5.netlify.app`

---

## 1. Measurement Methodology & Tooling Honesty

- **Live Telemetry Collected**: Automated HTTP/asset probes across `47` routes and `11` `.webp` image endpoints, plus Chromium webview console, network, and bounding-box inspection across `9` viewports (`320px–1920px`).
- **Lighthouse Caveat**: `lighthouse` CLI is not installed on this Windows host (`Get-Command lighthouse` returned empty), and `webview_browser` blocks `page.evaluate()` PerformanceObserver queries. Accordingly, **no synthetic Lighthouse 0–100 score or exact lab LCP/INP/CLS number is fabricated or claimed**. Targets (`LCP <= 2.5s`, `INP <= 200ms`, `CLS <= 0.1`) remain engineering targets to verify once Lighthouse CLI / PageSpeed Insights runs post-fix.

---

## 2. Measured Production Findings

### A. HTML, JS, CSS & Font Delivery
- **Direct route HTTP responses**: `47 / 47` tested URLs (`/`, `/fleet`, `35` `/fleet/<id>` pages, `/services`, `6` `/services/*`, `/enquiry`, `/robots.txt`, `/sitemap.xml`) returned `HTTP 200` (`sitemap.xml` via SPA fallback, ~294 ms observed fetch).
- **Fonts**: Google Fonts CSS + `UcCo3FwrK3iLTcviYwY.woff2` loaded with `HTTP 200` (`0` failed requests).
- **Hydration overhead / defect**: Every route currently logs `Minified React error #418` (`assets/index-CQMSTEIc.js:9`) alongside duplicated `<title>`, `<meta>`, and JSON-LD blocks in `<head>`, forcing extra client reconciliation work during initial hydration.

### B. Image Payloads & Cache Headers
- All `11` `.webp` assets returned `HTTP 200`, `content-type: image/webp`, `1920 × 1200` native pixels:
  - Smallest: `hyundai-i20-polar-white.webp` (`210,552` bytes)
  - Largest: `toyota-fortuner-white.webp` (`314,214` bytes)
  - Combined `10` unique vehicle photos: `~2.68 MB` (`~2.93 MB` including duplicate `service-selfdrive.webp`).
- **Over-sized thumbnail/card delivery**: Delivering full `1920 × 1200` (`~250–314 kB`) masters into `395×202` desktop grid cards and `84×48` `/enquiry` thumbnails causes noticeable async decode lag (`blank cream well flash`) during fast scroll.
- **Image Cache-Control**: Netlify serves `/images/*.webp` with `cache-control: public,max-age=0,must-revalidate` (default Netlify static revalidation via `ETag`), whereas `/assets/*` carries `max-age=31536000, immutable`. Adding a versioned/long-lived cache rule for `/images/*` (or hashed imports) will reduce repeat-visit 304 round-trips.

### C. Security Headers & Static Routing Tradeoffs
- Netlify `_headers` actively delivers `Strict-Transport-Security`, `X-Frame-Options: SAMEORIGIN`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, and `Permissions-Policy`.
- **Missing on live Drop site**: `Content-Security-Policy` header and HTTP `X-Robots-Tag: noindex, nofollow` on `/enquiry` (only `<meta name="robots">` is present on `/enquiry`), plus dynamic `/sitemap.xml` returns `404` HTML instead of XML.

---

## 3. Priority Performance & Production Recommendations

1. **Fix React Hydration `#418` & `<head>` Duplication (P0 Technical)**: Resolve the `build-netlify-drop.mjs` / TanStack Start prerender shell hydration mismatch or deploy via Netlify SSR (`netlify.toml` + `NITRO_PRESET=netlify`) so SSR HTML hydrates cleanly with `0` console errors and single `<head>` tags.
2. **Generate Static `sitemap.xml` for Drop Deployments or Use SSR (P0 SEO)**: Emit `sitemap.xml` into `netlify-drop/` (with verified `VITE_SITE_URL`) so `/sitemap.xml` stops serving the 404 SPA shell.
3. **Add `srcset` / `800×500` Card Derivatives & Eager First-Row Loading (P1 Visual & LCP)**: Serve `~60–90 kB` `800×500` WebPs for `/fleet` cards while keeping `1920×1200` for `/fleet/$vehicleId`, and set `priority` (`loading="eager"`) on the homepage `Self-Drive` tile and top row of featured/catalogue grids to eliminate blank decode flashes.
4. **Add `Content-Security-Policy` to `public/_headers` (P1 Security)** so static Netlify Drop deployments enforce the same CSP protection as `src/server.ts`.
