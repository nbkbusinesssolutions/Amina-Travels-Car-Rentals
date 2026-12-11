# Final visual verification — post-implementation quality control

Date: 11 December 2026
Baseline: branch `visual-refinement`, commit `ec3c37c` (previous refinement pass). `main` @ `114c073` untouched.
Scope: verify the previous photography/layout pass in a real browser, correct confirmed defects, re-test.
Status: **stopped at the visual approval gate.** Nothing was pushed, merged, published or deployed.

## 1. Previous improvements verified

| Item from the previous pass | Verified how | Result |
| --------------------------- | ------------ | ------ |
| Hero shows an owner photograph instead of a vector stage | Rendered homepage at 1920/1440/1366/1024/768/390 | Present — `fleet/range-rover-evoque-fuji-white.webp`, 16:10 |
| Service photographs are no longer strips | Measured `.rb-service-visual` at 9 widths | 421×263 at 1440, 344×215 at 768, 165×103 at 390, 271×169 at 320 |
| Service photographs show the whole vehicle | `object-fit` on every service image, visual check | `contain` everywhere; no wheels, bumpers or roofs cut |
| Three service tiles no longer show the same car | Visual check of the six tiles | Swift, Jaguar XF, BMW, Audi, Traveller, Bullet — six different photographs |
| Featured cards are photo-first on mobile | Measured `.rb-featured-grid` | 1 column below 768, photo 341×213 at 390 |
| Vehicle photographs are not cropped | `object-fit` check on 6 featured cards, catalogue and 3 detail pages | `contain`; stage colour sampled per photo |
| Responsive images are delivered | `currentSrc` of a featured card | `maruti-swift-fire-red-640.webp` at DPR 1 (640 px file for a 420 px card); the browser reports density-corrected intrinsic widths (432 / 358), which is expected with `srcset` |
| Multi-megabyte PNG masters removed | File listing + image dimensions | Masters are 1920×1200 / 1920×1080 WebP with `-640/-960/-1280` derivatives |
| Fleet footnote copy corrected | Rendered `/fleet` | “Photographs are representative of the vehicle type on record…” |
| All 35 records, six services, filters and quote flow intact | Route sweep + tests | 39 tests pass, all routes return 200 |

## 2. Additional defects found and corrected

Every defect below was measured first, then fixed, then measured again.

### D1 — Hero stage was taller than the hero photograph at 1024–1366 px

- Measured before: `.rb-hero-photo` was **533 × 410** at 1024 (ratio 1.30) and **663 × 440** at 1366 (ratio 1.51).
  The photograph is 1585 × 992 (16:10), so `contain` left visible empty bands above and below the car.
- Cause: `min-height: 410px` (≥1024) and `min-height: 440px` (≥1280) overrode `aspect-ratio` and stretched the figure
  to the height of the text column.
- Correction: both `min-height` rules removed. The stage now follows its aspect ratio in every case.

### D2 — Hero stage ratio did not match the master photograph

- Measured before: stage `3 / 2` at ≤767 px and `1.48 / 1` at 768–1023, image ratio 1.598.
- Effect: a 7–9 px flat band of `--rb-photo-well` above and below the photograph on phones and tablets.
- Correction: one ratio for the hero at every width, `16 / 10`, matching the 1585 × 992 master.
- Measured after: 273×171, 313×196, 343×214, 383×239, 341×213, 533×333, 663×414, 743×464, 751×470 — ratio 1.600 at all nine widths.

### D3 — Mobile service titles wrapped unevenly

- Measured before at 390: 4 of 6 titles on two lines; at 360: 6 of 6 on two lines. Tiles in the same row then had
  different body heights and the arrow marks sat at different heights.
- Cause: 16 px title, 12 px side padding and an 18 px arrow inside a 167 px card.
- Correction: below 480 px the title is 15 px and the body padding is `10px 10px 11px` with a 6 px gap.
- Measured after at 390: 5 of 6 titles on one line, 4 of 6 at 360. “Wedding & events”, “Airport transfers”,
  “Corporate travel” and “Buses & coaches” still wrap at 360 — a 150 px card cannot hold those strings at a
  legible size unless the arrow is removed, which would weaken the affordance. Left as is and recorded in §6.

### D4 — Footer links were below the smallest allowed touch height

- Measured before: every footer link 38 px tall; DESIGN.md sets a 44 px minimum.
- Correction: `min-height: var(--rb-touch-min)`. Measured after: 44 px.

## 3. Final responsive column arrangements

Measured in the running site after the corrections. `overflow = scrollWidth − clientWidth`.

| Viewport | Hero photo | Service grid | Service photo | Featured grid | Featured photo | Overflow | Page height |
| -------- | ---------- | ------------ | ------------- | ------------- | -------------- | -------- | ----------- |
| 1920 | 751 × 470 | 3 columns | 426 × 266 | 3 columns | 425 × 265 | 0 | 4935 |
| 1440 | 743 × 464 | 3 columns | 421 × 263 | 3 columns | 420 × 262 | 0 | 4917 |
| 1366 | 663 × 414 | 3 columns | 375 × 235 | 3 columns | 374 × 234 | 0 | 4668 |
| 1024 | 533 × 333 | 3 columns | 301 × 188 | 3 columns | 300 × 187 | 0 | 4338 |
| 768 | 341 × 213 | 2 columns | 344 × 215 | 2 columns | 342 × 213 | 0 | 5357 |
| 430 | 383 × 239 | 2 columns | 185 × 115 | 1 column | 381 × 238 | 0 | 6887 |
| 390 | 343 × 214 | 2 columns | 165 × 103 | 1 column | 341 × 213 | 0 | 6882 |
| 360 | 313 × 196 | 2 columns | 150 × 93 | 1 column | 311 × 194 | 0 | 6966 |
| 320 | 273 × 171 | 1 column | 271 × 169 | 1 column | 271 × 169 | 0 | 8033 |

Catalogue on `/fleet`: 1 column below 768, 2 columns from 768, 3 columns from 1024. Detail stages: 16:10 cars,
4:3 motorcycles, 16:9 coaches. Service pages: 3 columns at ≥1024, 2 at 768–1023, 1 below 768.

Below 768 px the curated homepage grid shows 4 of its 6 cards; the last two are hidden by the existing
`.rb-featured-card:nth-child(n + 5)` rule from the base project, and the “View all 35 listings” action stays visible.

## 4. Image rendering behaviour

- Every stage is `object-fit: contain`; no photograph is cropped, stretched or distorted at any width.
- Stage colour comes from `assetWell()` — a sampled colour per photograph — so a contained vehicle does not sit in a
  contrasting frame. Cars (16:10) fill a 16:10 stage exactly; coaches (16:9) and motorcycles (4:3) fill their own
  aspect stage on detail pages and sit in a 16:10 stage on cards, where the sampled colour hides the side difference.
- The hero is now a 16:10 stage at every width, so it generates no band at all.
- `srcset` 640/960/1280 + master with per-component `sizes`; `fetchpriority="high"`, `loading="eager"` on the hero only.
- Every image has descriptive alt text (13 images on the homepage, 0 empty alt). Width and height attributes are set,
  so the reserved space prevents layout shift.
- Photographs are the owner's originals; nothing was generated, recoloured or retouched in this pass.

## 5. Technical verification

| Check | Command / method | Result |
| ----- | ---------------- | ------ |
| TypeScript | `npx tsc --noEmit` | exit 0 |
| Lint | `npx eslint .` | 0 errors, 12 pre-existing warnings (`src/components/ui/*`) |
| Tests | `npx vitest run` | 7 files, 39 tests, all pass |
| Production build | `npx vite build` | exit 0, Nitro output generated |
| Horizontal overflow | `scrollWidth − clientWidth` at all 9 widths | 0 at every width |
| Layout shift | `PerformanceObserver` (`layout-shift`) on load | CLS 0.0000 at 1440, 0.0001 at 390 |
| Console | homepage console at 390 and 1440 | no errors, no hydration warning |
| Routes | `/`, `/fleet`, 6 service pages, 3 detail pages, `/enquiry` | all HTTP 200, no console errors |
| Broken images | all inspected pages | 0 |
| Metadata | head of the homepage | exactly 1 `<title>`, 1 meta description |
| Sitemap / robots | `/sitemap.xml`, `/robots.txt` | HTTP 200; URLs follow the request host |
| Quotation controls (mobile) | `/enquiry` at 390, empty submit | blocked with “Choose a service.”, stays on step 1 |
| Public pricing | text scan of 11 routes | no `₹`, `Rs`, `INR`, `/day` or “per day” |
| Keyboard focus | focus the hero primary action | 3 px solid focus ring (`#146C9C`) visible |
| Mobile menu | open at 390, `Escape` | 4 links + call action, closes on `Escape` |
| Wedding vehicles | `/services/wedding` visual check | all white saloons and SUVs |
| Touch targets | footer links | 44 px after correction |

## 6. Remaining weaknesses (not fixed)

1. **360 px service titles.** Four of six wrap to two lines. Fixing it without shrinking type further would need the
   arrow chip removed at that width, which trades an affordance for tidy text. Left as a judgement call for the owner.
2. **1024 px hero balance.** The photograph is 533 × 333 while the text column is 410 px tall, so the photo is centred
   with empty space above and below it. The photograph itself has no band; the empty space is section rhythm, not a crop.
3. **Hero photography.** The hero reuses a catalogue studio shot of the white Range Rover Evoque. A dedicated wide
   campaign photograph would still improve this section most. No new photography exists in the repository.
4. **No canonical link.** The homepage renders 1 title and 1 description but no `<link rel="canonical">`. This is
   pre-existing and was not changed here.
5. **Sitemap host.** `/sitemap.xml` echoes the request host, so on the dev server it lists localhost or preview URLs.
   The production host was not deployed or checked.
6. **Shared masters.** `wedding-bmw` and `airport-sedan` share one file, as do `wedding-fortuner` and
   `wedding-fortuner-type-3`. This is a record-level choice for the owner, not a code defect.
7. **Missing assets.** No logo file and no `new-malakpet-proof.webp`; the designed graphic fallbacks are still used.
8. **Not measured.** No Lighthouse, Core Web Vitals, field data, real-device or network-throttling test was run. All
   screenshots are DPR 1 in Chromium at the listed viewport sizes. Reduced-motion CSS exists but was not re-verified
   visually this pass. The 42 px skip link is still under 44 px.
9. **Automated accessibility.** No axe or Lighthouse audit was run; only the manual checks in §5.

## 7. Exact changed files

Source (this pass):

- `src/styles.css`
  - hero `aspect-ratio` `3 / 2` → `16 / 10` (base rule)
  - removed `.rb-hero-photo { aspect-ratio: 1.48 / 1 }` (768 block)
  - removed `.rb-hero-photo { min-height: 410px }` (1024 block)
  - removed `.rb-hero-photo { min-height: 440px }` (1280 block)
  - added `@media (max-width: 480px)` block for `.rb-service-body` and `.rb-service-title`
  - `.footer-grid a` `min-height: 38px` → `var(--rb-touch-min)`

Documentation and evidence (new):

- `project-brief/FINAL_VISUAL_VERIFICATION.md` (this file)
- `project-brief/visuals/final-verification/` — 30 screenshots + index

No component, route, data, asset or test file was modified in this pass.

## 8. Deployment state

Work is on the local branch `visual-refinement` only. `main` is untouched, nothing was pushed, merged, published or
deployed, and Netlify was not triggered. The website is waiting for owner visual approval.
