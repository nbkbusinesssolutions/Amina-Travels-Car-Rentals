# Ameena Travels — Stage A4 Independent QA & Verification Report

Date: 2026-12-11
Workspace: `c:\Web projects\AmeenaTravels\friendly-hello-club-60`
Verified Commits / Scope: Stage A4 refinements on top of `37d0735` (pre-commit verification passed after final edits)

---

## 1. Automated Code & Build Verification (Post-Final Edit)

| Check | Exact Command | Exit Code | Observed Result |
|---|---|---:|---|
| Formatting | `bunx prettier --write ...` (all touched/added Stage A4 files) | 0 | All files cleanly formatted |
| TypeScript | `bunx tsc --noEmit` | 0 | `0` type errors |
| Unit & StrictMode Integration Tests | `bun run test` (`vitest run`) | 0 | **7 test files / 38 tests passed** (`fleet-data`: 7, `fleet-filters`: 5, `enquiry-schema`: 6, `enquiry-context`: 4, `enquiry-render`: 3 StrictMode tests, `app-routing`: 9, `seo`: 4) |
| ESLint | `bunx eslint ...` (all 14 touched/added JS/TS/TSX files) | 0 | `0` lint errors |
| Production Build (Default) | `bun run build` (`vite build`) | 0 | Built client, SSR, and Nitro (`cloudflare-module`) output in `.output/` |

---

## 2. Production Preview Portability (`NITRO_PRESET=node-server`)

- **Problem**: `vite.config.ts` inherits Nitro's default deployment adapter (`cloudflare-module` under `@lovable.dev/vite-tanstack-config`), causing generic static `vite preview` workflows to return HTTP 500 locally.
- **Resolution (Non-breaking)**: Created [`scripts/preview-node.mjs`](../scripts/preview-node.mjs) and `"preview:node": "node scripts/preview-node.mjs"` in `package.json`. Running `NITRO_PRESET=node-server bun run build` compiles a self-contained Node SSR server at `.output/server/index.mjs` without altering default production adapter behavior.
- **Measured SSR Verification (`http://127.0.0.1:4174`)**:
  - `/` -> HTTP `200` (`56,541` bytes), `<title>Vehicle Rentals in Hyderabad | Ameena Travels</title>`, `AutoRental` JSON-LD present, `noindex` absent, `0` pricing leaks
  - `/fleet` -> HTTP `200` (`47,914` bytes), `noindex` absent
  - `/fleet/sd-swift` -> HTTP `200` (`26,817` bytes), `noindex` absent
  - `/fleet/does-not-exist` -> HTTP `200`, `<title>Vehicle Not Found | Ameena Travels Hyderabad</title>`, `<meta name="robots" content="noindex, nofollow">` present
  - `/services/wedding` -> HTTP `200` (`47,433` bytes)
  - `/enquiry` -> HTTP `200` (`15,231` bytes), `<meta name="robots" content="noindex, nofollow">` present
  - `/robots.txt` -> HTTP `200` (`422` bytes)

---

## 3. Multi-Viewport Browser QA (`http://127.0.0.1:8080/`)

Executed via Chromium browser subagent against live Vite dev server across **9 viewports**:
`1920×1080`, `1440×900`, `1280×800`, `1024×768`, `768×1024`, `430×932`, `390×844`, `360×800`, `320×800`.

- **Console & Runtime Errors**: `0` `console.error` messages and `0` uncaught page errors across Pass #1 and Pass #2.
- **Horizontal Overflow (`scrollWidth <= innerWidth`)**: **0 overflowing elements** verified across every tested route at every viewport width (`305px` content on `320px` viewport, `1905px` on `1920px` viewport).
- **Routes Verified (15 total)**:
  - HTTP 200: `/`, `/fleet`, `/fleet/sd-swift`, `/fleet/corp-suv`, `/fleet/bus-40`, `/fleet/does-not-exist`, `/services`, `/services/self-drive`, `/services/wedding`, `/services/airport-transfers`, `/services/corporate`, `/services/group-travel`, `/services/motorcycles`, `/enquiry`.
  - HTTP 404: `/missing-route-404` rendered `"This page could not be found."` with accessible dark-on-light contrast action.
- **Interactive Flows Verified**:
  - Homepage Journey selector (`Self-Drive` + dates) -> `/fleet?category=selfdrive` preserved dates.
  - `/fleet` pagination (`9 -> 18 -> 27 -> 35`), category chips (`All 35`, `Self-Drive 10`), search (`"Swift"` -> 1 card), empty search (`"zzzznonexistent"` -> 0 cards, single `"Clear filters"` button after Pass #2), reset back to `9` default cards.
  - `/enquiry`: Step 1 validation summary + inline errors while retaining typed notes; conditional fields per service; Step 2 Review WhatsApp `href` (`wa.me/919392554899` — external link not clicked), `"Copy enquiry"` status feedback, and `"Edit requirements"` input retention; sticky `.rb-contact-bar` hidden on `/enquiry` at mobile widths.
  - Visual Pass #2 re-check confirmed settled Step 2 gold checkmark badge (`01`) + dark-green active badge (`02`), non-clipped search/destination placeholders at `320px`/`390px`, and `0` duplicate empty-state reset buttons.

---

## 4. Accessibility & Reduced Motion

- **WCAG 2.2 AA Checks**:
  - Landmark regions (`header`, `nav`, `main`, `footer`), semantic `h1 -> h2 -> h3` hierarchy across routes (`0` skipped levels), explicit `<label htmlFor>` associations, `aria-invalid`, `aria-describedby`, and top summary error navigation verified.
  - Added explicit high-contrast `--rb-signal` (`#E8B75B`) `:focus-visible` outlines for controls inside dark-green hero and showcase containers (`styles.css`).
  - Strengthened Step 2 done icon (`<Check strokeWidth={2.5} />`) on `#E8B75B`.
  - Touch targets verified `>= 44px` on primary navigation drawer controls, journey dock actions, filter controls, and mobile contact bar.
- **Caveat**: Automated sandbox webview does not expose `page.emulateMedia()` or `page.evaluate()`, so `@media (prefers-reduced-motion: reduce)` (`0.01ms` transitions/animations, `scroll-behavior: auto`) was verified in served `/src/styles.css` rather than toggled via CDP emulation.

---

## 5. Bundle Size, Performance & Technical SEO

- **Client Production Bundle (`.output/public/assets/`)**:
  - Main app entry `index-*.js`: `265.92 kB` (`83.28 kB` gzip)
  - Shared React runtime `ameena-services-*.js`: `120.38 kB` (`38.51 kB` gzip)
  - Stylesheet `styles-*.css`: `117.92 kB` (`20.22 kB` gzip)
  - Route chunks well code-split: `enquiry` (`29.42 kB` / `6.99 kB` gzip), `service-experiences` (`23.68 kB` / `4.28 kB` gzip), `fleet` (`10.81 kB` / `3.37 kB` gzip), `_vehicleId` (`7.06 kB` / `2.39 kB` gzip)
  - `0` source maps (`.map`) in `.output/public/`
- **Performance Targets (Distinction)**:
  - Targets: `LCP <= 2.5s`, `INP <= 200ms`, `CLS <= 0.1`.
  - Note: No real-user CrUX field data or Lighthouse lab run against real photographs can be measured yet because production hosting and `public/images/` photography are pending Stage A5.
- **Technical SEO (`src/lib/seo.ts`, `public/robots.txt`)**:
  - Every primary route emits unique `<title>`, `description`, Open Graph (`og:site_name`, `og:title`, `og:description`, `og:type`), and Twitter Card metadata.
  - Homepage emits `@type: "AutoRental"` JSON-LD containing strictly verified name, address (`#16-2-492, Palton, New Malakpet, Hyderabad TS 500036`), telephone (`+91 93925 54899`), email (`book@ameenatravels.online`), and `areaServed` — zero prices, ratings, or unverified opening hours.
  - `/enquiry` and unknown vehicle IDs (`/fleet/$vehicleId` fallback) emit `<meta name="robots" content="noindex, nofollow">`.
  - `canonical` / `og:url` stay gated on `VITE_SITE_URL` so preview builds do not publish localhost/staging URLs; `public/robots.txt` documents Stage A5 `Sitemap:` addition upon domain cutover.

---

## 6. Fleet Preservation & Pricing Confidentiality

- **Fleet Preservation**: `project-brief/FLEET_PRESERVATION.csv` (`35` records across `6` service categories) matches `src/data/ameena-fleet.ts` (`fleet-data.test.ts`: 7/7 passed).
- **Confidentiality Audit (`src/`, `public/`, `.output/`)**:
  - Strict regex scan for `\bper\s+day\b|\bper\s+km\b|₹|\bINR\b|Rs\.\s*\d|\btariff\b|\bpriceRange\b|\baggregateRating\b|LOVABLE_API|service_role` returned **`0` leaks** across `.output/`, `public/`, and non-test source files (only negative test assertions in `src/test/enquiry-schema.test.ts` and `src/test/seo.test.ts` reference those patterns).
