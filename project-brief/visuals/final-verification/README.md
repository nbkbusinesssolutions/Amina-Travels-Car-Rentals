# Final verification screenshots

Captured 11 December 2026 in Chromium against the running dev server (branch `visual-refinement`, local port 3000),
at device pixel ratio 1. Every page was scrolled to the end before a full-page capture, so lazy images are loaded.
The dark Call / Request a quote bar is fixed to the bottom of the viewport; in a full-page capture it is drawn once
at that point, so it may appear over content in the picture but sits at the screen edge on a real phone.

## Full homepage (nine widths)

| File | Viewport | Page height |
| ---- | -------- | ----------- |
| `home-1920.png` | 1920 × 1080 | 4935 |
| `home-1440.png` | 1440 × 900 | 4917 |
| `home-1366.png` | 1366 × 768 | 4668 |
| `home-1024.png` | 1024 × 768 | 4338 |
| `home-768.png` | 768 × 1024 | 5357 |
| `home-430.png` | 430 × 932 | 6887 |
| `home-390.png` | 390 × 844 | 6882 |
| `home-360.png` | 360 × 800 | 6966 |
| `home-320.png` | 320 × 800 | 8033 |

## Hero — before / after the aspect-ratio correction

| File | Shows |
| ---- | ----- |
| `hero-1024.png`, `hero-1366.png`, `hero-1920.png` | Before: stage stretched, pale bands above and below the photograph |
| `hero-fixed-1024.png`, `hero-fixed-1366.png`, `hero-fixed-768.png`, `hero-fixed-390.png` | After: 16:10 stage, photograph fills the frame |

## Section views

| File | Viewport | Shows |
| ---- | -------- | ----- |
| `services-1440.png` | 1440 | Six service tiles, 3 × 3 grid, before the title fix |
| `services-fixed-1920.png` | 1920 | Service mosaic at the widest size |
| `services-390.png` | 390 | Service tiles before the title fix (wrapping) |
| `services-390-fixed.png` | 390 | After: 5 of 6 titles on one line |
| `services-360-fixed.png` | 360 | After: 4 of 6 titles on one line, tiles still aligned |
| `featured-1440.png` | 1440 | Featured collection, 3 columns |
| `featured-390.png` | 390 | Featured collection, 1 column, photo-first |
| `mobile-menu-390.png` | 390 | Mobile navigation open |

## Other pages

| File | Viewport | Shows |
| ---- | -------- | ----- |
| `fleet-catalogue-1440.png` | 1440 | Fleet catalogue grid and card rhythm |
| `fleet-390.png` | 390 | Full fleet page on mobile |
| `service-wedding-1440.png` | 1440 | Wedding service page, full page, all-white vehicles |
| `detail-jaguar-xf-390.png` | 390 | Vehicle detail page on mobile |
| `enquiry-390.png` | 390 | Quotation interface on mobile |
| `enquiry-header-390.png` | 390 | Enquiry page header and phone action |
