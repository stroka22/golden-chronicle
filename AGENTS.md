# Golden Chronicle: repo map

Next.js 16 (App Router), TypeScript, Tailwind v4, Supabase. Production: https://www.goldenchronicle.com (apex 308-redirects to www). Amazon tag: `goldenchronic-20`.

## Where things live
- Library articles (/library/[slug]): `src/content/site-library/<slug>.ts` (type `LibraryArticle` in `types.ts`; registered in `index.ts`; sources in `sources.ts`; section placement in `src/content/library-placement.ts`).
- Knowledge articles (/knowledge/[slug]): `src/content/library/<slug>.ts` (type `Article` in `src/content/types.ts`).
- History pages (/history/[slug]): `src/content/history/<slug>.ts`.
- Gear: buying guides in `src/data/buying-guides.ts`; Owner Consensus guides in `src/data/owner-consensus-*.ts`; shared products in `src/data/amazon-picks.ts`; routes in `src/app/gear/*`.
- Navigation and the A-Z library: `src/content/nav-data.ts`, `guides.ts`, `taxonomy.ts`; `assertNavigation` runs at build time.
- Chronicle photos and films (dashboard /dashboard/chronicles/[id], one "Photos and films" library, no separate Plates section): the sticky Add photos button, desktop drag-and-drop and the Add a short film button live in `src/components/photos/photo-desk.tsx`; the grid and edit sheets (library photos, films, earlier photos) in `photo-grid.tsx`; uploads (3 at a time, tap-to-retry) in `photo-uploader.tsx`; HEIC decode and JPEG compression in `src/lib/keepsake/compress.ts` (loads `heic-to` only when the browser can't read HEIC); pure helpers and tests in `src/lib/keepsake/upload-queue.ts` and `library.ts`. Films: `src/components/media-uploader.tsx` (`media` table, kind video). Server actions (add, main photo, move earlier photos into the library): `src/server/photo-actions.ts`. Library photos are `chronicle_photos` (bucket chronicle-photos); films and photos from the older Plates uploader are `media` (bucket chronicle-media). The main photo is the library cover; an earlier `media` photo can still be main via `chronicles.portrait_path`. Limits in `src/lib/config.ts`: 500 photos total (library plus earlier), 50 films; the keepsake book stays at 100 pages. The DB triggers that enforce them are replaced by `supabase/migrations/20261215120000_raise_chronicle_limits.sql` (apply it before the thumbnail uploader ships). Thumbnails: each library photo has a small JPEG (`<photo id>_t.jpg`, 640px long edge) in the same folder, made in the browser at upload (`compress.ts`, `photo-uploader.tsx`) or backfilled by `thumbnail-backfill.tsx` on the owner dashboard; path helpers and tests in `src/lib/keepsake/thumbnail.ts`; grids use `photo-thumb.tsx` (falls back to the full photo), while the lightbox, portrait, and keepsake PDF use the full photo. Server code removes and moves thumbnails with their photo (`withThumbnails`, `relocate.ts`).
- Page parts and JSON-LD: `src/components/article-parts.tsx`, `src/components/json-ld.tsx`; metadata helper `src/lib/metadata.ts`.

## SEO conventions
- Optional `metaTitle` (full title, about 60 characters or less, brand included) and `metaDescription` (about 155 characters or less) override the page title and description in search results only. Library, knowledge and history pages honor them.
- Article JSON-LD: library, knowledge, history and all /gear guides. FAQPage: any page with a visible `faqs` list (library, knowledge, gear). BreadcrumbList comes from `Breadcrumbs`.
- Contextual links go in a section's `links` array; targets must exist.

## Build and checks
- `npm run build` runs Pagefind then `next build`. `npm test` runs the unit tests.
- Never fabricate claims, prices, ratings or reviews. Health pages stay general with a see-your-vet frame and cite sources.
