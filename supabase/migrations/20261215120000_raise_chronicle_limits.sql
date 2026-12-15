-- Raise Chronicle limits: 500 photographs and 50 short films per Chronicle, and make room for thumbnails.
-- Apply after 20261208120000_keepsake_photos.sql. This file does not run itself and is not marked applied.
--
-- Before: 100 photographs (media photos and library photographs were capped separately), 10 films.
-- After:
--   * 500 photographs in ONE library: chronicle_photos plus earlier media photos that have not been moved up,
--     each photograph counted once (a moved photograph keeps its id, so it is not counted twice). This is the
--     same rule the app uses (src/lib/config.ts photoLibraryPerChronicle, src/lib/keepsake/library.ts).
--   * 50 films.
--   * The keepsake book stays at 100 pages (keepsake_pages_position_pos and the page cap in save_keepsake_book
--     are not touched).
--
-- Storage rules in this file:
--   * chronicle-photos holds each photograph plus a small thumbnail <photo id>_t.jpg in the same folder, so
--     the existing path constraint, owner and visitor policies, and share-token folder rule all still apply.
--     Originals and thumbnails are counted separately: up to 501 of each per Chronicle. The extra one is the
--     same one-object slack as before, so a privacy move can insert the new path before the old one is removed.
--   * chronicle-media (earlier Plates photographs and films): up to 501 photo objects and 51 film objects.
--
-- Run order for rollout: apply this migration BEFORE the app that uploads thumbnails goes live. Under the old
-- storage rule a thumbnail would count as a photograph object and use up the one-object slack.

begin;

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
    -- One library: library photographs plus earlier photographs not yet moved up, counted once each.
    select count(*) into photo_count
    from (
      select id from public.media where chronicle_id = new.chronicle_id and kind = 'photo'
      union
      select id from public.chronicle_photos where chronicle_id = new.chronicle_id
    ) as library;
    if photo_count >= 500 then
      raise exception 'photo cap reached' using errcode = 'check_violation';
    end if;
  elsif new.kind = 'video' then
    select count(*) into video_count
    from public.media
    where chronicle_id = new.chronicle_id and kind = 'video';
    if video_count >= 50 then
      raise exception 'video cap reached' using errcode = 'check_violation';
    end if;
  end if;

  return new;
end;
$$;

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
    -- One library: library photographs plus earlier photographs not yet moved up, counted once each.
    -- An earlier photograph being moved up has the same id as its library row, so it is not counted twice.
    select count(*) into photo_count
    from (
      select id from public.chronicle_photos where chronicle_id = new.chronicle_id
      union
      select id from public.media
      where chronicle_id = new.chronicle_id and kind = 'photo' and id is distinct from new.id
    ) as library;
    if photo_count >= 500 then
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

-- One object of slack above the row cap so storage.move can insert before delete.
-- Originals and thumbnails (<photo id>_t.jpg) are counted separately.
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
  select count(*) < 501
  from storage.objects object
  cross join parts
  where object.bucket_id = 'chronicle-photos'
    and (storage.foldername(object.name))[1] = parts.folders[1]
    and (storage.foldername(object.name))[2] = parts.folders[2]
    and lower(storage.extension(object.name)) in ('jpg', 'jpeg', 'webp')
    and (object.name ~* '_t\.jpg$') = (object_name ~* '_t\.jpg$');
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
      select count(*) < 51
      from storage.objects object
      cross join parts
      where object.bucket_id = 'chronicle-media'
        and (storage.foldername(object.name))[1] = parts.folders[1]
        and (storage.foldername(object.name))[2] = parts.folders[2]
        and lower(storage.extension(object.name)) in ('mp4', 'webm', 'mov')
    )
    else (
      select count(*) < 501
      from storage.objects object
      cross join parts
      where object.bucket_id = 'chronicle-media'
        and (storage.foldername(object.name))[1] = parts.folders[1]
        and (storage.foldername(object.name))[2] = parts.folders[2]
        and lower(storage.extension(object.name)) in ('jpg', 'jpeg', 'png', 'webp', 'gif')
    )
  end;
$$;

-- create or replace keeps the existing triggers, grants and revokes on these functions. Restated for clarity.
revoke all on function private.enforce_media_rules() from public;
revoke all on function private.enforce_photo_rules() from public;
revoke all on function private.within_photo_cap(text) from public;
revoke all on function private.within_media_cap(text) from public;
grant execute on function private.within_photo_cap(text) to authenticated;
grant execute on function private.within_media_cap(text) to authenticated;

commit;
