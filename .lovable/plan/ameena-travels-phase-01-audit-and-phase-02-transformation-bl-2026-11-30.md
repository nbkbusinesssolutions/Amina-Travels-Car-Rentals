# Ameena Travels — Phase 01 Audit and Phase 02 Transformation Blueprint

## Audit verdict
**Business:** a Hyderabad rental service for wedding vehicles, self-drive cars, group coaches, airport transfers, corporate transport, and motorcycles. **Surface:** persuasive service site with an operational fleet catalogue. **Conversion:** structured enquiry that can complete in WhatsApp.

### Confirmed strengths
- The local preview has two pages (`/`, `/fleet`), one H1 per page, 35 vehicles, loaded imagery, working search/category filtering, telephone, WhatsApp, and map links.
- At 1440×900, 1024×768, 768×1024, and 390×844 the inspected pages had no horizontal overflow.
- The deep-green/gold palette, full-bleed automotive image, contact visibility, and fleet-first foundation are worth preserving.

### Priority audit findings
1. **Booking is the critical gap.** The hero captures vehicle type/date but “Explore fleet” discards them; WhatsApp receives only loose text. There is no pickup/return, service-specific request, availability, structured lead, confirmation, or recovery state.
2. **Decision evidence is incomplete.** Most cards give only “Custom quote”; self-drive cards omit verified inclusions, kilometres, deposit, pickup/delivery, documents, eligibility, and cancellation information. “Transparent pricing” is therefore not substantiated by the experience.
3. **Claims require validation.** The site currently shows years, client counts, rating, punctuality, and support promises. These came from the supplied source but were not independently verified. Retain only with client proof.
4. **The hero is beautiful but commercially vague.** “Arrive in prestige.” does not state the service, city, or booking result in five seconds. The current hero has four competing actions and low-contrast mobile type over a detailed car crop.
5. **The catalogue is browseable, not yet a showroom.** Working search/categories should remain, but fleet discovery needs filters, detail views, service terms, shareable active state, availability request, and comparable information.
6. **Visual evidence lacks one art direction.** Cinematic dark hero/service images sit beside studio-white vehicle cut-outs. This feels assembled rather than authored. The homepage also repeats tracked eyebrow + display headline + card grid patterns.
7. **Accessibility and route gaps are concrete.** No skip link; the mobile menu has no Escape/focus management; fleet search lacks a clear visible label; and footer About/Contact controls have no target on `/fleet`.
8. **SEO/technical gaps are concrete.** Per-route titles/descriptions/OG text and favicon exist. Canonicals, `og:url`, share image, JSON-LD, sitemap, robots sitemap reference, theme color, legal pages, image dimensions/loading policy, and production Core Web Vitals evidence do not.

### Market implication
Local competitors expose terms such as price, delivery, mileage/deposit or eligibility, flight support, and WhatsApp confirmation early. Premium mobility examples use image-led discovery, clear filters, rate context, and short mobile enquiry paths. [Ridehire](https://ridehire.in/) [GadiRide](https://gadiride.com/) [Myles](https://www.mylescars.com/about-self-drive) [Rovan](https://condisc.net/work/rovan-car-rental) [Superior](https://www.nxfold.com/projects/superior)

### Research limitations
This is based on the local preview, source, four inspected viewport sizes, and public search excerpts. It does not verify business claims, Google Business Profile data, live availability/policies, analytics, production Web Vitals, legal requirements, or screen-reader output.

## Recommended creative direction
### Three considered directions
1. **Deccan Grand Touring — recommended.** Retain and refine the green/gold world as the atmosphere of a late-evening Hyderabad departure: petrol-green lacquer, smoked graphite, restrained brass route markers, cinematic road-light imagery, and technical booking controls. This makes the brand feel local and automotive rather than generic “luxury.”
2. **Airport Modernism.** Stone-grey, aviation blue, route-grid graphics, condensed sans display, and brighter daylight service imagery. Strong for airport/corporate, but risks making weddings and motorcycles feel too utilitarian.
3. **Celebration Atelier.** Ink-black, ceremonial marigold, rich event imagery, and oversized editorial typography. Strong for weddings, but narrows the broader self-drive and corporate offer.

### Direction contract
Use **Deccan Grand Touring** with a committed palette: deep petrol canvas, smoke-toned elevated surfaces, a restrained brass action accent, and WhatsApp green reserved solely for live contact. Replace Playfair Display/DM Sans with **Instrument Serif** for occasional editorial display and **Manrope** for navigation, controls, specifications, and long-form clarity. No italic-highlighted headline words, repetitive eyebrows, faux brand-marque rail, purple glow, floating glass cards, or generic “luxury” copy.

### Proposed `DESIGN.md` contract
- **Business kind / mode:** service + product catalogue; persuade home, operate fleet.
- **World reference:** an illuminated Deccan highway marker and a premium vehicle instrument cluster, not a hotel-lobby luxury template.
- **Typography:** Instrument Serif for display only; Manrope 400/500/600/700 elsewhere; tabular figures for prices/dates.
- **Geometry:** 1280px content line, 20px mobile / 64px desktop gutters, 8px controls, 10px cards, 0px image frames, hairline tonal borders, no decorative shadows.
- **Media:** real client-owned vehicle, chauffeur, handover, wedding-decor, airport, coach, and motorcycle-in-use images. Use one aspect-ratio system; no white cut-outs beside cinematic photography.
- **Voice:** editorial but direct. Primary CTA: **Request a vehicle**. State city, service, and next step; remove unsupported superlatives and statistics.

## Section blueprint
- **Header:** Preserve visible phone and CTA. Redesign as opaque, high-contrast navigation with service menu, “Fleet” priority, route-aware anchors, a skip link, and keyboard-complete mobile sheet.
- **Hero:** Replace the four-control panel with an asymmetric editorial composition: concise Hyderabad service proposition, one primary request CTA, one fleet CTA, verified proof only, and an availability request module that visibly carries user input forward.
- **Service navigator:** Replace the decorative brand rail and three-card collection with six service pathways. Each has an authentic use image, one verified operational fact, and a distinct request action.
- **Trust/process band:** Introduce a short “How it works” route from request to confirmation, then only verified operational proof. Remove unsupported statistics or defer them pending evidence.
- **Fleet showroom:** Keep search/categories; introduce intent filters, availability/date state in URL, consistent vehicle media, comparison-ready specs, detail route/drawer, inclusions/terms, and a prefilled service-aware request.
- **Service narratives:** Wedding: event schedule/decor request. Self-drive: dates, documents, rules, cost context. Coaches: seats/route/guest count. Airport: flight/date/luggage. Corporate: company/event/fleet count. Bikes: licence/rider experience/date. No policies/prices will be invented.
- **Closing/contact/footer:** Keep map, address, call and WhatsApp. Add a minimal verified request form, expected-response message only if supplied, legal pages, and functional links from every route.

## Motion direction
- **Hero:** one image-mask and typography entrance, 700ms, `cubic-bezier(.23,1,.32,1)`, content visible immediately; mobile uses opacity-only.
- **Service navigator:** selected service changes the visual stage with a 220ms crossfade/translate; touch uses tap feedback only.
- **Fleet cards:** CSS-only 160ms image scale and 2px lift on fine pointers; no list stagger, tilt, or continuous loops.
- **Vehicle detail/request:** Motion layout transition or 300ms sheet from the trigger; focus managed; reduced motion uses instant opacity/state changes.
- **Scroll:** no scroll-jacking. One optional desktop-only editorial image reveal after performance validation; none on mobile/reduced motion.

## Asset requirements before final visual build
Client-provided real images: each hero vehicle in context; 1 chauffeur/handover; 1 wedding-decor departure; 1 airport pickup; 1 corporate/coach group; 1 motorcycle rider; fleet images with consistent crop. Client-provided facts: response time, areas served, pricing/inclusions, eligibility, deposits, cancellation, insurance, hours, testimonials/ratings, and proof for all visible claims.

## Three implementation batches
### Batch A — System, navigation, and hero
Create the locked `DESIGN.md`, replace typography/tokens, introduce navigation and accessibility foundations, establish the revised hero/request-entry flow, remove visual/template residue, and validate desktop/tablet/mobile hero composition.

### Batch B — Homepage narrative and art direction
Build all six service pathways, process/trust/policy content, refined contact/end conversion band, custom route-marker/instrument graphics, cohesive real-image treatment, and the specified motion choreography.

### Batch C — Fleet, journeys, and launch hardening
Build URL-synced filtering, vehicle detail views, category-specific structured WhatsApp requests, availability/request form states, responsive polish, legal/service routes, metadata/schema/sitemap/canonicals/social imagery, image performance controls, and accessibility/keyboard QA.

## Preservation rules
Keep the verified 35-vehicle catalogue, address, telephone, WhatsApp, map integration, working search/filter base, and real contact details. Do not invent prices, availability, policies, reviews, customer stories, or proof.
