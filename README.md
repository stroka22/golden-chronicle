# Golden Chronicle

Golden Chronicle: Everything Golden Retriever. Guides, tools, stories and gear for Golden Retriever lovers. The signature feature is the Chronicle: an edited life-story page for each dog. This is not a social feed: there are no comments, reactions, or follower counts.

Registry v1 uses [Supabase](https://supabase.com) Auth, Postgres, and Storage from the Next.js App Router.

## Environment

Copy `.env.example` to `.env.local`:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `NEXT_PUBLIC_SITE_URL` (optional; defaults to `https://www.goldenchronicle.com`)
- `NEXT_PUBLIC_GA_ID` (optional GA4 measurement ID; leave unset until a cookie notice is appropriate)
- `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` and `NEXT_PUBLIC_BING_SITE_VERIFICATION` (optional webmaster tokens)

`NEXT_PUBLIC_` values are read when the app is built. Set them in Vercel before the production build. The marketing pages still render when the variables are missing. Do not commit a service-role key.

## Database

Apply `supabase/migrations/20261206095044_registry_v1.sql` in the Supabase SQL editor, or with `supabase db push`, on an empty project. The migration creates the tables, Row Level Security, the private `chronicle-media` bucket, and the share-link function.

Then apply `supabase/migrations/20261208120000_keepsake_photos.sql`. It adds the photograph library, keepsake book tables, the private `chronicle-photos` bucket, and Row Level Security. That migration is not applied by deploying the app. Until it is, Chronicle pages keep working and the desk explains that the library is waiting.

Manual dashboard steps are listed in the pull request for this release: Auth redirect URLs, the magic-link email template, and a reminder not to expose the `private` schema.

## Scripts

```bash
npm run dev
npm run lint
npm run build
```

The specimen Chronicle at `/registry/preview`, and the sample photograph desk at `/keepsake/preview`, are available only while `next dev` is running.
