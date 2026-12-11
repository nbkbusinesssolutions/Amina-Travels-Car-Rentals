# Ameena Travels — Live Image Quality & Art Direction Audit

Audit Date: 2026-12-11
Live Origin: `https://vocal-crisp-73f6a5.netlify.app`
Contact Sheet: [`project-brief/visuals/live-audit/all-vehicle-images-contact-sheet.png`](./visuals/live-audit/all-vehicle-images-contact-sheet.png)

---

## 1. Overall Photographic Coverage

- **Live `.webp` files active**: **11 URLs** (`10` unique `1920×1200` studio photographs + `1` byte-identical copy `service-selfdrive.webp` matching `maruti-swift-fire-red.webp`, `245,178` bytes, identical ETag).
- **Fleet cards with real photos**: **13 of 35** (`10` Self-Drive + `wedding-fortuner` + `wedding-fortuner-type-3` + `airport-innova`).
- **Fleet cards still on temporary vector illustrations**: **22 of 35** (plus Home Hero, Brand Logo, New Malakpet card, and `5/6` service cards).
- **Wedding white-vehicle compliance**: `wedding-fortuner` and `wedding-fortuner-type-3` correctly show white `Toyota Fortuner` studio imagery; the other `6` wedding vehicles (`BMW`, `Jaguar XF`, `Jaguar XJL`, `Toyota Fortuner Legender`, `Range Rover Evoque`, `Audi`) await authentic white/occasion photography.

---

## 2. Studio & Technical Evaluation of the 10 Unique Live Photographs

| Metric | Observed Live Standard Across All 10 Unique Photos |
|---|---|
| Format & Dimensions | `image/webp` (`VP8`), uniform **`1920 × 1200`** (`16:10`), `210,552` – `314,214` bytes, HTTP `200` |
| Photorealism & Model Accuracy | High-clarity studio three-quarter renders/photos accurately depicting each exact nameplate (`Swift`, `Baleno`, `Fronx`, `i20`, `Ertiga`, `Triber`, `XL6`, `Innova`, `Innova Crysta`, `Fortuner`). *Explicit note: clean studio plate renders should be treated as illustrative vehicle representations unless confirmed by the owner as photographs of physical Hyderabad stock.* |
| Background, Lighting & Shadows | Highly uniform soft neutral warm-grey studio sweep (`~#DEDDD9`), diffused overhead lighting, soft grounded floor shadows — harmonizes smoothly with `#F6F3EB` Roadbook paper. |
| Camera Angle & Direction | Consistent front three-quarter angle facing left (`10/10` uniform direction). |
| `AMEENA TRAVELS` Plate | Clean dark forest-green (`#103C32`) front registration plate with crisp white uppercase `AMEENA TRAVELS` lettering on all `10` images (zero spelling errors or garbled characters). |
| White-Bodywork Separation | White vehicles (`Fronx`, `i20`, `Innova`, `Innova Crysta`, `Fortuner`) retain clean fender, grille, and roofline contrast against the `#DEDDD9` studio backdrop without blowing out into `#FFFFFF`. |

---

## 3. Specific Visual & Rendering Defects Observed

1. **Bottom Tire Cropping on Tall MPV/SUV Cards (`object-fit: cover` in `16:9` / `202px` Wells)**:
   - On `/fleet` (`395.6 × 202.06 px` `1.96:1` frames) and `/` (`419.64 × 262.28 px`), **`toyota-innova-white.webp`** sits low enough in its `1920×1200` source frame that `object-fit: cover` (`50% 50%`) clips the bottom rim of the front tire shadow (`fleet-selfdrive-desktop-cards-row2.png`). **`toyota-fortuner-white.webp`** also crowds the bottom edge (`fleet-wedding-desktop.png`).
   - *Fix type*: CSS (`object-position: center 62%` or `16:10` card image well matching the `1920×1200` native ratio) — no image regeneration required.
2. **Side-by-Side Duplicate Image in Wedding Catalogue**:
   - `wedding-fortuner` (`Toyota Fortuner`) and `wedding-fortuner-type-3` (`Toyota Fortuner Type 3`) display the exact same `toyota-fortuner-white.webp` image side by side (`fleet-wedding-desktop.png`).
   - *Fix type*: Supply a distinct `Type 3` facelift photograph (`photography`).
3. **Homepage `01 / SELF-DRIVE` Tile Reuse & Tight Lateral Crop**:
   - `service-selfdrive.webp` is byte-for-byte identical to `maruti-swift-fire-red.webp` (`245,178` B). Inside the tall portrait mobile/desktop tile (`435 × 351 px` desktop; `143.5 × 62 px` mobile), `object-fit: cover` crops the rear quarter of the Swift cleanly on desktop (`home-desktop-1440.png`) but flattens heavily on `390px` mobile (`62px` tall strip).
   - *Fix type*: Dedicated hero/service wide-angle photography (`photography`) + mobile tile height tuning (`CSS`).
4. **Async Decode Blank Boxes During Scroll**:
   - Scroll-captured frames on `/fleet?category=selfdrive` show empty cream/sage card containers briefly while `loading="lazy" decoding="async"` decodes `210–314 kB` WebPs (`fleet-selfdrive-desktop.png` vs settled `cards-row2.png`).
   - *Fix type*: Frontend optimization (eager loading for first `6–9` above-the-fold cards, `decoding="sync"` on visible rows, and lighter `~960×600` card thumbnails alongside `1920×1200` detail masters).

---

## 4. Hero & Editorial Photography Assessment

- **Homepage Hero (`hero-desktop-1440.png`, `hero-mobile-390.png`)**: Currently uses the Roadbook SVG editorial vector (`"Editorial stage · vehicle photograph pending"`). Desktop composition (`1440×900`) and mobile stack (`390×844`) preserve crisp headline-to-visual hierarchy with zero overlap. Once a real hero image (`1500×1000` landscape for desktop + optional `4:3` crop on mobile) is supplied, it should avoid heavy dark overlays and preserve clear left-aligned/three-quarter negative space for the `"THE JOURNEY EDITION / 01"` badge and bottom caption.
- **Additional Recommended Photography (High-Impact Only)**:
  1. `public/images/hero/ameena-hero.webp` (authentic multi-segment or flagship Hyderabad fleet hero).
  2. `public/images/services/service-wedding.webp` (white luxury wedding sedan for the `#103C32` `/services/wedding` hero).
  3. All 6 luxury wedding vehicles (`BMW`, `Audi`, `Jaguar XF`, `Jaguar XJL`, `Range Rover Evoque`, `Fortuner Legender` — white vehicles for wedding listings), 2 coach/bus masters (`traveller.webp`, `40-seater-bus.webp`), and 8 motorcycle masters.
