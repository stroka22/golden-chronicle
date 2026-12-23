-- Owner photo picks for keepsakes. One row per Chronicle and purpose: 'edition' (the $4.97 Digital
-- Edition, up to 60 photographs) and 'hardcover' (the keepsake / hardbound book). No row means the
-- automatic selection is used. Owner-only: the owner of the Chronicle can read and write their rows.
-- Additive only.

begin;

create table if not exists public.digital_photo_picks (
  chronicle_id uuid not null references public.chronicles (id) on delete cascade,
  purpose text not null,
  photo_ids uuid[] not null default '{}',
  updated_at timestamptz not null default pg_catalog.now(),
  constraint digital_photo_picks_pkey primary key (chronicle_id, purpose),
  constraint digital_photo_picks_purpose_check check (purpose in ('edition', 'hardcover')),
  constraint digital_photo_picks_count_check check (cardinality(photo_ids) <= 500)
);

revoke all on table public.digital_photo_picks from anon, authenticated, public;
grant select, insert, update, delete on table public.digital_photo_picks to authenticated;
grant select, insert, update, delete on table public.digital_photo_picks to service_role;

alter table public.digital_photo_picks enable row level security;
alter table public.digital_photo_picks force row level security;

drop policy if exists digital_photo_picks_owner_all on public.digital_photo_picks;
create policy digital_photo_picks_owner_all on public.digital_photo_picks
  for all to authenticated
  using (
    exists (
      select 1 from public.chronicles chronicle
      where chronicle.id = digital_photo_picks.chronicle_id
        and chronicle.owner_id = (select auth.uid())
    )
  )
  with check (
    exists (
      select 1 from public.chronicles chronicle
      where chronicle.id = digital_photo_picks.chronicle_id
        and chronicle.owner_id = (select auth.uid())
    )
  );

comment on table public.digital_photo_picks is
  'Photographs the owner chose for a keepsake: purpose edition (Digital Edition) or hardcover (keepsake book). No row means the automatic selection.';

commit;
