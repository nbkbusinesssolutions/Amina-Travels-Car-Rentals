# Motion and hero refinement — implementation report

Branch: `visual-refinement`. Local checkpoint only. Nothing pushed, merged or deployed.

Date: 11 December 2026.

## 1. Hero photograph — not integrated (asset missing)

The brief says a new campaign hero photograph was placed in the project folder.
I searched for it before writing any code:

- `public/images/hero/` contains only `.gitkeep`.
- `public/images/brand/` contains only `.gitkeep`.
- `incoming images/cars/` contains five vehicle photographs already used by the
  fleet (Ertiga, Fortuner, Innova, Innova Crysta, XL6). None is a campaign hero.
- No other new image file exists in the project or the chat folder.

Because the asset is missing, the verified Range Rover hero stays in place. I did
not substitute an unrelated photograph.

The slot is ready for the owner file. To add it later:

1. Put the master at `public/images/hero/ameena-hero.webp`.
2. Generate `-640`, `-960` and `-1280` WebP derivatives next to it.
3. Point `BRAND_ASSETS.hero` in `src/lib/ameena-assets.ts` at the new path, set
   `available: true`, and set its real `width`, `height` and `alt`.
4. Add its edge colour to `PHOTO_WELLS`.

The hero frame is 16:10 at every width, so a 16:10 master needs no change. A
different ratio needs one line in `src/styles.css` (`.rb-hero-photo`).

## 2. Motion system

One small system, no animation dependency added. `framer-motion` was already in
`package.json` and is not used for this work.

- **Tokens** (`:root`): `--rb-dur-instant` 140 ms, `--rb-dur-micro` 200 ms,
  `--rb-dur-component` 280 ms, `--rb-dur-reveal` 500 ms, `--rb-dur-hero` 760 ms,
  plus the existing `--rb-ease-std` = `cubic-bezier(0.2, 0.75, 0.25, 1)`.
- **Arming**: a small script in the document head adds `rb-motion` to `<html>`
  only when the user has no reduced-motion preference. Hidden states exist only
  under that class, so the page is fully visible without JavaScript.
- **Safety net**: if the app has not started within 4 s, `rb-motion-settled`
  makes all revealed content visible. A running app sets `data-rb-hydrated`.
- **Reveals**: `src/lib/use-in-view.ts`, one `IntersectionObserver` per block,
  disconnected after the first intersection. Content never animates twice.
- **Reduced motion**: no class is armed, so no hiding, no intro, no movement.
  A media block also forces revealed content to its final state.

## 3. What was implemented

| Area | Change |
| --- | --- |
| Opening | `src/components/ameena/brand-intro.tsx`: forest-green overlay, cream wordmark, sage line, amber dashed road with a marker, 640 ms total, removed from the DOM, `pointer-events: none`, `aria-hidden`, once per session |
| Hero entrance | H1 split into three overflow-masked lines (same H1 text), staggered 60/120/180 ms; eyebrow, body and actions fade in; photo reveals with a clip-path and a 1.035 → 1 drift; index and caption tags follow; all offsets start under the intro and settle by about 1.1 s |
| Scroll reveals | Section heads, service mosaic, featured grid, local block, process rail, FAQ block and closing band; 16 px rise, 460–500 ms, 60 ms stagger, one time only |
| Roadbook graphics | Process steps enter in sequence; the local route line draws and its amber waypoint appears |
| Cards | Existing 2 px lift kept; the service arrow now travels up-right on hover and keyboard focus; pointer-capability gate for hover motion |
| Buttons | Arrow shifts 2 px on hover, pressed state drops the lift and scales to 0.99 |
| Navigation | Underline drawn with `scaleX` from the left; active route keeps its line; mobile menu slides in with staggered items |
| Journey dock | Field highlights on focus-within |
| Fleet filters | Grid fades in only when the category changes, not on each keystroke |
| Enquiry | Step panels enter with a short directional slide; schema, validation, WhatsApp message and confirmation meaning untouched |
| FAQ | `::details-content` height animation with `interpolate-size`; no fixed heights, no clipped answers, instant in browsers without support |

## 4. Verification (real browser, Chromium)

Viewports: 1440, 768, 390 and 360 px. Screenshots are in
`project-brief/visuals/motion/`.

| Check | Result |
| --- | --- |
| Intro, fresh visit | Forest green `rgb(16, 60, 50)` covers the viewport, opacity 1 at start, 0.48 after 250 ms, 0 by 640 ms; node removed after hydration |
| Intro, returning visit | `rb-intro-seen` from `sessionStorage` keeps it off; no replay on internal navigation |
| Hero frame | 1.600 ratio at 1440 (743×464), 768, 390 (343×214) and 360; no bands, no stretch |
| Hero text | `#hero-title` reads "Find the right vehicle for your journey."; masked lines are one row each at 41 px (390) and 38 px (360) |
| Horizontal overflow | 0 at all tested widths |
| Reveals | All blocks reach opacity 1 after scroll; process steps 1–1–1–1; service tiles 1 |
| Mobile menu | Opens with 6 items, Escape closes it |
| FAQ | Opens, answer paragraph 70 px tall and visible, icon rotates |
| Fleet filter | 9 cards → 3 cards on category change; grid transition applied; no overflow |
| Enquiry | Step 1 → step 2 reached with a valid draft; review card and summary intact ("Wedding & Events, 20 Dec 2026, Banjara Hills") |
| Reduced motion (390) | No `rb-motion` class, intro `display: none`, all reveal blocks opacity 1, no transforms, no overflow |
| Console | No console messages or failed requests in the checked sessions |

## 5. Automated checks

- `npx tsc --noEmit` — 0 errors
- `npx eslint .` — 0 errors, 12 pre-existing warnings
- `npx vitest run` — 39 of 39 tests pass
- `npx vite build` — success

## 6. Changed files

- `src/styles.css` — motion tokens, intro, hero choreography, reveals,
  interactions, menu, dock, fleet grid, enquiry stages, FAQ, reduced motion
- `src/lib/use-in-view.ts` — new reveal hook
- `src/components/ameena/brand-intro.tsx` — new opening overlay
- `src/components/ameena/home-sections.tsx` — masked hero lines, reveal
  references, process trigger, hydration marker
- `src/routes/index.tsx` — mount the opening on the homepage
- `src/routes/__root.tsx` — head script for motion arming and the safety net
- `src/routes/fleet/index.tsx` — category-keyed results grid
- `src/components/ameena/enquiry-experience.tsx` — stage classes on both panels
- `project-brief/visuals/motion/` — this pass's screenshots

Not changed: fleet data, 35 listings, six services, photographs, assets, routes,
enquiry schema, WhatsApp text, SEO head, filter logic.

## 7. Remaining issues

- The owner's hero photograph is still missing (section 1).
- The hero is still a reused catalogue studio shot, not a campaign image.
- The opening is a short decorative overlay; it does not measure loading and
  does not wait for below-the-fold images.
- In the Vite dev server, hydration can take 1–3 s because of unbundled modules;
  until it runs, below-the-fold reveals stay hidden and the already-faded intro
  node stays in the DOM. The production build is hydrated from one bundle.
- FAQ height animation needs `::details-content` support (Chrome, Edge 131+,
  recent Safari). Other browsers open instantly with no clipped text.
- Motion was observed in Chromium only. No Safari, Firefox, real phone,
  Lighthouse or Core Web Vitals run.
- Pre-existing and untouched: no canonical link, sitemap follows request host,
  no logo file, two listings share one photograph, 42 px skip link.
