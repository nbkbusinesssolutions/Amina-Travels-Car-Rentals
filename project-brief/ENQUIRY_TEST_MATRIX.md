# Ameena Travels — Stage A3 Enquiry Test Matrix

**Target Scope:** `/enquiry` Two-Stage Quotation & Conversion Engine + Unified Site-Wide CTAs  
**Test Layers:**
1. Pure domain unit tests (`src/test/enquiry-schema.test.ts`, `src/test/enquiry-context.test.ts`, `src/test/app-routing.test.tsx`)
2. `<StrictMode>` TanStack Router + JSDOM integration tests (`src/test/enquiry-render.test.tsx`)
3. Live headless Chromium verification at `http://localhost:8080/` (`386fd176-f020-4527-b549-e7b46b918a87`)

---

## 1. Entry Modes & Site-Wide Handoffs

| Test Case | Verification Method | Result | Notes |
|---|---|---|---|
| Vehicle-first entry (`/enquiry?vehicle=sd-swift`) | Browser + StrictMode + Unit | Passed | Sets `Service: Self-Drive`, `Vehicle: Maruti Swift`, renders summary thumbnail card |
| Service-first entry (`/enquiry?service=wedding`) | Browser + StrictMode + Routing | Passed | Preselects service without forcing an arbitrary vehicle |
| Assistance-first entry (`/enquiry?intent=help`) | Browser + Routing | Passed | Opens directly with `"Help me choose"` |
| Invalid vehicle ID (`/enquiry?vehicle=invalid-id-999`) | Browser + StrictMode | Passed | No crash; displays `.rb-enq-notice-warn` banner and recovers safely to `"Help me choose"` |
| Header `"Request a quote"` CTA | Browser | Passed | Navigates to `/enquiry` preserving context when active, never defaulting silently |
| Mobile sticky contact bar (`390×844`) | Browser | Passed | Visible on `/` and `/fleet`; completely absent (`count = 0`) on `/enquiry` |
| Homepage hero `"Get a quote"` / local `"Discuss your rental"` / closing CTA | Source + Browser | Passed | Unified `<Link to="/enquiry">` entry |
| Homepage Journey Dock date handoff -> Fleet -> `/enquiry` | Browser | Passed | `2027-02-10` to `2027-02-12` carried seamlessly into Step 1 |
| Fleet card & Vehicle detail `"Request quote"` / `"Help me choose"` | Source + Browser | Passed | Carried vehicle + service context into `/enquiry` |
| Airport drop toggle -> `"Request drop quote"` | Browser | Passed | `Direction: Drop to RGIA` stays selected on `/enquiry?service=airport` |
| Corporate recurring toggle -> `"Discuss corporate travel"` | Browser | Passed | `Schedule: Recurring requirement` stays selected on `/enquiry?service=corporate` |

---

## 2. Six Service Flows, Validation & State Reconciliation

| Test Case | Verification Method | Result | Notes |
|---|---|---|---|
| Self-Drive past date (`2025-01-01`) rejected | Unit + Browser | Passed | `role="alert"` summary + field error + focus on `#enq-travel-date`, inputs preserved |
| Return date before pickup rejected | Unit + Browser | Passed | Highlights `#enq-return-date` with `"Enter a return date on or after pickup."` |
| Same-day Self-Drive/Bike missing or inverted times | Unit + Browser | Passed | Enforces `pickupTime` + `returnTime` with `returnTime > pickupTime` |
| Today's date with past IST pickup time (`pickupMins < istNowMinutes`) | Unit (`FIXED_NOW`) | Passed | Rejects earlier same-day times against `Asia/Kolkata` clock |
| Impossible calendar date (`2026-02-30`) | Unit (`isValidIsoDate`) | Passed | Rejected via UTC calendar round-trip check |
| Incompatible vehicle + service (`sd-swift` under `wedding`) | Unit | Passed | Rejected cleanly without leaking vehicle across categories |
| Wedding & Events flow (event date + required venue + optional duration) | Unit + Browser | Passed | Empty venue focuses `#enq-wed-venue` |
| Airport Transfers flow (direction, pickup/drop, `Time to be confirmed`, flight, luggage) | Unit + Browser | Passed | Allows `timeTbc` without requiring HH:mm |
| Corporate Travel flow (`One-time` vs `Recurring` optional start date, purpose, optional company) | Unit + Browser | Passed | Recurring permits proposed pattern without hard required start date |
| Buses & Coaches flow (required positive whole passenger count, pickup, dest) | Unit + Browser | Passed | Rejects `"0"` on `#enq-bus-passengers` cleanly |
| Motorcycles flow (date range + pickup area, zero irrelevant car/passenger fields) | Unit + Browser | Passed | Strictly isolates two-wheel domain fields |
| Service switching reconciliation (`bike -> wedding`) | Unit + StrictMode + Browser | Passed | Clears bike ID, `returnDate`, `returnTime`, notes; shows `.rb-enq-notice` |

---

## 3. Step 2 Review, WhatsApp Formatting, Copy & Fallbacks

| Test Case | Verification Method | Result | Notes |
|---|---|---|---|
| Step 2 Review message preview & omission of blanks/IDs | Unit + StrictMode + Browser | Passed | Zero `undefined`, `null`, internal `sd-swift`, or pricing text |
| WhatsApp recipient & URI encoding (`wa.me/919392554899`) | Unit + Browser (`href` only) | Passed | External link NOT clicked during testing; `URLSearchParams` round-trips cleanly |
| Same-tab WhatsApp fallback link (`Open WhatsApp in this tab`) | Browser | Passed | Present on Step 2 alongside popup-safe `target="_blank"` primary link |
| Copy enquiry button feedback (`Copy enquiry` -> `Copied enquiry`) | Browser | Passed | Updates `role="status"` text accurately without claiming sent/submitted |
| Telephone fallback (`tel:+919392554899`) | Browser (`href` only) | Passed | Displayed cleanly across Step 1, Step 2, header, and summary |
| `Edit requirements` & browser state preservation | StrictMode + Browser | Passed | Preserves all entered values and focuses Step 1 heading |

---

## 4. Responsive, Accessibility, Confidentiality & Caveats

| Check | Result | Notes |
|---|---|---|
| 7-Viewport overflow (`1440×900`, `1280×800`, `1024×768`, `768×1024`, `390×844`, `360×800`, `320×800`) | Passed | `0` overflowing elements on `/`, `/enquiry` Step 1, and `/enquiry` Step 2 |
| Keyboard `Tab` navigation & visible focus states | Passed | Verified focus progression `#enq-service -> #enq-vehicle -> #enq-travel-date -> #enq-pickup-time` |
| Console hygiene (React 19 `setState-in-render` fix) | Fixed & StrictMode-verified | Initial Chromium pass caught `setState-in-render` during URL hydration; refactored `EnquiryProvider` to `useReducer` + `useEffect` validation; verified 0 `console.error` calls in StrictMode suite (`34/34` tests pass). Live Chromium re-capture after this polish hit `RESOURCE_EXHAUSTED (429)` on `browser` (`flash`) |
| Reduced-motion runtime check | Code-verified / Emulation unavailable | `@media (prefers-reduced-motion: reduce)` declared in `src/styles.css`; built-in webview lacks `page.emulateMedia()` |
| Missing images & zero pricing confidentiality | Passed (`ZERO_LEAKS_FOUND`) | `0` broken `<img>` tags; `.output/` bundle scan & DOM audit confirmed 0 prices/rates |

---

## 5. Stage A4 Regression & Post-Pass-2 Re-Verification (2026-12-11)

| Check | Result | Notes |
|---|---|---|
| Live Chromium walkthrough (`0` console errors) | Passed | Re-verified Step 1 validation, `Self-Drive` conditional fields, `Copy enquiry`, `Edit requirements`, and `MobileContactBar` suppression at `390×844` |
| Pass #2 placeholder & Step 2 contrast polish | Passed | Verified shortened mobile placeholders (`"Search Swift, Innova, coach"`, `"e.g. Hyderabad or outstation"`) fit without clipping at `320px`/`390px`; strengthened `<Check strokeWidth={2.5} />` on Step 2 done badge |
| Node SSR `/enquiry` & `robots` check (`NITRO_PRESET=node-server`) | Passed | Verified HTTP `200` SSR response (`15,231` bytes) with `<meta name="robots" content="noindex, nofollow">` |
| Full automated test suite (`vitest run`) | Passed (`38/38`) | Expanded to 7 test files including `src/test/seo.test.ts`; StrictMode tests confirmed 0 console/hydration errors |
