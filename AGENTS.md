# Golden Chronicle: repo map

Next.js 16 (App Router), TypeScript, Tailwind v4, Supabase. Production: https://www.goldenchronicle.com (apex 308-redirects to www). Amazon tag: `goldenchronic-20`.

## Where things live
- Library articles (/library/[slug]): `src/content/site-library/<slug>.ts` (type `LibraryArticle` in `types.ts`; registered in `index.ts`; sources in `sources.ts`; section placement in `src/content/library-placement.ts`).
- Knowledge articles (/knowledge/[slug]): `src/content/library/<slug>.ts` (type `Article` in `src/content/types.ts`).
- History pages (/history/[slug]): `src/content/history/<slug>.ts`.
- Gear: buying guides in `src/data/buying-guides.ts`; Owner Consensus guides in `src/data/owner-consensus-*.ts`; shared products in `src/data/amazon-picks.ts`; routes in `src/app/gear/*`.
- Navigation and the A-Z library: `src/content/nav-data.ts`, `guides.ts`, `taxonomy.ts`; `assertNavigation` runs at build time.
- Chronicle photos (dashboard /dashboard/chronicles/[id]): the sticky Add photos button and desktop drag-and-drop live in `src/components/photos/photo-desk.tsx`; uploads (3 at a time, tap-to-retry) in `photo-uploader.tsx`; HEIC decode and JPEG compression in `src/lib/keepsake/compress.ts` (loads `heic-to` only when the browser can't read HEIC); pure queue helpers and tests in `src/lib/keepsake/upload-queue.ts`. Films only: `src/components/media-uploader.tsx` (Plates section). Limits in `src/lib/config.ts`.
- Page parts and JSON-LD: `src/components/article-parts.tsx`, `src/components/json-ld.tsx`; metadata helper `src/lib/metadata.ts`.

## SEO conventions
- Optional `metaTitle` (full title, about 60 characters or less, brand included) and `metaDescription` (about 155 characters or less) override the page title and description in search results only. Library, knowledge and history pages honor them.
- Article JSON-LD: library, knowledge, history and all /gear guides. FAQPage: any page with a visible `faqs` list (library, knowledge, gear). BreadcrumbList comes from `Breadcrumbs`.
- Contextual links go in a section's `links` array; targets must exist.

## Build and checks
- `npm run build` runs Pagefind then `next build`. `npm test` runs the unit tests.
- Never fabricate claims, prices, ratings or reviews. Health pages stay general with a see-your-vet frame and cite sources.
