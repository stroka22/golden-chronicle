-- Raise the film size cap from 50 MiB (52428800 bytes) to 200 MiB (209715200 bytes).
--
-- NOT APPLIED. Apply only after Brian approves it, and apply it BEFORE the app change that sets
-- registryConfig.maxVideoBytes to 200 MiB ships. Otherwise films between 50 and 200 MiB upload
-- checks pass in the browser but Storage or the media insert rejects them.
--
-- The organization is on the Pro plan, which allows a global Storage file size limit up to 500 GB
-- (Free projects are capped at 50 MB). The bucket limit cannot exceed the project's global limit,
-- so check Storage settings > Global file size limit and raise it to at least 200 MB if needed.
--
-- Photographs kept in chronicle-media (earlier Plates photos) stay limited to 50 MiB.

update storage.buckets
set file_size_limit = 209715200
where id = 'chronicle-media';

alter table public.media drop constraint if exists media_byte_size_check;

alter table public.media
  add constraint media_byte_size_check check (
    byte_size > 0
    and (
      (kind = 'photo' and byte_size <= 52428800)
      or (kind = 'video' and byte_size <= 209715200)
    )
  );
