# Ameena Travels — Frontend Performance & Bundle Report

Date: 2026-12-11

---

## 1. Production Client Bundle Metrics (`.output/public/assets/`)

Compiled via Vite `8.1.7` + Rolldown (`bun run build`) with `0` source maps and full route-level code splitting:

| Asset Chunk | Raw Size | Gzip Size | Role |
|---|---:|---:|---|
| `index-*.js` | `265.23 kB` | `83.02 kB` | Main React 19 + TanStack Router entry |
| `ameena-services-*.js` | `120.38 kB` | `38.51 kB` | Shared React / runtime vendor chunk |
| `styles-*.css` | `117.92 kB` | `20.22 kB` | Consolidated Tailwind v4 + Roadbook styles |
| `enquiry-*.js` | `29.42 kB` | `6.99 kB` | Lazy-loaded `/enquiry` form & validation |
| `service-experiences-*.js` | `23.68 kB` | `4.28 kB` | Lazy-loaded six service page modules |
| `site-chrome-*.js` | `18.07 kB` | `5.84 kB` | Shared header, mobile drawer, footer |
| `routes-*.js` | `13.45 kB` | `4.18 kB` | Route definitions & Roadbook graphics |
| `fleet-*.js` | `10.81 kB` | `3.37 kB` | `/fleet` catalogue & filter bar |
| `_vehicleId-*.js` | `7.06 kB` | `2.39 kB` | `/fleet/$vehicleId` detail view |
| Other small UI/icon chunks (14 files) | `0.16–6.54 kB` | `0.15–2.74 kB` | Tree-shaken Lucide icons & preload helpers |

---

## 2. Implemented Optimizations

- **Code splitting**: Route-level chunks keep `/fleet`, `/fleet/$vehicleId`, `/services/*`, and `/enquiry` deferred until requested.
- **Zero unused runtime dependencies bundled**: Unused shadcn/ui files (`recharts`, `embla-carousel-react`, `vaul`, etc.) are completely excluded by Rolldown tree-shaking.
- **Font strategy**: Single variable `Inter` (`opsz,wght@14..32,400..700&display=swap`) with `preconnect` hints in `__root.tsx`; avoids multi-family or multi-weight request waterfalls.
- **Asset caching**: Immutable `Cache-Control: public, max-age=31536000, immutable` configured for hashed `/assets/*` via Nitro and `public/_headers`.
- **Image layout stability**: Explicit container aspect ratios (`16:9` catalogue cards, `16:10` detail frames, `4:3` motorcycle frames) and `width`/`height` metadata in `src/lib/ameena-assets.ts` prevent CLS jumps once photos land.

---

## 3. Core Web Vitals Targets vs Observed Limitations

- **Targets (not guarantees)**: `LCP <= 2.5s`, `INP <= 200ms`, `CLS <= 0.1`.
- **Current measurement status**:
  - Live Node SSR production QA confirmed HTTP `200` delivery across all HTML, CSS, JS, and Google Font `.woff2` assets with zero blocking failures.
  - Real-network Lighthouse scores and CrUX field telemetry remain **pending Stage A5/launch** because owner automotive photographs (`public/images/*`) have not been supplied yet and the site has not been deployed to a live edge CDN host.
