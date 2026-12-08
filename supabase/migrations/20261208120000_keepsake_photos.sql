-- Photograph library and free digital keepsake books.
-- Apply after 20261206095044_registry_v1.sql. This file does not run itself.
--
-- Caps must stay aligned with src/lib/config.ts:
--   100 library photographs, 8 MiB (8388608 bytes) after compression.
-- Storage allows one extra object so a privacy move can insert the new
-- path before the old object is removed. The row cap stays exact.
--
-- Public Chronicles can be read by visitors. Private Chronicles cannot.
-- Link-only Chronicles are readable only when the object path contains the
-- current share token, the same rule the plate bucket already uses.

begin;

-- ---------------------------------------------------------------------------
-- Tables
-- ---------------------------------------------------------------------------

create table if not exists public.chronicle_photos (
  id uuid primary key default extensions.gen_random_uuid(),
  chronicle_id uuid not null references public.chronicles (id) on delete cascade,
  owner_id uuid not null references public.profiles (id) on delete cascade,
  storage_path text not null,
  caption text,
  taken_on date,
  milestone text,
  position integer not null default 0,
  is_cover boolean not null default false,
  width integer,
  height integer,
  byte_size bigint not null,
  content_type text not null default 'image/jpeg',
  created_at timestamptz not null default pg_catalog.now(),
  updated_at timestamptz not null default pg_catalog.now(),
  constraint chronicle_photos_storage_path_key unique (storage_path),
  constraint chronicle_photos_caption_len check (
    caption is null or char_length(btrim(caption)) between 1 and 280
  ),
  constraint chronicle_photos_milestone_check check (
    milestone is null or milestone in (
      'gotcha_day',
      'first_birthday',
      'graduation',
      'adventure',
      'senior_years',
      'in_loving_memory'
    )
  ),
  constraint chronicle_photos_position_pos check (position >= 0),
  constraint chronicle_photos_dimensions_check check (
    (width is null or (width between 1 and 8000))
    and (height is null or (height between 1 and 8000))
  ),
  constraint chronicle_photos_byte_size_check check (
    byte_size > 0 and byte_size <= 8388608
  ),
  constraint chronicle_photos_content_type_check check (
    content_type in ('image/jpeg', 'image/webp')
  ),
  constraint chronicle_photos_path_check check (
    storage_path ~ '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/([0-9a-f]{64}/)?[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(jpg|jpeg|webp)$'
    and split_part(storage_path, '/', 1) = owner_id::text
    and split_part(storage_path, '/', 2) = chronicle_id::text
  )
);

create table if not exists public.keepsake_books (
  id uuid primary key default extensions.gen_random_uuid(),
  chronicle_id uuid not null references public.chronicles (id) on delete cascade,
  owner_id uuid not null references public.profiles (id) on delete cascade,
  title text not null,
  years_label text,
  dedication text,
  trim_size text not null default 'square_8',
  notify_email text,
  created_at timestamptz not null default pg_catalog.now(),
  updated_at timestamptz not null default pg_catalog.now(),
  constraint keepsake_books_title_len check (char_length(btrim(title)) between 1 and 80),
  constraint keepsake_books_years_len check (
    years_label is null or char_length(btrim(years_label)) between 1 and 40
  ),
  constraint keepsake_books_dedication_len check (
    dedication is null or char_length(btrim(dedication)) between 1 and 280
  ),
  constraint keepsake_books_trim_check check (trim_size in ('square_8', 'letter')),
  constraint keepsake_books_notify_email_check check (
    notify_email is null
    or (
      char_length(notify_email) between 3 and 320
      and notify_email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'
    )
  )
);

create table if not exists public.keepsake_pages (
  id uuid primary key default extensions.gen_random_uuid(),
  book_id uuid not null references public.keepsake_books (id) on delete cascade,
  position integer not null,
  layout text not null,
  created_at timestamptz not null default pg_catalog.now(),
  constraint keepsake_pages_position_pos check (position >= 0 and position < 100),
  constraint keepsake_pages_layout_check check (
    layout in ('full_bleed', 'two_up', 'photo_caption')
  ),
  constraint keepsake_pages_book_position_key unique (book_id, position)
);

create table if not exists public.keepsake_page_slots (
  id uuid primary key default extensions.gen_random_uuid(),
  page_id uuid not null references public.keepsake_pages (id) on delete cascade,
  photo_id uuid not null references public.chronicle_photos (id) on delete cascade,
  slot smallint not null,
  constraint keepsake_page_slots_slot_check check (slot in (0, 1)),
  constraint keepsake_page_slots_page_slot_key unique (page_id, slot),
  constraint keepsake_page_slots_page_photo_key unique (page_id, photo_id)
);

-- ---------------------------------------------------------------------------
-- Indexes (foreign keys, owner lookups, timeline order, one cover)
-- ---------------------------------------------------------------------------

create index if not exists chronicle_photos_chronicle_order_idx
  on public.chronicle_photos (chronicle_id, taken_on, position);
create index if not exists chronicle_photos_owner_id_idx
  on public.chronicle_photos (owner_id);
create unique index if not exists chronicle_photos_one_cover_idx
  on public.chronicle_photos (chronicle_id)
  where is_cover;

create index if not exists keepsake_books_owner_id_idx
  on public.keepsake_books (owner_id);
create index if not exists keepsake_books_chronicle_id_idx
  on public.keepsake_books (chronicle_id, updated_at desc);

alter table public.keepsake_books drop constraint if exists keepsake_books_chronicle_key;
create index if not exists keepsake_pages_book_id_idx
  on public.keepsake_pages (book_id, position);
create index if not exists keepsake_page_slots_photo_id_idx
  on public.keepsake_page_slots (photo_id);

-- ---------------------------------------------------------------------------
-- Functions
-- ---------------------------------------------------------------------------

create or replace function private.enforce_photo_rules()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  chronicle_owner uuid;
  photo_count integer;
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

  if tg_op = 'INSERT' then
    select count(*) into photo_count
    from public.chronicle_photos
    where chronicle_id = new.chronicle_id;
    if photo_count >= 100 then
      raise exception 'photo library cap reached' using errcode = 'check_violation';
    end if;
  elsif new.chronicle_id is distinct from old.chronicle_id then
    raise exception 'chronicle is fixed' using errcode = 'check_violation';
  end if;

  if new.is_cover is true and tg_op = 'INSERT' then
    update public.chronicle_photos
    set is_cover = false
    where chronicle_id = new.chronicle_id
      and id is distinct from new.id
      and is_cover;
  elsif tg_op = 'UPDATE' and new.is_cover is true and old.is_cover is distinct from true then
    update public.chronicle_photos
    set is_cover = false
    where chronicle_id = new.chronicle_id
      and id is distinct from new.id
      and is_cover;
  end if;

  return new;
end;
$$;

create or replace function private.enforce_book_owner()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  chronicle_owner uuid;
begin
  select owner_id into chronicle_owner
  from public.chronicles
  where id = new.chronicle_id;

  if chronicle_owner is null or new.owner_id is distinct from chronicle_owner then
    raise exception 'owner mismatch' using errcode = 'check_violation';
  end if;

  if (select auth.uid()) is not null
     and (select auth.uid()) is distinct from chronicle_owner then
    raise exception 'not owner' using errcode = 'check_violation';
  end if;

  if tg_op = 'UPDATE' and new.chronicle_id is distinct from old.chronicle_id then
    raise exception 'chronicle is fixed' using errcode = 'check_violation';
  end if;

  return new;
end;
$$;

create or replace function private.enforce_slot_photo()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  photo_chronicle uuid;
  page_chronicle uuid;
begin
  select photo.chronicle_id into photo_chronicle
  from public.chronicle_photos photo
  where photo.id = new.photo_id;

  select book.chronicle_id into page_chronicle
  from public.keepsake_pages page
  join public.keepsake_books book on book.id = page.book_id
  where page.id = new.page_id;

  if photo_chronicle is null or page_chronicle is null or photo_chronicle is distinct from page_chronicle then
    raise exception 'photo mismatch' using errcode = 'check_violation';
  end if;

  if (select auth.uid()) is not null and not exists (
    select 1 from public.chronicles chronicle
    where chronicle.id = photo_chronicle
      and chronicle.owner_id = (select auth.uid())
  ) then
    raise exception 'not owner' using errcode = 'check_violation';
  end if;

  return new;
end;
$$;

-- One object of slack above the row cap so storage.move can insert before delete.
create or replace function private.within_photo_cap(object_name text)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  with parts as (
    select storage.foldername(object_name) as folders
  )
  select count(*) < 101
  from storage.objects object
  cross join parts
  where object.bucket_id = 'chronicle-photos'
    and (storage.foldername(object.name))[1] = parts.folders[1]
    and (storage.foldername(object.name))[2] = parts.folders[2]
    and lower(storage.extension(object.name)) in ('jpg', 'jpeg', 'webp');
$$;

-- Replaces the registry function so a secret link can include the library.
-- Health records stay omitted. An unknown slug or token still returns null.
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
        ), '[]'::jsonb),
        'photos', coalesce((
          select jsonb_agg(
            jsonb_build_object(
              'id', photo.id,
              'storage_path', photo.storage_path,
              'caption', photo.caption,
              'taken_on', photo.taken_on,
              'milestone', photo.milestone,
              'is_cover', photo.is_cover,
              'position', photo.position,
              'width', photo.width,
              'height', photo.height,
              'byte_size', photo.byte_size,
              'created_at', photo.created_at
            )
            order by photo.taken_on nulls last, photo.position, photo.created_at
          )
          from public.chronicle_photos photo
          where photo.chronicle_id = chronicle.id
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

drop function if exists public.save_keepsake_book(uuid, text, text, text, text, text, jsonb);

create or replace function public.save_keepsake_book(
  p_chronicle_id uuid,
  p_book_id uuid,
  p_title text,
  p_years_label text,
  p_dedication text,
  p_trim text,
  p_notify_email text,
  p_pages jsonb
) returns uuid
language plpgsql
security invoker
set search_path = ''
as $$
declare
  v_owner uuid;
  v_book uuid;
  v_title text;
  v_years text;
  v_dedication text;
  v_email text;
  v_page jsonb;
  v_page_id uuid;
  v_layout text;
  v_photos jsonb;
  v_photo_text text;
  v_photo uuid;
  v_slot integer;
  v_index integer := 0;
  v_book_count integer;
begin
  if p_chronicle_id is null then
    raise exception 'not owner' using errcode = 'check_violation';
  end if;

  select owner_id into v_owner
  from public.chronicles
  where id = p_chronicle_id
  for update;

  if v_owner is null or v_owner is distinct from (select auth.uid()) then
    raise exception 'not owner' using errcode = 'check_violation';
  end if;

  v_title := pg_catalog.btrim(coalesce(p_title, ''));
  if pg_catalog.char_length(v_title) < 1 or pg_catalog.char_length(v_title) > 80 then
    raise exception 'title length' using errcode = 'check_violation';
  end if;

  v_years := nullif(pg_catalog.btrim(coalesce(p_years_label, '')), '');
  if v_years is not null and pg_catalog.char_length(v_years) > 40 then
    raise exception 'years length' using errcode = 'check_violation';
  end if;

  v_dedication := nullif(pg_catalog.btrim(coalesce(p_dedication, '')), '');
  if v_dedication is not null and pg_catalog.char_length(v_dedication) > 280 then
    raise exception 'dedication length' using errcode = 'check_violation';
  end if;

  if p_trim is null or p_trim not in ('square_8', 'letter') then
    raise exception 'trim mismatch' using errcode = 'check_violation';
  end if;

  if p_notify_email is null or pg_catalog.btrim(p_notify_email) = '' then
    v_email := null;
  else
    v_email := pg_catalog.lower(pg_catalog.btrim(p_notify_email));
    if pg_catalog.char_length(v_email) > 320
       or v_email !~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$' then
      raise exception 'notify email' using errcode = 'check_violation';
    end if;
  end if;

  if p_pages is null or pg_catalog.jsonb_typeof(p_pages) <> 'array' then
    raise exception 'layout mismatch' using errcode = 'check_violation';
  end if;
  if pg_catalog.jsonb_array_length(p_pages) > 100 then
    raise exception 'page cap reached' using errcode = 'check_violation';
  end if;

  if p_book_id is null then
    select count(*) into v_book_count
    from public.keepsake_books
    where chronicle_id = p_chronicle_id;
    if v_book_count >= 12 then
      raise exception 'book cap reached' using errcode = 'check_violation';
    end if;
    insert into public.keepsake_books (
      chronicle_id, owner_id, title, years_label, dedication, trim_size, notify_email
    )
    values (p_chronicle_id, v_owner, v_title, v_years, v_dedication, p_trim, v_email)
    returning id into v_book;
  else
    update public.keepsake_books
    set
      title = v_title,
      years_label = v_years,
      dedication = v_dedication,
      trim_size = p_trim,
      notify_email = v_email
    where id = p_book_id
      and chronicle_id = p_chronicle_id
      and owner_id = v_owner
    returning id into v_book;
    if v_book is null then
      raise exception 'not owner' using errcode = 'check_violation';
    end if;
  end if;

  delete from public.keepsake_pages where book_id = v_book;

  for v_page in
    select value from pg_catalog.jsonb_array_elements(p_pages)
  loop
    v_layout := v_page->>'layout';
    v_photos := v_page->'photoIds';
    if v_photos is null or pg_catalog.jsonb_typeof(v_photos) <> 'array' then
      raise exception 'layout mismatch' using errcode = 'check_violation';
    end if;
    if v_layout = 'two_up' and pg_catalog.jsonb_array_length(v_photos) <> 2 then
      raise exception 'layout mismatch' using errcode = 'check_violation';
    elsif v_layout in ('full_bleed', 'photo_caption') and pg_catalog.jsonb_array_length(v_photos) <> 1 then
      raise exception 'layout mismatch' using errcode = 'check_violation';
    elsif v_layout not in ('full_bleed', 'two_up', 'photo_caption') then
      raise exception 'layout mismatch' using errcode = 'check_violation';
    end if;

    insert into public.keepsake_pages (book_id, position, layout)
    values (v_book, v_index, v_layout)
    returning id into v_page_id;

    v_slot := 0;
    for v_photo_text in
      select value from pg_catalog.jsonb_array_elements_text(v_photos)
    loop
      begin
        v_photo := v_photo_text::uuid;
      exception
        when invalid_text_representation then
          raise exception 'photo mismatch' using errcode = 'check_violation';
      end;
      if not exists (
        select 1 from public.chronicle_photos photo
        where photo.id = v_photo
          and photo.chronicle_id = p_chronicle_id
          and photo.owner_id = v_owner
      ) then
        raise exception 'photo mismatch' using errcode = 'check_violation';
      end if;
      insert into public.keepsake_page_slots (page_id, photo_id, slot)
      values (v_page_id, v_photo, v_slot);
      v_slot := v_slot + 1;
    end loop;

    v_index := v_index + 1;
  end loop;

  return v_book;
end;
$$;

revoke all on function private.enforce_photo_rules() from public;
revoke all on function private.enforce_book_owner() from public;
revoke all on function private.enforce_slot_photo() from public;
revoke all on function private.within_photo_cap(text) from public;
revoke all on function public.save_keepsake_book(uuid, uuid, text, text, text, text, text, jsonb) from public;

grant execute on function private.within_photo_cap(text) to authenticated;
grant execute on function public.save_keepsake_book(uuid, uuid, text, text, text, text, text, jsonb) to authenticated;

-- ---------------------------------------------------------------------------
-- Triggers
-- ---------------------------------------------------------------------------

drop trigger if exists chronicle_photos_set_updated_at on public.chronicle_photos;
create trigger chronicle_photos_set_updated_at
  before update on public.chronicle_photos
  for each row execute function private.set_updated_at();

drop trigger if exists keepsake_books_set_updated_at on public.keepsake_books;
create trigger keepsake_books_set_updated_at
  before update on public.keepsake_books
  for each row execute function private.set_updated_at();

drop trigger if exists chronicle_photos_rules on public.chronicle_photos;
create trigger chronicle_photos_rules
  before insert or update on public.chronicle_photos
  for each row execute function private.enforce_photo_rules();

drop trigger if exists keepsake_books_owner on public.keepsake_books;
create trigger keepsake_books_owner
  before insert or update on public.keepsake_books
  for each row execute function private.enforce_book_owner();

drop trigger if exists keepsake_page_slots_photo on public.keepsake_page_slots;
create trigger keepsake_page_slots_photo
  before insert or update on public.keepsake_page_slots
  for each row execute function private.enforce_slot_photo();

-- ---------------------------------------------------------------------------
-- Grants. New tables are not exposed until these roles are granted.
-- Books stay off the anonymous API. Photographs are selectable by anon
-- and then filtered by the public-Chronicle policy below.
-- ---------------------------------------------------------------------------

revoke all on table public.chronicle_photos from anon, authenticated, public;
revoke all on table public.keepsake_books from anon, authenticated, public;
revoke all on table public.keepsake_pages from anon, authenticated, public;
revoke all on table public.keepsake_page_slots from anon, authenticated, public;

grant select on table public.chronicle_photos to anon;
grant select, insert, update, delete on table public.chronicle_photos to authenticated;
grant select, insert, update, delete on table public.chronicle_photos to service_role;

grant select, insert, update, delete on table public.keepsake_books to authenticated;
grant select, insert, update, delete on table public.keepsake_books to service_role;

grant select, insert, update, delete on table public.keepsake_pages to authenticated;
grant select, insert, update, delete on table public.keepsake_pages to service_role;

grant select, insert, update, delete on table public.keepsake_page_slots to authenticated;
grant select, insert, update, delete on table public.keepsake_page_slots to service_role;

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------

alter table public.chronicle_photos enable row level security;
alter table public.keepsake_books enable row level security;
alter table public.keepsake_pages enable row level security;
alter table public.keepsake_page_slots enable row level security;

alter table public.chronicle_photos force row level security;
alter table public.keepsake_books force row level security;
alter table public.keepsake_pages force row level security;
alter table public.keepsake_page_slots force row level security;

drop policy if exists chronicle_photos_owner_all on public.chronicle_photos;
create policy chronicle_photos_owner_all on public.chronicle_photos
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

drop policy if exists chronicle_photos_public_select on public.chronicle_photos;
create policy chronicle_photos_public_select on public.chronicle_photos
  for select to anon, authenticated
  using (
    exists (
      select 1 from public.chronicles chronicle
      where chronicle.id = chronicle_id
        and chronicle.privacy = 'public'
    )
  );

drop policy if exists keepsake_books_owner_all on public.keepsake_books;
create policy keepsake_books_owner_all on public.keepsake_books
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

drop policy if exists keepsake_pages_owner_all on public.keepsake_pages;
create policy keepsake_pages_owner_all on public.keepsake_pages
  for all to authenticated
  using (
    exists (
      select 1 from public.keepsake_books book
      where book.id = book_id
        and book.owner_id = (select auth.uid())
    )
  )
  with check (
    exists (
      select 1 from public.keepsake_books book
      where book.id = book_id
        and book.owner_id = (select auth.uid())
    )
  );

drop policy if exists keepsake_page_slots_owner_all on public.keepsake_page_slots;
create policy keepsake_page_slots_owner_all on public.keepsake_page_slots
  for all to authenticated
  using (
    exists (
      select 1
      from public.keepsake_pages page
      join public.keepsake_books book on book.id = page.book_id
      where page.id = page_id
        and book.owner_id = (select auth.uid())
    )
  )
  with check (
    exists (
      select 1
      from public.keepsake_pages page
      join public.keepsake_books book on book.id = page.book_id
      where page.id = page_id
        and book.owner_id = (select auth.uid())
    )
  );

-- ---------------------------------------------------------------------------
-- Storage. Private bucket. Visitors may sign public objects and link-only
-- objects whose path contains the current share token. They cannot list it.
-- ---------------------------------------------------------------------------

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'chronicle-photos',
  'chronicle-photos',
  false,
  8388608,
  array['image/jpeg', 'image/webp']
)
on conflict (id) do update
set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists chronicle_photos_owner_select on storage.objects;
create policy chronicle_photos_owner_select on storage.objects
  for select to authenticated
  using (
    bucket_id = 'chronicle-photos'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );

drop policy if exists chronicle_photos_owner_insert on storage.objects;
create policy chronicle_photos_owner_insert on storage.objects
  for insert to authenticated
  with check (
    bucket_id = 'chronicle-photos'
    and (storage.foldername(name))[1] = (select auth.uid())::text
    and cardinality(storage.foldername(name)) in (2, 3)
    and lower(storage.extension(name)) in ('jpg', 'jpeg', 'webp')
    and private.within_photo_cap(name)
  );

drop policy if exists chronicle_photos_owner_update on storage.objects;
create policy chronicle_photos_owner_update on storage.objects
  for update to authenticated
  using (
    bucket_id = 'chronicle-photos'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  )
  with check (
    bucket_id = 'chronicle-photos'
    and (storage.foldername(name))[1] = (select auth.uid())::text
    and cardinality(storage.foldername(name)) in (2, 3)
    and lower(storage.extension(name)) in ('jpg', 'jpeg', 'webp')
  );

drop policy if exists chronicle_photos_owner_delete on storage.objects;
create policy chronicle_photos_owner_delete on storage.objects
  for delete to authenticated
  using (
    bucket_id = 'chronicle-photos'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );

drop policy if exists chronicle_photos_visitor_read on storage.objects;
create policy chronicle_photos_visitor_read on storage.objects
  for select to anon, authenticated
  using (
    bucket_id = 'chronicle-photos'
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

comment on table public.chronicle_photos is
  'Owner library for the Chronicle timeline and keepsake book. Public rows are readable when the Chronicle is public. Not a social feed.';

comment on table public.keepsake_books is
  'Free digital keepsakes for a Chronicle. An owner may keep more than one. notify_email is stored only. No message is sent.';

comment on table public.keepsake_pages is
  'Ordered pages for a keepsake book. Layout is full_bleed, two_up, or photo_caption.';

comment on function public.save_keepsake_book(uuid, uuid, text, text, text, text, text, jsonb) is
  'Owner-only create or replace of one keepsake and its pages. Pass a null book id to start another book. Security invoker, so row policies still apply.';

comment on function public.get_shared_chronicle(text, text) is
  'Returns one link-only Chronicle bundle when the slug and share token match. Includes library photographs. Omits health records and the token.';

commit;
