-- Golden Chronicle registry v1.
-- Idempotent on a fresh Supabase project: safe to run once in the SQL editor
-- or via `supabase db push`. Re-running recreates policies and functions.
--
-- Caps below must stay aligned with src/lib/config.ts:
--   100 photos, 10 videos, 50 MiB (52428800 bytes), 60 seconds,
--   40 narrative sections, 300 life events, 300 health records.
-- Storage allows one extra object per kind so a privacy move can insert
-- the new path before the old object is removed. Row caps stay exact.

begin;

create extension if not exists pgcrypto with schema extensions;

create schema if not exists private;
revoke all on schema private from public;
-- anon needs usage so storage policies can call private.link_media_readable.
-- The schema is not part of the Data API. Do not add it to Exposed schemas.
grant usage on schema private to postgres, service_role, anon, authenticated;

-- ---------------------------------------------------------------------------
-- Tables
-- ---------------------------------------------------------------------------

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text,
  created_at timestamptz not null default pg_catalog.now(),
  updated_at timestamptz not null default pg_catalog.now(),
  constraint profiles_display_name_len check (
    display_name is null or char_length(btrim(display_name)) between 1 and 80
  )
);

create table if not exists public.chronicles (
  id uuid primary key default extensions.gen_random_uuid(),
  owner_id uuid not null references public.profiles (id) on delete cascade,
  name text not null,
  slug text not null,
  status text not null default 'living',
  date_kind text not null default 'birth',
  birth_date date,
  passing_date date,
  birth_month smallint generated always as (
    extract(month from birth_date)::smallint
  ) stored,
  birth_day smallint generated always as (
    extract(day from birth_date)::smallint
  ) stored,
  portrait_path text,
  location text,
  dedication text,
  privacy text not null default 'private',
  created_at timestamptz not null default pg_catalog.now(),
  updated_at timestamptz not null default pg_catalog.now(),
  constraint chronicles_name_len check (char_length(btrim(name)) between 1 and 80),
  constraint chronicles_slug_format check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$' and char_length(slug) between 3 and 80),
  constraint chronicles_status_check check (status in ('living', 'in_loving_memory')),
  constraint chronicles_date_kind_check check (date_kind in ('birth', 'adoption')),
  constraint chronicles_privacy_check check (privacy in ('private', 'link', 'public')),
  constraint chronicles_passing_when_living check (
    status = 'in_loving_memory' or passing_date is null
  ),
  constraint chronicles_date_order check (
    passing_date is null or birth_date is null or passing_date >= birth_date
  ),
  constraint chronicles_location_len check (
    location is null or char_length(location) between 1 and 120
  ),
  constraint chronicles_dedication_len check (
    dedication is null or char_length(dedication) between 1 and 280
  ),
  constraint chronicles_slug_key unique (slug)
);

create table if not exists public.chronicle_share_tokens (
  chronicle_id uuid primary key references public.chronicles (id) on delete cascade,
  token text not null default encode(extensions.gen_random_bytes(32), 'hex'),
  created_at timestamptz not null default pg_catalog.now(),
  updated_at timestamptz not null default pg_catalog.now(),
  constraint chronicle_share_tokens_format check (token ~ '^[0-9a-f]{64}$'),
  constraint chronicle_share_tokens_token_key unique (token)
);

create table if not exists public.chronicle_sections (
  id uuid primary key default extensions.gen_random_uuid(),
  chronicle_id uuid not null references public.chronicles (id) on delete cascade,
  title text not null,
  body text not null,
  position integer not null default 1,
  created_at timestamptz not null default pg_catalog.now(),
  updated_at timestamptz not null default pg_catalog.now(),
  constraint chronicle_sections_title_len check (char_length(btrim(title)) between 1 and 120),
  constraint chronicle_sections_body_len check (char_length(body) between 1 and 8000),
  constraint chronicle_sections_position_pos check (position >= 0)
);

create table if not exists public.life_events (
  id uuid primary key default extensions.gen_random_uuid(),
  chronicle_id uuid not null references public.chronicles (id) on delete cascade,
  title text not null,
  body text,
  event_date date not null,
  position integer not null default 1,
  created_at timestamptz not null default pg_catalog.now(),
  updated_at timestamptz not null default pg_catalog.now(),
  constraint life_events_title_len check (char_length(btrim(title)) between 1 and 120),
  constraint life_events_body_len check (body is null or char_length(body) between 1 and 4000),
  constraint life_events_position_pos check (position >= 0)
);

create table if not exists public.health_records (
  id uuid primary key default extensions.gen_random_uuid(),
  chronicle_id uuid not null references public.chronicles (id) on delete cascade,
  title text not null,
  notes text,
  record_date date not null,
  created_at timestamptz not null default pg_catalog.now(),
  updated_at timestamptz not null default pg_catalog.now(),
  constraint health_records_title_len check (char_length(btrim(title)) between 1 and 120),
  constraint health_records_notes_len check (notes is null or char_length(notes) between 1 and 8000)
);

create table if not exists public.media (
  id uuid primary key default extensions.gen_random_uuid(),
  chronicle_id uuid not null references public.chronicles (id) on delete cascade,
  owner_id uuid not null references public.profiles (id) on delete cascade,
  event_id uuid references public.life_events (id) on delete set null,
  kind text not null,
  storage_path text not null,
  caption text,
  byte_size bigint not null,
  duration_seconds numeric(6, 2),
  created_at timestamptz not null default pg_catalog.now(),
  constraint media_kind_check check (kind in ('photo', 'video')),
  constraint media_caption_len check (caption is null or char_length(caption) between 1 and 280),
  constraint media_byte_size_check check (byte_size > 0 and byte_size <= 52428800),
  constraint media_duration_check check (
    (kind = 'photo' and duration_seconds is null)
    or (
      kind = 'video'
      and duration_seconds is not null
      and duration_seconds > 0
      and duration_seconds <= 60
    )
  ),
  constraint media_storage_path_key unique (storage_path)
);

-- ---------------------------------------------------------------------------
-- Indexes (foreign keys, browse, RLS)
-- ---------------------------------------------------------------------------

create index if not exists chronicles_owner_id_idx on public.chronicles (owner_id);
create index if not exists chronicles_public_created_idx
  on public.chronicles (created_at desc)
  where privacy = 'public';
create index if not exists chronicles_public_memory_idx
  on public.chronicles (passing_date desc nulls last, created_at desc)
  where privacy = 'public' and status = 'in_loving_memory';
create index if not exists chronicles_public_birthday_idx
  on public.chronicles (birth_month, birth_day)
  where privacy = 'public' and birth_date is not null;

create index if not exists chronicle_sections_chronicle_id_idx
  on public.chronicle_sections (chronicle_id, position);
create index if not exists life_events_chronicle_id_idx
  on public.life_events (chronicle_id, event_date, position);
create index if not exists health_records_chronicle_id_idx
  on public.health_records (chronicle_id, record_date desc);
create index if not exists media_chronicle_id_idx on public.media (chronicle_id, kind);
create index if not exists media_owner_id_idx on public.media (owner_id);
create index if not exists media_event_id_idx on public.media (event_id);

-- ---------------------------------------------------------------------------
-- Functions
-- ---------------------------------------------------------------------------

create or replace function private.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = pg_catalog.now();
  return new;
end;
$$;

create or replace function private.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id)
  values (new.id)
  on conflict (id) do nothing;
  return new;
end;
$$;

create or replace function private.create_share_token()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.chronicle_share_tokens (chronicle_id)
  values (new.id)
  on conflict (chronicle_id) do nothing;
  return new;
end;
$$;

create or replace function private.enforce_section_cap()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  perform 1 from public.chronicles where id = new.chronicle_id for update;
  if (
    select count(*) from public.chronicle_sections where chronicle_id = new.chronicle_id
  ) >= 40 then
    raise exception 'section cap reached' using errcode = 'check_violation';
  end if;
  return new;
end;
$$;

create or replace function private.enforce_event_cap()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  perform 1 from public.chronicles where id = new.chronicle_id for update;
  if (
    select count(*) from public.life_events where chronicle_id = new.chronicle_id
  ) >= 300 then
    raise exception 'event cap reached' using errcode = 'check_violation';
  end if;
  return new;
end;
$$;

create or replace function private.enforce_health_cap()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  perform 1 from public.chronicles where id = new.chronicle_id for update;
  if (
    select count(*) from public.health_records where chronicle_id = new.chronicle_id
  ) >= 300 then
    raise exception 'health cap reached' using errcode = 'check_violation';
  end if;
  return new;
end;
$$;

create or replace function private.enforce_media_rules()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  chronicle_owner uuid;
  photo_count integer;
  video_count integer;
begin
  select owner_id into chronicle_owner
  from public.chronicles
  where id = new.chronicle_id
  for update;

  if chronicle_owner is null then
    raise exception 'chronicle not found' using errcode = 'check_violation';
  end if;

  if new.owner_id is distinct from chronicle_owner then
    raise exception 'owner mismatch' using errcode = 'check_violation';
  end if;

  if (select auth.uid()) is not null
     and (select auth.uid()) is distinct from chronicle_owner then
    raise exception 'not owner' using errcode = 'check_violation';
  end if;

  if new.event_id is not null and not exists (
    select 1 from public.life_events event
    where event.id = new.event_id and event.chronicle_id = new.chronicle_id
  ) then
    raise exception 'milestone mismatch' using errcode = 'check_violation';
  end if;

  if new.kind = 'photo' then
    select count(*) into photo_count
    from public.media
    where chronicle_id = new.chronicle_id and kind = 'photo';
    if photo_count >= 100 then
      raise exception 'photo cap reached' using errcode = 'check_violation';
    end if;
  elsif new.kind = 'video' then
    select count(*) into video_count
    from public.media
    where chronicle_id = new.chronicle_id and kind = 'video';
    if video_count >= 10 then
      raise exception 'video cap reached' using errcode = 'check_violation';
    end if;
  end if;

  return new;
end;
$$;

create or replace function private.clear_portrait_on_media_delete()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  update public.chronicles
  set portrait_path = null
  where id = old.chronicle_id and portrait_path = old.storage_path;
  return old;
end;
$$;

-- True only when the object path embeds the current share token and the
-- chronicle is link-only. Listing is blocked separately in the storage policy.
create or replace function private.link_media_readable(object_name text)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.chronicles chronicle
    join public.chronicle_share_tokens share on share.chronicle_id = chronicle.id
    where chronicle.privacy = 'link'
      and chronicle.owner_id::text = (storage.foldername(object_name))[1]
      and chronicle.id::text = (storage.foldername(object_name))[2]
      and (storage.foldername(object_name))[3] = share.token
      and cardinality(storage.foldername(object_name)) = 3
  );
$$;

-- One object of slack above the row cap so storage.move can insert before delete.
create or replace function private.within_media_cap(object_name text)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  with parts as (
    select storage.foldername(object_name) as folders
  )
  select case
    when lower(storage.extension(object_name)) in ('mp4', 'webm', 'mov') then (
      select count(*) < 11
      from storage.objects object
      cross join parts
      where object.bucket_id = 'chronicle-media'
        and (storage.foldername(object.name))[1] = parts.folders[1]
        and (storage.foldername(object.name))[2] = parts.folders[2]
        and lower(storage.extension(object.name)) in ('mp4', 'webm', 'mov')
    )
    else (
      select count(*) < 101
      from storage.objects object
      cross join parts
      where object.bucket_id = 'chronicle-media'
        and (storage.foldername(object.name))[1] = parts.folders[1]
        and (storage.foldername(object.name))[2] = parts.folders[2]
        and lower(storage.extension(object.name)) in ('jpg', 'jpeg', 'png', 'webp', 'gif')
    )
  end;
$$;

-- Link-only page bundle. Health records are intentionally omitted.
-- Returns null for an unknown slug or a wrong token (no existence leak).
create or replace function public.get_shared_chronicle(p_slug text, p_token text)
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
        'chronicle', jsonb_build_object(
          'id', chronicle.id,
          'name', chronicle.name,
          'slug', chronicle.slug,
          'status', chronicle.status,
          'date_kind', chronicle.date_kind,
          'birth_date', chronicle.birth_date,
          'passing_date', chronicle.passing_date,
          'portrait_path', chronicle.portrait_path,
          'location', chronicle.location,
          'dedication', chronicle.dedication,
          'privacy', chronicle.privacy,
          'created_at', chronicle.created_at
        ),
        'sections', coalesce((
          select jsonb_agg(
            jsonb_build_object(
              'id', section.id,
              'title', section.title,
              'body', section.body,
              'position', section.position
            )
            order by section.position, section.created_at
          )
          from public.chronicle_sections section
          where section.chronicle_id = chronicle.id
        ), '[]'::jsonb),
        'events', coalesce((
          select jsonb_agg(
            jsonb_build_object(
              'id', event.id,
              'title', event.title,
              'body', event.body,
              'event_date', event.event_date,
              'position', event.position
            )
            order by event.event_date, event.position, event.created_at
          )
          from public.life_events event
          where event.chronicle_id = chronicle.id
        ), '[]'::jsonb),
        'media', coalesce((
          select jsonb_agg(
            jsonb_build_object(
              'id', item.id,
              'kind', item.kind,
              'storage_path', item.storage_path,
              'caption', item.caption,
              'byte_size', item.byte_size,
              'duration_seconds', item.duration_seconds,
              'event_id', item.event_id
            )
            order by item.created_at
          )
          from public.media item
          where item.chronicle_id = chronicle.id
        ), '[]'::jsonb)
      )
      from public.chronicles chronicle
      join public.chronicle_share_tokens share on share.chronicle_id = chronicle.id
      where chronicle.slug = p_slug
        and chronicle.privacy = 'link'
        and share.token = p_token
    )
  end;
$$;

revoke all on function private.set_updated_at() from public;
revoke all on function private.handle_new_user() from public;
revoke all on function private.create_share_token() from public;
revoke all on function private.enforce_section_cap() from public;
revoke all on function private.enforce_event_cap() from public;
revoke all on function private.enforce_health_cap() from public;
revoke all on function private.enforce_media_rules() from public;
revoke all on function private.clear_portrait_on_media_delete() from public;
revoke all on function private.link_media_readable(text) from public;
revoke all on function private.within_media_cap(text) from public;
revoke all on function public.get_shared_chronicle(text, text) from public;

grant execute on function private.link_media_readable(text) to anon, authenticated;
grant execute on function private.within_media_cap(text) to authenticated;
grant execute on function public.get_shared_chronicle(text, text) to anon, authenticated, service_role;

-- ---------------------------------------------------------------------------
-- Triggers
-- ---------------------------------------------------------------------------

drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute function private.set_updated_at();

drop trigger if exists chronicles_set_updated_at on public.chronicles;
create trigger chronicles_set_updated_at
  before update on public.chronicles
  for each row execute function private.set_updated_at();

drop trigger if exists chronicle_share_tokens_set_updated_at on public.chronicle_share_tokens;
create trigger chronicle_share_tokens_set_updated_at
  before update on public.chronicle_share_tokens
  for each row execute function private.set_updated_at();

drop trigger if exists chronicle_sections_set_updated_at on public.chronicle_sections;
create trigger chronicle_sections_set_updated_at
  before update on public.chronicle_sections
  for each row execute function private.set_updated_at();

drop trigger if exists life_events_set_updated_at on public.life_events;
create trigger life_events_set_updated_at
  before update on public.life_events
  for each row execute function private.set_updated_at();

drop trigger if exists health_records_set_updated_at on public.health_records;
create trigger health_records_set_updated_at
  before update on public.health_records
  for each row execute function private.set_updated_at();

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function private.handle_new_user();

drop trigger if exists chronicles_create_share_token on public.chronicles;
create trigger chronicles_create_share_token
  after insert on public.chronicles
  for each row execute function private.create_share_token();

drop trigger if exists chronicle_sections_cap on public.chronicle_sections;
create trigger chronicle_sections_cap
  before insert on public.chronicle_sections
  for each row execute function private.enforce_section_cap();

drop trigger if exists life_events_cap on public.life_events;
create trigger life_events_cap
  before insert on public.life_events
  for each row execute function private.enforce_event_cap();

drop trigger if exists health_records_cap on public.health_records;
create trigger health_records_cap
  before insert on public.health_records
  for each row execute function private.enforce_health_cap();

drop trigger if exists media_rules on public.media;
create trigger media_rules
  before insert on public.media
  for each row execute function private.enforce_media_rules();

drop trigger if exists media_clear_portrait on public.media;
create trigger media_clear_portrait
  before delete on public.media
  for each row execute function private.clear_portrait_on_media_delete();

-- ---------------------------------------------------------------------------
-- Grants. Explicit, because new projects do not expose tables automatically.
-- Health records and share tokens are never granted to anon.
-- ---------------------------------------------------------------------------

revoke all on table public.profiles from anon, authenticated, public;
revoke all on table public.chronicles from anon, authenticated, public;
revoke all on table public.chronicle_share_tokens from anon, authenticated, public;
revoke all on table public.chronicle_sections from anon, authenticated, public;
revoke all on table public.life_events from anon, authenticated, public;
revoke all on table public.health_records from anon, authenticated, public;
revoke all on table public.media from anon, authenticated, public;

grant select, insert, update on table public.profiles to authenticated;
grant select, insert, update, delete on table public.profiles to service_role;

grant select on table public.chronicles to anon;
grant select, insert, update, delete on table public.chronicles to authenticated;
grant select, insert, update, delete on table public.chronicles to service_role;

grant select, update on table public.chronicle_share_tokens to authenticated;
grant select, insert, update, delete on table public.chronicle_share_tokens to service_role;

grant select on table public.chronicle_sections to anon;
grant select, insert, update, delete on table public.chronicle_sections to authenticated;
grant select, insert, update, delete on table public.chronicle_sections to service_role;

grant select on table public.life_events to anon;
grant select, insert, update, delete on table public.life_events to authenticated;
grant select, insert, update, delete on table public.life_events to service_role;

grant select, insert, update, delete on table public.health_records to authenticated;
grant select, insert, update, delete on table public.health_records to service_role;

grant select on table public.media to anon;
grant select, insert, update, delete on table public.media to authenticated;
grant select, insert, update, delete on table public.media to service_role;

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------

alter table public.profiles enable row level security;
alter table public.chronicles enable row level security;
alter table public.chronicle_share_tokens enable row level security;
alter table public.chronicle_sections enable row level security;
alter table public.life_events enable row level security;
alter table public.health_records enable row level security;
alter table public.media enable row level security;

alter table public.profiles force row level security;
alter table public.chronicles force row level security;
alter table public.chronicle_share_tokens force row level security;
alter table public.chronicle_sections force row level security;
alter table public.life_events force row level security;
alter table public.health_records force row level security;
alter table public.media force row level security;

drop policy if exists profiles_select_own on public.profiles;
create policy profiles_select_own on public.profiles
  for select to authenticated
  using (id = (select auth.uid()));

drop policy if exists profiles_insert_own on public.profiles;
create policy profiles_insert_own on public.profiles
  for insert to authenticated
  with check (id = (select auth.uid()));

drop policy if exists profiles_update_own on public.profiles;
create policy profiles_update_own on public.profiles
  for update to authenticated
  using (id = (select auth.uid()))
  with check (id = (select auth.uid()));

drop policy if exists chronicles_owner_select on public.chronicles;
create policy chronicles_owner_select on public.chronicles
  for select to authenticated
  using (owner_id = (select auth.uid()));

drop policy if exists chronicles_public_select on public.chronicles;
create policy chronicles_public_select on public.chronicles
  for select to anon, authenticated
  using (privacy = 'public');

drop policy if exists chronicles_owner_insert on public.chronicles;
create policy chronicles_owner_insert on public.chronicles
  for insert to authenticated
  with check (owner_id = (select auth.uid()));

drop policy if exists chronicles_owner_update on public.chronicles;
create policy chronicles_owner_update on public.chronicles
  for update to authenticated
  using (owner_id = (select auth.uid()))
  with check (owner_id = (select auth.uid()));

drop policy if exists chronicles_owner_delete on public.chronicles;
create policy chronicles_owner_delete on public.chronicles
  for delete to authenticated
  using (owner_id = (select auth.uid()));

drop policy if exists share_tokens_owner_select on public.chronicle_share_tokens;
create policy share_tokens_owner_select on public.chronicle_share_tokens
  for select to authenticated
  using (
    exists (
      select 1 from public.chronicles chronicle
      where chronicle.id = chronicle_id
        and chronicle.owner_id = (select auth.uid())
    )
  );

drop policy if exists share_tokens_owner_update on public.chronicle_share_tokens;
create policy share_tokens_owner_update on public.chronicle_share_tokens
  for update to authenticated
  using (
    exists (
      select 1 from public.chronicles chronicle
      where chronicle.id = chronicle_id
        and chronicle.owner_id = (select auth.uid())
    )
  )
  with check (
    exists (
      select 1 from public.chronicles chronicle
      where chronicle.id = chronicle_id
        and chronicle.owner_id = (select auth.uid())
    )
  );

drop policy if exists sections_owner_all on public.chronicle_sections;
create policy sections_owner_all on public.chronicle_sections
  for all to authenticated
  using (
    exists (
      select 1 from public.chronicles chronicle
      where chronicle.id = chronicle_id
        and chronicle.owner_id = (select auth.uid())
    )
  )
  with check (
    exists (
      select 1 from public.chronicles chronicle
      where chronicle.id = chronicle_id
        and chronicle.owner_id = (select auth.uid())
    )
  );

drop policy if exists sections_public_select on public.chronicle_sections;
create policy sections_public_select on public.chronicle_sections
  for select to anon, authenticated
  using (
    exists (
      select 1 from public.chronicles chronicle
      where chronicle.id = chronicle_id
        and chronicle.privacy = 'public'
    )
  );

drop policy if exists events_owner_all on public.life_events;
create policy events_owner_all on public.life_events
  for all to authenticated
  using (
    exists (
      select 1 from public.chronicles chronicle
      where chronicle.id = chronicle_id
        and chronicle.owner_id = (select auth.uid())
    )
  )
  with check (
    exists (
      select 1 from public.chronicles chronicle
      where chronicle.id = chronicle_id
        and chronicle.owner_id = (select auth.uid())
    )
  );

drop policy if exists events_public_select on public.life_events;
create policy events_public_select on public.life_events
  for select to anon, authenticated
  using (
    exists (
      select 1 from public.chronicles chronicle
      where chronicle.id = chronicle_id
        and chronicle.privacy = 'public'
    )
  );

drop policy if exists health_owner_all on public.health_records;
create policy health_owner_all on public.health_records
  for all to authenticated
  using (
    exists (
      select 1 from public.chronicles chronicle
      where chronicle.id = chronicle_id
        and chronicle.owner_id = (select auth.uid())
    )
  )
  with check (
    exists (
      select 1 from public.chronicles chronicle
      where chronicle.id = chronicle_id
        and chronicle.owner_id = (select auth.uid())
    )
  );

drop policy if exists media_owner_all on public.media;
create policy media_owner_all on public.media
  for all to authenticated
  using (owner_id = (select auth.uid()))
  with check (
    owner_id = (select auth.uid())
    and exists (
      select 1 from public.chronicles chronicle
      where chronicle.id = chronicle_id
        and chronicle.owner_id = (select auth.uid())
    )
  );

drop policy if exists media_public_select on public.media;
create policy media_public_select on public.media
  for select to anon, authenticated
  using (
    exists (
      select 1 from public.chronicles chronicle
      where chronicle.id = chronicle_id
        and chronicle.privacy = 'public'
    )
  );

-- ---------------------------------------------------------------------------
-- Storage. Private bucket. Anon may sign/download public objects and
-- link-only objects whose path contains the current share token.
-- Anon cannot list the bucket.
-- ---------------------------------------------------------------------------

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'chronicle-media',
  'chronicle-media',
  false,
  52428800,
  array[
    'image/jpeg',
    'image/png',
    'image/webp',
    'image/gif',
    'video/mp4',
    'video/webm',
    'video/quicktime'
  ]
)
on conflict (id) do update
set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

do $$
begin
  if not exists (
    select 1
    from pg_proc proc
    join pg_namespace namespace on namespace.oid = proc.pronamespace
    where namespace.nspname = 'storage'
      and proc.proname = 'allow_any_operation'
  ) then
    raise exception
      'storage.allow_any_operation is missing. Apply this migration on a current Supabase project so link-only files cannot be listed.';
  end if;
end $$;

drop policy if exists chronicle_media_owner_select on storage.objects;
create policy chronicle_media_owner_select on storage.objects
  for select to authenticated
  using (
    bucket_id = 'chronicle-media'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );

drop policy if exists chronicle_media_owner_insert on storage.objects;
create policy chronicle_media_owner_insert on storage.objects
  for insert to authenticated
  with check (
    bucket_id = 'chronicle-media'
    and (storage.foldername(name))[1] = (select auth.uid())::text
    and cardinality(storage.foldername(name)) in (2, 3)
    and lower(storage.extension(name)) in ('jpg', 'jpeg', 'png', 'webp', 'gif', 'mp4', 'webm', 'mov')
    and private.within_media_cap(name)
  );

drop policy if exists chronicle_media_owner_update on storage.objects;
create policy chronicle_media_owner_update on storage.objects
  for update to authenticated
  using (
    bucket_id = 'chronicle-media'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  )
  with check (
    bucket_id = 'chronicle-media'
    and (storage.foldername(name))[1] = (select auth.uid())::text
    and lower(storage.extension(name)) in ('jpg', 'jpeg', 'png', 'webp', 'gif', 'mp4', 'webm', 'mov')
  );

drop policy if exists chronicle_media_owner_delete on storage.objects;
create policy chronicle_media_owner_delete on storage.objects
  for delete to authenticated
  using (
    bucket_id = 'chronicle-media'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );

drop policy if exists chronicle_media_visitor_read on storage.objects;
create policy chronicle_media_visitor_read on storage.objects
  for select to anon, authenticated
  using (
    bucket_id = 'chronicle-media'
    and storage.allow_any_operation(array[
      'storage.object.get_authenticated',
      'storage.object.get_signed',
      'storage.object.sign',
      'storage.object.sign_many',
      'storage.object.info_authenticated',
      'object.get_authenticated_info',
      'object.head_authenticated_info'
    ]::text[])
    and (
      (
        cardinality(storage.foldername(name)) = 2
        and exists (
          select 1 from public.chronicles chronicle
          where chronicle.owner_id::text = (storage.foldername(name))[1]
            and chronicle.id::text = (storage.foldername(name))[2]
            and chronicle.privacy = 'public'
        )
      )
      or private.link_media_readable(name)
    )
  );

-- ---------------------------------------------------------------------------
-- Backfill
-- ---------------------------------------------------------------------------

insert into public.profiles (id)
select users.id from auth.users users
where not exists (select 1 from public.profiles profile where profile.id = users.id);

insert into public.chronicle_share_tokens (chronicle_id)
select chronicle.id from public.chronicles chronicle
where not exists (
  select 1 from public.chronicle_share_tokens share
  where share.chronicle_id = chronicle.id
);

comment on table public.health_records is
  'Owner-only clinical notes. No anon grant, no share-link function, no public policy.';

comment on table public.chronicle_share_tokens is
  'Secret token for privacy=link. Readable by the owner only. Never selected on public pages.';

comment on function public.get_shared_chronicle(text, text) is
  'Returns one link-only Chronicle bundle when the slug and share token match. Omits health records and the token.';

commit;
