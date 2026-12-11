-- Optional list price used for a transparent crossed-out reference price.
-- The selling price remains retail_price and is the only price used at checkout.

alter table public.products
  add column if not exists compare_at_price bigint;

do $$
begin
  if not exists (
    select 1
    from pg_constraint
    where conname = 'products_compare_at_price_check'
      and conrelid = 'public.products'::regclass
  ) then
    alter table public.products
      add constraint products_compare_at_price_check
      check (compare_at_price is null or compare_at_price >= 0);
  end if;
end;
$$;

-- Demo catalog only. Real products can be edited from the admin product form.
update public.products
set compare_at_price = retail_price + case when retail_price >= 1000000 then 1500000 else 300000 end
where sku like 'DEMO-%'
  and retail_price > 0
  and compare_at_price is null;

create or replace view public.products_public
with (security_barrier = true)
as
select
  p.id,
  p.sku,
  p.slug,
  p.name,
  b.name as brand,
  c.name as category_name,
  c.slug as category_slug,
  c.vehicle_type,
  p.voltage,
  p.capacity_ah,
  p.cca,
  p.warranty_months,
  p.retail_price,
  (p.stock_quantity > 0) as in_stock,
  p.images,
  p.compatible_vehicles,
  p.description,
  p.created_at,
  p.battery_type,
  bt.name as battery_type_name,
  p.condition_status,
  pc.name as condition_name,
  p.condition_health_percent,
  p.condition_notes,
  p.tested_at,
  p.compare_at_price
from public.products as p
join public.brands as b on b.id = p.brand_id
join public.categories as c on c.id = p.category_id
left join public.battery_types as bt on bt.slug = p.battery_type and bt.is_active
join public.product_conditions as pc on pc.slug = p.condition_status and pc.is_active
where p.is_active and b.is_active and c.is_active;

revoke all on public.products_public from public;
grant select on public.products_public to anon, authenticated;

notify pgrst, 'reload schema';
