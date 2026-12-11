-- Brand-first storefront catalog.
-- The model names and headline specifications are based on public market listings
-- reviewed from Gia Phat, Vinh Thanh and Thuận Phát. Prices stay at 0 so the
-- storefront shows "Liên hệ báo giá" until the shop enters its own prices.

insert into public.brands (name, slug, is_active)
values
  ('GS', 'gs', true),
  ('Đồng Nai', 'dong-nai', true),
  ('Rocket', 'rocket', true),
  ('Solite', 'solite', true),
  ('Europower', 'europower', true),
  ('Prolite', 'prolite', true)
on conflict (slug) do update
set name = excluded.name,
    is_active = true;

-- Hide the temporary demo rows. They remain in the database for auditability,
-- while the new catalog below is the storefront source of truth.
update public.products
set is_active = false,
    retail_price = 0,
    compare_at_price = null
where sku like 'DEMO-%';

-- Keep old demo rows for reference without occupying the public catalog slugs.
update public.products
set slug = 'legacy-' || slug
where sku like 'DEMO-%';

with catalog (sku, slug, name, brand_slug, category_slug, voltage, capacity_ah, battery_type) as (
  values
    -- Đồng Nai
    ('CAT-DN-CMF-40B20L', 'dong-nai-cmf-40b20l', 'Đồng Nai CMF 40B20L 12V 35Ah', 'dong-nai', 'o-to', 12, 35, 'cmf'),
    ('CAT-DN-CMF-44B20L', 'dong-nai-cmf-44b20l', 'Đồng Nai CMF 44B20L 12V 43Ah', 'dong-nai', 'o-to', 12, 43, 'cmf'),
    ('CAT-DN-CMF-50B24L', 'dong-nai-cmf-50b24l', 'Đồng Nai CMF 50B24L 12V 45Ah', 'dong-nai', 'o-to', 12, 45, 'cmf'),
    ('CAT-DN-CMF-55B24L', 'dong-nai-cmf-55b24l', 'Đồng Nai CMF 55B24L 12V 52Ah', 'dong-nai', 'o-to', 12, 52, 'cmf'),
    ('CAT-DN-CMF-55D23L', 'dong-nai-cmf-55d23l', 'Đồng Nai CMF 55D23L 12V 60Ah', 'dong-nai', 'o-to', 12, 60, 'cmf'),
    ('CAT-DN-CMF-90D26L', 'dong-nai-cmf-90d26l', 'Đồng Nai CMF 90D26L 12V 80Ah', 'dong-nai', 'o-to', 12, 80, 'cmf'),
    ('CAT-DN-CMF-105D31L', 'dong-nai-cmf-105d31l', 'Đồng Nai CMF 105D31L 12V 90Ah', 'dong-nai', 'o-to', 12, 90, 'cmf'),
    ('CAT-DN-N20', 'dong-nai-n20', 'Đồng Nai N20 12V 20Ah', 'dong-nai', 'xe-may', 12, 20, 'wet'),
    ('CAT-DN-N30', 'dong-nai-n30', 'Đồng Nai N30 12V 30Ah', 'dong-nai', 'xe-may', 12, 30, 'wet'),
    ('CAT-DN-NS40', 'dong-nai-ns40', 'Đồng Nai NS40 12V 35Ah', 'dong-nai', 'xe-may', 12, 35, 'wet'),
    ('CAT-DN-NS60LS', 'dong-nai-ns60ls', 'Đồng Nai NS60LS 12V 45Ah', 'dong-nai', 'o-to', 12, 45, 'wet'),
    ('CAT-DN-NS70L', 'dong-nai-ns70l', 'Đồng Nai NS70L 12V 65Ah', 'dong-nai', 'o-to', 12, 65, 'wet'),
    ('CAT-DN-N85', 'dong-nai-n85', 'Đồng Nai N85 12V 85Ah', 'dong-nai', 'o-to', 12, 85, 'wet'),
    ('CAT-DN-N100', 'dong-nai-n100', 'Đồng Nai N100 12V 100Ah', 'dong-nai', 'o-to', 12, 100, 'wet'),
    ('CAT-DN-N120', 'dong-nai-n120', 'Đồng Nai N120 12V 120Ah', 'dong-nai', 'o-to', 12, 120, 'wet'),
    ('CAT-DN-N150', 'dong-nai-n150', 'Đồng Nai N150 12V 150Ah', 'dong-nai', 'o-to', 12, 150, 'wet'),

    -- GS
    ('CAT-GS-MF-44B19L', 'gs-mf-44b19l', 'GS MF 44B19L 12V 40Ah', 'gs', 'o-to', 12, 40, 'cmf'),
    ('CAT-GS-MF-46B24L', 'gs-mf-46b24l', 'GS MF 46B24L 12V 45Ah', 'gs', 'o-to', 12, 45, 'cmf'),
    ('CAT-GS-MF-55D23L', 'gs-mf-55d23l', 'GS MF 55D23L 12V 60Ah', 'gs', 'o-to', 12, 60, 'cmf'),
    ('CAT-GS-MF-75D23L', 'gs-mf-75d23l', 'GS MF 75D23L 12V 65Ah', 'gs', 'o-to', 12, 65, 'cmf'),
    ('CAT-GS-MF-80D26L', 'gs-mf-80d26l', 'GS MF 80D26L 12V 70Ah', 'gs', 'o-to', 12, 70, 'cmf'),
    ('CAT-GS-MF-95D31L', 'gs-mf-95d31l', 'GS MF 95D31L 12V 80Ah', 'gs', 'o-to', 12, 80, 'cmf'),
    ('CAT-GS-100D31R', 'gs-100d31r', 'GS 100D31R 12V 85Ah', 'gs', 'o-to', 12, 85, 'wet'),
    ('CAT-GS-MF-105D31R', 'gs-mf-105d31r', 'GS MF 105D31R 12V 90Ah', 'gs', 'o-to', 12, 90, 'cmf'),
    ('CAT-GS-MF-115D33C', 'gs-mf-115d33c', 'GS MF 115D33C 12V 100Ah', 'gs', 'o-to', 12, 100, 'cmf'),
    ('CAT-GS-L100', 'gs-l100', 'GS L100 12V 100Ah', 'gs', 'o-to', 12, 100, 'wet'),
    ('CAT-GS-N120', 'gs-n120', 'GS N120 12V 120Ah', 'gs', 'o-to', 12, 120, 'wet'),
    ('CAT-GS-L30', 'gs-l30', 'GS L30 12V 30Ah', 'gs', 'xe-may', 12, 30, 'wet'),

    -- Solite
    ('CAT-SOLITE-42B19L', 'solite-42b19l', 'Solite 42B19L 12V 38Ah', 'solite', 'o-to', 12, 38, 'cmf'),
    ('CAT-SOLITE-CMF-55B24L', 'solite-cmf-55b24l', 'Solite CMF 55B24L 12V 45Ah', 'solite', 'o-to', 12, 45, 'cmf'),
    ('CAT-SOLITE-DIN54316', 'solite-din54316', 'Solite DIN54316 12V 45Ah', 'solite', 'o-to', 12, 45, 'cmf'),
    ('CAT-SOLITE-65D23L', 'solite-65d23l', 'Solite 65D23L 12V 60Ah', 'solite', 'o-to', 12, 60, 'cmf'),
    ('CAT-SOLITE-75D23L', 'solite-75d23l', 'Solite 75D23L 12V 65Ah', 'solite', 'o-to', 12, 65, 'cmf'),
    ('CAT-SOLITE-EFB-Q85', 'solite-efb-q85', 'Solite EFB Q85 12V 65Ah', 'solite', 'o-to', 12, 65, 'efb'),
    ('CAT-SOLITE-85D26R', 'solite-85d26r', 'Solite 85D26R 12V 70Ah', 'solite', 'o-to', 12, 70, 'cmf'),
    ('CAT-SOLITE-DIN58014', 'solite-din58014', 'Solite DIN58014 12V 80Ah', 'solite', 'o-to', 12, 80, 'cmf'),
    ('CAT-SOLITE-105D31L', 'solite-105d31l', 'Solite 105D31L 12V 90Ah', 'solite', 'o-to', 12, 90, 'cmf'),
    ('CAT-SOLITE-100R', 'solite-100r', 'Solite 100R 12V 100Ah', 'solite', 'o-to', 12, 100, 'cmf'),
    ('CAT-SOLITE-DIN60038', 'solite-din60038', 'Solite DIN60038 12V 100Ah', 'solite', 'o-to', 12, 100, 'cmf'),
    ('CAT-SOLITE-N100', 'solite-n100', 'Solite N100 12V 100Ah', 'solite', 'o-to', 12, 100, 'wet'),
    ('CAT-SOLITE-N120', 'solite-n120', 'Solite N120 12V 120Ah', 'solite', 'o-to', 12, 120, 'wet'),

    -- Europower
    ('CAT-EUROPOWER-50B19L', 'europower-50b19l', 'Europower 50B19L 12V 40Ah', 'europower', 'o-to', 12, 40, 'cmf'),
    ('CAT-EUROPOWER-55B24L', 'europower-55b24l', 'Europower 55B24L 12V 45Ah', 'europower', 'o-to', 12, 45, 'cmf'),
    ('CAT-EUROPOWER-55B24LS', 'europower-55b24ls', 'Europower 55B24LS 12V 45Ah', 'europower', 'o-to', 12, 45, 'cmf'),
    ('CAT-EUROPOWER-DIN56219', 'europower-din56219', 'Europower DIN56219 12V 62Ah', 'europower', 'o-to', 12, 62, 'cmf'),
    ('CAT-EUROPOWER-75D23L', 'europower-75d23l', 'Europower 75D23L 12V 65Ah', 'europower', 'o-to', 12, 65, 'cmf'),
    ('CAT-EUROPOWER-85D26L', 'europower-85d26l', 'Europower 85D26L 12V 70Ah', 'europower', 'o-to', 12, 70, 'cmf'),
    ('CAT-EUROPOWER-DIN58014', 'europower-din58014', 'Europower DIN58014 12V 80Ah', 'europower', 'o-to', 12, 80, 'cmf'),
    ('CAT-EUROPOWER-105D31L', 'europower-105d31l', 'Europower 105D31L 12V 90Ah', 'europower', 'o-to', 12, 90, 'cmf'),
    ('CAT-EUROPOWER-105D31R', 'europower-105d31r', 'Europower 105D31R 12V 90Ah', 'europower', 'o-to', 12, 90, 'cmf'),
    ('CAT-EUROPOWER-DIN59042', 'europower-din59042', 'Europower DIN59042 12V 90Ah', 'europower', 'o-to', 12, 90, 'cmf'),
    ('CAT-EUROPOWER-100R', 'europower-100r', 'Europower 100R 12V 100Ah', 'europower', 'o-to', 12, 100, 'cmf'),
    ('CAT-EUROPOWER-N120', 'europower-n120', 'Europower N120 12V 120Ah', 'europower', 'o-to', 12, 120, 'cmf'),
    ('CAT-EUROPOWER-CMF-170', 'europower-cmf-170', 'Europower CMF 170 12V 170Ah', 'europower', 'o-to', 12, 170, 'cmf'),

    -- Rocket
    ('CAT-ROCKET-SMF-NS40Z', 'rocket-smf-ns40z', 'Rocket SMF NS40Z 12V 35Ah', 'rocket', 'xe-may', 12, 35, 'smf'),
    ('CAT-ROCKET-SMF-NS40ZL', 'rocket-smf-ns40zl', 'Rocket SMF NS40ZL 12V 35Ah', 'rocket', 'xe-may', 12, 35, 'smf'),
    ('CAT-ROCKET-SMF-NS40ZS', 'rocket-smf-ns40zs', 'Rocket SMF NS40ZS 12V 35Ah', 'rocket', 'xe-may', 12, 35, 'smf'),
    ('CAT-ROCKET-SMF-44B19L', 'rocket-smf-44b19l', 'Rocket SMF 44B19L 12V 40Ah', 'rocket', 'o-to', 12, 40, 'smf'),
    ('CAT-ROCKET-SMF-50D20L', 'rocket-smf-50d20l', 'Rocket SMF 50D20L 12V 50Ah', 'rocket', 'o-to', 12, 50, 'smf'),
    ('CAT-ROCKET-SMF-50D20R', 'rocket-smf-50d20r', 'Rocket SMF 50D20R 12V 50Ah', 'rocket', 'o-to', 12, 50, 'smf'),
    ('CAT-ROCKET-SMF-55559', 'rocket-smf-55559', 'Rocket SMF 55559 12V 55Ah', 'rocket', 'o-to', 12, 55, 'smf'),
    ('CAT-ROCKET-SMF-55D23L', 'rocket-smf-55d23l', 'Rocket SMF 55D23L 12V 60Ah', 'rocket', 'o-to', 12, 60, 'smf'),
    ('CAT-ROCKET-SMF-55D23R', 'rocket-smf-55d23r', 'Rocket SMF 55D23R 12V 60Ah', 'rocket', 'o-to', 12, 60, 'smf'),
    ('CAT-ROCKET-SMF-56217', 'rocket-smf-56217', 'Rocket SMF 56217 12V 62Ah', 'rocket', 'o-to', 12, 62, 'smf'),
    ('CAT-ROCKET-SMF-56219', 'rocket-smf-56219', 'Rocket SMF 56219 12V 62Ah', 'rocket', 'o-to', 12, 62, 'smf'),
    ('CAT-ROCKET-SMF-75D23R', 'rocket-smf-75d23r', 'Rocket SMF 75D23R 12V 65Ah', 'rocket', 'o-to', 12, 65, 'smf'),
    ('CAT-ROCKET-EFB-Q90L', 'rocket-efb-q90l', 'Rocket EFB Q90L 12V 73Ah', 'rocket', 'o-to', 12, 73, 'efb'),
    ('CAT-ROCKET-ES75-12', 'rocket-es75-12', 'Rocket ES75-12 12V 75Ah', 'rocket', 'o-to', 12, 75, 'smf'),
    ('CAT-ROCKET-NX110-5ZL', 'rocket-nx110-5zl', 'Rocket SMF NX110-5ZL 12V 75Ah', 'rocket', 'o-to', 12, 75, 'smf'),
    ('CAT-ROCKET-NX120-7L', 'rocket-nx120-7l', 'Rocket SMF NX120-7L 12V 90Ah', 'rocket', 'o-to', 12, 90, 'smf'),
    ('CAT-ROCKET-1000RA', 'rocket-1000ra', 'Rocket SMF 1000RA 12V 100Ah', 'rocket', 'o-to', 12, 100, 'smf'),
    ('CAT-ROCKET-1000LA', 'rocket-1000la', 'Rocket SMF 1000LA 12V 100Ah', 'rocket', 'o-to', 12, 100, 'smf'),
    ('CAT-ROCKET-N120', 'rocket-n120', 'Rocket SMF N120 12V 120Ah', 'rocket', 'o-to', 12, 120, 'smf'),
    ('CAT-ROCKET-N150', 'rocket-n150', 'Rocket SMF N150 12V 150Ah', 'rocket', 'o-to', 12, 150, 'smf'),
    ('CAT-ROCKET-N200', 'rocket-n200', 'Rocket SMF N200 12V 200Ah', 'rocket', 'o-to', 12, 200, 'smf'),
    ('CAT-ROCKET-AGM-L5', 'rocket-agm-l5', 'Rocket AGM L5 12V 95Ah', 'rocket', 'o-to', 12, 95, 'agm'),

    -- Prolite
    ('CAT-PROLITE-44B19FL', 'prolite-44b19fl', 'Prolite 44B19FL 12V 40Ah', 'prolite', 'o-to', 12, 40, 'cmf'),
    ('CAT-PROLITE-55B24L', 'prolite-55b24l', 'Prolite 55B24L 12V 45Ah', 'prolite', 'o-to', 12, 45, 'cmf'),
    ('CAT-PROLITE-55B24LS', 'prolite-55b24ls', 'Prolite 55B24LS 12V 45Ah', 'prolite', 'o-to', 12, 45, 'cmf'),
    ('CAT-PROLITE-55D23L', 'prolite-55d23l', 'Prolite 55D23L 12V 60Ah', 'prolite', 'o-to', 12, 60, 'cmf'),
    ('CAT-PROLITE-65B24L', 'prolite-65b24l', 'Prolite 65B24L 12V 55Ah', 'prolite', 'o-to', 12, 55, 'cmf'),
    ('CAT-PROLITE-65B24LS', 'prolite-65b24ls', 'Prolite 65B24LS 12V 55Ah', 'prolite', 'o-to', 12, 55, 'cmf'),
    ('CAT-PROLITE-75D23L', 'prolite-75d23l', 'Prolite 75D23L 12V 65Ah', 'prolite', 'o-to', 12, 65, 'cmf'),
    ('CAT-PROLITE-ECQ85', 'prolite-ecq85', 'Prolite ECQ85 EFB 12V 65Ah', 'prolite', 'o-to', 12, 65, 'efb'),
    ('CAT-PROLITE-80D26L', 'prolite-80d26l', 'Prolite 80D26L 12V 70Ah', 'prolite', 'o-to', 12, 70, 'cmf'),
    ('CAT-PROLITE-80D26R', 'prolite-80d26r', 'Prolite 80D26R 12V 70Ah', 'prolite', 'o-to', 12, 70, 'cmf'),
    ('CAT-PROLITE-90D26L', 'prolite-90d26l', 'Prolite 90D26L 12V 75Ah', 'prolite', 'o-to', 12, 75, 'cmf'),
    ('CAT-PROLITE-105D31L', 'prolite-105d31l', 'Prolite 105D31L 12V 90Ah', 'prolite', 'o-to', 12, 90, 'cmf'),
    ('CAT-PROLITE-105D31R', 'prolite-105d31r', 'Prolite 105D31R 12V 90Ah', 'prolite', 'o-to', 12, 90, 'cmf'),
    ('CAT-PROLITE-C31-800', 'prolite-c31-800', 'Prolite C31-800 12V 100Ah', 'prolite', 'o-to', 12, 100, 'cmf'),
    ('CAT-PROLITE-C31S-850', 'prolite-c31s-850', 'Prolite C31S-850 12V 100Ah', 'prolite', 'o-to', 12, 100, 'cmf'),
    ('CAT-PROLITE-95E41R', 'prolite-95e41r', 'Prolite 95E41R 12V 100Ah', 'prolite', 'o-to', 12, 100, 'cmf'),
    ('CAT-PROLITE-210H52R', 'prolite-210h52r', 'Prolite 210H52R 12V 200Ah', 'prolite', 'o-to', 12, 200, 'cmf'),
    ('CAT-PROLITE-DIN55054', 'prolite-din55054', 'Prolite DIN55054 12V 50Ah', 'prolite', 'o-to', 12, 50, 'cmf'),
    ('CAT-PROLITE-DIN56009', 'prolite-din56009', 'Prolite DIN56009 12V 60Ah', 'prolite', 'o-to', 12, 60, 'cmf'),
    ('CAT-PROLITE-DIN56219', 'prolite-din56219', 'Prolite DIN56219 12V 62Ah', 'prolite', 'o-to', 12, 62, 'cmf'),
    ('CAT-PROLITE-DIN57412', 'prolite-din57412', 'Prolite DIN57412 12V 74Ah', 'prolite', 'o-to', 12, 74, 'cmf'),
    ('CAT-PROLITE-AGM-95-LN5', 'prolite-agm-95-ln5', 'Prolite AGM 95 LN5 12V 95Ah', 'prolite', 'o-to', 12, 95, 'agm'),
    ('CAT-PROLITE-AGM-80-LN4', 'prolite-agm-80-ln4', 'Prolite AGM 80 LN4 12V 80Ah', 'prolite', 'o-to', 12, 80, 'agm')
)
insert into public.products (
  sku,
  slug,
  name,
  brand_id,
  category_id,
  voltage,
  capacity_ah,
  warranty_months,
  retail_price,
  compare_at_price,
  stock_quantity,
  compatible_vehicles,
  description,
  battery_type,
  condition_status,
  is_active
)
select
  c.sku,
  c.slug,
  c.name,
  b.id,
  cat.id,
  c.voltage,
  c.capacity_ah,
  0,
  0,
  null,
  0,
  '{}'::text[],
  'Danh mục tham khảo theo mã bình và dung lượng. Vui lòng liên hệ cửa hàng để kiểm tra tồn kho, giá và khả năng lắp đặt.',
  c.battery_type,
  'new',
  true
from catalog c
join public.brands b on b.slug = c.brand_slug
join public.categories cat on cat.slug = c.category_slug
on conflict (sku) do update set
  slug = excluded.slug,
  name = excluded.name,
  brand_id = excluded.brand_id,
  category_id = excluded.category_id,
  voltage = excluded.voltage,
  capacity_ah = excluded.capacity_ah,
  warranty_months = excluded.warranty_months,
  retail_price = 0,
  compare_at_price = null,
  stock_quantity = 0,
  compatible_vehicles = excluded.compatible_vehicles,
  description = excluded.description,
  battery_type = excluded.battery_type,
  condition_status = 'new',
  is_active = true;

notify pgrst, 'reload schema';
