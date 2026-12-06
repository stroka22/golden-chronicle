-- NOT APPLIED; admin flags a Chronicle via the SQL editor or service role.
-- Example (replace the slug with an existing public Chronicle):
-- update public.chronicles
-- set featured_at = pg_catalog.now(),
--     featured_note = 'Selected by the Golden Chronicle editors.'
-- where slug = 'replace-with-public-chronicle-slug' and privacy = 'public';
-- To unfeature it, set both featured_at and featured_note to null.

begin;

alter table public.chronicles
  add column if not exists featured_at timestamptz,
  add column if not exists featured_note text;

alter table public.chronicles
  drop constraint if exists chronicles_featured_note_len;
alter table public.chronicles
  add constraint chronicles_featured_note_len
  check (featured_note is null or char_length(featured_note) <= 280);

create index if not exists chronicles_featured_at_idx
  on public.chronicles (featured_at desc)
  where featured_at is not null;

-- Deliberately SECURITY INVOKER: current_user must remain the caller's role,
-- not the function owner's role. JWT claims alone do not authorize an edit.
create or replace function private.protect_chronicle_featured_fields()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  if current_user in ('postgres', 'service_role') then
    return new;
  end if;

  if tg_op = 'INSERT' then
    if new.featured_at is not null or new.featured_note is not null then
      raise exception 'only editors can set featured Chronicle fields'
        using errcode = 'insufficient_privilege';
    end if;
  elsif new.featured_at is distinct from old.featured_at
     or new.featured_note is distinct from old.featured_note then
    raise exception 'only editors can change featured Chronicle fields'
      using errcode = 'insufficient_privilege';
  end if;

  return new;
end;
$$;

revoke all on function private.protect_chronicle_featured_fields()
  from public, anon, authenticated, service_role;

drop trigger if exists chronicles_protect_featured_fields on public.chronicles;
create trigger chronicles_protect_featured_fields
  before insert or update of featured_at, featured_note on public.chronicles
  for each row execute function private.protect_chronicle_featured_fields();

-- Keep the existing table grants and owner/public privacy policies unchanged.
alter table public.chronicles enable row level security;
alter table public.chronicles force row level security;

comment on column public.chronicles.featured_at is
  'Editorial selection time. Only postgres or service_role may change it; only public Chronicles appear in the featured card.';
comment on column public.chronicles.featured_note is
  'Optional editorial note, at most 280 characters. Only postgres or service_role may change it.';

commit;
