# Ameena Travels — Controlled Release & Rollback Checklist

**Do not deploy or alter DNS until every pre-flight item below is checked off.**

---

## 1. Pre-Launch Preparation
- [ ] **Back up existing live site**: Export/archive the current production site and DNS zone records (`A`, `AAAA`, `CNAME`, `MX`, `TXT`).
- [ ] **Integrate owner photography (`P0`)**: Place verified `.webp`/`.jpg` assets in `public/images/{brand,hero,fleet,services,editorial}/`, flip `available: true` in `src/lib/ameena-assets.ts`, and remove pending captions if appropriate.
- [ ] **Verify local Git release tag**: Confirm clean `git status`, run `bunx tsc --noEmit`, `bun run lint`, `bun run test`, and `bun run build`.
- [ ] **Set production domain variable (`P0`)**: Set `VITE_SITE_URL=https://<approved-domain>` (and `SITE_URL` in runtime environment if using `node-server`).

## 2. Staging / Preview Validation
- [ ] Deploy to a preview/staging URL first (do not point apex domain yet).
- [ ] Verify HTTP `200` on `/`, `/fleet`, `/fleet/sd-swift`, `/services/*`, `/enquiry`, `/sitemap.xml`, and `/robots.txt`.
- [ ] Verify HTTP `404` on `/missing-route-check` and `noindex, nofollow` on `/enquiry` & `/fleet/unknown-id`.
- [ ] Confirm all owner-supplied vehicle images render crisp with zero 404s or broken aspect ratios.
- [ ] Run desktop & mobile Lighthouse audits against staging (`Performance`, `Accessibility`, `Best Practices`, `SEO`).
- [ ] Perform one controlled internal check of the WhatsApp quote message draft and `tel:+919392554899` link.
- [ ] Confirm zero rental rates, tariffs, API keys, or `project-brief` files are accessible publicly.

## 3. Domain Cutover & Indexing
- [ ] Connect approved custom domain on hosting dashboard and verify automatic TLS/HTTPS certificate (`https://`).
- [ ] Configure `www` -> apex (or apex -> `www`) `301` redirect consistently with `VITE_SITE_URL`.
- [ ] Add `Sitemap: https://<approved-domain>/sitemap.xml` to `public/robots.txt` before final build, or submit `https://<approved-domain>/sitemap.xml` directly in **Google Search Console**.
- [ ] Request indexing for `/` and `/fleet` in Google Search Console, and verify **Google Business Profile** website URL & `#16-2-492, Palton, New Malakpet, Hyderabad 500036` consistency.
- [ ] **Old URL cleanup**: If any previously published deployment exposed historical rental prices in search results, request URL removal / recrawl in Google Search Console once the new site is live.

## 4. Rollback Procedure
1. **Cloudflare Workers**: Run `npx wrangler rollback` (or select the previous deployment in Cloudflare Workers & Pages -> Deployments -> Rollback).
2. **Node SSR host**: Keep the previous `.output/` release tarball on the host; stop current process, symlink/restore previous `.output/`, and restart `node .output/server/index.mjs`.
3. **Emergency DNS fallback**: Restore the backed-up DNS records pointing back to the prior host if a hosting-level outage occurs.
