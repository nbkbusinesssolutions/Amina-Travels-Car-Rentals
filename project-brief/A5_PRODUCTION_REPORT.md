# Ameena Travels — Stage A5 Production Engineering Report

Date: 2026-12-11
Baseline Commit: `271a3bd` (Stage A4 complete)
Classification Gate: **P0 Release Blocker Active (`0` Owner Photography)** — Technically Ready; Visual/Public Launch Held

---

## 1. Production Architecture & Lovable Decoupling

- **Framework Stack**: React `19.2.0`, TypeScript `5.8.3`, TanStack Start `1.168.61`, TanStack Router `1.170.42`, Vite `8.1.7`, Tailwind CSS `v4.3.5`, Nitro `3.0.260603-beta`.
- **Lovable Build & Runtime Removal**:
  - Updated [`vite.config.ts`](../vite.config.ts) to import standard `defineConfig` from `vite`, `@tailwindcss/vite`, `@tanstack/react-start/plugin/vite`, `nitro/vite`, and `@vitejs/plugin-react` directly with native `resolve.tsconfigPaths: true` (removing `@lovable.dev/vite-tanstack-config` and the Vite 8 `vite-tsconfig-paths` deprecation warning).
  - Updated [`src/routes/__root.tsx`](../src/routes/__root.tsx) to log route-boundary errors via standard `console.error`, removing the runtime call to `reportLovableError`.
  - Retained dormant template/migration artifacts (`src/lib/lovable-error-reporting.ts`, `src/assets/ameena/*.asset.json`, unused `src/components/ui/*`) on disk without bundling them into `.output/` so no pre-existing file was deleted without owner confirmation; safe optional cleanup is documented in [`MAINTENANCE_GUIDE.md`](./MAINTENANCE_GUIDE.md).
- **`preview` Command Fix**:
  - Diagnosed original `vite preview` HTTP `500` (`ERR_MODULE_NOT_FOUND: Cannot find module '.../dist/server/server.js'` inside `@tanstack/start-plugin-core`) caused by Nitro redirecting output to `.output/`.
  - Updated `"preview"` in [`package.json`](../package.json) to `"node scripts/preview-node.mjs"`, building with `NITRO_PRESET=node-server` and starting `.output/server/index.mjs`.

---

## 2. Production Verification Summary (Post-Final Edit)

| Check | Exact Command / Scope | Exit / Status | Observed Result |
|---|---|---|---|
| TypeScript | `bunx tsc --noEmit` | 0 | `0` type errors |
| Repo ESLint | `bun run lint` (`eslint .`) | 0 | `0` errors (`11` pre-existing Fast Refresh warnings; `migration-tools` ignored cleanly) |
| Unit & DOM Tests | `bun run test` (`vitest run`) | 0 | **7 files / 39 tests passed** (`seo.test.ts` includes `44`-URL sitemap check) |
| Default Production Build | `bun run build` (`cloudflare-module`) | 0 | Compiled `.output/public/` & `.output/server/` (`0` source maps) |
| Node SSR Build & Runtime | `NITRO_PRESET=node-server bun run build` -> `node .output/server/index.mjs` | 0 | HTTP `200` on `/`, `/fleet`, `/fleet/sd-swift`, `/fleet/does-not-exist`, `/services/wedding`, `/enquiry`, `/sitemap.xml` (`44` URLs), `/robots.txt`; HTTP `404` on `/missing-route-404` |
| Production Browser QA | Chromium against `http://127.0.0.1:4174/` (`1440×900`, `390×844`, `320×800`) | Passed | `0` console errors, `0` CSP errors, `0px` overflow, Google Fonts & hydration HTTP `200` |
| Confidentiality Scan | Strict scan on `.output/` & non-test `src/` | Passed | `0` pricing/rate leaks, `0` credentials, `0` `project-brief` files in `.output/` |

---

## 3. Release-Readiness Classification (P0 / P1 / P2)

### P0 — Release Blockers (Must Resolve Before Going Live)
1. **Owner-supplied automotive & brand photography missing (`0` files)**: `public/images/{brand,hero,fleet,services,editorial}/` hold `.gitkeep` only (`project-brief/IMAGE_REQUIREMENTS.md`). Temporary SVG illustrations remain intentionally labeled pending.
2. **Production domain & hosting adapter confirmation**: `VITE_SITE_URL` / `SITE_URL` is unset and hosting target (`Cloudflare Workers` default vs `Node SSR`) awaits owner sign-off (`HOSTING_GUIDE.md`).

### P1 — Significant Quality Issues (Resolved in Stage A4–A5)
- Resolved: `vite preview` HTTP `500` mismatch (`package.json` `"preview"` now runs `scripts/preview-node.mjs`).
- Resolved: Repo-wide `bun run lint` failure on `migration-tools/check-export.mjs` (`eslint.config.js`).
- Resolved: Lovable build/runtime lock-in (`vite.config.ts`, `src/routes/__root.tsx`).
- Resolved: Production HTTP security headers, `/sitemap.xml`, and `X-Robots-Tag: noindex, nofollow` on `/enquiry` (`src/server.ts`, `public/_headers`).

### P2 — Noncritical Refinements (Optional Follow-Ups)
- Real-network Lighthouse & Core Web Vitals lab capture once authentic `.webp` vehicle photography is added in Stage A5/launch.
- Optional removal of dormant shadcn/ui modules (`src/components/ui/*`), `src/lib/lovable-error-reporting.ts`, and unused `package.json` dependencies (`recharts`, `embla-carousel-react`, `vaul`, etc.) plus `bun audit` dev-dependency upgrades (`eslint` -> `cross-spawn`, `jsdom` -> `ws`).
- Cross-browser manual verification on physical iOS Safari, Android Chrome, and Firefox devices (automated QA ran on Chromium desktop/mobile viewports).
