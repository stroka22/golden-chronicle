-- Email opt-in list for the Golden Owner's Weekly Note (Golden Chronicle newsletter).
-- NOT APPLIED YET: apply only after Brian approves going live.
-- Only the server (service role) reads or writes this table; anon and signed-in users have no access,
-- so subscriber emails are never exposed through the public API.

begin;

create table if not exists public.email_subscribers (
  id uuid primary key default extensions.gen_random_uuid(),
  email text not null,
  golden_name text,
  source_path text,
  status text not null default 'active',
  unsubscribe_token text not null default encode(extensions.gen_random_bytes(24), 'hex'),
  subscribed_at timestamptz not null default pg_catalog.now(),
  unsubscribed_at timestamptz,
  welcome_sent_at timestamptz,
  created_at timestamptz not null default pg_catalog.now(),
  updated_at timestamptz not null default pg_catalog.now(),
  constraint email_subscribers_email_format check (
    email = lower(email) and char_length(email) between 3 and 320 and email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'
  ),
  constraint email_subscribers_golden_name_len check (
    golden_name is null or char_length(btrim(golden_name)) between 1 and 80
  ),
  constraint email_subscribers_source_path_len check (
    source_path is null or char_length(source_path) between 1 and 300
  ),
  constraint email_subscribers_status_check check (status in ('active', 'unsubscribed')),
  constraint email_subscribers_token_format check (unsubscribe_token ~ '^[0-9a-f]{48}$'),
  constraint email_subscribers_email_key unique (email),
  constraint email_subscribers_token_key unique (unsubscribe_token)
);

create index if not exists email_subscribers_status_idx on public.email_subscribers (status, subscribed_at desc);

revoke all on table public.email_subscribers from anon, authenticated, public;
grant select, insert, update, delete on table public.email_subscribers to service_role;

alter table public.email_subscribers enable row level security;
alter table public.email_subscribers force row level security;
-- No policies on purpose: only the service role (which bypasses RLS) can touch subscriber rows.

comment on table public.email_subscribers is
  'Newsletter sign-ups from the site opt-in forms. Server (service role) access only.';

commit;
