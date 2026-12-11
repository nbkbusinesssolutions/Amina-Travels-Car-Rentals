# Ameena Travels — Live Netlify Website Audit (`vocal-crisp-73f6a5.netlify.app`)

Audit Date: 2026-12-11
Audited Origin: `https://vocal-crisp-73f6a5.netlify.app`
Audit Scope: Read-only independent inspection of the live Netlify Drop deployment (`0` source edits, `0` redeployments, `0` real WhatsApp/telephone actions).

---

## 1. Executive Summary

The live website at `https://vocal-crisp-73f6a5.netlify.app` loads cleanly across all **47 tested URLs** (`HTTP 200`, `0` broken images, `0` pricing leaks, `0px` horizontal overflow across **9 viewports** from `320×800` to `1920×1080`) and successfully showcases the first **10 unique `1920×1200` WebP car studio photos** across Self-Drive, `Toyota Fortuner` wedding listings, and `Airport Innova`.

However, the live deployment has **critical production and completeness defects** that block final release acceptance:
1. **Critical — Minified React Hydration Error `#418` + Duplicated `<head>` Tags (Every Route)**: Console throws `Minified React error #418` on initial load, accompanied by duplicated `<title>`, `<meta name="description">`, Open Graph/Twitter tags, and `2×` identical `AutoRental` JSON-LD scripts in `<head>`. *(Root cause: static Drop build prerender/shell hydration mismatch.)*
2. **Critical — Missing `/sitemap.xml` & Canonical URLs**: `/sitemap.xml` falls through Netlify Drop's `_redirects` SPA shell and renders the React `404 · Page not found` UI instead of XML; `<link rel="canonical">` and `og:url` are absent (`VITE_SITE_URL` unset).
3. **Critical — `22` of `35` Vehicles + Hero + Brand Logo + `5/6` Services Missing Real Photography**: All luxury wedding sedans (`BMW`, `Audi`, `Jaguar XF`, `Jaguar XJL`, `Range Rover Evoque`, `Fortuner Legender`), all buses/coaches, all 8 motorcycles, the homepage hero, wedding hero, and brand logo render `"photo pending"` vector placeholders.
4. **Significant — Lazy-Load Blank Box Flash & Tight MPV/SUV Bottom Cropping**: Fast scrolling reveals temporary empty card wells during async WebP decode, and `object-fit: cover` inside `16:9` `/fleet` wells clips the bottom tire shadow/tread on tall vehicles (`Toyota Innova`, `Toyota Fortuner`).
5. **Significant — Missing `Content-Security-Policy` Header**: Netlify static hosting serves `HSTS`, `X-Frame-Options`, `nosniff`, `Referrer-Policy`, and `Permissions-Policy`, but omits `Content-Security-Policy` (which previously lived in SSR `src/server.ts`).

---

## 2. Live Browser, Route & Viewport Verification

- **Viewports Tested (`0` Overflowing Elements on `/`, `/fleet`, `/enquiry`)**:
  - `1920×1080`, `1440×900`, `1280×800`, `1024×768`, `768×1024`, `430×932`, `390×844`, `360×800`, `320×800`.
- **Routes Audited (`47/47` HTTP `200`, `0` Pricing/Tariff Leaks)**:
  - `/`, `/fleet` (`35` listings, `9` initial, `13` cards with `<img>`, `22` pending), `/services`, all `6` `/services/*` routes, `/enquiry` (`robots="noindex, nofollow"`, Step 1 validation -> Step 2 Review verified), all `35` `/fleet/<vehicleId>` routes, `/robots.txt`, and `/sitemap.xml` (SPA 404 fallback).
- **Network Hygiene**:
  - `0` failed image/CSS/JS/font requests (`Inter` `.woff2` HTTP `200`).
  - `1` Netlify preview HUD script aborted during route navigation (`/.netlify/scripts/hud?variant=public` `net::ERR_ABORTED`, status `0`).
  - Mobile preview note: Netlify's floating `"Powered by Netlify"` preview pill overlaps the bottom-right `"Request a quote"` CTA at `390×844` on non-custom-domain free previews.

---

## 3. Creative & Editorial Critique (vs. `DESIGN.md` & Six References)

| Area | Assessment | Specific Root Cause / Evidence |
|---|---|---|
| Typography & Hierarchy | **Strong (8.5/10)** | `Inter` optical sizing loads crisply (`40–65px` headlines, `19–24px` cards, `-0.045em` display tracking). Minor copy polish defect found on `/services/airport-transfers`: extra space before punctuation (`"quotation ."` and `"airport transfers ?"`). |
| Homepage Hero & First Viewport | **Incomplete / Mixed (6.5/10)** | Headline, CTAs, and Journey dock align cleanly with `DESIGN.md` (`hero-desktop-1440.png`, `hero-mobile-390.png`), but the dark hero stage still displays a schematic vector placeholder (`"Editorial stage · vehicle photograph pending"`). Needs a real editorial automotive photograph for full first-impression authority. |
| Asymmetric Service Mosaic | **Strong Structure / Incomplete Media (7/10)** | `01 / SELF-DRIVE` tile renders `service-selfdrive.webp` cleanly on `#103C32` (`home-desktop-1440.png`), but tiles `02–06` remain schematic silhouettes, creating visual imbalance between tile `01` and tiles `02–06`. |
| Fleet Catalogue & Vehicle Cards | **Good Layout / Visual Gap (7/10)** | Compact above-the-fold header/filters match `DESIGN.md`; however, mixing photorealistic studio WebPs (`Maruti Swift`, `Ertiga`, `Innova`) alongside flat vector silhouettes (`Jaguar XF`, `Bullet 350`) inside the same Featured Fleet and `/fleet` grids weakens visual cohesion until all 35 vehicles have photos (`home-desktop-1440.png`, `fleet-desktop-1440.png`). |
| Conversion & Enquiry Experience | **Strong (9/10)** | Consultation-led two-step `/enquiry` flow, inline validation, sticky desktop summary (`enquiry-desktop.png`), mobile layout (`enquiry-mobile.png`), and non-reservation disclaimers are clear and functional. |
| Mobile Craftsmanship | **Strong (8.5/10)** | Zero horizontal overflow down to `320px`; accessible mobile drawer (`390×844`); persistent bar hides properly on `/enquiry`. |

---

## 4. Issue Classification & Correction Mapping

| ID | Severity | Finding | Fix Category |
|---|---|---|---|
| `LIVE-01` | **Critical** | React Hydration Error `#418` + duplicated `<title>`, `<meta>`, and `AutoRental` JSON-LD in `<head>` | Build / SSR vs Static Drop configuration (`vite.config.ts` / `build-netlify-drop.mjs`) |
| `LIVE-02` | **Critical** | `/sitemap.xml` returns SPA React 404 shell; missing `<link rel="canonical">` and `og:url` | Build / Static Sitemap generation + `VITE_SITE_URL` |
| `LIVE-03` | **Critical** | `22` of `35` vehicles + Home Hero + Brand Logo + `5/6` Services still use vector placeholders | Photography / Owner Asset Supply |
| `LIVE-04` | **Significant** | Missing `Content-Security-Policy` header in Netlify static `_headers` | Hosting / `_headers` configuration |
| `LIVE-05` | **Significant** | Lazy-load blank card flash during fast scrolling (`loading="lazy" decoding="async"`) | CSS / Asset Loading (`AssetMedia` eager threshold / decode) |
| `LIVE-06` | **Significant** | Tight bottom tire clipping on tall MPV/SUV studio photos (`Innova`, `Fortuner`) in `16:9` cards | CSS (`object-position` / container ratio) |
| `LIVE-07` | **Significant** | Duplicate photo reuse (`service-selfdrive.webp` = `maruti-swift-fire-red.webp`; `Fortuner` = `Fortuner Type 3` side-by-side) | Photography / Dedicated Asset Supply |
| `LIVE-08` | **Optional** | Extra space before punctuation (`"quotation ."`, `"airport transfers ?"`) on `/services/airport-transfers` | Copy edit (`src/lib/ameena-services.ts`) |
| `LIVE-09` | **Optional** | Duplicate `"Type illustration"` vs real-photo card mix in `/` Featured Fleet | Photography completion |
