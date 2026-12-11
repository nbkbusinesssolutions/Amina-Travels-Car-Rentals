# Ameena Travels — IMPLEMENTATION.md

**Phase 04 | Roadbook / The Journey Edition | 10 December 2026 | v1.0 — pre-development candidate**

## 0. Executive gate

**Decision: proceed to approval of layout and functional architecture, not to a production release.** The prototype is a real independent HTML/CSS/JavaScript artifact, not a production build, a simulated screenshot or an approved deployment. It establishes a light editorial composition, a photographic hero, six-service journey discovery, dedicated catalogue/details and a contextual two-step quotation. Authentic fleet pictures and the real logo remain blockers for visual approval. Public rates are absent from the prototype, but the original published project has not been changed. Its historical rate exposure is not resolved by this work.

Inputs: Phase 01 Master Project Intelligence v1.0, Phase 03 DESIGN.md, Phase 03 HTML study and visual studies, six uploaded references, current read-only Lovable project metadata, pinned fleet source and asset descriptors. The separate Phase 02 full document was not attached as a standalone source in this turn; its relevant decisions are carried in DESIGN.md and the master intelligence. No unrelated design references or workspace skills were used. The Phase 04 request treats Phase 03 as the working direction; no separate final design or deployment approval is inferred.

Deliverables in this package: standalone `Ameena_Phase04_Prototype.html`, actual Chromium captures of home/fleet/detail/enquiry, viewport screenshots, `qa-results.json`, `QA.md`, `WEBSITE_COPY.md`, `DESIGN_Phase04.md`, `ASSET_MANIFEST.csv`, `FLEET_PRESERVATION.csv`, and this blueprint. `hero-concept.webp` is a labeled generated concept, not stock or premises proof. The generated presentation-board image from the asset exploration was rejected because it simulated interface screens and test claims rather than providing individual service photographs. It is not evidence and is not used in the prototype.

### Read-only recheck

- Workspace TreeDesignLantern (`vb6xM5Y8cY8wYV4OZJft`), project AmeenaTravels (`ba50115e-812b-48a6-bcec-22c33c4ccefc`). Editor https://lovable.dev/projects/ba50115e-812b-48a6-bcec-22c33c4ccefc.
- Current commit matches Phase 01 `d00cae2e6b5f098da9b28ade3cb7b229c5464f83`; last edit 1 Dec 2026 06:21 UTC; project ready, published with public audience. Published URL not returned; preview address exists in metadata but binary image retrieval failed (DNS in runtime). Production parity not measured.
- Lovable Cloud currently disabled. No draft, remix, message, code edit, workspace skill operation, backend change, merge or deployment was invoked in Phase 04. No implementation-credit-consuming build request sent. Exact 35 record-to-image descriptor associations rechecked against the pinned source; CSV retains them. All source original descriptions and features remain in pinned source; do not overwrite them with placeholder copy.
- React 19, TypeScript, TanStack Start/Router, Vite 8, Tailwind 4, React Query, existing Radix/shadcn UI and Lucide. Preserve useful dependencies. This architecture is based on the unchanged audited commit, not a newly built production app.

## 1. Creative direction and interface acceptance

Roadbook: useful mobility catalogue with a distinctive editorial rhythm. Use the Phase 03 system, not a new visual trend or a mixture of reference sections. Key visual assets are exact fleet photography, deliberate typography, contrast between cream/white and forest green, and a restrained amber route sequence. No faux dashboards, auto-rotating hero, glass, neon, app promotion or fake claims. No default image overlay with text obscuring cars. The photographic concept tests 5/7 layout and subject scale; it must be replaced with approved imagery before production unless expressly approved as labeled conceptual artwork.

| System | Implementation decision | Acceptance |
|---|---|---|
| Type | Inter Display headings, Inter UI; optical weights from DESIGN; local prototype fonts, Arial fallback | Self-host approved WOFF2 with license notices; inspect glyph/metrics at actual sizes; remove legacy conflicting font declarations |
| Palette | ink #142B25, brand #103C32, paper #F6F3EB, surface #FFFDF8, sage #DCE5DB, signal #E8B75B, muted #485B52, border #788A7E, line #B8C4B8, focus #146C9C, error #A12B27 | Exact CSS tokens, accessible contrast checks on all states; signal only accent/dark CTA |
| Layout | max 1320px, 60px at 1440, 56px at 1280, 32px at 1024, 24px at 768, 16px at 390/360 | Use minmax(0,*) grid tracks and min-width:0; real text wraps; no concealed overflow |
| Hero | 5/7 copy/photo at desktop; photo independent below copy mobile; tablet preserve wide crop instead of clipping vehicles | Whole principal vehicle, no false location, exact copy and actions; initial text visible without JS; actual photo and logo approval |
| Dock | service and optional dates, ruled surface; fields >=44px | Dates are context, not availability. Date range only for period rentals; no default dates. No layout overflow |
| Service index | six services, asymmetric anchor desktop; 3×2 tablet, 2×3 mobile | Labels not obscured by images; use verified service photo; short name on mobile, full description in service page |
| Fleet | three image-first cards desktop, two tablet, compact rows mobile; image-first at narrow/zoom | Six featured desktop and four mobile; 35 searchable listings on catalogue; readable data, no rate badges |
| Local proof | typographic New Malakpet graphic until documentary image exists | No invented office, team, map route, reviews or trust statistics |
| Process | four ruled stations, dark band, semantic ordered list | Clear staff confirmation boundary; static before motion |
| FAQ/closing/footer | ruled native disclosures, sage closing, ink footer | Only actual verified answers, genuine contact links, no duplicate form |
| Mobile | persistent contact bar only when it adds utility, hide when hero primary actions visible and on quote route | Safe area, no input or CTA obstruction, test real keyboards; no competing floating widget |

The HTML uses hash routes for navigation and in-memory state. It is not production router code. Its visual placeholder type illustrations do not identify model/variant; prototype logo is text only. Final implementation must use verified assets from `ASSET_MANIFEST.csv`.

## 2. Route architecture

Keep TanStack Start SSR and file-based router. Do not rebuild framework or add a parallel SPA. Check actual router generator naming convention and regenerate the route tree; never manually maintain generated route tree. SSR data must contain only public-safe data.

| URL | Role | Behavior |
|---|---|---|
| `/` | Ten-block home including header/footer | All six services, hero dock, featured fleet, local proof, process, FAQ, CTA |
| `/fleet` | Full catalogue, keep original category query | `/fleet?category=selfdrive`, wedding, bus, airport, corporate, bike. Optional `q`, `seats`, `transmission`, verified type/fuel; sanitize unknown values and show All for invalid category |
| `/fleet/$vehicleId` | Shareable detail | Lookup by stable ID; proper 404 for unknown; related same-service listings; contextual quote; keep back link with prior filters |
| `/services` | Service index | Six unique intents, not duplicate invented services |
| `/services/$serviceId` | Service explanation and curated catalogue | Stable category values; unique substantive copy from verified scope; if page lacks sufficient verified content, noindex until improved; no unverified coverage claims |
| `/enquiry` | Shared two-step form | Optional service/vehicle ID only in URL; in-memory requirements. Validate query ID and reconcile service. No trip address/contact PII in URL; noindex |
| existing 404/error | Recovery | Preserve error handling, contact alternative, no internal error leakage |

Use route search validation and allowlisted category enum. For Back/forward, persist catalogue filter query; restore position/focus to originating card where supported. Prototype shows back URL but not scroll restoration. Add route loading only for real async operation; synchronous fleet data should render immediately. Use standard browser links for routes and genuine buttons for form actions. Existing `/fleet` and category links cannot break. Existing detail modal may remain as optional quick view after dedicated route; use existing accessible dialog primitive if used.

## 3. Component/file blueprint

Proposed names are implementation suggestions, not claims of current files. Recheck directory conventions before modifying. Preserve centralized business details, no duplicate contact numbers or hard-coded route variations.

| Existing file/area | Action |
|---|---|
| `src/routes/__root.tsx` | Shared `SiteHeader`, `SiteFooter`, skip link, metadata base, fonts, `EnquiryProvider`, error/not-found, reduced motion |
| `src/styles.css` | One semantic token layer; remove legacy duplicated style overrides; CSS grid and media rules; typography/spacing/component states |
| `src/components/ameena/site-chrome.tsx` | Accessible responsive header/menu, footer and `MobileContactBar`; retain phone/email/map helpers |
| `src/components/ameena/home-sections.tsx` | Split logically into `Hero`, `JourneyDock`, `ServiceIndex`, `FeaturedFleet`, `LocalProof`, `RentalProcess`, `RentalFAQ`, `ClosingCTA`; maintain existing module imports where practical |
| `src/routes/index.tsx` | Ten-block homepage composition only; no duplicate full form |
| `src/routes/fleet.tsx` | `FleetFilters`, `VehicleCard`, `FleetResults`, `EmptyFleet`, query state and show-more |
| New fleet detail route file following router convention | `VehicleDetail`, `VehicleGallery`, `VehicleSpecs`, `RelatedVehicles`, `QuoteLink`; accessible and shareable |
| New service index and parameter route | `ServiceIntro`, `ServiceFleet`, `QuoteLink`, per-service verified copy |
| New enquiry route and `components/ameena/enquiry/*` | `EnquiryProvider`, `RequirementsForm`, `ServiceFields`, `ReviewSummary`, `EnquiryActions`, validation and errors |
| `src/data/ameena-fleet.ts` | Public allowlisted data module, original stable IDs; remove rate/unit data entirely from public source. Preserve approved specs, descriptions, source image associations, features |
| `src/lib/ameena.ts` | Contact constants, `buildEnquiryMessage`, `buildWhatsAppUrl`, `tel`, email and maps; test correct recipient; do not add message sending backend |
| New `src/lib/enquiry.ts` (or project convention) | Discriminated union, validation, IST date/time utility, reset/merge logic and formatting tests |
| `src/server.ts`, Vite config, `public/robots.txt` | Preserve server/error handling; no new API unless approved; disable public source maps or ensure no sensitive content; sitemap, robots/canonical after domain verification |
| Existing `src/test/app-routing.test.tsx` plus new tests | Route regression, data contract, filter state, form validation, message encoding, accessibility and leakage scanning |

Use semantic CSS custom properties and existing primitives. No second UI library, heavy motion framework, CMS, auth, payment or database needed. Framer Motion already exists but CSS for small purposeful transitions is preferred. Avoid duplicating source asset URLs in multiple components. Use imported descriptors and an optimized `ResponsiveImage` adapter; `object-fit:contain` for catalogue, authored responsive crop for hero. Store intrinsic dimensions after pixel review. Avoid adding third-party analytics, external font fetches or chat widget without explicit approval.

## 4. Data contract and safe migration

Public type (illustrative TypeScript contract):

```ts
export type Service = 'wedding'|'selfdrive'|'bus'|'airport'|'corporate'|'bike';
export interface PublicVehicle {
  id: string; name: string; category: Service; type: string;
  image: string; fuel: string; seats: number; transmission: string;
  description: string; features?: string[];
  // Optional verified image metadata / additional real photos only.
}
```

Do not add `price`, `unit`, `rate`, internal pricing, internal notes or secrets. Build data by explicit allowlist, not object spread from a private record. Existing image paths remain until verified corrections; no invented photos. Do not collapse distinct service records that share vehicle names/photos. Preserve all 35 IDs and category counts: wedding 8; selfdrive 10; bus 3; airport 3; corporate 3; bike 8. CSV lists stable IDs, exact source descriptors and recorded specs. The pinned source is still the authority for original description/features; archive unverified text separately in the existing private business backup and publish only confirmed claims. Compare old/new by ID (not array index); generate private diff with changed fields, approval and reason. Owner verify model/seat convention/transmission/feature claims before public copy uses them. Especially corporate SUV/Evoque capacity mismatch, 12/22-seat coach shared Traveller image, Fortuner Type 3, BMW/Audi/Harley identities, Innova variants. Do not treat catalogue size as physical stock.

Preservation sequence (after authorization): 1) snapshot baseline commit, record asset mappings and non-price fields; 2) owner-secured rate archive if required, verify restricted access and completeness before any removal; 3) refactor public type and data to exclude sensitive fields at source, not at display; 4) replace three price surfaces with contextual action and useful specifications; 5) run ID set, category, link and asset checks; 6) obtain owner approval for factual corrections; 7) test actual build. Keep a rollback code reference, but old price-bearing deployment is not a safe public rollback. Never delete the only rate record. No database migration planned.

## 5. Pricing confidentiality — P0

Phase 01 identified 21 of 35 records with frontend hardcoded rates (self-drive 10, airport 3, bikes 8), with display in homepage, catalogue and detail modal. Remaining 14 have no rate field. This document and prototype intentionally contain no amounts. Removing only the visible JSX, hiding via CSS, replacing with an API that still serves rates, or filtering JSON after hydration is unacceptable.

**Implementation security boundary:** public source and generated outputs must never contain private rates. First agree with owner whether rates are operationally needed and securely export a business-controlled file outside public source, artifacts, build and chat. Restrict access to authorized staff; verify backup counts and restore readability privately. If an internal application is needed later, it must be authenticated server-side with authorization on every query, no browser bundle or unauthenticated endpoint containing rates. Do not create a database for this project without explicit approval.

| Surface | Required check / action |
|---|---|
| Source | Remove actual amounts, `price/unit` fields, rate sorting/filtering, derived labels, examples and fixtures. Inspect imports/aliases, old data modules, generated files and public docs; avoid inadvertently including rate archive |
| UI and HTML/SSR | Render `/`, `/fleet` with each category, each detail/service and enquiry; inspect page HTML, comments, inline scripts and hidden content |
| Bundle | Build actual production artifact; scan client/server public output, split chunks, compressed/uncompressed output and assets for known original value patterns privately; search Unicode/escaped currency, per-day/hour patterns and key names; inspect positives rather than rejecting all innocent text |
| Hydration & network | Browser devtools/network for initial and lazy route payloads, loaders, fetch/XHR, prefetch, API JSON; direct unauthenticated requests must not return rates; no rate fields in loader data even if UI ignores them |
| SEO | View head, Open Graph, JSON-LD, feeds, sitemap-related output; no Offers/price fields, fake rating or availability schema |
| Public files | Inspect source maps, static JSON, CSV, PDF, screenshots, archived assets, generated fixtures, public folder; disable public source maps or verify content; remove any price-bearing artifacts after safe backup |
| Deployments | Review public repo visibility/history, old deployment URLs, CDN cache and search-indexed copies; revoke/retire obsolete deploys where supported after authorization; purge caches/request reindex if possible |
| Logs and QA | Keep actual private values out of prompts, public reports, analytics and screenshot artifacts. Private leak scan may use owner-supplied exact rate fingerprint list without publishing it. Review false positives manually |

Historical web caches, downloaded copies, public Git history and third-party captures cannot be guaranteed erased. A new sanitized build does not erase them. Restrict existing repository/draft visibility and avoid public previews before sanitization. Do not rewrite history, delete deployments, alter workspace visibility or purge public caches without separate authorization. No current production leakage test was performed in Phase 04; must happen before release.

## 6. Shared enquiry architecture

One contextual flow for homepage, fleet, detail, service pages and header. Use in-memory `EnquiryProvider` under root layout with typed state and stable route-safe IDs. No persistent store/PII analytics without explicit approved need. ID and service can be linked; dates and personal trip details stay in memory, never in query string. State merges compatible values, resets incompatible fields when changing service. A vehicle selection sets its category and validates consistency. Header generic quote should use current browsing context when appropriate; if none, show service picker, never default silently. `Help me choose` leaves vehicle undefined. Clear incompatible fields on category switch with clear explanation; do not silently reuse venue as airport destination. Back within flow retains draft. Refresh clears memory in this first version; explain rather than storing private details by default. Confirm navigation behavior for browser Back and session reload. Keep category and filters in URL, not private requirements.

```
Home dock -> /fleet?category=... (in-memory dates/service)
Category/service -> catalogue or service detail
Card/vehicle detail -> /enquiry?vehicle=<stableId> (retains dates if compatible)
General CTA -> /enquiry?service=<service> or blank
Requirements -> validate -> review/edit -> open WhatsApp OR phone/copy
Business confirms availability and actual quote -> external arrangement
```

Use typed discriminated union with common service, `vehicleId?: string`, start/end date/time as local ISO values, optional notes ≤500 chars, plus service-specific data. Do not use invented minimum duration or maximum passengers. Form validation is client-side convenience, not a promise of availability. Business-date comparison via Asia/Kolkata calendar parts, not visitor timezone or UTC date truncation. Date required only where meaningful. Date and time stored separately; return after pickup including same-day time when both needed. Validate no past dates; optionally past time on current date after policy confirmed. Blank optional fields omitted from message. Trim text; reject whitespace-only required text, integer passenger count >0, valid date/time formats, known ID and category; errors next to fields with aria-invalid and aria-describedby, focus first invalid, concise alert. No customer name or telephone required to generate WhatsApp draft. No hidden required fields. Avoid hard-coded luggage, capacity or eligibility rules; staff confirms.

| Service | Required | Optional and conditional | Message-specific labels |
|---|---|---|---|
| Self-drive | service, start/end date, vehicle or Help me choose; same-day times to disambiguate | pickup/return times, pickup area, destination, requirements; no advertised monthly service | Vehicle, pickup date/time, return date/time, pickup area, trip requirements |
| Wedding | event date, venue/area; vehicle or Help me choose | event time, pickup area, duration/decoration question only if actually offered | Event date/time, venue, pickup, requirements |
| Airport | direction, travel date, pickup and drop | transfer time or explicit To be confirmed, flight, passengers/luggage | Airport pickup/drop, date/time, pickup, drop, passenger count, flight, notes |
| Corporate | schedule (one-time or recurring), date if one-time, destination/purpose | vehicle/help, pickup, date for recurring if known, schedule detail, passengers, company optional | Schedule, date/time where known, purpose/destination, pickup, passengers |
| Bus/coach | date, positive integer passenger count, pickup, destination | departure time, return/itinerary, luggage and additional notes | Group size, date/time, pickup, destination, itinerary |
| Motorcycle | date range, vehicle or help; same-day times | pickup area, relevant riding requirements; no unverified license/policy claims | Bike, pickup/return dates/time, requirements |

Review shows labels and values in plain language, allows edit, never hides critical details below an action on mobile. Format date human-readably in production (prototype ISO). Use `encodeURIComponent` for complete message or URLSearchParams safely, no double encoding. Construct `https://wa.me/919392554899?text=<encoded>` using centralized source-confirmed telephone; verify owner current contact before launch. Opening link is only a handoff, not sent/received or booking. Use actual anchor with safe target/rel where relevant, explicit same-tab fallback, copy fallback and `tel:+919392554899`. Email `book@ameenatravels.online` and original directions URL from source; verify destinations. No outbound test without authorization. No auto-send, tracking of message contents, payment, inventory or booking confirmation.

Message template:
```
Hello Ameena Travels, I would like a rental quotation.
Service: [service label]
Vehicle: [exact recorded listing name or Help me choose]
[relevant labeled date/time/location/passenger/schedule fields]
Additional requirements: [only if provided]
Please confirm availability, quotation and applicable rental requirements.
```
The prototype renders and copies drafts only. Production links are planned, not actually sent or tested. Actual copy behavior depends on secure clipboard support; fallback selects text. Do not present CTA as booking. If analytics later approved: record category/CTA intent and handoff click, never message contents or customer address/phone. Separate actual sent requests and bookings from clicks; no fabricated conversion metric.

## 7. Content and local SEO

Use `WEBSITE_COPY.md` as the candidate exact copy. Source-confirmed business name/address/contact and services only; verify current facts with owner. No unsupported reviews, ratings, policies, years of experience, availability, fleet ownership, guarantees or service coverage. Preserve source descriptions privately; rewrite generic marketing to useful factual copy with owner verification. Add dedicated service pages only when substantial verified detail exists. No mass SEO city pages. Use verified canonical domain after owner confirms site, unique title and description for index/fleet/service/detail, clean canonical URL stripping noncanonical filters, noindex enquiry and prototype, 404 status, sitemap.xml for canonical public pages only, robots allow intended indexable pages. Add accurate LocalBusiness or appropriate type with name/address/telephone/site and only verified properties; no priceRange, Offer, rating or live availability. Use BreadcrumbList if real visible breadcrumbs, verified image alt; do not claim rich results. Social image 1200×630 real photo/brand, no rate or claim. Retain links to existing contact, privacy notice if actual personal handling defined; do not invent operating policies. Add privacy disclosure for WhatsApp handoff (external service) and confirm owner data practices.

## 8. Asset pipeline

`ASSET_MANIFEST.csv` includes each unique source image descriptor used by fleet, remaining hero/logo/service descriptors, favicon and planned asset groups. `FLEET_PRESERVATION.csv` maps each of the 35 listing IDs to the exact descriptor and source-record specs. Unknown native dimensions/format are intentionally marked unknown until downloaded; filenames are proposed optimized outputs, not existing binary claims. Original descriptors and originals retained. Verify ownership/licensing of each photo, exact vehicle variant, condition, whether representative, and consent/plates/people. Correct shared image mismatch with approved mapping; no generated model-specific fleet photographs. If exact photos absent, show neutral type graphic and label it, rather than substitute false proof. Do not use reference screenshots as assets. No new fabricated premises/team/landmark. Generated hero concept is not approved stock imagery. Authentic hero/photo review is required before design approval for development. Final image master -> crop variants -> compress -> visual diff; avoid overly aggressive compression. Responsive `picture`/`srcset`, intrinsic dimensions, priority hero only, lazy below fold/gallery, accessible alt or decorative empty alt. Logo preserve existing unless owner approves change; verify light/dark legibility, no accidental rebrand. Do not distribute font binaries in this package. Use official Inter distribution and license notices in production. Optimize existing source descriptors rather than delete originals.

## 9. Accessibility, performance and technical QA

Targets, not certifications: WCAG 2.2 AA, field CWV p75 LCP ≤2.5s, INP ≤200ms, CLS ≤0.1 when field data exists. Use appropriate test hardware/network (mid-tier mobile throttling), Lighthouse lab data with median of repeated runs and real-user monitoring only if approved. Lab TBT is not INP certification. Baseline existing production and candidate actual builds, compare bundle and requests. No regression budget claims before measurement.

| Requirement | Implementation | Test evidence required |
|---|---|---|
| LCP | Preload only true hero image, responsive size, fetchpriority high; headings visible, fonts self-hosted | DevTools trace identifies LCP element; mobile throttled repeated builds, record metric |
| CLS | width/height or aspect-ratio, no late injected banner/CTA, font fallback metrics | Layout-shift trace during load and filtering, target ≤0.1 |
| INP | small JS, synchronous filters on 35 rows, no heavy animation, no unnecessary dependency | Interaction traces and field data if available; test filter, menu, review, back |
| Images | WebP/AVIF sized variants, lazy offscreen, exact photo | Network waterfall, 1×/2× sharpness, no broken image or cropped model |
| Contrast | semantic colors and 3px focus, no amber text on paper | automated contrast checks plus manual photo overlay, hover, focus, errors |
| Semantics | one H1/page, landmarks, ordered process, article cards, actual label/input relationships | accessibility tree and manual inspection |
| Keyboard | tab order, menu escape/restore, dialog focus trap if used, route focus, skip link | keyboard-only complete customer journey; focus not obscured by bar |
| Form | explicit labels, required/optional, aria-invalid and linked errors, status text, edit | keyboard and screen reader NVDA/VoiceOver or equivalent; no repeated disruptive live updates |
| Reflow | 1440,1280,1024,768,390,360,320 CSS widths; 200% zoom; safe area and text wrapping | screenshots plus no horizontal page overflow, category scroll intentionally contained; real Android/iOS keyboard test |
| Motion | CSS purposeful 120–240ms feedback, optional 420ms photo reveal; no content gating | reduced-motion setting, keyboard and slow network; avoid CLS |
| Errors | invalid ID, 404, empty filters, image fallback, invalid fields, link/clipboard recovery | test real route errors, no exposed private values, no false success |
| Security | allowlisted public fleet, no private rates, safe encoding, no PII in URL/analytics | actual build scans and unauthenticated network/HTML tests, review old deployments |

Phase 04 local prototype QA is limited to Chromium; see `QA.md` and raw results. Not production route/SSR, real device, cross-browser, assistive technology, link destination, clipboard permissions or CWV testing. Browser viewport tests establish render geometry, not production accessibility compliance. Production QA must independently inspect actual rendered build, code diff, dataset, outputs and interactions.

## 10. Safe development environment decision

| Option | Benefits | Risk/condition |
|---|---|---|
| Existing project draft | Preserves source/project identity and eventual controlled acceptance; fewer migration tasks | Draft may share backend; current Cloud disabled does not prove future isolation. Existing workspace config may be inherited. Draft tool has no option to exclude skills. Must verify backend_kind and private visibility, no risky operations |
| Isolated remix in a clean approved workspace | Copies source, can exclude project custom knowledge/history via `include_custom_knowledge:false`, `include_history:false`; separates main site; target workspace can be chosen deliberately | Does not automatically prove backend, repo or asset isolation; may copy rate-bearing source; check target privacy, asset access, integrations, history behavior. New project ID; later controlled handoff/domain migration. Workspace-level instructions may still apply if same workspace |
| Local branch / sandbox source export | Full control of source and builds, no Lovable credit during local work; avoids inherited agent instructions | Requires authorized repo/export access, assets and build environment; later merge via approved route, cannot assume connector can write branch directly |

**Recommendation:** prefer clean, private isolated remix or authorized local branch if inherited workspace instructions cannot reliably be excluded. A same-project draft is preferable for release continuity only if the user confirms workspace constraints can be scoped/ignored and draft isolation verified. Do not rely on existing skill or change/delete workspace instructions. Current tool metadata offers no draft flag to disable workspace skills; remix flags exclude project history/custom knowledge, not target workspace knowledge. Before choosing, inspect only necessary configuration metadata with permission and confirm clean target workspace (not using existing skill as design input). Do not create anything now. Sanitize sensitive data in private working environment before exposing any preview. Do not make production edits until approved. No automated publishing, merging, DB provisioning, migrations or real messages. On eventual Lovable approval pause, show actual approval and let user decide. After agent response retrieve actual diff and preview; never trust completion status alone. If request times out, check same message rather than resending. If credits run out, inspect actual partial changes and resume targeted missing work, not blind repeat.

## 11. Dependency-aware Lovable execution batches (prepared, NOT SENT)

All batches share these hard constraints: operate only on user-approved isolated target; preserve 35 IDs and source business details; no workspace skills, invented claims, pricing values in public artifacts, production publish/merge/backend operations; use Phase 04 candidate approved at gate plus Phase 03 DESIGN system and six references R01–R06; no unrelated design references; no extra dependencies without rationale. Each agent turn must return changed paths, tests run/results, unresolved blockers, actual preview and evidence of data preservation, not just a completion claim. Inspect diff/preview after each batch. Approval to start one batch is not release approval.

### B0 — Preflight / private preservation (read-only or authorized local operations)
Objective: reconcile source commit and data, choose environment, obtain real logo and asset rights, secure rates. Input: master, CSVs, DESIGN_Phase04, actual prototype and screenshot set. Verify current source/diff, exact category counts, owner facts, source image retrieval and crop. Confirm contact, domain and actual rental process; verify target workspace privacy, backend status and inherited configuration. Owner secures rate archive outside public code. Produce signed-off decisions and private baseline. No actual build request until authorized; no exposing original rates to public preview. Acceptance: environment chosen, no backend or production changes, authentic assets obtained or explicit alternative approval, price backup policy agreed, scope and acceptance frozen.

### B1 — Public data sanitation + design foundation
Objective: protect confidentiality before preview, establish maintainable architecture. Use `src/data/ameena-fleet.ts`, `src/lib/ameena.ts`, root routes, `src/styles.css`, `site-chrome.tsx`, existing tests. Remove public rates and unit fields from data/rendering/metadata/fixtures, source imports and any exposed outputs; preserve private backup per B0. Implement public allowlist and data parity tests. Apply exact design tokens, font setup and layout primitives, header/footer/mobile contact, base route structure and error states; preserve `/` and `/fleet` and category query. Do not produce false vehicle details or use new database. Use R04/R06 for header, R03/R04 for confident hierarchy. Acceptance: source and built output no public rates; all 35 ID/category/mapping checks pass or owner-approved corrections; original working routes, contact and accessible focus retained; no legacy duplicate fonts; no build errors. Verify actual diffs, tests, network output and metadata. No public preview of unsanitized build.

### B2 — Homepage and actual art direction
Objective: implement approved ten-block home with genuine hero/service imagery. Modify home sections/index and shared components. Use exact copy, 5/7 photo layout, ruled dock, asymmetric six-service index, six featured desktop/four mobile, local proof fallback or verified documentary image, process, FAQ, closing/footer. R03/R04 for composition, R01/R06 for dock, R05/R06 for service discovery, R03 for process/FAQ. Images verified through manifest; use exact logo. Preserve source contact, category links and data; no fake reviews or claims, no rate display, no unrelated effects. Implement dock context wiring with service/date values even before final enquiry module; coordinate typed contract. Acceptance: compare 1440,1280,1024,768,390,360 actual rendered screenshots and 320 reflow; intact vehicle crop, typography legible, all six services distinct, no CTA collisions, no overflowing/occluded controls, no generic carousel, no hidden essential content. Review hero and mobile first; if imagery wrong, stop and correct before advancing. Test menu, links, dock dates/category and keyboard.

### B3 — Fleet + service/detail discovery
Objective: build route-based discovery and preserve search behavior. Use public data, `/fleet`, dedicated detail and six service routes; reusable `VehicleCard`, `VehicleGallery`, `FleetFilters`, `RelatedVehicles`. R04 inventory hierarchy, R03 photo prominence, R06 rental category clarity. Source image associations CSV is mandatory; only verified factual corrections. Add URL-synced filters, result counts, clear/empty recovery, show-more, distinct airport/corporate categories; filter name/type/seat/transmission; hide irrelevant filters when appropriate. No price sort, fake stock or fabricated photo. Dedicated stable detail URL, back/filter restoration, accessible quick view only if useful; show only genuine images. Acceptance: 35 records 6 counts exact, search Swift returns correct listing, filters and categories tested, all detail IDs resolve or clear 404, accurate assets and specs, quote CTA passes exact vehicle and category, mobile layout and keyboard tested. No regression of direct fleet URL or contact methods. Verify code diff, route tests, screenshot actual catalogue/detail, browser Back/focus.

### B4 — Unified quotation and contact
Objective: finish state provider, service-aware form and review on `/enquiry`, integrate all CTA paths. Implement `EnquiryProvider`, discriminated union, IST validation, compatible state merging and clear incompatible fields, explicit Help me choose, form/review/back, safe WhatsApp URL, phone/copy fallback. R01/R02/R06 task hierarchy, Phase 04 layout. No name/phone requirement for message draft, no PII in URLs/analytics, no database or actual sends, no booking/availability confirmation. Keep central source contact and verify with owner. Acceptance: all six forms pass valid and invalid cases, date range and time rules, service changes clear stale fields, corporate distinct from airport, context carried from hero to list/detail/form, return/edit retains draft, review before handoff, exact recipient and encoded decoded message tested without sending, no rate field, mobile keyboard/CTA and screen reader checked. Test failure recovery and browser Back. Verify actual built links and form route, no auto-send.

### B5 — Independent refinement, SEO, accessibility, performance and release candidate
Objective: eliminate real defects and prepare private release candidate. Do not add cosmetic effects to hide flaws. Apply verified SEO metadata/canonical/sitemap/schema, noindex enquiry, image/font optimization, reduced-motion rules, error handling. Use actual build and source/bundle/SSR/API scans for rates and historical public exposure checklist. Run route/data/form tests and manual keyboard, responsive, device, contrast/zoom, screen-reader, real link and performance checks. Compare all six references against real rendered pages and approved Phase 04, scrutinize image accuracy and generic template symptoms. Record measured results, blockers and regressions, no compliance or conversion guarantee. Acceptance: all P0/P1 issues resolved, owner asset/fact approval, all 35 records/links preserved, actual pricing confidentiality checks passed, QA evidence across viewports/real devices, performance targets measured or exceptions explicitly approved, no actual booking claim. User separately approves release; do not merge or deploy in this batch. Any historical exposure or rollback risk must be stated.

### Complexity and credit strategy
B0 low–medium depending on asset retrieval; B1 medium/high because security and framework foundation; B2 high art-direction effort; B3 medium/high data/routing; B4 high interaction correctness; B5 medium/high QA. Estimates are qualitative engineering complexity, not a credit quote. Actual Lovable consumption varies by model, source size, iterations and tool usage; no guaranteed credits. Use 5 cohesive implementation turns (B1–B5) only after B0/approval, with targeted follow-ups where real defects require; not one large uncontrolled redesign and not dozens of cosmetic requests. Attach this blueprint, approved DESIGN and actual screenshots once per relevant batch, refer to source file paths/IDs, keep decision log. Use existing components, no new backend, no duplicate prompt on timeout, inspect actual diff to avoid paying for regressions. If clean remix is needed, account for separate project migration and asset retrieval; compare credit workspace balances only when authorized. No spend incurred by implementation messages in this phase.

## 12. Acceptance matrix and final approval gate

| Gate | Evidence required | Current status |
|---|---|---|
| G0 Source/data identity | unchanged commit, ID register and image mapping | Read-only confirmed; source rate exposure not remedied |
| G1 Design direction | actual rendered desktop/mobile, authentic logo and actual photo-led fleet/hero, user approval | Layout prototype available; asset and approval blockers |
| G2 Environment | clean private isolated target, config/backend checked, no unsafe public preview | Not chosen/authorized |
| G3 Public pricing | secure rate preservation and sanitized code/build/network/metadata/history review | Plan only for production; prototype contains no amounts |
| G4 Customer journey | all six forms, route context and genuine handoff, tested real build | Prototype 30 selected checks including all six service forms; production not built |
| G5 Quality | independent real-browser and actual device QA, accessibility/performance/SEO results | Chromium prototype geometry/selected interactions only |
| G6 Release | owner-verified content, explicit approval of merge/publication and rollback plan | Not authorized |

### Decision register

D04-01 retain Roadbook A / editorial direction as requested working basis; not a new final signoff. D04-02 add standalone hash-routed prototype, not production code; independent implementation choice. D04-03 use generated hero only for conceptual layout because source binary inaccessible; replace before release. D04-04 reject generated composite board as misleading evidence; no use. D04-05 mobile featured list four instead of six, crop tablet independently and hide bar when hero action visible; refinements informed by actual render. D04-06 use text-only brand fallback, not a logo redesign. D04-07 use type illustrations and typographic locality proof until original images are verified. D04-08 shared enquiry route with no personal data persistence or database; candidate architecture, user approval pending. D04-09 prefer clean isolated target if existing workspace guidance cannot be excluded; no target created. D04-10 no public pricing, no fake booking, preserve source data and no production changes: explicit user requirements. D04-11 owner verification/approval remains required for assets, factual specs, current contacts and rental policies. D04-12 no release authorization inferred from Phase 04 request.

**Stop here.** Review the actual HTML and captured pages first. Approve layout direction, asset replacement strategy and implementation environment separately. Obtain authentic photos/logo and confirm model/spec/contact/policy facts before initiating an isolated implementation. No Lovable implementation instructions sent. No production change.
