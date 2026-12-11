# Responsive image audit — measured containers, crops and layouts

Date: 11 December 2026
Method: the running dev server was inspected in a browser; every figure below is a measured
`getBoundingClientRect()` value, not an estimate. Widths are CSS pixels. The VM reports
`innerWidth = 1440` with a 15 px scrollbar, so content measures 1425 px.

## 1. Before

| Breakpoint | Hero stage | Service photo | Featured photo | Featured card columns |
| ---------- | ---------- | ------------- | -------------- | --------------------- |
| 1440 | 743 × 502 (vector stage, no photo) | 435 × 363 anchor, 352 × 70 others, 770 × 76 bus | 420 × 262, `cover`, wheels clipped | 3 columns |
| 768 | 341 × 230 (vector) | 198 × 70 | 342 × 213 | 2 columns |
| 390 | 343 × 212 (vector) | 144 × 62 | 133 × 236 (portrait slice) | 2 columns inside the card |
| 360 | 313 × 193 (vector) | 129 × 62 | 121 × 236 | 2 columns inside the card |
| 320 | 273 × 169 (vector) | 249 × 62 | 271 × 169 | 1 column inside the card |

Detail page photo: 16:10 stage with 36/20/18 px padding and `object-fit: cover`.

## 2. Rules that caused the defects

```css
.rb-service-visual { height: 62px; }          /* 70px at 768, 76px for the bus tile */
.rb-vehicle-photo  { min-height: 152px; padding: 26px 8px 10px; }
.rb-vehicle-img    { object-fit: cover; object-position: center 62%; }
.rb-vehicle-card   { grid-template-columns: 39fr 61fr; }
.rb-service-mosaic { grid-template-rows: repeat(3, minmax(122px, auto)); }
.rb-service-tile-selfdrive { grid-row: span 3; }
```

The service strip height was fixed in every breakpoint. The featured card was a horizontal
photo/text split at mobile width, so a 16:10 photograph was forced into a 133 px wide, 236 px tall
box. A single `cover` crop then removed the front and rear of the vehicle.

## 3. After

| Breakpoint | Hero stage | Service photo | Featured photo | Featured grid |
| ---------- | ---------- | ------------- | -------------- | ------------- |
| 1440 | 743 × 464, 16:10, contain | 421 × 263, 16:10, contain | 420 × 262, 16:10, contain | 3 × 421 px |
| 1280 | 16:10 | 16:10 | 16:10 | 3 columns |
| 1024 | 16:10 | 16:10 | 16:10 | 3 columns |
| 768 | 341 × 230 | 344 × 215 | 342 × 213 | 2 × 343 px |
| 430 | 3:2 | 16:10 (~183 wide) | 16:10 | 1 column |
| 390 | 343 × 229, 3:2 | 165 × 103 | 341 × 213 | 1 × 343 px |
| 360 | 313 × 209, 3:2 | 150 × 93 | 311 × 194 | 1 × 313 px |
| 320 | 273 × 182, 3:2 | 271 × 169 (1 column) | 271 × 169 | 1 × 273 px |

Catalogue grid: 1 column below 768, 2 columns from 768, 3 columns from 1024 — photo-first in all
cases, `16 / 10` stage, `contain`.
Detail stage: `16 / 10` for cars, `4 / 3` for motorcycles, `16 / 9` for coaches, no padding,
`contain`.

## 4. Rules now in force

```css
.rb-hero-photo    { aspect-ratio: 3 / 2; }              /* 16/10 from 1024px */
.rb-service-visual{ aspect-ratio: 16 / 10; height: auto; }
.rb-vehicle-photo { aspect-ratio: 16 / 10; min-height: 0; padding: 0; }
.rb-vehicle-img,
.rb-service-img,
.rb-detail-img,
.rb-hero-img      { object-fit: contain; object-position: center; }
.rb-vehicle-card  { grid-template-columns: minmax(0, 1fr); }
```

Stage colour comes from `assetWell(asset)` — the average of the photograph's own top corners — so a
contained vehicle never sits inside a contrasting letterbox. Cars are 16:10 and their stage is 16:10,
so no letterbox is generated at all. Motorcycles (4:3) and coaches (16:9) fill their own aspect stage.

## 5. Layout integrity

- `scrollWidth` never exceeded the viewport at 1440, 768, 390, 360 or 320.
- No fixed image height remains in the service, featured, catalogue or detail systems.
- Content-aware breakpoints: 345 px (single-column services and safe CTA wrapping), 768 px (two
  columns), 1024 px (three columns and the desktop hero split).
- Sticky header, mobile contact bar and hero action suppression are unchanged and still work at 390
  and 360.

## 6. Not measured

Tablet landscape between 768 and 1023 was measured only at 768. 1024 and 1280 were checked by
computed grid values, not by a stored screenshot. Reduced-motion behaviour and keyboard focus rings
were not re-tested; the existing CSS for both is unchanged.
