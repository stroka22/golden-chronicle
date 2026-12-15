-- Copies of the same hardbound book in one order (1 to 5). Additive: existing rows become 1 copy.
-- subtotal_cents and total_cents already hold the whole order (every copy, extra pages included).

alter table public.hardcover_orders
  add column if not exists quantity integer not null default 1;

alter table public.hardcover_orders
  drop constraint if exists hardcover_orders_quantity_check;
alter table public.hardcover_orders
  add constraint hardcover_orders_quantity_check check (quantity between 1 and 5);

comment on column public.hardcover_orders.quantity is
  'Copies of the same book in this order. Each copy is charged the full book price, extra pages included.';
