-- Extensible catalog layer.
-- Existing products/categories columns stay intact for backwards compatibility.
-- New catalog data can be added without altering the products table for every new battery type.

create table if not exists public.vehicle_types (
  slug text primary key,
  name text not null unique,
  description text,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

insert into public.vehicle_types (slug, name, description, sort_order)
values
  ('car', 'Ắc quy ô tô', 'Sedan, SUV, bán tải, xe tải nhẹ.', 1),
  ('motorcycle', 'Ắc quy xe máy', 'Xe số, xe tay ga, xe côn tay và mô tô.', 2),
  ('ev', 'Ắc quy xe điện', 'Xe đạp điện, xe máy điện và phương tiện điện.', 3),
  ('ups', 'Ắc quy UPS', 'UPS, lưu điện và thiết bị dự phòng.', 4),
  ('industrial', 'Ắc quy công nghiệp', 'Xe nâng, máy phát điện và thiết bị công nghiệp.', 5),
  ('marine', 'Ắc quy hàng hải', 'Tàu thuyền và thiết bị hàng hải.', 6),
  ('solar', 'Lưu trữ năng lượng', 'Điện mặt trời và hệ thống lưu trữ.', 7),
  ('charger', 'Thiết bị sạc', 'Máy sạc và phụ kiện sạc ắc quy.', 8),
  ('accessory', 'Phụ kiện', 'Phụ kiện lắp đặt và chăm sóc ắc quy.', 9)
on conflict (slug) do update
set name = excluded.name,
    description = excluded.description,
    sort_order = excluded.sort_order;

-- The initial schema only allowed car/motorcycle/ups/ev. Remove that
-- check before seeding the additional vehicle groups, then replace it
-- with the lookup-table foreign key below.
alter table public.categories drop constraint if exists categories_vehicle_type_check;
alter table public.categories drop constraint if exists categories_vehicle_type_fkey;

insert into public.categories (name, slug, vehicle_type, description, sort_order, is_active)
values
  ('Ắc quy xe điện', 'xe-dien', 'ev', 'Ắc quy cho xe đạp điện, xe máy điện và phương tiện điện.', 3, false),
  ('Ắc quy UPS', 'ups', 'ups', 'Ắc quy cho UPS, lưu điện và thiết bị dự phòng.', 4, false),
  ('Ắc quy công nghiệp', 'cong-nghiep', 'industrial', 'Ắc quy cho xe nâng, máy phát điện và thiết bị công nghiệp.', 5, false),
  ('Ắc quy hàng hải', 'hang-hai', 'marine', 'Ắc quy cho tàu thuyền và thiết bị hàng hải.', 6, false),
  ('Lưu trữ năng lượng', 'luu-tru-nang-luong', 'solar', 'Ắc quy cho điện mặt trời và hệ thống lưu trữ.', 7, false),
  ('Máy sạc ắc quy', 'may-sac', 'charger', 'Máy sạc và thiết bị sạc ắc quy.', 8, false),
  ('Phụ kiện ắc quy', 'phu-kien', 'accessory', 'Phụ kiện lắp đặt và chăm sóc ắc quy.', 9, false)
on conflict (slug) do nothing;

alter table public.categories
  add constraint categories_vehicle_type_fkey
  foreign key (vehicle_type) references public.vehicle_types(slug)
  on update cascade on delete restrict;

-- Product specifications that vary by technology or category.
create table if not exists public.product_attribute_definitions (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  data_type text not null check (data_type in ('text', 'number', 'boolean', 'json')),
  unit text,
  options jsonb not null default '[]'::jsonb,
  is_filterable boolean not null default false,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

insert into public.product_attribute_definitions
  (slug, name, data_type, unit, is_filterable, sort_order)
values
  ('length_mm', 'Chiều dài', 'number', 'mm', true, 1),
  ('width_mm', 'Chiều rộng', 'number', 'mm', true, 2),
  ('height_mm', 'Chiều cao', 'number', 'mm', true, 3),
  ('total_height_mm', 'Tổng chiều cao', 'number', 'mm', false, 4),
  ('weight_kg', 'Trọng lượng', 'number', 'kg', false, 5),
  ('terminal_type', 'Loại cọc bình', 'text', null, true, 6),
  ('polarity_layout', 'Bố trí cực', 'text', null, true, 7),
  ('hold_down', 'Chân đế / kiểu cố định', 'text', null, true, 8),
  ('technology', 'Công nghệ', 'text', null, true, 9),
  ('battery_type', 'Chủng loại', 'text', null, true, 10),
  ('case_type', 'Kiểu vỏ / nhóm bình', 'text', null, true, 11),
  ('start_stop', 'Hỗ trợ Start-Stop', 'boolean', null, true, 12),
  ('recommended_charge_a', 'Dòng sạc khuyến nghị', 'number', 'A', false, 13),
  ('indicator', 'Mắt thần / chỉ báo', 'boolean', null, false, 14)
on conflict (slug) do update
set name = excluded.name,
    data_type = excluded.data_type,
    unit = excluded.unit,
    is_filterable = excluded.is_filterable,
    sort_order = excluded.sort_order;

create table if not exists public.product_attribute_values (
  product_id uuid not null references public.products(id) on delete cascade,
  attribute_id uuid not null references public.product_attribute_definitions(id) on delete cascade,
  text_value text,
  numeric_value numeric(14, 3),
  boolean_value boolean,
  json_value jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (product_id, attribute_id),
  check (num_nonnulls(text_value, numeric_value, boolean_value, json_value) = 1)
);

create index if not exists product_attribute_values_attribute_idx
  on public.product_attribute_values (attribute_id);

-- One product can fit multiple vehicle models and a vehicle model can accept multiple products.
create table if not exists public.vehicle_makes (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  slug text not null unique,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.vehicle_models (
  id uuid primary key default gen_random_uuid(),
  make_id uuid not null references public.vehicle_makes(id) on delete cascade,
  name text not null,
  slug text not null unique,
  vehicle_type text not null references public.vehicle_types(slug) on update cascade,
  year_from smallint check (year_from is null or year_from >= 1900),
  year_to smallint check (year_to is null or year_to >= year_from),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  unique (make_id, name)
);

create index if not exists vehicle_models_make_idx on public.vehicle_models (make_id);
create index if not exists vehicle_models_type_idx on public.vehicle_models (vehicle_type);

create table if not exists public.product_vehicle_fitments (
  product_id uuid not null references public.products(id) on delete cascade,
  vehicle_model_id uuid not null references public.vehicle_models(id) on delete cascade,
  fitment_note text,
  created_at timestamptz not null default now(),
  primary key (product_id, vehicle_model_id)
);

create index if not exists product_vehicle_fitments_model_idx
  on public.product_vehicle_fitments (vehicle_model_id);

-- Product images are kept separately so ordering, alt text and future media types are editable.
create table if not exists public.product_media (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  media_type text not null default 'image' check (media_type in ('image', 'video')),
  storage_path text,
  public_url text,
  alt_text text,
  sort_order integer not null default 0,
  is_primary boolean not null default false,
  created_at timestamptz not null default now(),
  check (storage_path is not null or public_url is not null)
);

create index if not exists product_media_product_order_idx
  on public.product_media (product_id, sort_order);

-- Price history and future retail/wholesale/dealer tiers.
create table if not exists public.product_prices (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  price_type text not null check (price_type in ('retail', 'wholesale', 'dealer', 'promotion')),
  min_quantity integer not null default 1 check (min_quantity > 0),
  unit_price bigint not null check (unit_price >= 0),
  currency char(3) not null default 'VND',
  valid_from timestamptz not null default now(),
  valid_to timestamptz,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  check (valid_to is null or valid_to > valid_from)
);

create index if not exists product_prices_lookup_idx
  on public.product_prices (product_id, price_type, min_quantity, valid_from desc);

-- Brands found in the market research. Keep new brands inactive until inventory is verified.
insert into public.brands (name, slug, is_active)
values
  ('Delkor', 'delkor', false),
  ('Solite', 'solite', false),
  ('Varta', 'varta', false),
  ('Bosch', 'bosch', false),
  ('Enimac', 'enimac', false),
  ('Saite', 'saite', false),
  ('Europower', 'europower', false),
  ('Trojan', 'trojan', false),
  ('Motobatt', 'motobatt', false),
  ('Tianneng', 'tianneng', false),
  ('Yuasa', 'yuasa', false),
  ('Atlas', 'atlas', false),
  ('Sebang', 'sebang', false),
  ('Raijin', 'raijin', false),
  ('Cene', 'cene', false)
on conflict (slug) do nothing;

drop trigger if exists product_attribute_definitions_set_updated_at on public.product_attribute_definitions;
create trigger product_attribute_definitions_set_updated_at
  before update on public.product_attribute_definitions
  for each row execute function public.set_updated_at();
drop trigger if exists product_attribute_values_set_updated_at on public.product_attribute_values;
create trigger product_attribute_values_set_updated_at
  before update on public.product_attribute_values
  for each row execute function public.set_updated_at();

alter table public.vehicle_types enable row level security;
alter table public.product_attribute_definitions enable row level security;
alter table public.product_attribute_values enable row level security;
alter table public.vehicle_makes enable row level security;
alter table public.vehicle_models enable row level security;
alter table public.product_vehicle_fitments enable row level security;
alter table public.product_media enable row level security;
alter table public.product_prices enable row level security;

drop policy if exists vehicle_types_public_read on public.vehicle_types;
create policy vehicle_types_public_read on public.vehicle_types
  for select to anon, authenticated using (is_active);
drop policy if exists vehicle_types_admin_manage on public.vehicle_types;
create policy vehicle_types_admin_manage on public.vehicle_types
  for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

drop policy if exists product_attribute_definitions_public_read on public.product_attribute_definitions;
create policy product_attribute_definitions_public_read on public.product_attribute_definitions
  for select to anon, authenticated using (is_active);
drop policy if exists product_attribute_definitions_admin_manage on public.product_attribute_definitions;
create policy product_attribute_definitions_admin_manage on public.product_attribute_definitions
  for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

drop policy if exists product_attribute_values_public_read on public.product_attribute_values;
create policy product_attribute_values_public_read on public.product_attribute_values
  for select to anon, authenticated using (
    exists (
      select 1 from public.products p
      join public.product_attribute_definitions d on d.id = product_attribute_values.attribute_id
      where p.id = product_attribute_values.product_id and p.is_active and d.is_active
    )
  );
drop policy if exists product_attribute_values_admin_manage on public.product_attribute_values;
create policy product_attribute_values_admin_manage on public.product_attribute_values
  for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

drop policy if exists vehicle_makes_public_read on public.vehicle_makes;
create policy vehicle_makes_public_read on public.vehicle_makes
  for select to anon, authenticated using (is_active);
drop policy if exists vehicle_makes_admin_manage on public.vehicle_makes;
create policy vehicle_makes_admin_manage on public.vehicle_makes
  for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

drop policy if exists vehicle_models_public_read on public.vehicle_models;
create policy vehicle_models_public_read on public.vehicle_models
  for select to anon, authenticated using (is_active);
drop policy if exists vehicle_models_admin_manage on public.vehicle_models;
create policy vehicle_models_admin_manage on public.vehicle_models
  for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

drop policy if exists product_vehicle_fitments_public_read on public.product_vehicle_fitments;
create policy product_vehicle_fitments_public_read on public.product_vehicle_fitments
  for select to anon, authenticated using (
    exists (select 1 from public.products p where p.id = product_vehicle_fitments.product_id and p.is_active)
    and exists (select 1 from public.vehicle_models v where v.id = product_vehicle_fitments.vehicle_model_id and v.is_active)
  );
drop policy if exists product_vehicle_fitments_admin_manage on public.product_vehicle_fitments;
create policy product_vehicle_fitments_admin_manage on public.product_vehicle_fitments
  for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

drop policy if exists product_media_public_read on public.product_media;
create policy product_media_public_read on public.product_media
  for select to anon, authenticated using (
    exists (select 1 from public.products p where p.id = product_media.product_id and p.is_active)
  );
drop policy if exists product_media_admin_manage on public.product_media;
create policy product_media_admin_manage on public.product_media
  for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

drop policy if exists product_prices_public_read_retail on public.product_prices;
create policy product_prices_public_read_retail on public.product_prices
  for select to anon, authenticated using (
    price_type = 'retail' and is_active and valid_from <= now() and (valid_to is null or valid_to > now())
    and exists (select 1 from public.products p where p.id = product_prices.product_id and p.is_active)
  );
drop policy if exists product_prices_admin_manage on public.product_prices;
create policy product_prices_admin_manage on public.product_prices
  for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

revoke all on public.vehicle_types from public;
grant select on public.vehicle_types to anon, authenticated;
revoke all on public.product_attribute_definitions from public;
grant select on public.product_attribute_definitions to anon, authenticated;
revoke all on public.product_attribute_values from public;
grant select on public.product_attribute_values to anon, authenticated;
revoke all on public.vehicle_makes from public;
grant select on public.vehicle_makes to anon, authenticated;
revoke all on public.vehicle_models from public;
grant select on public.vehicle_models to anon, authenticated;
revoke all on public.product_vehicle_fitments from public;
grant select on public.product_vehicle_fitments to anon, authenticated;
revoke all on public.product_media from public;
grant select on public.product_media to anon, authenticated;
revoke all on public.product_prices from public;
grant select on public.product_prices to anon, authenticated;

grant insert, update, delete on public.vehicle_types to authenticated;
grant insert, update, delete on public.product_attribute_definitions to authenticated;
grant insert, update, delete on public.product_attribute_values to authenticated;
grant insert, update, delete on public.vehicle_makes to authenticated;
grant insert, update, delete on public.vehicle_models to authenticated;
grant insert, update, delete on public.product_vehicle_fitments to authenticated;
grant insert, update, delete on public.product_media to authenticated;
grant insert, update, delete on public.product_prices to authenticated;
