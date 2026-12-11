# Ameena Travels — Stage A3 Implementation Report

**Baseline Commit:** `3334eb6` (Stage A2 checkpoint)  
**Target Scope:** Stage A3 — Intelligent Quotation Route (`/enquiry`), Six Service-Specific Flows, IST Date/Time Validation & Site-Wide CTA Unification  
**Pricing Confidentiality:** Verified `ZERO_LEAKS_FOUND` across source files, Vite/Nitro `.output/` bundles, and live DOM.

---

## 1. Implemented Quotation Architecture
Built a single, authoritative two-stage quotation engine centered on `/enquiry` ([enquiry.tsx](file:///c:/Web%20projects/AmeenaTravels/friendly-hello-club-60/src/routes/enquiry.tsx) + [enquiry-experience.tsx](file:///c:/Web%20projects/AmeenaTravels/friendly-hello-club-60/src/components/ameena/enquiry-experience.tsx)), backed by a pure validation/formatting schema ([enquiry-schema.ts](file:///c:/Web%20projects/AmeenaTravels/friendly-hello-club-60/src/lib/enquiry-schema.ts)) and an atomic `useReducer` store in `EnquiryProvider` ([enquiry-context.tsx](file:///c:/Web%20projects/AmeenaTravels/friendly-hello-club-60/src/lib/enquiry-context.tsx)). Customers can browse without accounts or personal details, refine service-specific inputs in Step 1 (`01 / Your requirements`), verify the plain-language summary and exact WhatsApp draft in Step 2 (`02 / Review request`), and continue to WhatsApp (`+91 93925 54899`), copy text, or call directly.

## 2. All Six Service-Specific Flows
`EnquiryExperience` dynamically switches domain fields by service without cross-polluting unrelated inputs:
- **Self-Drive (`selfdrive`)**: Vehicle or `Help me choose`, Pickup date (`*`), Return date (`*`), optional Pickup/Return times (required on same-day), optional Pickup area, Destination/route, optional Passenger count.
- **Wedding & Events (`wedding`)**: Vehicle or `Help me choose`, Event date (`*`), optional Event timing / `Time to be confirmed`, Event venue/area (`*`), optional Pickup location and Estimated duration.
- **Airport Transfers (`airport`)**: Transfer direction (`*` `RGIA -> City` or `City -> RGIA`), Travel date (`*`), Transfer time (`*` or `Time to be confirmed`), Pickup location (`*`), Drop-off destination (`*`), optional Flight info, Passenger count, and Luggage details.
- **Corporate Travel (`corporate`)**: Requirement frequency (`*` `One-time` vs `Recurring`), Travel date (`*` for one-time; optional proposed start date + pattern input for recurring), optional Reporting time / `Time to be confirmed`, Destination or journey purpose (`*`), optional Pickup location, Passenger count, and optional Company name.
- **Buses & Coaches (`bus`)**: Travel date (`*`), Estimated passenger count (`*` positive whole integer with non-blocking factual listing-capacity note), Departure time (`To be confirmed` supported), Pickup location (`*`), Destination (`*`), optional Return date/time, Itinerary summary, and Luggage details.
- **Motorcycles (`bike`)**: Motorcycle or `Help me choose`, Start date (`*`), Return date (`*`), optional Pickup/Return times (required on same-day), and optional Pickup area — with car/passenger/airport fields omitted.

## 3. New and Modified Routes
- **Added**: `/enquiry` ([src/routes/enquiry.tsx](file:///c:/Web%20projects/AmeenaTravels/friendly-hello-club-60/src/routes/enquiry.tsx)) with sanitized `?vehicle`, `?service`, and `?intent` query params and `<meta name="robots" content="noindex" />`.
- **Regenerated**: [src/routeTree.gen.ts](file:///c:/Web%20projects/AmeenaTravels/friendly-hello-club-60/src/routeTree.gen.ts).
- **Modified CTAs**: Header/mobile drawer/footer/`MobileContactBar` ([site-chrome.tsx](file:///c:/Web%20projects/AmeenaTravels/friendly-hello-club-60/src/components/ameena/site-chrome.tsx)), homepage sections ([home-sections.tsx](file:///c:/Web%20projects/AmeenaTravels/friendly-hello-club-60/src/components/ameena/home-sections.tsx)), [vehicle-card.tsx](file:///c:/Web%20projects/AmeenaTravels/friendly-hello-club-60/src/components/ameena/vehicle-card.tsx), [vehicle-detail.tsx](file:///c:/Web%20projects/AmeenaTravels/friendly-hello-club-60/src/components/ameena/vehicle-detail.tsx), [fleet/index.tsx](file:///c:/Web%20projects/AmeenaTravels/friendly-hello-club-60/src/routes/fleet/index.tsx), and [service-experiences.tsx](file:///c:/Web%20projects/AmeenaTravels/friendly-hello-club-60/src/components/ameena/service-experiences.tsx).

## 4. Source-Code Changes
- [src/lib/enquiry-schema.ts](file:///c:/Web%20projects/AmeenaTravels/friendly-hello-club-60/src/lib/enquiry-schema.ts): `EnquiryDraft` isolated per-service sub-objects, `reconcileCategorySwitch`, IST validators (`istToday`, `istNowMinutes`, `isValidIsoDate`), `validateEnquiryDraft`, `buildEnquirySummaryItems`, `formatEnquiryMessage`, and `buildWhatsappHrefFromDraft`.
- [src/lib/enquiry-context.tsx](file:///c:/Web%20projects/AmeenaTravels/friendly-hello-club-60/src/lib/enquiry-context.tsx): Atomic `useReducer` store syncing `enquiry` summary projection, `draft`, `step`, `reconcileNotice`, `AirportTransfers` direction, and `Corporate` schedule across routes without nested `setState`-in-render side effects.
- [src/components/ameena/enquiry-experience.tsx](file:///c:/Web%20projects/AmeenaTravels/friendly-hello-club-60/src/components/ameena/enquiry-experience.tsx) & [src/styles.css](file:///c:/Web%20projects/AmeenaTravels/friendly-hello-club-60/src/styles.css): Responsive Roadbook Step 1/Step 2 UI (7/5 desktop sticky summary, summary-first mobile Step 2, inline/summary error alerts, CSS route connector dot).
- Tests: Added [src/test/enquiry-schema.test.ts](file:///c:/Web%20projects/AmeenaTravels/friendly-hello-club-60/src/test/enquiry-schema.test.ts) (6 tests), [src/test/enquiry-render.test.tsx](file:///c:/Web%20projects/AmeenaTravels/friendly-hello-club-60/src/test/enquiry-render.test.tsx) (3 StrictMode integration tests), and extended [src/test/app-routing.test.tsx](file:///c:/Web%20projects/AmeenaTravels/friendly-hello-club-60/src/test/app-routing.test.tsx).

## 5. State-Management Behavior
In-memory `EnquiryProvider` keeps PII and trip inputs out of URLs and browser storage (only `?vehicle`, `?service`, and `?intent` appear in query strings). Switching service categories via `reconcileCategorySwitch` preserves compatible dates (`travelDate` carried; `returnDate`/`returnTime` retained only when staying within range-capable services), clears mismatched vehicle selections and previous notes, keeps per-service location fields isolated cleanly inside typed namespaces, and announces reconciliations via `.rb-enq-notice`.

## 6. Date and Time Validation
All calendar comparisons run against `Asia/Kolkata` (`istToday`, `istNowMinutes`). `isValidIsoDate` rejects non-existent dates (e.g., `2026-02-30`). Same-day Self-Drive/Bike rentals require both pickup and return times with `returnTime > pickupTime`; current-day pickups reject past IST times unless `timeTbc` is active; invalid fields trigger `aria-invalid="true"`, an accessible alert summary, and automatic focus to the first invalid control without clearing form inputs.

## 7. WhatsApp Formatting and Recipient Verification
`formatEnquiryMessage` + `buildWhatsappHrefFromDraft` target `PHONE_NUMBER` (`919392554899`) via `https://wa.me/919392554899?text=...`, format dates human-readably (`15 Feb 2027`), omit blank/irrelevant fields and internal vehicle IDs, preserve Unicode and punctuation safely via `URLSearchParams`, and display an honest handoff notice alongside `"Copy enquiry"`, `"Edit requirements"`, `"Open WhatsApp in this tab"`, and `tel:+919392554899`.

## 8. Responsive Verification
Inspected rendered Chromium screenshots across `1440×900`, `1280×800`, `1024×768`, `768×1024`, `390×844`, `360×800`, and `320×800` on `/` and `/enquiry` (Step 1 and Step 2): zero horizontal overflows, sticky 7/5 desktop summary without clipping, summary-first ordering on mobile/tablet Step 2, and `MobileContactBar` cleanly suppressed (`count = 0`) on `/enquiry`. Eleven screenshots saved under `project-brief/visuals/a3/`.

## 9. Accessibility Findings
Verified semantic `<label htmlFor>` associations, `*` required markings, `aria-invalid`/`aria-describedby`, `role="alert"` error summaries, first-invalid focus routing, `44px+` mobile inputs/buttons (`16px` font size), keyboard `Tab` traversal, and transparent non-reservation trust copy.

## 10. Automated and Browser Test Results
- `bunx tsc --noEmit`: **exit 0**.
- `bun run test` (`vitest run`): **exit 0** — **6 test files, 34/34 tests passed** (after final edits, including `<StrictMode>` render/console-error checks).
- `bunx eslint` across all 14 touched Stage A3 files: **exit 0** (0 errors, 6 Fast Refresh / CSS ignore warnings).
- `bun run build`: **exit 0** (client, SSR, Nitro `.output/`).
- Live Chromium QA (`http://localhost:8080/`): verified all entry modes, service flows, validation errors, Step 2 review/copy/edit, and 7 viewports cleanly; caught a React dev `setState-in-render` warning during initial URL hydration and a stretched SVG dot in the progress bar. Refactored `EnquiryProvider` to `useReducer`, moved validation to `useEffect`, and switched the route connector to pure CSS; StrictMode Vitest (`34/34`, 0 `console.error`) + build verified the fix. Re-launching Chromium for final post-fix screenshot capture hit a `RESOURCE_EXHAUSTED (429)` API quota error on the `browser` subagent.

## 11. Fleet Preservation
All 35 exact vehicle IDs and category counts (`wedding: 8`, `selfdrive: 10`, `bus: 3`, `airport: 3`, `corporate: 3`, `bike: 8`) remain unmodified and verified by [fleet-data.test.ts](file:///c:/Web%20projects/AmeenaTravels/friendly-hello-club-60/src/test/fleet-data.test.ts).

## 12. Pricing Confidentiality
`.output/` bundle scan (`ZERO_LEAKS_FOUND`) and DOM inspection confirmed 0 rental rates, 0 rate units, and 0 Lovable runtime URLs anywhere in public output.

## 13. Outstanding Defects and Image Requirements
1. **Live Chromium re-capture pending after polish commit**: Code fixes for the React dev `setState-in-render` warning and progress connector dot are built and verified in StrictMode JSDOM (`34/34`), while the post-fix Chromium visual re-capture was blocked by `browser` subagent quota (`429`). Screenshots in `project-brief/visuals/a3/` reflect the pre-polish Chromium run.
2. **Owner photography pending**: Type illustrations continue rendering cleanly inside `/enquiry` thumbnails until owner images are placed in `public/images/` ([IMAGE_REQUIREMENTS.md](file:///c:/Web%20projects/AmeenaTravels/friendly-hello-club-60/project-brief/IMAGE_REQUIREMENTS.md) updated with Stage A3 thumbnail note).
3. **`prefers-reduced-motion: reduce` emulation**: Built-in webview lacks `page.emulateMedia()`; reduced-motion CSS rules remain verified in `src/styles.css`.

## 14. Readiness for Stage A4
Code, routing, types, 34/34 unit/StrictMode integration tests, build output, and confidentiality scans are clean and ready for Stage A4 polish/SEO/deployment once you confirm whether to re-run the post-fix Chromium visual re-capture first. Full matrix logged in [ENQUIRY_TEST_MATRIX.md](file:///c:/Web%20projects/AmeenaTravels/friendly-hello-club-60/project-brief/ENQUIRY_TEST_MATRIX.md).
