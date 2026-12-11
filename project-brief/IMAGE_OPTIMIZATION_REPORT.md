# Image optimization report

Date: 11 December 2026

## 1. Asset audit

Every photograph in `public/images/` was inspected for identity, dimensions, aspect ratio and
duplication.

| Group | Files | Source size | Notes |
| ----- | ----- | ----------- | ----- |
| Fleet cars / SUVs / MPVs | 20 | 1920 × 1200 (16:10) | Studio shot, soft grey background, full body, AMEENA TRAVELS plate |
| Toyota Fortuner Legender | 1 | 1586 × 992 (16:10) | 2.01 MB PNG master |
| Range Rover Evoque | 1 | 1585 × 992 (16:10) | 1.92 MB PNG master |
| Motorcycles (raster) | 4 | 1448 × 1086 (4:3) | 2.08–2.29 MB PNG masters |
| Motorcycles (WebP) | 3 | 1600 × 1200 (4:3) | Harley Davidson, Bullet 350, GT 650, Hayabusa |
| Coaches and minibuses | 4 | 1920 × 1080 (16:9) | 40-seater coach, 2 Traveller bodies |
| Service slots | 6 | mixed | 3 were byte-identical duplicates of fleet files |

Findings:

- **No incorrect image-to-vehicle association** was found for the 35 listings: each `image` path
  resolves to a photograph of the recorded body type.
- **Duplicates (md5 identical):** `service-airport.webp` = `service-wedding.webp` =
  `fleet/bmw-luxury-alpine-white.webp`; `service-corporate.webp` = `fleet/audi-luxury-mythos-black.webp`;
  `service-selfdrive.webp` = `fleet/maruti-swift-fire-red.webp`; `service-bus.webp` =
  `fleet/traveller.webp`; `service-bike.webp` = `fleet/harley-davidson.webp`;
  `fleet/bmw-alpine-white.webp` = `fleet/bmw-luxury-alpine-white.webp`.
- **Two listing pairs share one master by record:** `wedding-bmw` / `airport-sedan` and
  `wedding-fortuner` / `wedding-fortuner-type-3`.
- All photographs are studio renders with plausible shadows, a consistent camera direction and a
  legible plate. They are representative imagery, not documentary proof of a specific physical car,
  and the site copy says so.

## 2. Changes made

1. **Format conversion.** The six PNG masters were converted to WebP (quality 88) at their original
   pixel dimensions. No photograph was resized down, recoloured or retouched.

   | File | Before | After |
   | ---- | ------ | ----- |
   | kawasaki-ninja-zx10r | 2.21 MB | 187 KB |
   | kawasaki-z800 | 2.24 MB | 178 KB |
   | kawasaki-z900 | 2.35 MB | 194 KB |
   | ktm-rc390 | 2.21 MB | 196 KB |
   | range-rover-evoque | 1.92 MB | 116 KB |
   | toyota-fortuner-legender | 2.01 MB | 133 KB |

2. **Responsive derivatives.** Three widths per photograph — 640, 960 and 1280 — as WebP quality 78,
   preserving each source aspect ratio. 84 derivative files, 4.3 MB for the complete set. A visitor
   downloads one variant per image, never the set.

3. **`srcset` and `sizes`.** `AssetMedia` now emits `srcset` (640/960/1280 plus the master width) and a
   `sizes` value that matches the rendered box:
   - Hero: `(min-width:1024px) 58vw, (min-width:768px) 48vw, 100vw`.
   - Vehicle cards: `(min-width:1024px) 30vw, (min-width:768px) 45vw, 92vw`.
   - Service tiles: `(min-width:1024px) 30vw, (min-width:768px) 45vw, 45vw`.

4. **Duplicate removal.** Seven byte-identical files were deleted; the affected service slots and the
   `wedding-bmw` listing now reference the surviving verified master. No listing, id or service was
   removed.

5. **Loading policy.** The hero image is `loading="eager"`, `fetchpriority="high"`,
   `decoding="sync"`. Every other image is lazy with explicit `width`, `height` and an
   aspect-ratio stage, so no blank well or layout shift appears while scrolling.

## 3. Result

| Measure | Before | After |
| ------- | ------ | ----- |
| Photograph payload in `public/images/` | 21.5 MB | 10.0 MB |
| Largest single master | 2.35 MB | 307 KB |
| Byte-identical duplicate files | 7 | 0 |
| Small-card download (Swift card, 390 px) | 245 KB master | 20.5 KB (640 w) |
| Responsive sources | none | 84 derivatives |

## 4. Accuracy limits

- File sizes were measured with the operating system and image tooling. No network transfer, cache or
  device measurement was performed, so no speed improvement is claimed here.
- Derivative filenames follow `name-640.webp`, `name-960.webp`, `name-1280.webp`. If a photograph is
  replaced, regenerate those three files; `buildAssetSrcSet()` derives the list from the master width.
- Masters stay in `public/images/fleet/` because the build serves them directly; the previous PNG
  originals remain recoverable from git history at commit `114c073`.
