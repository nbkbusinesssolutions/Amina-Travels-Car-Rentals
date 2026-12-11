# Final visual refinement report — photography, layout, responsive presentation

Date: 11 December 2026
Baseline: `main` @ `114c073` (initial commit)
Working branch: `visual-refinement` (local only — not pushed, not merged, not deployed)

## 1. Defects found in the running site

Measured in a browser at 1440, 768, 390, 360 and 320 px before any edit.

| # | Defect | Measured evidence | Root cause |
| - | ------ | ----------------- | ---------- |
| 1 | The homepage hero had no photograph at all | `BRAND_ASSETS.hero.available` was `false`; `public/images/hero/` held only `.gitkeep`; the hero rendered a vector stage | Asset was never re-enabled after the migration; the file was never placed in `public/images/hero/` |
| 2 | Service photographs were shallow strips | Desktop 352 × 70 px; mobile 144 × 62 px; tablet 198 × 70 px | Fixed `height: 62px/70px/76px` on `.rb-service-visual` |
| 3 | Service photographs were cropped to useless fragments | Coach tile showed only the nose; motorcycle tile showed only the engine | `object-fit: cover` on a 16:10 master inside a 2.3:1–5:1 strip |
| 4 | Three service tiles showed the same car | `service-wedding.webp`, `service-airport.webp` and `fleet/bmw-luxury-alpine-white.webp` were byte-identical (md5 `637ab8bf…`) | Duplicate files copied into `public/images/services/` |
| 5 | Featured vehicle cards used a narrow vertical photo on mobile | Card columns `133px + 208px`; photo 133 × 236 px (portrait crop of a 16:10 photo) | Base `.rb-vehicle-card` used `39fr / 61fr` below 768 px |
| 6 | Wheels, bumpers and sills were clipped on every card and detail page | `object-fit: cover` + `object-position: center 62%` on all vehicle images | One generic crop rule applied to 16:10 cars, 4:3 motorcycles and 16:9 coaches |
| 7 | Vehicle scale looked inconsistent between comparable cards | Cover-cropped 16:10 cars, 4:3 bikes and 16:9 coaches filled their frames differently | Same crop rule, no aspect-aware stage |
| 8 | Multi-megabyte PNG masters were used for small cards | 4 motorcycle PNGs 2.08–2.29 MB, Range Rover 1.92 MB, Legender 2.01 MB; no `srcset` | Masters shipped directly; no derivatives |
| 9 | Fleet footnote said “Type illustrations are temporary placeholders while owner-supplied vehicle photography is pending” while real photographs were displayed | Visible on `/fleet` | Stale copy from before photography arrived |
| 10 | Detail and service stages had built-in padding, producing a double frame | `padding: 34–36px 20px 18px` on stages that also contained a full-bleed photograph | Padding intended for the vector fallback |

## 2. What changed

### Hero

- The hero now uses an owner-supplied studio photograph already in the verified fleet catalogue
  (`range-rover-evoque-fuji-white.webp`). No photograph was generated, recoloured or retouched.
- Desktop: text ≈ 42 %, photograph ≈ 58 % (`5fr / 7fr`), stage 743 × 464 px at 1440.
- Mobile: headline, copy, actions, then a full-width 343 × 229 px photograph (3:2 stage).
- `sizes="(min-width:1024px) 58vw, (min-width:768px) 48vw, 100vw"` and `fetchpriority="high"` on the LCP image.
- The photograph is displayed with `object-fit: contain` on a stage whose colour is sampled from the
  photograph itself, so the vehicle is never cut and no letterbox frame is visible.

### Service discovery (6 services)

- Mobile: 2 columns; photo stage 165 × 103 px at 390 px, 150 × 93 px at 360 px.
- ≤ 345 px: one column, photo 271 × 169 px.
- Tablet (768–1023): 2 columns, 344 × 215 px stages.
- Desktop (≥ 1024): 3 equal columns, 421 × 263 px stages; the self-drive anchor keeps its dark
  treatment and signal-coloured index.
- Wedding now shows the wedding-category Jaguar XF; airport keeps the BMW; corporate keeps the Audi,
  so no two tiles show the same photograph.
- Index numbers became small chips over the photograph; the tile is photo-first at every breakpoint.

### Featured fleet

- Below 768 px: single-column, photo-first cards (341 × 213 px photo at 390 px) instead of a
  133 × 236 px vertical slice.
- Tablet: 2 columns; desktop: 3 columns, 420 × 262 px photo stage.
- All vehicle photographs use `object-fit: contain` on a per-asset sampled stage colour, so the whole
  vehicle, wheels, mirrors and contact shadow are visible and comparable models share one scale.
- Hover enlargement reduced from 2.5 % to 1 % and no longer crops the subject.

### Catalogue, detail pages and service pages

- Same stage system applied to the catalogue grid (3 / 2 / 1 columns) and to every detail stage.
- Motorcycle detail stages stay 4:3, coach stages 16:9; both contain the whole vehicle.
- No route, filter, search or enquiry behaviour was changed. All 35 vehicle records, ids and the six
  services are unchanged.

### Typography and copy

- Fleet footnote corrected to: “Photographs are representative of the vehicle type on record.
  Recorded specifications require confirmation by the team.”
- No marketing copy was added or removed elsewhere.

## 3. Final layout by viewport

| Viewport | Service grid | Service photo | Featured grid | Featured photo | Catalogue |
| -------- | ------------ | ------------- | ------------- | -------------- | --------- |
| 1440 | 3 × 423 px | 16:10, 421 × 263 | 3 × 421 px | 16:10, 420 × 262 | 3 columns |
| 1280 | 3 × 368 px | 16:10 | 3 columns | 16:10 | 3 columns |
| 1024 | 3 columns | 16:10 | 3 columns | 16:10 | 3 columns |
| 768 | 2 × 345 px | 16:10, 344 × 215 | 2 × 343 px | 16:10, 342 × 213 | 2 columns |
| 430 | 2 × 183 px | 16:10 | 1 column | 16:10 | 1 column |
| 390 | 2 × 166 px | 16:10, 165 × 103 | 1 × 343 px | 16:10, 341 × 213 | 1 column |
| 360 | 2 × 151 px | 16:10, 150 × 93 | 1 × 313 px | 16:10, 311 × 194 | 1 column |
| 320 | 1 × 273 px | 16:10, 271 × 169 | 1 × 273 px | 16:10, 271 × 169 | 1 column |

No horizontal overflow at any tested width (`scrollWidth` ≤ viewport at 1440, 768, 390, 360, 320).

## 4. Source files modified

- `src/lib/ameena-assets.ts` — hero asset enabled; service assets repointed to single physical files;
  `fit: contain` for studio photography; `PHOTO_WELLS` map and `assetWell()` helper.
- `src/components/ameena/roadbook-graphics.tsx` — `srcset`/`sizes` support in `AssetMedia`,
  `buildAssetSrcSet()`, hero `sizes`.
- `src/components/ameena/vehicle-card.tsx` — sampled stage colour, responsive `sizes`.
- `src/components/ameena/home-sections.tsx` — service stage colour and `sizes`.
- `src/styles.css` — hero, service mosaic, vehicle card, detail and service stages; breakpoints.
- `src/routes/fleet/index.tsx` — corrected catalogue footnote.
- `src/test/fleet-data.test.ts` — asset check now verifies that the referenced file exists on disk
  (service slots may share a verified fleet photograph) instead of enforcing a folder prefix.
- `public/images/fleet/` — PNG masters converted to WebP, 84 resized derivatives added, one duplicate
  master removed.
- `public/images/services/` — six duplicate files removed (their slots now use the fleet photograph).

## 5. Verification performed

| Check | Result |
| ----- | ------ |
| `npx tsc --noEmit` | exit 0 |
| `npx eslint .` | exit 0, 0 errors (12 pre-existing warnings in `src/components/ui/*`) |
| `npx prettier --check` (changed files) | pass |
| `npx vitest run` | 7 files, 39 tests, all pass |
| `npx vite build` | exit 0, Nitro output generated |
| Homepage images | 13/13 loaded, 0 broken, 0 failed requests after a clean reload |
| Console | no hydration error #418 and no critical error on the homepage |

Visual evidence: `project-brief/visuals/final-refinement/` (before and after pairs for homepage 1440,
390 and 360, hero, service section, featured fleet, catalogue, wedding / motorcycle / coach
collections, and three vehicle detail pages).

## 6. Not verified / remaining problems

- No Lighthouse, Core Web Vitals, field data or network-throttling measurement was run. Payload figures
  in `IMAGE_OPTIMIZATION_REPORT.md` are file sizes, not measured transfer times.
- The production defects listed in section 18 of the brief (hydration #418, duplicate head metadata,
  sitemap, canonical, CSP, invalid-vehicle HTTP status, Netlify badge overlap) were **not** re-tested
  against the live Netlify deployment in this pass. The local build was checked only for a clean
  homepage console.
- The hero is a reused studio catalogue photograph, not a dedicated campaign photograph. A wide
  editorial hero shot would still improve the section most.
- `new-malakpet-proof.webp` and the brand logo are still missing, so those two blocks keep their
  designed graphic fallbacks.
- Service photography is a subset of fleet photography; dedicated service campaign images do not exist
  in the repository.
- Studio backgrounds carry a soft vignette, so the sampled stage colour is an approximation. The join is
  invisible on 16:10 stages (identical aspect); on 4:3 and 16:9 stages a very slight tonal step remains.
- Two fleet listings (`wedding-bmw` and `airport-sedan`) share one master photograph by record, as do
  `wedding-fortuner` and `wedding-fortuner-type-3`. Both pairs now reference one file each. This is an
  image-association question for the owner, not a code defect.

## 7. Deployment state

All work is committed on the local branch `visual-refinement`. `main` is untouched, nothing was pushed,
merged or deployed, and Netlify was not triggered.
