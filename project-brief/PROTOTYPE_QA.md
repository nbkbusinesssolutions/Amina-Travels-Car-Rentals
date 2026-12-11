# Phase 04 — Independent rendered-prototype critique and QA

**Scope:** independent HTML/CSS/JS prototype rendered with local Chromium via Playwright `set_content`. Not a production Lovable build. Actual screenshots in package, no generated UI presentation used as evidence. The generated mockup board is rejected as not an actual browser rendering. Source images unavailable in runtime, generated hero concept labeled; model-independent type illustrations, text logo. Real font files not supplied; local Inter/Inter Display available for captured renders, user browser may fall back. No font distribution, actual-device, screen reader, full keyboard traversal, clipboard permission, production link, SSR, network rate leakage or CWV audit performed.

## Actual rendering checks

28 screen/viewport combinations: homepage, fleet, Swift detail, Swift enquiry at each width listed. `scrollWidth` vs clientWidth equal on all final tests. No failed loaded images and no page JS errors during these tests. Visible sampled buttons, CTA links, filter chips, input and select controls had height >=44 CSS px. This is a sampled height check, not a full WCAG target-size audit, not a guarantee of all interactive targets or no occlusion. Screenshots at six requested home widths; full pages captured at 1440 and 390; raw JSON records all combinations.

| Viewport | Final geometry | Rendered visual findings |
|---|---|---|
| 1440×900 | Pass width checks on four screens | Strong 5/7 hero with full vehicle, copy/action hierarchy, dock visible; lower sections require authentic images. Full desktop journey rendered and inspected at overview scale. |
| 1280×800 | Pass width checks on four screens | Same proportion and navigation; screenshot supplied; no assertion of exhaustive pixel audit at this viewport. |
| 1024×768 | Pass width checks on four screens | Initial hero overflow measured 70px; corrected minmax grid + width constraints. Later cropped car improved with independent photo ratio. Screenshot supplied. |
| 768×1024 | Pass width checks on four screens | Initially harsh crop; corrected landscape ratio, menu, four-cell dock, service index text/graphic hierarchy. Photo now smaller than desktop, acceptable tradeoff until actual portrait crop is supplied. |
| 390×844 | Pass width checks on four screens | Copy and two actions above image; dock begins within first viewport. Mobile hero screenshot and full route captures. Four homepage previews; service labels prioritized over description; sticky bar suppressed when hero actions visible. |
| 360×800 | Pass width checks on four screens | Narrow mobile headline reduced to 38px; screenshot supplied; no claim of real-device keyboard/visual behavior. |
| 320×800 | Pass width checks on four screens | Additional width/reflow test; 320px is a check, not a full 200% zoom test. |

## Demonstrated interaction checks (30/30 selected scenarios: 16 journey + 14 validation checks)

- Home dock sets self-drive category and returns ten catalogue listings.
- Swift search returns one listing; dedicated Swift detail hash route opens.
- Swift enquiry retains vehicle and pickup/return dates from homepage.
- Valid requirements advance to review, message contains correct vehicle; edit preserves date.
- Same-day rental without valid time ordering rejected.
- Switching to airport clears incompatible vehicle/return fields; airport direction appears in draft.
- Corporate has independent category and three listings, not airport.
- Clear returns 35 listings, show-more renders all 35, impossible search gives empty state, clear recovers.
- Mobile nav opens and closes via Escape.

Additional 14 validation checks passed: each of the six service forms blocked empty required inputs and advanced valid requirements to a correctly labeled review (including recurring corporate without a date); past-date and return-before-pickup scenarios were rejected. Service pages, FAQ and actual clipboard fallback were not fully tested. Full production validation matrix in IMPLEMENTATION.md. Actual WhatsApp or phone calls were intentionally not made. No bookings or availability verified. No source/production price leakage tested; prototype data contains no private rate fields. URL search state exists; exact back scroll/focus restoration not implemented. Browser time zones native date controls may display locale differently. Real screen reader and actual mobile keyboard behavior remain unverified.

## Visual critique: comparative, not measured conversion

| Criterion | Candidate rating / 10 | Findings and next action |
|---|---:|---|
| First impression | 8.0 | The cream/green split and large vehicle photo establish a clear automotive proposition. Concept image is visually credible but not evidence of real stock; authentic replacement mandatory. |
| Visual sophistication | 7.5 | Matte surfaces, sharp rules, asymmetrical service index and editorial proof create useful rhythm; genuine images needed to avoid illustration-led wireframe impression. |
| Typography | 8.0 | Inter Display at large scale, tighter heading tracking, readable labels; actual local font fallback on user devices not controlled. Production self-hosted font and line-wrap check required. |
| Composition | 8.0 | Hero subject and copy separately framed, dock below. Tablet original crop corrected; actual hero ratio must be validated with real photos. |
| Image quality | 5.5 | Strong conceptual hero, weak model differentiation in fleet, illustration repetition. Source photo pixels and logo absent. This is the primary blocker; not a final photo-led site. |
| Graphic originality | 7.0 | Route motif and location typography support hierarchy without fake dashboard. Generic car silhouettes are honest placeholders, not distinctive merchandising. |
| Section transitions | 8.0 | Paper → white catalogue → paper editorial → dark process → paper FAQ → sage → ink. Contrast supports navigation; no redundant forms. |
| Layout proportions | 8.0 | 5/7 hero, three-column fleet and 4/8 FAQ; 1024 overflow corrected; 768 photo smaller but complete. |
| Negative space | 7.5 | Strong hero and proof; service tiles require real photos to use blank space meaningfully; long mobile catalogue compressed via fewer previews. |
| Visual rhythm | 7.5 | Numbered editorial blocks, process line, restrained palette; repeated silhouette grid can look generic. |
| Responsive design | 8.0 | Seven width checks, intact hero crop, touch target sampling. Actual devices and zoom outstanding. |
| Mobile experience | 7.5 | Hero action above photo, compact catalogue rows, review summary before copy, no initial duplicate sticky bar. Real keyboard and sticky occlusion testing needed. |
| Brand personality | 7.0 | Local Hyderabad identity clear, provisional text logo and generated hero weaken ownable identity. |
| Customer clarity | 8.5 | Six services and real CTA semantics; no unsupported instant booking. |
| Conversion effectiveness (heuristic) | 8.0 | Contextual requirements and review remove dead-end generic messages; no measured conversion data, real handoff not tested. |

### Against each of the six original references

R01 CityRide: retains approachable rental clarity and dock action; editorial hero provides stronger image/copy separation, but CityRide's real-looking multiple vehicle thumbnails are more immediately recognizable. R02 CityZip: candidate has less noisy color/action competition and no pricing tiers, fake ratings or app; CityZip's bright CTA is more visually immediate, so retain deliberate dark high contrast rather than adding saturated blocks. R03 Vantage: candidate uses strong display scale, ruled dark process and asymmetric FAQ without dealership or neon. Vantage still wins on cinematic image presence and photo-led inventory; improve real hero and gallery, not effects. R04 Summit: reference excels at consistent photographic inventory, clear metadata and compact cards. Candidate's catalogue route and quote context are more relevant to rentals but the placeholders are visibly less persuasive. R05 Amber Drive: candidate rejects e-commerce clutter and excessive glow, uses clear service tiles and two purposeful mobile contact actions. Amber's rich category photos show why the actual service imagery matters. R06 DriveEasy: closest journey orientation, green/light palette and rental form; candidate's separate dock avoids overlaying cars/text and separates enquiry from confirmed booking. DriveEasy's lifestyle photography and genuine-looking merchandising still exceed the candidate's current image depth. Do not imitate its testimonials, destinations or app without evidence.

### Is it generic AI/Lovable-looking?
Not at the hero composition or section-structure level: distinct 5/7 editorial frame, strong typographic spacing, local typographic proof and useful route sequence are coherent. However, the fleet's repeated generic illustrations and absent authentic logo still make the lower page feel like a polished design study rather than a high-end finished business site. The weakness is content authenticity, not lack of gradients or motion. Replace with exact-model verified photos and genuine logo before final approval; inspect actual crop, model differentiation, licensing and real mobile render. No claim of top-agency final quality yet.

### Iterations and limitations

1. 1024 viewport: 1094px scroll width; fixed by explicit minmax grid and image sizing. All 28 final width checks pass.
2. Dock inputs initially 36px; raised to >=44px. Sampled control height checks now pass.
3. At 768 and 1024, tall stage cropped car ends; independent landscape aspect ratio improves whole-vehicle view. Rechecked 768 screenshot visually.
4. Removed repetitive hero crop from service index, reduced mobile featured list to four, adjusted service icon positioning, moved mobile review summary above copy.
5. Initial keyboard-focus bar visibility change caused a detail click failure. Removed focusout-triggered overlay and used visualViewport resize heuristic instead; detail and full test rerun passed. Actual on-device keyboard still untested.
6. Programmatic main focus outline had framed the entire page; removed noninteractive main border, retained interactive focus indicators. Full manual accessibility audit remains pending.

**QA verdict:** layout/interaction candidate ready for user review; **not release-ready**. Authentic photography/logo, model and service verification, actual production code and price-removal QA remain required. Scores are qualitative and do not represent performance, compliance, user testing or conversion measurement.
