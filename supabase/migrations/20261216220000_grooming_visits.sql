-- Grooming visits: a private, dated list of grooming appointments, set up like vet_visits.
-- NOT APPLIED. Creates one new table only; chronicle_profiles and its public grooming_notes are untouched.
-- The app tolerates this table being missing (the Grooming section shows a waiting note).
--
-- grooming_visits: owner only, never anon, never on public pages, secret links, or link previews.
-- Capped at 500 per Chronicle, like vet_visits.

begin;

create table if not exists public.grooming_visits (
  id uuid primary key default extensions.gen_random_uuid(),
  chronicle_id uuid not null references public.chronicles (id) on delete cascade,
  visit_date date not null,
  groomer text,
  location text,
  services text not null,
  notes text,
  created_at timestamptz not null default pg_catalog.now(),
  updated_at timestamptz not null default pg_catalog.now(),
  constraint grooming_visits_groomer_len check (groomer is null or char_length(groomer) between 1 and 160),
  constraint grooming_visits_location_len check (location is null or char_length(location) between 1 and 160),
  constraint grooming_visits_services_len check (char_length(btrim(services)) between 1 and 2000),
  constraint grooming_visits_notes_len check (notes is null or char_length(notes) between 1 and 2000)
);

create index if not exists grooming_visits_chronicle_date_idx
  on public.grooming_visits (chronicle_id, visit_date);

create or replace function private.enforce_grooming_visit_cap()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  perform 1 from public.chronicles where id = new.chronicle_id for update;
  if (
    select count(*) from public.grooming_visits
    where chronicle_id = new.chronicle_id and id <> new.id
  ) >= 500 then
    raise exception 'grooming visit cap reached' using errcode = 'check_violation';
  end if;
  return new;
end;
$$;

revoke all on function private.enforce_grooming_visit_cap() from public, anon, authenticated, service_role;

drop trigger if exists grooming_visits_cap on public.grooming_visits;
create trigger grooming_visits_cap
  before insert or update of chronicle_id on public.grooming_visits
  for each row execute function private.enforce_grooming_visit_cap();

drop trigger if exists grooming_visits_set_updated_at on public.grooming_visits;
create trigger grooming_visits_set_updated_at
  before update on public.grooming_visits
  for each row execute function private.set_updated_at();

revoke all on table public.grooming_visits from public, anon, authenticated;
grant select, insert, update, delete on table public.grooming_visits to authenticated;
grant select, insert, update, delete on table public.grooming_visits to service_role;

alter table public.grooming_visits enable row level security;
alter table public.grooming_visits force row level security;

drop policy if exists grooming_visits_owner_all on public.grooming_visits;
create policy grooming_visits_owner_all on public.grooming_visits
  for all to authenticated
  using (
    exists (
      select 1 from public.chronicles chronicle
      where chronicle.id = grooming_visits.chronicle_id
        and chronicle.owner_id = (select auth.uid())
    )
  )
  with check (
    exists (
      select 1 from public.chronicles chronicle
      where chronicle.id = grooming_visits.chronicle_id
        and chronicle.owner_id = (select auth.uid())
    )
  );

comment on table public.grooming_visits is
  'Private grooming log: dated visits with groomer, location, what was done, and notes. Owner only, capped at 500 per Chronicle.';

commit;
