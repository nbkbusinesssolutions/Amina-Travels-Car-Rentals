# Ameena Travels — Security, Privacy & Confidentiality Report

Date: 2026-12-11

---

## 1. Security Headers & CSP Verification (`src/server.ts` & `public/_headers`)

Verified via live Node SSR HTTP inspection (`http://127.0.0.1:4174/`) and Chromium production QA:
- `Content-Security-Policy` (HTML responses): `default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'self'; form-action 'self'`
  - *Note*: `'unsafe-inline'` on `script-src` is required because TanStack Start emits inline SSR dehydration scripts; live Chromium production QA confirmed **0 CSP violation errors** and full hydration + `Inter` font loading.
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: SAMEORIGIN`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`
- `X-DNS-Prefetch-Control: off`
- `Cross-Origin-Opener-Policy: same-origin-allow-popups` (keeps `target="_blank"` WhatsApp links functional)
- `X-Robots-Tag: noindex, nofollow` on `/enquiry` SSR HTML responses.
- Static edge fallback rules in `public/_headers` propagate cleanly into `.output/public/_headers`.

---

## 2. Customer Privacy & Error Handling

- **Zero unnecessary persistence**: Customer enquiry drafts (dates, areas, flight/notes) live strictly in React `useReducer` session memory (`src/lib/enquiry-context.tsx`) — zero `localStorage`, `sessionStorage`, cookies, analytics trackers, or database writes.
- **Clean URLs**: URL query params only accept non-PII routing context (`?vehicle=`, `?service=`, `?intent=`, `?category=`); private customer names, phone numbers, or trip notes are never written to URLs.
- **Safe error boundaries**: `src/server.ts` returns a sanitized generic HTML error page (`renderErrorPage()`) on HTTP 500 without exposing stack traces to visitors.

---

## 3. Dependency Vulnerability Audit (`bun audit`)

`bun audit` reported 5 advisories, **all confined to dev/build-time tooling** (zero runtime browser or production SSR exposure):
- `cross-spawn@7.0.6` (1 critical, 2 high — via `eslint`)
- `minimatch@3.1.5 / 11.0.9` (1 low — via `eslint` / `typescript-eslint`)
- `ws@8.21.1` (1 high — via `jsdom` and `@lovable.dev/vite-tanstack-config`, which is no longer imported by `vite.config.ts`).

---

## 4. Pricing Confidentiality & Build Output Audit

Strict automated scan across `.output/`, `public/`, and non-test `src/` verified:
- **`ZERO_BRIEF_OR_SOURCEMAP_IN_OUTPUT`**: No `project-brief/`, CSV backups, `.map` source maps, or private reports exist inside `.output/`.
- **`ZERO_LEAKS_FOUND_IN_OUTPUT`**: Zero rental rates, `INR`/`Rs.`/`₹` tariffs, `priceRange`, `aggregateRating`, `LOVABLE_API`, or credentials appear in client JS, SSR chunks, HTML, `/sitemap.xml`, or JSON-LD.
- *Important caveat*: Deploying the new site prevents future public pricing exposure on the website, **but does not automatically purge cached older versions in search engines** — handle historical cache removal via Google Search Console during Stage A5 cutover (`DEPLOYMENT_CHECKLIST.md`).
