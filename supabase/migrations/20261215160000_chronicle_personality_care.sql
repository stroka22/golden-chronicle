-- Chronicle personality (public story) and private care: health/eating plan and vet schedule.
-- NOT APPLIED until reviewed. The app tolerates these tables being missing.
--
-- chronicle_profiles: one row per Chronicle. Part of the Chronicle story, so it is readable
--   on public Chronicles (RLS) and on secret links (get_shared_chronicle_profile, token checked).
-- chronicle_care_plans: one row per Chronicle. Owner only, never anon, never on shared payloads.
-- vet_visits: dated visits. Owner only, capped at 500 per Chronicle.
-- chronicle_weights already exists in production (20261206120000_weight_logs.sql was applied);
--   this file only corrects its table comment.

begin;

-- ---------------------------------------------------------------------------
-- Personality profile
-- ---------------------------------------------------------------------------

create table if not exists public.chronicle_profiles (
  chronicle_id uuid primary key references public.chronicles (id) on delete cascade,
  nicknames text,
  favorite_toy text,
  favorite_spot text,
  favorite_snack text,
  best_friend text,
  quirks text,
  daily_routine text,
  training_wins text,
  grooming_notes text,
  people_and_dogs text,
  created_at timestamptz not null default pg_catalog.now(),
  updated_at timestamptz not null default pg_catalog.now(),
  constraint chronicle_profiles_nicknames_len check (nicknames is null or char_length(nicknames) between 1 and 160),
  constraint chronicle_profiles_toy_len check (favorite_toy is null or char_length(favorite_toy) between 1 and 160),
  constraint chronicle_profiles_spot_len check (favorite_spot is null or char_length(favorite_spot) between 1 and 160),
  constraint chronicle_profiles_snack_len check (favorite_snack is null or char_length(favorite_snack) between 1 and 160),
  constraint chronicle_profiles_friend_len check (best_friend is null or char_length(best_friend) between 1 and 160),
  constraint chronicle_profiles_quirks_len check (quirks is null or char_length(quirks) between 1 and 2000),
  constraint chronicle_profiles_routine_len check (daily_routine is null or char_length(daily_routine) between 1 and 2000),
  constraint chronicle_profiles_training_len check (training_wins is null or char_length(training_wins) between 1 and 2000),
  constraint chronicle_profiles_grooming_len check (grooming_notes is null or char_length(grooming_notes) between 1 and 2000),
  constraint chronicle_profiles_people_len check (people_and_dogs is null or char_length(people_and_dogs) between 1 and 2000)
);

drop trigger if exists chronicle_profiles_set_updated_at on public.chronicle_profiles;
create trigger chronicle_profiles_set_updated_at
  before update on public.chronicle_profiles
  for each row execute function private.set_updated_at();

revoke all on table public.chronicle_profiles from public, anon, authenticated;
grant select on table public.chronicle_profiles to anon;
grant select, insert, update, delete on table public.chronicle_profiles to authenticated;
grant select, insert, update, delete on table public.chronicle_profiles to service_role;

alter table public.chronicle_profiles enable row level security;
alter table public.chronicle_profiles force row level security;

drop policy if exists profiles_story_owner_all on public.chronicle_profiles;
create policy profiles_story_owner_all on public.chronicle_profiles
  for all to authenticated
  using (
    exists (
      select 1 from public.chronicles chronicle
      where chronicle.id = chronicle_profiles.chronicle_id
        and chronicle.owner_id = (select auth.uid())
    )
  )
  with check (
    exists (
      select 1 from public.chronicles chronicle
      where chronicle.id = chronicle_profiles.chronicle_id
        and chronicle.owner_id = (select auth.uid())
    )
  );

drop policy if exists profiles_story_public_select on public.chronicle_profiles;
create policy profiles_story_public_select on public.chronicle_profiles
  for select to anon, authenticated
  using (
    exists (
      select 1 from public.chronicles chronicle
      where chronicle.id = chronicle_profiles.chronicle_id
        and chronicle.privacy = 'public'
    )
  );

-- Secret links: the same token check as get_shared_chronicle, returning only the profile.
create or replace function public.get_shared_chronicle_profile(p_slug text, p_token text)
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  select case
    when p_slug is null
      or p_token is null
      or char_length(p_slug) > 80
      or p_token !~ '^[0-9a-f]{64}$'
      then null
    else (
      select jsonb_build_object(
        'nicknames', profile.nicknames,
        'favorite_toy', profile.favorite_toy,
        'favorite_spot', profile.favorite_spot,
        'favorite_snack', profile.favorite_snack,
        'best_friend', profile.best_friend,
        'quirks', profile.quirks,
        'daily_routine', profile.daily_routine,
        'training_wins', profile.training_wins,
        'grooming_notes', profile.grooming_notes,
        'people_and_dogs', profile.people_and_dogs
      )
      from public.chronicles chronicle
      join public.chronicle_share_tokens share on share.chronicle_id = chronicle.id
      join public.chronicle_profiles profile on profile.chronicle_id = chronicle.id
      where chronicle.slug = p_slug
        and chronicle.privacy = 'link'
        and share.token = p_token
    )
  end;
$$;

revoke all on function public.get_shared_chronicle_profile(text, text) from public;
grant execute on function public.get_shared_chronicle_profile(text, text) to anon, authenticated, service_role;

comment on table public.chronicle_profiles is
  'Personality profile shown on the Chronicle page: public Chronicles via RLS, secret links via get_shared_chronicle_profile. No health data.';
comment on function public.get_shared_chronicle_profile(text, text) is
  'Personality profile for a secret-link Chronicle when slug and token match. Never returns care plans, vet visits, weights, or health notes.';

-- ---------------------------------------------------------------------------
-- Health and eating plan (owner only)
-- ---------------------------------------------------------------------------

create table if not exists public.chronicle_care_plans (
  chronicle_id uuid primary key references public.chronicles (id) on delete cascade,
  food text,
  amount text,
  meals_per_day smallint,
  treats text,
  avoid text,
  notes text,
  created_at timestamptz not null default pg_catalog.now(),
  updated_at timestamptz not null default pg_catalog.now(),
  constraint care_plans_food_len check (food is null or char_length(food) between 1 and 200),
  constraint care_plans_amount_len check (amount is null or char_length(amount) between 1 and 200),
  constraint care_plans_meals_range check (meals_per_day is null or meals_per_day between 1 and 12),
  constraint care_plans_treats_len check (treats is null or char_length(treats) between 1 and 1000),
  constraint care_plans_avoid_len check (avoid is null or char_length(avoid) between 1 and 1000),
  constraint care_plans_notes_len check (notes is null or char_length(notes) between 1 and 4000)
);

drop trigger if exists chronicle_care_plans_set_updated_at on public.chronicle_care_plans;
create trigger chronicle_care_plans_set_updated_at
  before update on public.chronicle_care_plans
  for each row execute function private.set_updated_at();

revoke all on table public.chronicle_care_plans from public, anon, authenticated;
grant select, insert, update, delete on table public.chronicle_care_plans to authenticated;
grant select, insert, update, delete on table public.chronicle_care_plans to service_role;

alter table public.chronicle_care_plans enable row level security;
alter table public.chronicle_care_plans force row level security;

drop policy if exists care_plans_owner_all on public.chronicle_care_plans;
create policy care_plans_owner_all on public.chronicle_care_plans
  for all to authenticated
  using (
    exists (
      select 1 from public.chronicles chronicle
      where chronicle.id = chronicle_care_plans.chronicle_id
        and chronicle.owner_id = (select auth.uid())
    )
  )
  with check (
    exists (
      select 1 from public.chronicles chronicle
      where chronicle.id = chronicle_care_plans.chronicle_id
        and chronicle.owner_id = (select auth.uid())
    )
  );

comment on table public.chronicle_care_plans is
  'Private health and eating plan. Owner only; never granted to anon and never on public pages, secret links, or previews.';

-- ---------------------------------------------------------------------------
-- Vet schedule (owner only)
-- ---------------------------------------------------------------------------

create table if not exists public.vet_visits (
  id uuid primary key default extensions.gen_random_uuid(),
  chronicle_id uuid not null references public.chronicles (id) on delete cascade,
  visit_date date not null,
  reason text not null,
  clinic text,
  notes text,
  created_at timestamptz not null default pg_catalog.now(),
  updated_at timestamptz not null default pg_catalog.now(),
  constraint vet_visits_reason_len check (char_length(btrim(reason)) between 1 and 160),
  constraint vet_visits_clinic_len check (clinic is null or char_length(clinic) between 1 and 160),
  constraint vet_visits_notes_len check (notes is null or char_length(notes) between 1 and 2000)
);

create index if not exists vet_visits_chronicle_date_idx
  on public.vet_visits (chronicle_id, visit_date);

create or replace function private.enforce_vet_visit_cap()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  perform 1 from public.chronicles where id = new.chronicle_id for update;
  if (
    select count(*) from public.vet_visits
    where chronicle_id = new.chronicle_id and id <> new.id
  ) >= 500 then
    raise exception 'vet visit cap reached' using errcode = 'check_violation';
  end if;
  return new;
end;
$$;

revoke all on function private.enforce_vet_visit_cap() from public, anon, authenticated, service_role;

drop trigger if exists vet_visits_cap on public.vet_visits;
create trigger vet_visits_cap
  before insert or update of chronicle_id on public.vet_visits
  for each row execute function private.enforce_vet_visit_cap();

drop trigger if exists vet_visits_set_updated_at on public.vet_visits;
create trigger vet_visits_set_updated_at
  before update on public.vet_visits
  for each row execute function private.set_updated_at();

revoke all on table public.vet_visits from public, anon, authenticated;
grant select, insert, update, delete on table public.vet_visits to authenticated;
grant select, insert, update, delete on table public.vet_visits to service_role;

alter table public.vet_visits enable row level security;
alter table public.vet_visits force row level security;

drop policy if exists vet_visits_owner_all on public.vet_visits;
create policy vet_visits_owner_all on public.vet_visits
  for all to authenticated
  using (
    exists (
      select 1 from public.chronicles chronicle
      where chronicle.id = vet_visits.chronicle_id
        and chronicle.owner_id = (select auth.uid())
    )
  )
  with check (
    exists (
      select 1 from public.chronicles chronicle
      where chronicle.id = vet_visits.chronicle_id
        and chronicle.owner_id = (select auth.uid())
    )
  );

comment on table public.vet_visits is
  'Private vet schedule: dated visits with reason, clinic, and notes. Owner only, capped at 500 per Chronicle.';

-- ---------------------------------------------------------------------------
-- Weight log: already in production; the app now uses it (owner only).
-- ---------------------------------------------------------------------------

do $$
begin
  if to_regclass('public.chronicle_weights') is not null then
    comment on table public.chronicle_weights is
      'Owner-only dated weights shown on the owner dashboard, capped at 1000 rows per Chronicle.';
  end if;
end;
$$;

commit;
