<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project Architecture
- Keep Ameena Travels content in reusable `src/components/ameena` modules and the fleet catalogue in `src/data/ameena-fleet.ts` so public routes share a single verified source of business content.
- `Vehicle` in `src/data/ameena-fleet.ts` is an explicit allowlist with no catch-all field: add a new public field there deliberately, and never add rates/pricing back without an explicit, separately-approved decision to display them again.

## Campaign maintenance
- Follow DESIGN.md for targeted, mobile-first improvements for a local Hyderabad rental business. Preserve the owner’s artwork, all 35 vehicles, six services, verified contacts and fleet filters. Avoid invented claims, reviews, discounts and availability.
- Keep every enquiry field optional, including a blank WhatsApp enquiry. Validate supplied details and preserve phone, WhatsApp and quote actions. Never expose confidential pricing.
- Reuse existing components, motion utilities and dependencies. Preserve Lovable’s Vite, TanStack Start and Nitro build configuration. Avoid unrelated tools, libraries, broad rewrites and reports.
- Check rendered desktop and mobile layouts, reduced motion, links and image framing. Run TypeScript, lint, tests and the production build. Keep changes on a review branch until owner approval.
