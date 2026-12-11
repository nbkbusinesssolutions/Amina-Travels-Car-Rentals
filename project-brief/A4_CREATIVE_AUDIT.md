# Ameena Travels — Stage A4 Creative Audit & Quality Scorecard

Date: 2026-12-11
Baseline Commit: `37d0735` (Stage A3 complete)
Design Authority: `project-brief/DESIGN.md`, `project-brief/IMPLEMENTATION.md`, and original reference studies `01-CityRide.webp` through `06-DriveEasy.webp`

---

## 1. Executive Creative Assessment

The website retains a cohesive, recognizable **Journey Edition — Roadbook** editorial identity across all desktop, tablet, and mobile breakpoints (`/`, `/fleet`, `/fleet/$vehicleId`, `/services`, `/services/*`, and `/enquiry`), rejecting dark-pattern pricing bait, fabricated availability counters, decorative glow clutter, and repetitive generic SaaS card grids. Typographic hierarchy (`Inter` variable optical sizing, tight display tracking `-0.045em` headlines, clear metadata labels), warm cream paper vs deep forest green surfaces (`#F6F3EB` / `#103C32`), tactile amber route cues (`#E8B75B`), and original crisp SVG silhouettes give every customer journey clear continuity.

**Honest Photographic Caveat**: Zero owner-supplied photographs exist in `public/images/` as of Stage A4 completion (`0` real brand/hero/fleet photos). Temporary schematic SVGs and editorial wells hold exact aspect ratios without broken image icons, **so photography-dependent art direction remains provisional and cannot be scored or approved for production launch**.

---

## 2. Fifteen-Point Creative Audit & Specific Fixes Applied

| Area | Stage A3 Baseline / Gap Found | Root Cause & Action Taken (Pass 1 & Pass 2) | Evidence |
|---|---|---|---|
| 1. First impression | Clean above-the-fold editorial hero + Journey dock (`/`), though narrow viewports sat close to bottom hero caption | Lifted desktop/mobile SVG vehicle baseline and dashed road (`roadbook-graphics.tsx`) for clear bottom caption margin (`320px–1920px`) | `project-brief/visuals/a4/home-{320,1440,1920}.png` |
| 2. Creative originality | Distinct editorial hierarchy compared to six source references without copying templates | Maintained non-commercial Roadbook hairline dividers, numbered chapters (`01`, `02`), and route graphics; declined decorative filler | `home-1440.png`, `service-wedding-1440.png` |
| 3. Typography | Card headings used `19px–23px` base without matching `24px` 1280px+ target (`DESIGN.md` §4); narrow placeholders clipped | Added `.rb-vehicle-card h2/h3` `24px` at `@media (min-width: 1280px)` with `-0.025em` tracking (`styles.css`); shortened verbose placeholders (`fleet/index.tsx`, `enquiry-experience.tsx`) | `fleet-search-320.png`, `enquiry-step1-390.png` |
| 4. Visual hierarchy | Step 2 `<Check />` inside `.rb-enq-step-done` looked subtly thin on `#E8B75B`; duplicate `"Clear filters"` on `/fleet` empty state | Increased `<Check strokeWidth={2.5} />` stroke weight; hid redundant toolbar `"Clear filters"` when empty state already presents `"Clear filters"` | `enquiry-step2-1440.png`, `fleet-empty-320.png` |
| 5. Automotive imagery | Zero real owner photos provided yet | Verified 0 broken `<img>` tags, stable `16:10` / `16:9` / `4:3` containers, explicit pending captions | `fleet-1440.png`, `vehicle-sd-swift-1440.png` |
| 6. Graphic design | Minor vertical misalignment on `.rb-process-step` directional chevron; hero road clearance tight at `320px` | Aligned `.rb-process-step:not(:last-child)::after` cleanly on the hairline rule (`styles.css`); refined hero road y-coordinates (`roadbook-graphics.tsx`) | `home-320.png`, `home-1280.png` |
| 7. Layout composition | `/fleet` header/filter padding consumed excess above-the-fold vertical height on `1440×900` & `1920×1080` | Compacted `.rb-catalogue-page .rb-pagehead` (`26px 0 20px`) and `.rb-catalogue-controls` (`16px 0 14px`) plus `16:9` grid wells so top row fits above fold | `fleet-1440.png`, `fleet-1920.png` |
| 8. Spacing & alignment | `.rb-dock-label` occasionally misaligned baseline with adjacent date labels | Added `min-height: 28px; flex-wrap: wrap` on `.rb-dock-label` (`styles.css`) for crisp horizontal alignment across desktop docks | `home-1280.png`, `home-1440.png` |
| 9. Color harmony | Dark green heroes and dark Self-Drive editorial tile relied on default focus ring colors (`--rb-focus` blue blends slightly into dark green) | Added high-contrast amber `--rb-signal` `:focus-visible` outlines inside `.rb-svc-editorial-hero`, `.rb-hero-stage`, and `.rb-service-tile-selfdrive` | Live keyboard tab QA on `/` & `/services/wedding` |
| 10. Brand personality | Grounded Hyderabad local identity (`#16-2-492, Palton, New Malakpet`) across everyday self-drive, bikes, coaches, airport, weddings | Preserved authentic breadth across all 6 services without imposing narrow luxury stereotypes | `home-390.png`, `service-motorcycles-1440.png` |
| 11. Motion & interaction | CSS transitions + `@media (prefers-reduced-motion: reduce)` already present; React reducer fixed console hydration warning | Preserved `0.01ms !important` reduced-motion CSS overrides; verified smooth non-blocking focus transitions | `enquiry-step2-1440.png` |
| 12. Mobile craftsmanship | `320px` and `390px` search/destination placeholders clipped final character; sticky bar overlap audit needed | Verified shortened placeholders fit comfortably at `320px`/`390px`; confirmed sticky `.rb-contact-bar` hides cleanly on `/enquiry` | `fleet-search-320.png`, `enquiry-step2-390.png` |
| 13. Customer usability | All 35 vehicles discoverable by category, search, seats, fuel, transmission, sort; non-applicable filters excluded for bikes | Confirmed category tabs, chip clearing, `9 -> 18 -> 27 -> 35` incremental loading, and `Help me choose` escape hatches | `fleet-390.png`, `fleet-empty-320.png` |
| 14. Conversion effectiveness | Unified consultation flow (`/enquiry`) distinguishes draft preparation from real availability/confirmation | Confirmed 3 entry modes, strict chronological validation, review screen with WhatsApp link, clipboard copy, and `tel:` fallback | `enquiry-step1-1440.png`, `enquiry-step2-1440.png` |
| 15. Technical execution | Incomplete route-head SEO standardization, unconfigured JSON-LD, unverified Node local SSR runtime | Added `src/lib/seo.ts` across all routes (`AutoRental` JSON-LD on `/`, `noindex` on `/enquiry` & unknown vehicles), added `scripts/preview-node.mjs` | `seo.test.ts`, Node SSR check output |

---

## 3. Decision Register

| Decision | Reason | Reversible? |
|---|---|---|
| Retain `Inter` optical variable font only | Avoids multi-font weight bloat and matches `DESIGN.md` §4 (`400..700`) | Yes (`__root.tsx`) |
| Compact `/fleet` pagehead/controls & use `16:9` catalogue wells | Brings the first row of vehicles clearly above the fold on `1280×800` and `1440×900` without hiding filters | Yes (`src/styles.css`) |
| Keep `vite.config.ts` on default Nitro deploy preset while adding `npm/bun run preview:node` (`NITRO_PRESET=node-server`) | Solves local SSR testing (`HTTP 200`) without making a premature Stage A5 production hosting decision | Yes (`scripts/preview-node.mjs`) |
| Emit `<link rel="canonical">` and `og:url` only when `VITE_SITE_URL` is configured | Prevents invalid `localhost` or unverified preview URLs in production crawls before Stage A5 domain cutover | Yes (`src/lib/seo.ts`) |
| Hide toolbar `"Clear filters"` when `/fleet` empty state renders | Eliminates duplicate adjacent `"Clear filters"` buttons when `0` listings match | Yes (`src/routes/fleet/index.tsx`) |

---

## 4. Evidence-Based Final Quality Scorecard

| Criterion | Score | Status & Evidence |
|---|---:|---|
| Creative originality | **8.5 / 10** | Distinct editorial Roadbook tone (`#F6F3EB` / `#103C32` / `#E8B75B`), custom schematic illustrations, zero SaaS/template clichés (`home-1440.png`, `service-wedding-1440.png`). |
| Typography and hierarchy | **9.0 / 10** | Verified `Inter` variable font, calibrated `19–24px` card titles, `40–65px` headlines, clean line-heights (`1.04–1.55`), unclipped mobile placeholders (`fleet-search-320.png`). |
| Layout and composition | **9.0 / 10** | Asymmetric 6-service mosaic, above-the-fold `/fleet` product row, 7/5 sticky desktop enquiry review, summary-first mobile flow (`enquiry-step2-1440.png`, `enquiry-step2-390.png`). |
| Automotive art direction | **Provisional (Pending Assets)** | Container ratios (`16:10`, `16:9`, `4:3`) and error/pending fallbacks are production-ready, **but `0` real owner fleet photographs exist yet** (`public/images/*` empty). Cannot be scored until Stage A5 photography lands. |
| Original graphics | **8.5 / 10** | Clean inline vector silhouettes, route timeline connectors, editorial marks, corporate & coach capacity diagrams; hero road clearance verified at `320px` (`home-320.png`). |
| Motion and interactions | **8.5 / 10** | Restrained CSS transitions, instant interactive controls, `@media (prefers-reduced-motion: reduce)` fallback; `prefers-reduced-motion` runtime emulation unsupported in sandboxed webview. |
| Mobile craftsmanship | **9.0 / 10** | Deliberate responsive behavior across `430px`, `390px`, `360px`, and `320px`, `0px` horizontal overflow, accessible menu drawer, persistent bar suppressed on `/enquiry` (`mobile-nav-390.png`, `enquiry-step2-390.png`). |
| Conversion experience | **9.0 / 10** | Seamless Vehicle-first / Service-first / Assistance-first entry into one consultation engine with accurate non-reservation notices and WhatsApp + Copy + `tel:` options (`enquiry-step2-1440.png`). |
| Functional reliability | **9.0 / 10** | All 35 vehicles preserved across 15 routes, all 38 unit/DOM/StrictMode tests passing, `0` console errors across full browser walkthrough, local Node SSR preview verified. |
| Technical quality and accessibility | **8.5 / 10** | Strict TypeScript + ESLint `0` errors, dark-surface `--rb-signal` focus outlines, WCAG-oriented labels/landmarks/error summaries, clean `.output/` confidentiality audit; formal external screen-reader & Lighthouse lab captures remain Stage A5 tasks once real images load. |

**Primary remaining weaknesses**:
1. Absence of owner-supplied automotive, hero, and brand photographs (`public/images/`).
2. Unconfirmed production domain (`VITE_SITE_URL`) and target hosting adapter (`cloudflare-module` vs `node-server`) pending Stage A5 deployment setup.
3. No real-network Core Web Vitals field telemetry until assets and production host are live.
