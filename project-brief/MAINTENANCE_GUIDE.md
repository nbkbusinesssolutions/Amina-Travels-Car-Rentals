# Ameena Travels — Owner & Developer Maintenance Guide

---

## 1. Quick Commands (Inside `friendly-hello-club-60/`)

- **Install dependencies from lockfile**: `bun install --frozen-lockfile`
- **Start local development server (`http://localhost:8080/`)**: `bun run dev`
- **Run automated checks**:
  - TypeScript: `bunx tsc --noEmit`
  - Lint: `bun run lint`
  - Tests: `bun run test`
- **Build production output (`.output/`)**: `bun run build`
- **Preview production build locally (`http://127.0.0.1:4173/`)**: `bun run preview`

---

## 2. Authoritative Source Files

| What You Want to Update | Exact File Path |
|---|---|
| Business phone, WhatsApp, email, Hyderabad address | `src/lib/ameena.ts` |
| 35 vehicle listings (models, seats, fuel, transmission, descriptions) | `src/data/ameena-fleet.ts` |
| Vehicle / brand / hero / service photographs | `src/lib/ameena-assets.ts` + `public/images/` |
| Six rental service titles, copy, FAQs, and SEO descriptions | `src/lib/ameena-services.ts` |
| Enquiry form fields, validation, and WhatsApp message format | `src/lib/enquiry-schema.ts` & `src/components/ameena/enquiry-experience.tsx` |
| SEO metadata, Schema.org JSON-LD, and `/sitemap.xml` | `src/lib/seo.ts` |
| Brand colors, typography scale, spacing, and responsive CSS | `src/styles.css` |
| HTTP security headers & SSR `/sitemap.xml` | `src/server.ts` & `public/_headers` |

---

## 3. Common Tasks

### Add or Replace Photographs
1. Export clean `.webp` (or `.jpg`/`.png`) images matching the target aspect ratios in `project-brief/IMAGE_REQUIREMENTS.md`.
2. Save each file to the exact path listed in `src/lib/ameena-assets.ts` (for example `public/images/fleet/maruti-swift-fire-red.webp` or `public/images/brand/ameena-logo.webp`).
3. Open `src/lib/ameena-assets.ts`, set `available: true` on that entry, and update `width`, `height`, or optional `gallery` slides if supplying multiple verified angles.
4. Run `bun run test` and preview locally with `bun run preview`.

### Update Business Contact Information
1. Edit `PHONE_DISPLAY`, `PHONE_TEL`, `WHATSAPP_NUMBER`, `EMAIL`, or address constants inside `src/lib/ameena.ts`.
2. All headers, footers, enquiry links, WhatsApp URLs, and Schema.org JSON-LD pull from `src/lib/ameena.ts` automatically.

### Update or Add a Vehicle Record
1. Keep all 35 existing `id` values unchanged so bookmarked links and `/fleet/<id>` URLs keep working.
2. Never add `price`, `unit`, `rate`, or tariff fields to `Vehicle` in `src/data/ameena-fleet.ts` (`fleet-data.test.ts` enforces this rule).
3. If adding a new vehicle, give it a unique `id`, valid `category` (`wedding`, `selfdrive`, `bus`, `airport`, `corporate`, or `bike`), and a matching asset key in `src/lib/ameena-assets.ts`, then update the expected count in `src/test/fleet-data.test.ts`.

### Restore a Previous Working Version
1. List checkpoints: `git log -n 10 --oneline`
2. Inspect or restore a clean checkpoint without overwriting history: `git checkout <commit-hash>` (or create a revert commit `git revert <commit-hash>`).
3. Never run `git push --force` on shared branches (`AGENTS.md`).

---

## 4. Optional Future Code Cleanup (Low Priority)
- **Dormant UI/Lovable files**: `src/components/ui/*` (46 shadcn template files), `src/hooks/use-mobile.tsx`, `src/lib/lovable-error-reporting.ts`, and `src/assets/ameena/*.asset.json` are not imported by any active route and add `0` bytes to `.output/`. Leave `src/assets/ameena/` if keeping local descriptor provenance, or remove dormant UI packages (`recharts`, `embla-carousel-react`, `vaul`, etc.) in a dedicated cleanup pass followed by `bun install` and `bun run test`.
