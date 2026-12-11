# Ameena Travels Design Reference — Roadbook Foundation (Phase 05, Batch B1)

This replaces the previous "Deccan Grand Touring" reference for the parts of
the site rebuilt so far. It covers the header, footer, and the mobile
call/quote bar only. The hero, fleet listing, and other homepage sections
still follow the prior visual system until a later batch rebuilds them on
this foundation — see "Pending" below.

## Palette
| Token | Hex | Use |
| --- | --- | --- |
| `--rb-paper` | `#F6F3EB` | Light canvas (reserved for the rebuilt homepage) |
| `--rb-surface` | `#FFFDF8` | Header/menu surface, cards |
| `--rb-ink` | `#142B25` | Primary text on light surfaces, footer background |
| `--rb-brand` | `#103C32` | Primary action background |
| `--rb-brand-hover` | `#092A22` | Primary action hover |
| `--rb-sage` | `#DCE5DB` | Secondary text/links on the ink footer |
| `--rb-photo-well` | `#E7EBE2` | Reserved for image placeholders |
| `--rb-muted` | `#485B52` | Secondary text on light surfaces |
| `--rb-line` | `#B8C4B8` | Hairline borders |
| `--rb-input-border` | `#788A7E` | Reserved for form inputs |
| `--rb-signal` | `#E8B75B` | Hover/decision accent |
| `--rb-focus` | `#146C9C` | Focus ring |
| `--rb-error` | `#A12B27` | Reserved for error states |

No gradients, glass panels, or rounded "template card" treatments. Light,
matte, editorial surfaces only.

## Type
- Heading: Inter (optical-sized "Display" cut via the variable font's `opsz`
  axis), weight 600–650, tracking −0.045em.
- UI/body: Inter, regular weights.
- Both load from the existing Google Fonts link in `src/routes/__root.tsx`
  (no paid font dependency).
- Scale reserved for the next batch's page headings (`--rb-h1-*`, `--rb-h2-*`
  custom properties in `src/styles.css`):
  - H1 — 72 / 65 / 52 / 44 / 41 / 38px at 1440 / 1280 / 1024 / 768 / 390 / 360px
  - H2 — 48 / 44 / 36 / 34 / 32 / 30px at the same breakpoints
  - Body 16–17px, labels 13–14px (already applied to header/footer/bar text)

## Layout
- Content line: 1320px max, gutters 60 / 56 / 32 / 24 / 16px at
  1440 / 1280 / 1024 / 768 / ≤390px (`.rb-container` in `src/styles.css`).
- 4px spacing rhythm; 3–4px radii on actions (not the site-wide 8px radius
  used elsewhere yet).
- Actions: 48–52px tall; every interactive element keeps a 44px minimum
  touch target.

## Header
- Heights: 64px (mobile) / 68px (tablet, ≥768px) / 82px (desktop, ≥1024px).
- Surface background, ink text, hairline bottom border; no transparent/glass
  overlay state.
- Nav: Fleet (route), Services (→ `#collections`), How it works
  (→ `#how-it-works`), Contact (→ `#contact`) — all existing, working
  destinations. The original logo asset is unchanged. The quote action and
  the phone number are unchanged in function; the phone number still hides
  below ~1000px as before.
- Mobile menu keeps its skip link, `Escape` handling, and focus trap.

## Footer
- Ink background, paper heading text, sage body/link text, signal hover.
- Same six fleet/service links as before (wedding, self-drive, buses, bikes,
  airport, corporate), plus the existing about/contact anchors and real
  business contact details.

## Mobile call/quote bar
- Shown only below 768px, fixed to the viewport bottom, with safe-area
  padding. Two actions: **Call** (`tel:`) and **Request a vehicle**
  (existing WhatsApp link). Sits below the fleet vehicle-detail sheet in
  stacking order so it never covers that dialog, and the page reserves
  space below its own content so the bar never covers the footer.
- Uses the existing WhatsApp/telephone links; a shared enquiry route is a
  later-batch item (see Pending).

## Data
- The public vehicle type (`src/data/ameena-fleet.ts`) is an explicit
  allowlist: id, name, category, type, image, fuel, seats, transmission,
  description, features. It has no rate/price/unit field and no catch-all
  field, so rental pricing cannot reach the public bundle from this file.

## Preserved facts
Ameena Travels, Hyderabad. Phone/WhatsApp +91 93925 54899. Email
book@ameenatravels.online. Address: # 16-2-492, Palton, New Malakpet,
Hyderabad – 500036 (TS). No stock imagery, ratings, booking flow, guarantees,
or policy claims are introduced — none of that is verified yet.

## Accessibility & motion
Reduced motion, visible focus (`--rb-focus` on the rebuilt elements), full
keyboard operation, and semantic structure (landmarks, one H1 per page) are
preserved from the existing implementation.

## Pending (not built in this batch)
- The homepage sections (hero, services, process, fleet preview, about,
  contact) and the fleet page still use the prior visual system — they are
  not yet rebuilt on the Roadbook palette/type/spacing above.
- New service pages are not created yet.
- A shared enquiry route replacing the direct WhatsApp/`tel:` links is a
  later-batch item.
- Any pricing, availability, policy, or testimonial content stays excluded
  until the business supplies verified facts.
