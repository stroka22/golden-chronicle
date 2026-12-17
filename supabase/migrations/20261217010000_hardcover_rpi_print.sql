-- Hardbound books printed by RPI Print (chosen by Brian on Dec 16, 2026).
-- Written for review. NOT applied to the live project.
-- Adds what the server records when it sends a paid order to RPI and when RPI reports back, and a
-- private bucket for the print files. Only the service role writes these columns; owners keep
-- read access to their own rows through the existing policy.

begin;

alter table public.hardcover_orders
  add column if not exists rpi_order_id text,
  add column if not exists rpi_status text,
  add column if not exists rpi_attempts integer not null default 0,
  add column if not exists rpi_last_error text,
  add column if not exists rpi_submitted_at timestamptz,
  add column if not exists rpi_last_event text,
  add column if not exists rpi_last_event_at timestamptz,
  add column if not exists print_sku text,
  add column if not exists print_page_count integer,
  add column if not exists print_interior_path text,
  add column if not exists print_cover_path text,
  add column if not exists tracking jsonb not null default '[]'::jsonb,
  add column if not exists shipped_at timestamptz;

alter table public.hardcover_orders drop constraint if exists hardcover_orders_fulfillment_check;
alter table public.hardcover_orders add constraint hardcover_orders_fulfillment_check check (
  fulfillment_status in (
    'awaiting_print_partner', -- paid; not sent to the printer yet (no RPI key, or waiting for a retry)
    'submitting',             -- files being made and sent right now
    'submit_failed',          -- sending failed; safe to retry
    'submitted',              -- RPI accepted the order
    'print_failed',           -- RPI reported a file, validation or printing problem
    'shipped',
    'cancelled'
  )
);
alter table public.hardcover_orders drop constraint if exists hardcover_orders_rpi_attempts_check;
alter table public.hardcover_orders add constraint hardcover_orders_rpi_attempts_check check (rpi_attempts >= 0);
alter table public.hardcover_orders drop constraint if exists hardcover_orders_print_pages_check;
alter table public.hardcover_orders add constraint hardcover_orders_print_pages_check check (
  print_page_count is null or (print_page_count between 20 and 550 and print_page_count % 2 = 0)
);

create unique index if not exists hardcover_orders_rpi_order_key on public.hardcover_orders (rpi_order_id) where rpi_order_id is not null;

comment on column public.hardcover_orders.rpi_order_id is 'customerOrderId sent to RPI Print ("gc-" + id). Set once RPI accepts the order.';
comment on column public.hardcover_orders.tracking is 'Packages from RPI OrderShipped: [{number, url}].';

-- Print files: private, service role only. RPI downloads them through 7-day signed URLs.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('hardcover-print', 'hardcover-print', false, 524288000, array['application/pdf'])
on conflict (id) do update set public = false, allowed_mime_types = excluded.allowed_mime_types;

commit;
