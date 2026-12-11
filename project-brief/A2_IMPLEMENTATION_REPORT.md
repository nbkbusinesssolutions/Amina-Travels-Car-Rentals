# Ameena Travels — Stage A2 Implementation Report

**Baseline Commit:** `2ec3bc9` (Stage A1 checkpoint)  
**Target Scope:** Stage A2 — Fleet Catalogue (`/fleet`), Individual Vehicle Pages (`/fleet/$vehicleId`), Services Index (`/services`), and Six Dedicated Service Experiences (`/services/*`)  
**Pricing Exposure:** None (0 rates, 0 units, 0 leaked test artifacts in source or `.output/`)

---

## 1. Completed Implementation Summary
- Rebuilt `/fleet` from a flat 35-card dump + modal sheet into a URL-synced, paginated (`9` initially, `+9` steps) automotive discovery catalogue with category chips, search, secondary attribute filters (`type`, `fuel`, `transmission`, `seats`), deterministic sorting, active filter chips, mobile collapsible filter drawer, empty/reset recovery, and carried homepage date context.
- Created dedicated shareable `/fleet/$vehicleId` detail pages for all 35 preserved catalogue listings (`7/5` editorial media-to-spec grid, verified specs, recorded listing highlights, `corp-suv` model/seating confirmation note, conditional gallery thumbnails suppressed unless `> 1` real photos exist, related same-service vehicles, filter-preserving `Back to fleet` state, and an `InvalidVehicleState` recovery view).
- Implemented `/services` directory plus six distinctly composed service pages tailored to customer intent: `/services/self-drive`, `/services/wedding`, `/services/airport-transfers`, `/services/corporate`, `/services/group-travel`, and `/services/motorcycles`.
- Updated homepage service tiles, homepage featured card `"Details"` links, desktop/mobile header `Services` navigation, and footer service links to route directly into the new destinations while keeping `EnquiryProvider` quotation context synchronized across pages without exposing PII in URLs or storage.

---

## 2. New and Modified Routes
Registered cleanly in `src/routeTree.gen.ts`:
- `/` (`src/routes/index.tsx` + `src/components/ameena/home-sections.tsx`) — service tiles route to `/services/*`; featured cards route `"Details"` to `/fleet/$vehicleId`.
- `/fleet/` (`src/routes/fleet/index.tsx`, replacing legacy `src/routes/fleet.tsx`) — supports sanitized `?category`, `?q`, `?type`, `?fuel`, `?transmission`, `?seats`, `?sort`, and auto-redirects legacy `?vehicle=<id>` query links to `/fleet/$vehicleId`.
- `/fleet/$vehicleId` (`src/routes/fleet/$vehicleId.tsx`) — dynamic vehicle page for all 35 IDs plus inline invalid-ID recovery.
- `/services/` (`src/routes/services/index.tsx`) — six-service overview directory.
- `/services/self-drive` (`src/routes/services/self-drive.tsx`)
- `/services/wedding` (`src/routes/services/wedding.tsx`)
- `/services/airport-transfers` (`src/routes/services/airport-transfers.tsx`)
- `/services/corporate` (`src/routes/services/corporate.tsx`)
- `/services/group-travel` (`src/routes/services/group-travel.tsx`)
- `/services/motorcycles` (`src/routes/services/motorcycles.tsx`)

---

## 3. Significant Source-Code Changes
- `src/lib/ameena-services.ts`: Central source of truth for all six service slugs, titles, verified copy, planning points, service-specific FAQs, related services, and `<head>` metadata.
- `src/lib/fleet-filters.ts`: Pure filter/sort/URL-sanitization module (`sanitizeFleetSearch`, `getAvailableFilterOptions`, `filterAndSortVehicles`, `buildCompactFleetSearch`, `getRelatedVehicles`), testable offline without DOM mocks.
- `src/lib/enquiry-context.tsx`: Extended in-memory `EnquiryProvider` (`vehicleId`, `vehicleName`, `intent`, `selectServiceContext`, `selectVehicleContext`, `clearDates`, `buildEnquiryWhatsappUrl`) respecting IST date range rules (keeping return dates only for `selfdrive` and `bike`).
- `src/lib/ameena-assets.ts`: Added optional `gallery` array support on `LocalAssetEntry` so Stage A2 detail pages support multi-angle photography cleanly once owner images arrive.
- `src/components/ameena/vehicle-card.tsx`: Unified Roadbook listing card (`default`, `featured`, `wide`) shared by Home, Fleet, Related Vehicles, and Service Collections.
- `src/components/ameena/vehicle-detail.tsx`: `VehicleDetailView` and `InvalidVehicleState`.
- `src/components/ameena/service-experiences.tsx`: `ServiceIndexPage` and six distinct service templates with interactive quotation-intent controls.
- `src/components/ameena/site-chrome.tsx`: Updated `Services` header link and footer service links to use `/services` and `/services/*`.
- `src/styles.css`: Unified `.rb-vehicle-card` CSS, removed legacy `.fleet-*` / `.fleet-sheet*` modal rules, and added responsive A2 layouts across `320px–1440px`.

---

## 4. Fleet Preservation Results
All 35 exact vehicle IDs and category counts remain unchanged in `src/data/ameena-fleet.ts` and verified by `src/test/fleet-data.test.ts` (`wedding: 8`, `selfdrive: 10`, `bus: 3`, `airport: 3`, `corporate: 3`, `bike: 8`; total `35`). Recorded specs, descriptions, and features were preserved verbatim without inventing prices, years, mileage, or availability.

*(Note: during browser verification, 15 hypothetical IDs used in an exploratory probe — e.g., `wedding-rolls-royce-ghost`, `bike-r15`, `airport-fortuner` — were confirmed absent from the authoritative 35-vehicle catalogue, which accurately uses `wedding-bmw`, `wedding-jaguar-xf`, `wedding-jaguar-xjl`, `wedding-fortuner`, `wedding-fortuner-type-3`, `wedding-legender`, `wedding-range-rover`, `wedding-audi`, `airport-sedan`, `airport-suv`, `airport-innova`, `bike-harley`, `bike-ninja`, `bike-z800`, `bike-z900`, `bike-ktm`, `bike-bullet`, `bike-gt650`, `bike-hayabusa`, etc. All 35 live IDs passed HTTP 200 verification.)*

---

## 5. Filter and Search Verification
Verified both in Vitest (`src/test/fleet-filters.test.ts`) and live Chromium at `http://localhost:8080/fleet`:
- Initial load renders `"35 catalogue listings · showing 9"` with `"Show more vehicles (26 remaining)"`; stepping pagination reaches `18 -> 27 -> 35`.
- Searching `"Swift"` narrows to `Maruti Swift` (`1` match); searching `"zzznomatch"` displays `"No vehicles match your filters."` and `"Clear filters"` restores all `35` listings.
- Selecting `Bikes 8` hides the `Recorded seats` `<select>` and removes seat-based sort options (`Seats: Low to High` / `High to Low`).
- Filtered return workflow (`/fleet?category=selfdrive` -> `/fleet/sd-swift` -> `Back to fleet`) preserves `?category=selfdrive`.
- Legacy `/fleet?category=selfdrive&vehicle=sd-swift` cleanly transitions to `/fleet/sd-swift`.
- Mobile `390×844` collapsible `"Filters"` drawer opens secondary filter dropdowns with `aria-expanded`.

---

## 6. Vehicle-Detail Verification
- Confirmed HTTP `200` and valid model `<h1>` rendering across all 35 live `/fleet/$vehicleId` routes.
- Verified representative models across all formats: `sd-swift`, `wedding-jaguar-xjl`, `bus-40`, `bike-bullet`, and `corp-suv` (`corp-suv` renders `.rb-detail-caveat` advising variant/seat confirmation).
- Verified `0` `.rb-detail-thumb` elements render while `gallery` has `<= 1` asset.
- Verified `/fleet/does-not-exist` displays `InvalidVehicleState` recovery card (`"This vehicle listing could not be found."`) with links to `/fleet` and `"Help me choose"`.

---

## 7. Service-Page Verification
- `/services/self-drive`: Segment switcher (`All (10)`, `5-seat hatchbacks & crossovers` -> `4`, `6–7 seat MPVs & SUVs` -> `6`) dynamically filters listings.
- `/services/wedding`: Dark `#181c18` editorial hero stage separates flagship wedding sedans (`4`) and SUVs (`4`).
- `/services/airport-transfers`: Toggle between `Airport pickup (RGIA -> City)` and `Airport drop (City -> RGIA)` updates CTA text (`Request pickup quote` -> `Request drop quote`) and pre-filled WhatsApp `href` payload.
- `/services/corporate`: Toggle between `One-time visit or event` and `Recurring team schedule` updates CTA quotation intent, separate from airport transfers.
- `/services/group-travel`: Visual seating capacity bar comparison links directly to `/fleet/bus-12` (`12`), `/fleet/bus-22` (`22`), and `/fleet/bus-40` (`40`), rendered in a wide 2-column grid.
- `/services/motorcycles`: Dark 4:3 motorcycle stage with riding-style switcher (`All (8)`, `Cruiser & Classic` -> `3`, `Sport & Hypersport` -> `5`).

---

## 8. Responsive Testing Findings & Refinement
Inspected across `1440×900`, `1280×800`, `1024×768`, `768×1024`, `390×844`, `360×800`, and `320×800`:
- Initial visual review caught mid-word `h1` wrapping (`"coordinatio\nn."`) on `/services/airport-transfers` (`overflow-wrap: anywhere`) and missing `overflow: hidden` on `.brand`.
- Fixed in `src/styles.css` (`overflow-wrap: break-word`, narrower `clamp(28px, 5.2vw, 50px)` + `@media (max-width: 375px)` `27px`, and `.brand` overflow truncation), rebuilt (`exit 0`), and re-verified clean wrapping on `390×844` and `320×800`.
- Across all 7 viewports: `0` overflowing elements (`scrollWidth <= innerWidth`), `0` header collisions, and working keyboard focus (`Tab` / `Enter` / `Escape` on mobile drawer).
- Screenshots archived in `project-brief/visuals/a2/` (20 PNGs covering catalogue, vehicle details, `/services`, all 6 `/services/*` desktop/mobile, and `320px` check).

---

## 9. Pricing Confidentiality Findings
Scanned source data, components, build output (`.output/` client + Nitro SSR bundles), and rendered DOM across all visited routes: `ZERO_LEAKS_FOUND` (`0` matches for `₹`, `Rs.`, `14,000`, `16,000`, `22,000`, `per day`, `per hour`, `per km`, `/__l5e/`, or `lovable.app`).

---

## 10. Outstanding Image Requirements
Updated `project-brief/IMAGE_REQUIREMENTS.md` Section 3 with `/services/*` hero proportions (`16:10`, `4:3` bikes, `#222822` wedding/bike dark-surface contrast considerations), `.rb-detail-photo` media ratios (`16:10` / `4:3` / `16:9`), and rules for supplying optional `gallery` multi-angle photos in `src/lib/ameena-assets.ts` without unverified interiors.

---

## 11. Remaining Technical or Visual Weaknesses
1. **Owner photography pending**: Vector Roadbook placeholders remain active until authentic owner photos are added under `public/images/`.
2. **Reduced-motion runtime emulation**: Built-in `webview_browser` does not support `page.emulateMedia()`, so `prefers-reduced-motion: reduce` could not be triggered inside browser automation (styles remain declared in `src/styles.css`).
3. **Viewport-height screenshot capture**: The built-in screenshot tool captures the `1440×900` / `390×844` viewport frame rather than full scrollable document stitching; scrolled mobile card checks and `1440×900` hero/fold captures cover key compositions.
4. **Local `vite preview` adapter mismatch**: `vite preview` still requires hosting-target decision between Nitro `cloudflare-module` and Node preview, deferred outside Stage A2.

---

## 12. Readiness for Stage A3
**Ready for Stage A3.** All 11 application routes, filter/URL/back-navigation state, 35 vehicle pages, 6 differentiated service experiences, pricing confidentiality, and shared non-PII `EnquiryProvider` quotation foundation are built, unit-tested (`24/24`), type-checked, linted (`0` errors), and browser-verified across 7 viewport widths. Next stage: implement the unified two-step `/enquiry` quotation route and swap final CTA links into the single in-app quotation workflow.
