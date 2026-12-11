# Ameena Travels — Local Image Requirements Register (Stage A1)

**Status:** Owner photography pending. All runtime components currently load from `src/lib/ameena-assets.ts` with `available: false` and render proportioned Roadbook vector/typographic placeholders (zero broken `<img>` tags, zero `/__l5e/` requests).

To activate any real photograph later:
1. Place the verified WebP (or fallback JPEG/PNG) file at the exact **Local Path** under `public/`.
2. Set `available: true` for that entry in `src/lib/ameena-assets.ts`. No page component edits are required.

---

## 1. Brand, Hero, Service & Editorial Slots

| Slot | Local Path | Original Descriptor | Subject | Orientation / Ratio | Min Resolution | Crop / Fit | Placement |
|---|---|---|---|---|---|---|---|
| Brand Logo | `public/images/brand/ameena-logo.webp` | `src/assets/ameena/logo.asset.json` | Official Ameena Travels brand mark (light/dark legible) | Square or horizontal lockup (1:1–2:1) | 240 × 240 px+ | `contain`, no distortion | Header & footer (`SiteHeader`, `SiteFooter`) |
| Hero Primary | `public/images/hero/ameena-hero.webp` | `src/assets/ameena/hero-car.asset.json` | Versatile everyday-to-premium fleet composition (e.g., MPV/SUV + compact car) in clean Hyderabad/architectural light; all wheels & roof visible | Landscape 3:2 (desktop), 5:3 (mobile crop) | 2400 × 1600 px master (1500 × 1000 web) | `cover`, centered, whole vehicles | Homepage Block 2 (`RoadbookHeroStage`) |
| Service: Self-drive | `public/images/services/service-selfdrive.webp` | `src/assets/ameena/self-drive-car.asset.json` | Verified self-drive hatchback or compact MPV | Landscape 4:3 or 3:2 | 1200 × 800 px+ | `cover`, clear bottom/label separation | Homepage Block 4 (`01 / Self-drive cars`) |
| Service: Wedding | `public/images/services/service-wedding.webp` | `src/assets/ameena/wedding-car.asset.json` | Verified wedding/event vehicle (decor only if genuine/consented) | Landscape 4:3 | 1200 × 800 px+ | `cover` | Homepage Block 4 (`02 / Wedding & events`) |
| Service: Airport | `public/images/services/service-airport.webp` | `src/assets/ameena/bmw-luxury-u2014-alpine-white.asset.json` | Verified airport transfer sedan/SUV at neutral pickup zone | Landscape 4:3 | 1200 × 800 px+ | `cover` | Homepage Block 4 (`03 / Airport transfers`) |
| Service: Corporate | `public/images/services/service-corporate.webp` | `src/assets/ameena/audi-luxury-u2014-mythos-black.asset.json` | Verified executive sedan/SUV in restrained business context | Landscape 4:3 | 1200 × 800 px+ | `cover` | Homepage Block 4 (`04 / Corporate travel`) |
| Service: Buses | `public/images/services/service-bus.webp` | `src/assets/ameena/coach-bus.asset.json` | Verified mini-bus/coach showing full wheelbase | Landscape 16:10 or 3:2 | 1600 × 1000 px+ | `cover` | Homepage Block 4 (`05 / Buses & coaches`) |
| Service: Bikes | `public/images/services/service-bike.webp` | `src/assets/ameena/harleydavidson.asset.json` | Verified motorcycle clean 3/4 or side profile | Wide 16:10 | 1200 × 800 px+ | `cover` | Homepage Block 4 (`06 / Motorcycles`) |
| Local Proof (optional) | `public/images/editorial/new-malakpet-proof.webp` | Planned | Genuine New Malakpet office/fleet/team with consent (keep Roadbook typographic graphic if absent) | Landscape 3:2 (4:3 mobile) | 1600 × 1000 px+ | `cover` | Homepage Block 6 (`RoadbookLocalGraphic`) |

---

## 2. Fleet Vehicle Assets (`public/images/fleet/`, all 27 unique descriptors → 35 vehicle IDs)

All fleet cards use `16:10` neutral `--rb-photo-well` framing, `object-fit: contain`, `8–12%` breathing room, target master `1600 × 1000 px` (minimum `960 × 600 px`), whole vehicle visible without clipped wheels or mirrors. Owner must confirm model variants, shared photos, and rights before publication.

| Asset Key | Local Path | Original Descriptor | Mapped Vehicle IDs | Subject & Notes |
|---|---|---|---|---|
| `40-seater-bus` | `public/images/fleet/40-seater-bus.webp` | `src/assets/ameena/40-seater-bus.asset.json` | `bus-40` | 40 Seater Luxury Coach |
| `audi-luxury-mythos-black` | `public/images/fleet/audi-luxury-mythos-black.webp` | `src/assets/ameena/audi-luxury-u2014-mythos-black.asset.json` | `wedding-audi`, `corp-sedan` | Audi (verify exact model/body & shared use) |
| `bmw-luxury-alpine-white` | `public/images/fleet/bmw-luxury-alpine-white.webp` | `src/assets/ameena/bmw-luxury-u2014-alpine-white.asset.json` | `airport-sedan` | Airport Sedan (verify exact BMW model) |
| `bmw-alpine-white` | `public/images/fleet/bmw-alpine-white.webp` | `src/assets/ameena/bmw-u2014-alpine-white.asset.json` | `wedding-bmw` | BMW Wedding Sedan |
| `harley-davidson` | `public/images/fleet/harley-davidson.webp` | `src/assets/ameena/harleydavidson.asset.json` | `bike-harley` | Harley Davidson Cruiser (verify model) |
| `hyundai-i20-polar-white` | `public/images/fleet/hyundai-i20-polar-white.webp` | `src/assets/ameena/hyundai-i20-u2014-polar-white.asset.json` | `sd-i20` | Hyundai i20 |
| `jaguar-xf-santorini-black` | `public/images/fleet/jaguar-xf-santorini-black.webp` | `src/assets/ameena/jaguar-xf-u2014-santorini-black.asset.json` | `wedding-jaguar-xf` | Jaguar XF (Featured card #2) |
| `jaguar-xjl-emerald-green` | `public/images/fleet/jaguar-xjl-emerald-green.webp` | `src/assets/ameena/jaguar-xjl-u2014-metallic-emerald-green.asset.json` | `wedding-jaguar-xjl` | Jaguar XJL |
| `kawasaki-ninja-zx10r` | `public/images/fleet/kawasaki-ninja-zx10r.webp` | `src/assets/ameena/kawasakininjazx-10r.asset.json` | `bike-ninja` | Kawasaki Ninja ZX-10R |
| `kawasaki-z800` | `public/images/fleet/kawasaki-z800.webp` | `src/assets/ameena/kawasakiz800.asset.json` | `bike-z800` | Kawasaki Z800 |
| `kawasaki-z900` | `public/images/fleet/kawasaki-z900.webp` | `src/assets/ameena/kawasakiz900.asset.json` | `bike-z900` | Kawasaki Z900 |
| `ktm-rc390` | `public/images/fleet/ktm-rc390.webp` | `src/assets/ameena/ktmrc390.asset.json` | `bike-ktm` | KTM RC 390 |
| `maruti-baleno-nexa-blue` | `public/images/fleet/maruti-baleno-nexa-blue.webp` | `src/assets/ameena/maruti-suzuki-baleno-u2014-nexa-blue.asset.json` | `sd-baleno` | Maruti Baleno |
| `maruti-ertiga-splendid-silver` | `public/images/fleet/maruti-ertiga-splendid-silver.webp` | `src/assets/ameena/maruti-suzuki-ertiga-u2014-splendid-silver.asset.json` | `sd-ertiga` | Maruti Ertiga (Featured card #3) |
| `maruti-fronx-arctic-white` | `public/images/fleet/maruti-fronx-arctic-white.webp` | `src/assets/ameena/maruti-suzuki-fronx-u2014-arctic-white.asset.json` | `sd-fronx` | Maruti Fronx |
| `maruti-swift-fire-red` | `public/images/fleet/maruti-swift-fire-red.webp` | `src/assets/ameena/maruti-suzuki-swift-u2014-fire-red.asset.json` | `sd-swift` | Maruti Swift (Featured card #1) |
| `maruti-xl6-grandeur-grey` | `public/images/fleet/maruti-xl6-grandeur-grey.webp` | `src/assets/ameena/maruti-suzuki-xl6-u2014-grandeur-grey.asset.json` | `sd-xl6` | Maruti XL6 |
| `range-rover-evoque-fuji-white` | `public/images/fleet/range-rover-evoque-fuji-white.webp` | `src/assets/ameena/range-rover-evoque-u2014-fuji-white.asset.json` | `wedding-range-rover`, `corp-suv` | Range Rover Evoque / Corporate SUV (confirm 5 vs 7 seat discrepancy) |
| `renault-triber-metal-mustard` | `public/images/fleet/renault-triber-metal-mustard.webp` | `src/assets/ameena/renault-triber-u2014-metal-mustard.asset.json` | `sd-triber` | Renault Triber |
| `royal-enfield-bullet-350` | `public/images/fleet/royal-enfield-bullet-350.webp` | `src/assets/ameena/royalenfieldbullet350.asset.json` | `bike-bullet` | Royal Enfield Bullet 350 (Featured card #6) |
| `royal-enfield-gt-650` | `public/images/fleet/royal-enfield-gt-650.webp` | `src/assets/ameena/royalenfieldgt650.asset.json` | `bike-gt650` | Royal Enfield GT 650 |
| `suzuki-hayabusa` | `public/images/fleet/suzuki-hayabusa.webp` | `src/assets/ameena/suzukigsx1300rhayabusa.asset.json` | `bike-hayabusa` | Suzuki Hayabusa |
| `toyota-fortuner-legender-dual-tone` | `public/images/fleet/toyota-fortuner-legender-dual-tone.webp` | `src/assets/ameena/toyota-fortuner-legender-u2014-dual-tone-white--black.asset.json` | `wedding-legender`, `airport-suv` | Toyota Fortuner Legender / Airport SUV |
| `toyota-fortuner-white` | `public/images/fleet/toyota-fortuner-white.webp` | `src/assets/ameena/toyota-fortuner-u2014-white.asset.json` | `wedding-fortuner`, `wedding-fortuner-type-3`, `sd-fortuner` | Toyota Fortuner / Type 3 (differentiate Type 3 if distinct stock) |
| `toyota-innova-crysta-white` | `public/images/fleet/toyota-innova-crysta-white.webp` | `src/assets/ameena/toyota-innova-crysta-u2014-white-pearl-crystal-shin.asset.json` | `sd-innova-crysta` | Toyota Innova Crysta |
| `toyota-innova-white` | `public/images/fleet/toyota-innova-white.webp` | `src/assets/ameena/toyota-innova-u2014-white.asset.json` | `sd-innova`, `airport-innova` | Toyota Innova / Airport Innova (Featured card #5) |
| `traveller` | `public/images/fleet/traveller.webp` | `src/assets/ameena/traveller.asset.json` | `bus-12`, `bus-22`, `corp-coach` | 12 Seater Mini Bus (Featured card #4) / 22 Seater / Corporate Coach (differentiate 12 vs 22 photos) |

---

## 3. Stage A2 Additions — Vehicle Detail Galleries & Service Pages

Stage A2 introduces dedicated vehicle detail pages (`/fleet/$vehicleId`), a `/services` directory index, and six differentiated service pages (`/services/*`). All continue reading exclusively from `src/lib/ameena-assets.ts`:

- **Dedicated Service Heroes (`/services/*`)**:
  - `Self-Drive` (`/services/self-drive`) & `Airport Transfers` (`/services/airport-transfers`): Reuses `SERVICE_ASSETS.selfdrive` / `SERVICE_ASSETS.airport` in `.rb-svc-hero-well` (`16:10`, min `1600 × 1000 px`, `cover`). Keep clean upper-left caption clearance so `.rb-photo-caption` does not cover key vehicle silhouette details.
  - `Wedding & Events` (`/services/wedding`): Uses `SERVICE_ASSETS.wedding` inside the dark `#222822` `.rb-svc-editorial-stage` (`16:10`, min `1600 × 1000 px`, `cover`). Prefer crisp evening or clean-lit exterior photography with balanced highlight separation so the image sits naturally against dark charcoal surfaces.
  - `Motorcycles` (`/services/motorcycles`): Uses `SERVICE_ASSETS.bike` inside `.rb-svc-editorial-stage.rb-svc-bike-stage` (`4:3` ratio, min `1600 × 1200 px`, `cover` or clean studio `contain`). Avoid heavy dark shadows that blend dark tires/frames into `#222822`.
  - `Corporate` & `Buses & Coaches`: Use data-driven `.rb-svc-corporate-panel` and `.rb-coach-scale` graphics in their heroes rather than extra unverified office/premise photos.
- **Vehicle Detail Primary Media & Optional Multi-Angle Gallery (`/fleet/$vehicleId`)**:
  - Primary detail surface uses `.rb-detail-photo` (`16:10` cars, `4:3` motorcycles via `.rb-detail-photo-bike`, `16:9` buses/coaches via `.rb-detail-photo-coach`, target master `1600 × 1000 px`+ or `1600 × 900 px` for coaches).
  - Multi-image thumbnail strip (`.rb-detail-thumbs`) stays hidden whenever a vehicle only has 0 or 1 confirmed photo.
  - When authentic secondary exterior/interior photos are supplied for a specific vehicle, store them under `public/images/fleet/<asset-key>-2.webp` (etc.) and populate the optional `gallery` array on that entry in `src/lib/ameena-assets.ts` (`16:10` landscape, min `1200 × 750 px` per slide, identical framing rules — never use generic interiors across different models).

---

## 4. Stage A3 Additions — Unified `/enquiry` Summary Thumbnails

Stage A3 introduces `/enquiry` (`src/components/ameena/enquiry-experience.tsx`), whose live summary panel (`.rb-enq-summary-card`) reuses `resolveFleetAsset(...)` inside `.rb-enq-vehicle-thumb` (`96 × 60 px` `16:10` thumbnail well). No separate enquiry-only photographs are required: when verified vehicle assets arrive in `FLEET_ASSETS`, the quotation summary automatically upgrades from compact type illustrations to authentic photos with zero layout changes.

---

## 5. Stage A4 Image Integration Audit (2026-12-11)

- **Owner Asset Scan (`public/images/{brand,hero,fleet,services,editorial}/`)**: Confirmed `0` photographic files present (only `.gitkeep` placeholders). Only `public/favicon.png` (`5,606` bytes) exists outside `.gitkeep`.
- **Stage A4 Visual Integrity Verification**:
  - Verified `0` broken `<img>` tags or missing asset HTTP errors across all 15 routes and 9 tested viewports (`320px–1920px`).
  - `/fleet` grid image wells were tuned to `16:9` aspect ratio (`aspect-ratio: 16 / 9`) so the initial vehicle row fits comfortably above the fold on `1280×800`, `1440×900`, and `1920×1080`. Master vehicle photographs delivered for Stage A5 should target clean landscape horizontal framing compatible with both `16:9` catalogue crops and `16:10` detail views (`4:3` for motorcycles) without side-edge bumper clipping.
  - Hero SVG stage (`roadbook-graphics.tsx`) dashed road path and vehicle offsets were lifted slightly so the pending stage caption never crowds small `320px` viewports.
  - Release readiness remains held pending verified owner imagery in Stage A5 (`project-brief/RELEASE_READINESS.md`).

---

## 6. Post-A5 Owner Car Image Integration (2026-12-11)

- **Moved & Integrated (`public/images/fleet/` + `public/images/services/`)**: Shifted the 10 unique `1920 × 1200` WebP vehicle studio photographs from `incoming images/cars/` into `public/images/fleet/` (`hyundai-i20-polar-white.webp`, `maruti-baleno-nexa-blue.webp`, `maruti-ertiga-splendid-silver.webp`, `maruti-fronx-arctic-white.webp`, `maruti-swift-fire-red.webp`, `maruti-xl6-grandeur-grey.webp`, `renault-triber-metal-mustard.webp`, `toyota-fortuner-white.webp`, `toyota-innova-crysta-white.webp`, `toyota-innova-white.webp`) and copied `maruti-swift-fire-red.webp` to `public/images/services/service-selfdrive.webp`.
- **Coverage**: Enables real photography across **13 of 35 fleet listings** (all 10 Self-Drive cars, `wedding-fortuner`, `wedding-fortuner-type-3`, `airport-innova`), the Homepage `01 / SELF-DRIVE` tile, Homepage Featured Fleet (`sd-swift`, `sd-ertiga`, `airport-innova`), `/services/self-drive`, and `/enquiry` summary thumbnails.
- **Duplicates retained untouched**: The 5 byte-identical `(1).webp` copies (`sd-ertiga (1).webp`, `sd-fortuner (1).webp`, `sd-innova (1).webp`, `sd-innova-crysta (1).webp`, `sd-xl6 (1).webp`) remain in `incoming images/cars/` for owner disposal.
- **Still pending (`22` asset entries)**: Remaining Wedding luxury sedans/SUVs (`BMW`, `Audi`, `Jaguar XF/XJL`, `Range Rover Evoque`, `Toyota Fortuner Legender`), Buses/Coaches (`Traveller`, `40 Seater Coach`), all 8 Motorcycles, plus Brand logo, Homepage Hero, Local Malakpet photo, and remaining 5 Service tiles.
