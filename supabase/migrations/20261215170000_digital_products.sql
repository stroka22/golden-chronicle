-- Digital Edition purchases and private edition links.
-- Written for review. Not applied to the live project.
-- Rows are written only by the server with the service role, after Stripe reports a Checkout
-- Session as paid. Owners can read their own rows; nobody can write them from the browser.

begin;

create table if not exists public.digital_purchases (
  id uuid primary key default extensions.gen_random_uuid(),
  chronicle_id uuid not null references public.chronicles (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  product text not null,
  status text not null default 'paid',
  amount_cents integer not null,
  currency text not null default 'usd',
  stripe_checkout_session_id text not null,
  stripe_payment_intent_id text,
  paid_at timestamptz,
  created_at timestamptz not null default pg_catalog.now(),
  constraint digital_purchases_product_check check (product in ('digital_edition')),
  constraint digital_purchases_status_check check (status in ('paid', 'refunded')),
  constraint digital_purchases_amount_check check (amount_cents > 0),
  constraint digital_purchases_currency_check check (currency ~ '^[a-z]{3}$'),
  constraint digital_purchases_session_format check (stripe_checkout_session_id ~ '^cs_(test|live)_[A-Za-z0-9]+$'),
  constraint digital_purchases_session_key unique (stripe_checkout_session_id)
);

create index if not exists digital_purchases_chronicle_idx on public.digital_purchases (chronicle_id, product, status);
create index if not exists digital_purchases_user_idx on public.digital_purchases (user_id);

create table if not exists public.digital_edition_links (
  chronicle_id uuid primary key references public.chronicles (id) on delete cascade,
  token text not null default encode(extensions.gen_random_bytes(32), 'hex'),
  created_at timestamptz not null default pg_catalog.now(),
  constraint digital_edition_links_format check (token ~ '^[0-9a-f]{64}$'),
  constraint digital_edition_links_token_key unique (token)
);

revoke all on table public.digital_purchases from anon, authenticated, public;
revoke all on table public.digital_edition_links from anon, authenticated, public;
grant select on table public.digital_purchases to authenticated;
grant select on table public.digital_edition_links to authenticated;
grant select, insert, update, delete on table public.digital_purchases to service_role;
grant select, insert, update, delete on table public.digital_edition_links to service_role;

alter table public.digital_purchases enable row level security;
alter table public.digital_purchases force row level security;
alter table public.digital_edition_links enable row level security;
alter table public.digital_edition_links force row level security;

drop policy if exists digital_purchases_owner_select on public.digital_purchases;
create policy digital_purchases_owner_select on public.digital_purchases
  for select to authenticated
  using (
    user_id = (select auth.uid())
    and exists (
      select 1 from public.chronicles chronicle
      where chronicle.id = digital_purchases.chronicle_id
        and chronicle.owner_id = (select auth.uid())
    )
  );

drop policy if exists digital_edition_links_owner_select on public.digital_edition_links;
create policy digital_edition_links_owner_select on public.digital_edition_links
  for select to authenticated
  using (
    exists (
      select 1 from public.chronicles chronicle
      where chronicle.id = digital_edition_links.chronicle_id
        and chronicle.owner_id = (select auth.uid())
    )
  );

comment on table public.digital_purchases is
  'Digital Edition purchases. Inserted by the server (service role) only after Stripe reports a paid Checkout Session for the exact amount.';
comment on table public.digital_edition_links is
  'Private link token for a purchased Digital Edition web page. Created by the server when the purchase is recorded.';

commit;
