-- Grooming details: groomer (name or business) and location, beside the existing grooming notes
-- ("what was done"). Set up like a vet visit's clinic, but part of the Chronicle story, so it keeps
-- the grooming notes' visibility: public Chronicles via RLS, secret links via get_shared_chronicle_profile.
--
-- NOT APPLIED. Only adds two nullable columns; existing grooming notes are untouched.
-- The app works before and after this runs: until the columns exist it loads and saves the notes only.

begin;

alter table public.chronicle_profiles
  add column if not exists grooming_groomer text,
  add column if not exists grooming_location text;

alter table public.chronicle_profiles
  drop constraint if exists chronicle_profiles_grooming_groomer_len,
  add constraint chronicle_profiles_grooming_groomer_len
    check (grooming_groomer is null or char_length(grooming_groomer) between 1 and 160),
  drop constraint if exists chronicle_profiles_grooming_location_len,
  add constraint chronicle_profiles_grooming_location_len
    check (grooming_location is null or char_length(grooming_location) between 1 and 160);

comment on column public.chronicle_profiles.grooming_groomer is
  'Groomer name or business, shown with the grooming notes on the Chronicle page.';
comment on column public.chronicle_profiles.grooming_location is
  'Where grooming happens (salon, town, or at home), shown with the grooming notes on the Chronicle page.';

-- Secret links: same token check as before, now also returning the two grooming details.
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
        'grooming_groomer', profile.grooming_groomer,
        'grooming_location', profile.grooming_location,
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

commit;
