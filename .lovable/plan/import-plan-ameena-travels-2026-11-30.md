# Import plan — Ameena Travels

## Scope
Import the uploaded React/Vite website into the existing TanStack Start project while preserving its public experience, vehicle catalogue, booking links, logo, imagery, and two detected pages.

## Work
1. Add the needed animation dependency and bring in only the source images used by the site.
2. Recreate the source design system using the project’s semantic tokens and font loading.
3. Port the homepage sections, responsive navigation, contact details, WhatsApp booking links, and mobile actions to `/`.
4. Port the searchable, category-filtered fleet experience to `/fleet`, including incoming category links.
5. Add page-level metadata for `/` and `/fleet`, then verify the routes, filters, and booking actions in preview.

## Import notes
- Detected routes: `/` and `/fleet`.
- No database, login, payments, server endpoints, credentials, or user records were found in the archive.
- Existing contact actions will remain linked to WhatsApp, telephone, email, and Google Maps.

## Technical details
- The source’s React Router navigation will be replaced with TanStack Router links and search parameters.
- The target project’s pinned TanStack package versions will remain unchanged.
