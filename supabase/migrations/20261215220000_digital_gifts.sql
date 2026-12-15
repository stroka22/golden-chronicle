-- Digital Edition gifts. A signed-in buyer pays the same $4.97 Digital Edition price through Stripe;
-- the server records a gift code only after Stripe reports the Checkout Session as paid for exactly
-- 497 cents. The recipient redeems the code on one of their own Chronicles (they need a free account
-- and a Chronicle), which writes a normal digital_purchases row for that Chronicle using the gift's
-- Stripe session id, so one paid gift unlocks exactly one Chronicle. Additive only.

begin;

create table if not exists public.digital_gifts (
  id uuid primary key default extensions.gen_random_uuid(),
  code text not null,
  buyer_user_id uuid not null references auth.users (id) on delete cascade,
  buyer_email text,
  product text not null default 'digital_edition',
  amount_cents integer not null,
  currency text not null default 'usd',
  stripe_checkout_session_id text not null,
  stripe_payment_intent_id text,
  paid_at timestamptz,
  redeemed_by uuid references auth.users (id) on delete set null,
  redeemed_chronicle_id uuid references public.chronicles (id) on delete set null,
  redeemed_at timestamptz,
  created_at timestamptz not null default pg_catalog.now(),
  constraint digital_gifts_code_format check (code ~ '^[A-HJ-NP-Z2-9]{4}-[A-HJ-NP-Z2-9]{4}-[A-HJ-NP-Z2-9]{4}$'),
  constraint digital_gifts_code_key unique (code),
  constraint digital_gifts_product_check check (product in ('digital_edition')),
  constraint digital_gifts_amount_check check (amount_cents > 0),
  constraint digital_gifts_currency_check check (currency ~ '^[a-z]{3}$'),
  constraint digital_gifts_session_format check (stripe_checkout_session_id ~ '^cs_(test|live)_[A-Za-z0-9]+$'),
  constraint digital_gifts_session_key unique (stripe_checkout_session_id)
);

create index if not exists digital_gifts_buyer_idx on public.digital_gifts (buyer_user_id, created_at desc);

revoke all on table public.digital_gifts from anon, authenticated, public;
grant select on table public.digital_gifts to authenticated;
grant select, insert, update, delete on table public.digital_gifts to service_role;

alter table public.digital_gifts enable row level security;
alter table public.digital_gifts force row level security;

drop policy if exists digital_gifts_buyer_select on public.digital_gifts;
create policy digital_gifts_buyer_select on public.digital_gifts
  for select to authenticated
  using (buyer_user_id = (select auth.uid()));

comment on table public.digital_gifts is
  'Digital Edition gift codes. Inserted by the server (service role) only after Stripe reports a paid Checkout Session for the exact amount; redeemed by the server.';

commit;
