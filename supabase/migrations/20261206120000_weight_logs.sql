-- NOT APPLIED; the app does not use it yet.
-- Local-only tools do not read or write this table.

begin;

create table if not exists public.chronicle_weights (
  id uuid primary key default extensions.gen_random_uuid(),
  chronicle_id uuid not null references public.chronicles (id) on delete cascade,
  weigh_date date not null,
  weight_kg numeric(5, 2) not null,
  note text,
  created_at timestamptz not null default pg_catalog.now(),
  constraint chronicle_weights_weight_check check (weight_kg > 0 and weight_kg <= 120),
  constraint chronicle_weights_note_len check (note is null or char_length(note) <= 280),
  constraint chronicle_weights_date_key unique (chronicle_id, weigh_date)
);

-- The unique index also supports lookups and counts by chronicle_id.
-- Lock the parent exactly as the registry cap functions do, so concurrent
-- inserts cannot race past the cap. Moving a row must enforce the new cap too.
create or replace function private.enforce_weight_cap()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  perform 1 from public.chronicles
  where id = new.chronicle_id
  for update;

  if (select auth.uid()) is not null and not exists (
    select 1 from public.chronicles
    where id = new.chronicle_id and owner_id = (select auth.uid())
  ) then
    raise exception 'not owner' using errcode = 'check_violation';
  end if;

  if (
    select count(*) from public.chronicle_weights
    where chronicle_id = new.chronicle_id and id <> new.id
  ) >= 1000 then
    raise exception 'weight log cap reached' using errcode = 'check_violation';
  end if;
  return new;
end;
$$;

revoke all on function private.enforce_weight_cap() from public, anon, authenticated, service_role;

drop trigger if exists chronicle_weights_cap on public.chronicle_weights;
create trigger chronicle_weights_cap
  before insert or update of chronicle_id on public.chronicle_weights
  for each row execute function private.enforce_weight_cap();

revoke all on table public.chronicle_weights from public, anon, authenticated, service_role;
grant select, insert, update, delete on table public.chronicle_weights to authenticated;

alter table public.chronicle_weights enable row level security;
alter table public.chronicle_weights force row level security;

drop policy if exists weights_owner_all on public.chronicle_weights;
create policy weights_owner_all on public.chronicle_weights
  for all to authenticated
  using (
    exists (
      select 1 from public.chronicles chronicle
      where chronicle.id = chronicle_weights.chronicle_id
        and chronicle.owner_id = (select auth.uid())
    )
  )
  with check (
    exists (
      select 1 from public.chronicles chronicle
      where chronicle.id = chronicle_weights.chronicle_id
        and chronicle.owner_id = (select auth.uid())
    )
  );

comment on table public.chronicle_weights is
  'NOT APPLIED; the app does not use it yet. Owner-only dated weights, capped at 1000 rows per Chronicle.';

commit;
