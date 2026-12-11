-- Inventory operations for manual stock corrections and low-stock monitoring.

alter table public.products
  add column if not exists low_stock_threshold integer not null default 3;

do $$
begin
  if not exists (
    select 1
    from pg_constraint
    where conname = 'products_low_stock_threshold_check'
      and conrelid = 'public.products'::regclass
  ) then
    alter table public.products
      add constraint products_low_stock_threshold_check check (low_stock_threshold >= 0);
  end if;
end;
$$;

create or replace view public.products_admin
with (security_barrier = true)
as
select *
from public.products
where (select public.is_admin());

revoke all on public.products_admin from public;
grant select on public.products_admin to authenticated;

create table if not exists public.inventory_movements (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete restrict,
  delta integer not null check (delta <> 0),
  stock_before integer not null check (stock_before >= 0),
  stock_after integer not null check (stock_after >= 0),
  reason text not null check (length(trim(reason)) between 2 and 500),
  performed_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create index if not exists inventory_movements_product_idx
  on public.inventory_movements (product_id, created_at desc);

alter table public.inventory_movements enable row level security;

drop policy if exists inventory_movements_admin_read on public.inventory_movements;
create policy inventory_movements_admin_read
  on public.inventory_movements for select to authenticated
  using ((select public.is_admin()));

drop policy if exists inventory_movements_admin_manage on public.inventory_movements;
create policy inventory_movements_admin_manage
  on public.inventory_movements for all to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

revoke all on public.inventory_movements from public;
grant select on public.inventory_movements to authenticated;

create or replace function public.admin_adjust_stock(
  p_product_id uuid,
  p_delta integer,
  p_reason text
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_product public.products%rowtype;
  v_stock_after integer;
  v_reason text := nullif(trim(p_reason), '');
begin
  if not public.is_admin() then
    raise exception 'Bạn không có quyền điều chỉnh tồn kho.' using errcode = '42501';
  end if;

  if p_delta is null or p_delta = 0 or abs(p_delta::bigint) > 10000 then
    raise exception 'Số lượng điều chỉnh không hợp lệ.' using errcode = '22023';
  end if;

  if v_reason is null or length(v_reason) < 2 or length(v_reason) > 500 then
    raise exception 'Cần ghi rõ lý do điều chỉnh tồn kho.' using errcode = '22023';
  end if;

  select * into v_product
  from public.products
  where id = p_product_id
  for update;

  if not found then
    raise exception 'Không tìm thấy sản phẩm.' using errcode = 'P0002';
  end if;

  v_stock_after := v_product.stock_quantity + p_delta;
  if v_stock_after < 0 then
    raise exception 'Tồn kho không thể nhỏ hơn 0.' using errcode = 'P0001';
  end if;

  update public.products
  set stock_quantity = v_stock_after
  where id = v_product.id;

  insert into public.inventory_movements (
    product_id, delta, stock_before, stock_after, reason, performed_by
  ) values (
    v_product.id, p_delta, v_product.stock_quantity, v_stock_after,
    v_reason, auth.uid()
  );

  return jsonb_build_object(
    'product_id', v_product.id,
    'stock_before', v_product.stock_quantity,
    'stock_after', v_stock_after,
    'delta', p_delta
  );
end;
$$;

revoke all on function public.admin_adjust_stock(uuid, integer, text) from public;
grant execute on function public.admin_adjust_stock(uuid, integer, text) to authenticated;

notify pgrst, 'reload schema';
