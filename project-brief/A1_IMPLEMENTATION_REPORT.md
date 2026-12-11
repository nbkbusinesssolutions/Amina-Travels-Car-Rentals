# Ameena Travels — Stage A1 Implementation Report

**Date:** 10 December 2026  
**Baseline checkpoint:** `55530eb` (`chore(a0): baseline checkpoint from Lovable B2 export`)  
**Scope executed:** Stage A1 — Homepage Creative Development & Implementation (Roadbook / The Journey Edition), plus local asset architecture and baseline defect remediation. Stopped before Stage A2 (`/fleet` full filter/detail/service-route buildout).

---

## 1. Completed Implementation
- Created local asset directories under `public/images/{brand,hero,fleet,services,editorial}` and centralized typed asset registry `src/lib/ameena-assets.ts` mapping all 32 original `.asset.json` descriptors and brand/editorial slots without any `/__l5e/assets-v1/` runtime dependency.
- Built `src/components/ameena/roadbook-graphics.tsx` with original Ameena Travels Roadbook SVG graphics (`RoadbookBrandEmblem`, `RoadbookVehicleIllustration`, `RoadbookHeroStage`, `RoadbookLocalGraphic`) and `AssetMedia` graceful `<img>` / fallback loader (zero broken image icons, zero 404 network requests).
- Rebuilt the 10-block Roadbook homepage across `src/components/ameena/site-chrome.tsx`, `src/components/ameena/journey-dock.tsx`, `src/components/ameena/home-sections.tsx`, `src/routes/__root.tsx`, `src/routes/index.tsx`, and `src/styles.css`.
- Updated `src/routes/fleet.tsx` minimally to render vehicle cards and the detail sheet via `AssetMedia` so `/fleet` also displays zero broken images while preserving all Stage A2 scope boundaries.

## 2. Important Source-Code Changes
- `src/lib/ameena-assets.ts`: Centralized asset registry (`BRAND_ASSETS`, `SERVICE_ASSETS`, `FLEET_ASSETS`, `resolveFleetAsset`).
- `src/data/ameena-fleet.ts`: Replaced `/__l5e/assets-v1/` URLs with local `/images/fleet/...` paths from `FLEET_ASSETS` while preserving all 35 exact vehicle IDs, names, categories, specs, descriptions, and features.
- `src/components/ameena/roadbook-graphics.tsx`: Roadbook SVG graphics + `AssetMedia` component.
- `src/components/ameena/site-chrome.tsx`: Fixed `.desktop-nav` link/button vertical alignment, replaced `window.location.assign` with TanStack Router `navigate({ to: "/", hash })` + reduced-motion-safe scroll (preserving `EnquiryProvider` state), consolidated 3-column Phase 04 footer, and carried enquiry dates in `MobileContactBar`.
- `src/components/ameena/journey-dock.tsx`: Raised all inputs/selects to `>=44px` (`16px` font), added IST date validation (`istToday()`) on submit with `role="alert"` inline errors (`aria-invalid`, `aria-describedby`, focus on invalid field), hydrated from `EnquiryProvider`, and preserved dynamic return-date visibility (`selfdrive`, `bike`, unselected).
- `src/components/ameena/home-sections.tsx`: Implemented all Roadbook homepage sections (`Hero`, `JourneyDock`, `01 Service Index` asymmetric mosaic, `02 Featured Fleet` 6 desktop / 4 mobile with filled `Request quote` + `Details`, `03 New Malakpet` local proof, `04 Process` 4-step dark rail, `05 FAQ` native disclosures, `Closing CTA`).
- `src/routes/__root.tsx`: Consolidated Google Fonts to `Inter` (`opsz,wght@14..32,400..700`), fixed 404/Error recovery page contrast and styling.
- `src/styles.css`: Wrapped resets in `@layer base` (preventing unlayered `a { color: inherit }` from overriding button text utilities), implemented Phase 04 Roadbook token scale, typography scale, independent 7-breakpoint layouts, and CSS-first `prefers-reduced-motion` animations.
- `src/test/fleet-data.test.ts`: Added assertion verifying all 35 vehicles, 6 services, logo, and hero resolve to local `/images/...` paths with zero `/__l5e/` URLs.

## 3. Creative Improvements vs Partial B2 Baseline
- **Hero (`5/7` split)**: Replaced broken luxury-only Jaguar image with a composed, clearly labeled Roadbook multi-vehicle editorial stage (`THE JOURNEY EDITION / 01`) with `1.48:1` tablet and `1.62:1` mobile crops.
- **Service Index (`01 / Choose your journey`)**: Eliminated the 92–95% opaque overlay that hid service imagery; built the Phase 04 asymmetric 3-column desktop mosaic (`Self-drive` 3-row dark anchor, 2×2 mid tiles, 2-column `Motorcycles` footer tile), `3×2` tablet grid, and `2×3` mobile grid with clear top artwork and bottom label hierarchy.
- **Featured Fleet (`02 / The catalogue`)**: Upgraded plain-text quote links to full primary `#103C32` `Request quote` buttons paired with underlined `Details` links, ruled specification strips, `6` desktop / `4` mobile card count, and narrow (`≤345px`) image-first fallback.
- **Typography & Contrast**: Removed legacy `Bricolage Grotesque` and `Figtree` font requests; applied Inter optical sizing (`-0.045em` H1, `-0.035em` H2, `tabular-nums` indices/specs); fixed 404 button dark-on-dark contrast defect.

## 4. Graphics & Motion Implementation
- Original lightweight inline SVGs (`RoadbookBrandEmblem`, `RoadbookVehicleIllustration`, `RoadbookHeroStage`, `RoadbookLocalGraphic`) using Roadbook `#103C32`, `#142B25`, `#DCE5DB`, `#F6F3EB`, and `#E8B75B` strokes — no speedometer tropes, glowing effects, or unverified metrics.
- CSS-first motion (`420ms` hero stage entrance, `150ms` sticky header elevation, `220ms` hover scale `1.025`, `160ms` native `<details>` `+`/`−` indicator transition, one-time IntersectionObserver process reveal) with full `@media (prefers-reduced-motion: reduce)` and `@media (hover: none)` safeguards.

## 5. Responsive Verification (Chromium across all 7 widths)
- Tested `1440×900`, `1280×800`, `1024×768`, `768×1024`, `390×844`, `360×800`, and `320×800` on `http://localhost:8080/`.
- **Initial QC catch & fix**: First mobile pass revealed header right-edge clipping at `390px`/`360px` and small `01 / SELF-DRIVE` artwork on mobile. Fixed container width, compact mobile brand/button sizing, hiding header quote button `<=375px` (hero/menu/bottom bar remain immediate), and vertical stacking in `.rb-service-top` on mobile/tablet.
- **Post-fix verification**: **0 horizontal overflow** at all 7 widths (`1425`, `1265`, `1009`, `753`, `375`, `345`, `305`px client widths); desktop nav items aligned identically (`y = 18.5`, `height = 44`); `390px`/`360px`/`320px` headers fit cleanly with `16px` right margin; 4 featured cards on mobile; sticky contact bar suppressed when hero actions visible and active on scroll.

## 6. Functional & Technical Test Results
- `bunx tsc --noEmit`: **exit 0** (0 errors).
- `bun run test` (`vitest run`): **exit 0** — 3 files, **16/16 tests passed**.
- `bunx eslint src/components/ameena src/data src/lib/ameena-assets.ts src/routes src/test/fleet-data.test.ts`: **exit 0** (0 errors, 0 warnings on all Stage A1 code).
- `bun run build` (`vite build`): **exit 0** (client, SSR, and Nitro `cloudflare-module` built into `.output/`).
- Browser interactions verified on `http://localhost:8080/`: Journey Dock conditional Return Date hide/show, invalid date `role="alert"` inline validation, valid submission navigating to `/fleet?category=selfdrive` (10 listings), FAQ `<details>` toggle, mobile menu open + `Escape` close, `/fleet` 35 cards + `Details` dialog + `Escape`, `/does-not-exist-404` HTTP `404` high-contrast `"Go home"`.
- **Production preview note**: `vite preview` remains incompatible locally (`HTTP 500`, missing `dist/server/server.js`) because `@lovable.dev/vite-tanstack-config` runs Nitro (`cloudflare-module`) only during `vite build` and emits `.output/nitro.json` targeting `npx wrangler --cwd ./ dev` (not installed). Hosting adapter selection remains deferred per project rules.

## 7. Fleet Preservation
- All **35 vehicle records**, IDs, names, categories (`wedding: 8`, `selfdrive: 10`, `bus: 3`, `airport: 3`, `corporate: 3`, `bike: 8`), types, fuels, seat counts, transmissions, descriptions, and features remain 100% intact and verified by automated unit tests.

## 8. Pricing Confidentiality
- Zero `₹`, `price`, `unit`, rate, secret, or `.map` source map exposures found across `src/`, `public/`, `.output/` (`Build output leaks: 0`), or rendered browser DOM.

## 9. Outstanding Image Requirements
- All 32 owner-supplied photography slots (brand logo, hero, 6 services, 27 unique fleet photos) are awaiting final files from the owner and are tracked in `project-brief/IMAGE_REQUIREMENTS.md`.

## 10. Remaining Weaknesses
- Temporary Roadbook SVG illustrations remain in place until authentic photographs and the official logo are placed under `public/images/`.
- Full `/fleet/$vehicleId`, `/services`, `/services/$serviceId` routes, expanded fleet filters (seats/transmission), and the two-step `/enquiry` flow are intentionally deferred to Stages A2 and A3.
- Repo-wide `bun run lint` still reports pre-existing Prettier/react-refresh diagnostics on untouched template files (`src/components/ui/*`, `migration-tools/`, `src/lib/enquiry-context.tsx`, etc.).

## 11. Readiness for Stage A2
- **Ready for Stage A2** (fleet and service discovery routes `/fleet/$vehicleId`, `/services`, `/services/$serviceId`, and catalogue filters) once the user approves the Stage A1 homepage implementation and screenshots under `project-brief/visuals/a1/`.
