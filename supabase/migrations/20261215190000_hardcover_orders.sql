-- Hardbound keepsake book orders.
-- Written for review. NOT applied to the live project.
-- Rows are written only by the server with the service role, after Stripe reports a Checkout
-- Session as paid for the exact price of the size and page count ordered. Owners can read their own
-- orders; nobody can write them from the browser. Shipping addresses are personal data, so only the
-- owner and the server can read them.

begin;

create table if not exists public.hardcover_orders (
  id uuid primary key default extensions.gen_random_uuid(),
  chronicle_id uuid not null references public.chronicles (id) on delete cascade,
  -- The book can be deleted after ordering; the order and its snapshot stay.
  book_id uuid references public.keepsake_books (id) on delete set null,
  user_id uuid not null references auth.users (id) on delete cascade,
  size text not null,
  page_count integer not null,
  extra_pages integer not null default 0,
  -- Price of the goods (size plus extra pages), and what Stripe charged in total.
  subtotal_cents integer not null,
  total_cents integer not null,
  currency text not null default 'usd',
  status text not null default 'paid',
  -- No print partner is connected yet. Every order starts here until one is.
  fulfillment_status text not null default 'awaiting_print_partner',
  ship_name text not null,
  ship_line1 text not null,
  ship_line2 text,
  ship_city text not null,
  ship_state text not null,
  ship_postal_code text not null,
  ship_country text not null default 'US',
  ship_phone text,
  email text,
  -- The saved book as it stood when the payment was recorded (title, dedication, pages, photos).
  book_snapshot jsonb,
  stripe_checkout_session_id text not null,
  stripe_payment_intent_id text,
  paid_at timestamptz,
  created_at timestamptz not null default pg_catalog.now(),
  constraint hardcover_orders_size_check check (size in ('8x8', '10x10')),
  constraint hardcover_orders_pages_check check (page_count >= 1 and extra_pages >= 0 and extra_pages <= page_count),
  constraint hardcover_orders_amounts_check check (subtotal_cents > 0 and total_cents > 0),
  constraint hardcover_orders_currency_check check (currency ~ '^[a-z]{3}$'),
  constraint hardcover_orders_status_check check (status in ('paid', 'refunded')),
  constraint hardcover_orders_fulfillment_check check (
    fulfillment_status in ('awaiting_print_partner', 'submitted', 'shipped', 'cancelled')
  ),
  constraint hardcover_orders_country_check check (ship_country = 'US'),
  constraint hardcover_orders_session_format check (stripe_checkout_session_id ~ '^cs_(test|live)_[A-Za-z0-9]+$'),
  constraint hardcover_orders_session_key unique (stripe_checkout_session_id)
);

create index if not exists hardcover_orders_chronicle_idx on public.hardcover_orders (chronicle_id);
create index if not exists hardcover_orders_user_idx on public.hardcover_orders (user_id);
create index if not exists hardcover_orders_book_idx on public.hardcover_orders (book_id);
create index if not exists hardcover_orders_fulfillment_idx on public.hardcover_orders (fulfillment_status, created_at);

revoke all on table public.hardcover_orders from anon, authenticated, public;
grant select on table public.hardcover_orders to authenticated;
grant select, insert, update, delete on table public.hardcover_orders to service_role;

alter table public.hardcover_orders enable row level security;
alter table public.hardcover_orders force row level security;

drop policy if exists hardcover_orders_owner_select on public.hardcover_orders;
create policy hardcover_orders_owner_select on public.hardcover_orders
  for select to authenticated
  using (
    user_id = (select auth.uid())
    and exists (
      select 1 from public.chronicles chronicle
      where chronicle.id = hardcover_orders.chronicle_id
        and chronicle.owner_id = (select auth.uid())
    )
  );

comment on table public.hardcover_orders is
  'Hardbound book orders. Inserted by the server (service role) only after Stripe reports a paid Checkout Session for the exact amount.';

commit;
