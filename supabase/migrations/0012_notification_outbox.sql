-- Reliable notification outbox. Delivery providers can consume pending rows
-- later without coupling order and inventory transactions to an external API.

create table if not exists public.notification_outbox (
  id uuid primary key default gen_random_uuid(),
  event_type text not null check (event_type in ('order_created', 'order_status_changed', 'payment_updated', 'low_stock')),
  aggregate_type text not null check (aggregate_type in ('order', 'product')),
  aggregate_id uuid not null,
  payload jsonb not null default '{}'::jsonb,
  status text not null default 'pending' check (status in ('pending', 'processing', 'sent', 'failed')),
  attempts integer not null default 0 check (attempts >= 0),
  next_attempt_at timestamptz not null default now(),
  last_error text,
  created_at timestamptz not null default now(),
  processed_at timestamptz
);

create index if not exists notification_outbox_pending_idx
  on public.notification_outbox (status, next_attempt_at, created_at);
create index if not exists notification_outbox_aggregate_idx
  on public.notification_outbox (aggregate_type, aggregate_id, created_at desc);

alter table public.notification_outbox enable row level security;

drop policy if exists notification_outbox_admin_read on public.notification_outbox;
create policy notification_outbox_admin_read
  on public.notification_outbox for select to authenticated
  using ((select public.is_admin()));

drop policy if exists notification_outbox_admin_manage on public.notification_outbox;
create policy notification_outbox_admin_manage
  on public.notification_outbox for all to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

revoke all on public.notification_outbox from public;
grant select on public.notification_outbox to authenticated;

create or replace function public.enqueue_order_notification()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_event_type text;
begin
  if tg_op = 'INSERT' then
    v_event_type := 'order_created';
  elsif new.status is distinct from old.status then
    v_event_type := 'order_status_changed';
  elsif new.payment_status is distinct from old.payment_status then
    v_event_type := 'payment_updated';
  else
    return new;
  end if;

  insert into public.notification_outbox (event_type, aggregate_type, aggregate_id, payload)
  values (
    v_event_type,
    'order',
    new.id,
    jsonb_build_object(
      'order_id', new.id,
      'order_code', new.order_code,
      'status', new.status,
      'payment_method', new.payment_method,
      'payment_status', new.payment_status,
      'total', new.total
    )
  );
  return new;
end;
$$;

drop trigger if exists orders_notification_outbox on public.orders;
create trigger orders_notification_outbox
  after insert or update of status, payment_status on public.orders
  for each row execute function public.enqueue_order_notification();

create or replace function public.enqueue_low_stock_notification()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if (old.stock_quantity > old.low_stock_threshold and new.stock_quantity <= new.low_stock_threshold)
    or (new.stock_quantity = 0 and old.stock_quantity <> 0) then
    insert into public.notification_outbox (event_type, aggregate_type, aggregate_id, payload)
    values (
      'low_stock',
      'product',
      new.id,
      jsonb_build_object(
        'product_id', new.id,
        'sku', new.sku,
        'name', new.name,
        'stock_quantity', new.stock_quantity,
        'low_stock_threshold', new.low_stock_threshold
      )
    );
  end if;
  return new;
end;
$$;

drop trigger if exists products_low_stock_outbox on public.products;
create trigger products_low_stock_outbox
  after update of stock_quantity on public.products
  for each row execute function public.enqueue_low_stock_notification();

notify pgrst, 'reload schema';
