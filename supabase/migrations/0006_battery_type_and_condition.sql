-- Product classification for wet/dry batteries and new/used inventory.
-- Lookup tables keep future classifications data-driven instead of hard-coded checks.

create table if not exists public.battery_types (
  slug text primary key,
  name text not null unique,
  description text,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

insert into public.battery_types (slug, name, description, sort_order)
values
  ('wet', 'Bình nước', 'Ắc quy cần châm và bảo dưỡng dung dịch điện phân theo hướng dẫn.', 1),
  ('dry', 'Bình khô', 'Ắc quy kín khí hoặc miễn bảo dưỡng, không cần châm nước định kỳ.', 2),
  ('agm', 'AGM', 'Bình khô AGM dùng tấm sợi thủy tinh hấp thụ điện phân.', 3),
  ('gel', 'GEL', 'Ắc quy kín khí dùng chất điện phân dạng gel.', 4),
  ('efb', 'EFB', 'Ắc quy tăng cường cho hệ thống Start-Stop.', 5),
  ('cmf', 'CMF', 'Ắc quy khô miễn bảo dưỡng dạng CMF.', 6),
  ('smf', 'SMF', 'Ắc quy kín khí miễn bảo dưỡng dạng SMF.', 7),
  ('lithium', 'Lithium', 'Ắc quy Lithium cho xe máy, xe điện hoặc lưu trữ.', 8),
  ('lifepo4', 'LiFePO4', 'Pin Lithium sắt phosphate.', 9),
  ('sodium_ion', 'Ion Natri', 'Ắc quy ion Natri cho một số dòng xe máy và thiết bị.', 10)
on conflict (slug) do update
set name = excluded.name,
    description = excluded.description,
    sort_order = excluded.sort_order;

create table if not exists public.product_conditions (
  slug text primary key,
  name text not null unique,
  description text,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

insert into public.product_conditions (slug, name, description, sort_order)
values
  ('new', 'Hàng mới', 'Sản phẩm mới, chưa qua sử dụng.', 1),
  ('used', 'Hàng cũ', 'Sản phẩm đã qua sử dụng, có kiểm tra tình trạng.', 2),
  ('refurbished', 'Hàng tân trang', 'Sản phẩm đã được kiểm tra hoặc phục hồi bởi cửa hàng.', 3),
  ('open_box', 'Hàng đã mở hộp', 'Sản phẩm chưa sử dụng hoặc sử dụng thử, bao bì đã mở.', 4)
on conflict (slug) do update
set name = excluded.name,
    description = excluded.description,
    sort_order = excluded.sort_order;

alter table public.products add column if not exists battery_type text;
alter table public.products add column if not exists condition_status text not null default 'new';
alter table public.products add column if not exists condition_health_percent numeric(5, 2);
alter table public.products add column if not exists condition_notes text;
alter table public.products add column if not exists tested_at timestamptz;

alter table public.products drop constraint if exists products_battery_type_fkey;
alter table public.products
  add constraint products_battery_type_fkey
  foreign key (battery_type) references public.battery_types(slug)
  on update cascade on delete restrict;

alter table public.products drop constraint if exists products_condition_status_fkey;
alter table public.products
  add constraint products_condition_status_fkey
  foreign key (condition_status) references public.product_conditions(slug)
  on update cascade on delete restrict;

alter table public.products drop constraint if exists products_condition_health_percent_check;
alter table public.products
  add constraint products_condition_health_percent_check
  check (condition_health_percent is null or (condition_health_percent >= 0 and condition_health_percent <= 100));

alter table public.products drop constraint if exists products_warranty_months_check;
alter table public.products
  add constraint products_warranty_months_check
  check (warranty_months >= 0);

create index if not exists products_battery_type_idx on public.products (battery_type);
create index if not exists products_condition_status_idx on public.products (condition_status);

-- Keep the existing public view shape and append the new catalog fields.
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
  p.tested_at
from public.products as p
join public.brands as b on b.id = p.brand_id
join public.categories as c on c.id = p.category_id
left join public.battery_types as bt on bt.slug = p.battery_type and bt.is_active
join public.product_conditions as pc on pc.slug = p.condition_status and pc.is_active
where p.is_active and b.is_active and c.is_active;

alter table public.battery_types enable row level security;
alter table public.product_conditions enable row level security;

drop policy if exists battery_types_public_read on public.battery_types;
create policy battery_types_public_read on public.battery_types
  for select to anon, authenticated using (is_active);
drop policy if exists battery_types_admin_manage on public.battery_types;
create policy battery_types_admin_manage on public.battery_types
  for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

drop policy if exists product_conditions_public_read on public.product_conditions;
create policy product_conditions_public_read on public.product_conditions
  for select to anon, authenticated using (is_active);
drop policy if exists product_conditions_admin_manage on public.product_conditions;
create policy product_conditions_admin_manage on public.product_conditions
  for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

revoke all on public.battery_types from public;
grant select on public.battery_types to anon, authenticated;
grant insert, update, delete on public.battery_types to authenticated;
revoke all on public.product_conditions from public;
grant select on public.product_conditions to anon, authenticated;
grant insert, update, delete on public.product_conditions to authenticated;

revoke all on public.products_public from public;
grant select on public.products_public to anon, authenticated;
