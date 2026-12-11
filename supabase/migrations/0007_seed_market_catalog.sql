-- Temporary market-informed demo catalog.
-- Every row uses a DEMO- SKU so it can be replaced or removed later:
--   delete from public.products where sku like 'DEMO-%';
-- Prices and stock are placeholders for storefront development, not a purchase order.

update public.categories
set is_active = true
where slug = 'xe-dien';

update public.brands
set is_active = true
where slug in ('gs', 'dong-nai', 'rocket');

with demo_products (
  sku,
  slug,
  name,
  brand_slug,
  category_slug,
  voltage,
  capacity_ah,
  cca,
  warranty_months,
  retail_price,
  stock_quantity,
  compatible_vehicles,
  description,
  battery_type,
  condition_status,
  condition_health_percent,
  condition_notes,
  tested_at
) as (
  values
    ('DEMO-DN-CMF-50B24L', 'dong-nai-cmf-50b24l', 'Đồng Nai CMF 50B24L 12V 45Ah', 'dong-nai', 'o-to', 12, 45, null, 12, 1287000, 5, '{}'::text[], '[DỮ LIỆU MẪU] Bình khô miễn bảo dưỡng cho xe du lịch.', 'dry', 'new', null, null, null::timestamptz),
    ('DEMO-DN-CMF-55B24L', 'dong-nai-cmf-55b24l', 'Đồng Nai CMF 55B24L 12V 52Ah', 'dong-nai', 'o-to', 12, 52, null, 12, 1333000, 4, '{}'::text[], '[DỮ LIỆU MẪU] Bình khô miễn bảo dưỡng dung lượng 52Ah.', 'dry', 'new', null, null, null::timestamptz),
    ('DEMO-DN-CMF-55D23L', 'dong-nai-cmf-55d23l', 'Đồng Nai CMF 55D23L 12V 60Ah', 'dong-nai', 'o-to', 12, 60, null, 12, 1647000, 4, '{}'::text[], '[DỮ LIỆU MẪU] Bình khô miễn bảo dưỡng cho nhóm xe dùng cọc JIS D23.', 'dry', 'new', null, null, null::timestamptz),
    ('DEMO-DN-CMF-80D26L', 'dong-nai-cmf-80d26l', 'Đồng Nai CMF 80D26L 12V 70Ah', 'dong-nai', 'o-to', 12, 70, null, 12, 1766000, 3, '{}'::text[], '[DỮ LIỆU MẪU] Bình khô miễn bảo dưỡng 70Ah.', 'dry', 'new', null, null, null::timestamptz),
    ('DEMO-DN-CMF-90D26L', 'dong-nai-cmf-90d26l', 'Đồng Nai CMF 90D26L 12V 80Ah', 'dong-nai', 'o-to', 12, 80, null, 12, 1872000, 2, '{}'::text[], '[DỮ LIỆU MẪU] Bình khô miễn bảo dưỡng 80Ah.', 'dry', 'new', null, null, null::timestamptz),
    ('DEMO-DN-NS60L', 'dong-nai-ns60l', 'Đồng Nai NS60L 12V 45Ah', 'dong-nai', 'o-to', 12, 45, null, 12, 1085000, 4, '{}'::text[], '[DỮ LIỆU MẪU] Dòng Hybrid, đại diện nhóm bình nước cần kiểm tra và bảo dưỡng dung dịch.', 'wet', 'new', null, null, null::timestamptz),
    ('DEMO-DN-NS70', 'dong-nai-ns70', 'Đồng Nai NS70 12V 65Ah', 'dong-nai', 'o-to', 12, 65, null, 12, 1641000, 3, '{}'::text[], '[DỮ LIỆU MẪU] Dòng Hybrid 65Ah cho xe du lịch và xe tải nhẹ.', 'wet', 'new', null, null, null::timestamptz),
    ('DEMO-ROCKET-Q90L', 'rocket-efb-q90l', 'Rocket EFB Q90L 12V 73Ah', 'rocket', 'o-to', 12, 73, 660, 12, 2450000, 2, '{}'::text[], '[DỮ LIỆU MẪU] Bình EFB cho xe có hệ thống Start-Stop.', 'efb', 'new', null, null, null::timestamptz),
    ('DEMO-ROCKET-ES75-12', 'rocket-es75-12', 'Rocket ES75-12 12V 75Ah', 'rocket', 'o-to', 12, 75, null, 12, 3300000, 2, '{}'::text[], '[DỮ LIỆU MẪU] Bình kín khí cho xe và thiết bị cần nguồn 12V.', 'dry', 'new', null, null, null::timestamptz),
    ('DEMO-GS-80D26L', 'gs-80d26l', 'GS 80D26L 12V 70Ah', 'gs', 'o-to', 12, 70, null, 12, 1800000, 2, '{}'::text[], '[DỮ LIỆU MẪU] Model phổ biến trong nhóm bình JIS D26.', 'dry', 'new', null, null, null::timestamptz),
    ('DEMO-DN-PTZ5L', 'dong-nai-ptz5l', 'Đồng Nai PTZ5L 12V 4Ah', 'dong-nai', 'xe-may', 12, 4, null, 6, 262000, 8, '{}'::text[], '[DỮ LIỆU MẪU] Bình khô miễn bảo dưỡng cho xe máy.', 'dry', 'new', null, null, null::timestamptz),
    ('DEMO-DN-PTZ6L-ISS', 'dong-nai-ptz6l-iss', 'Đồng Nai PTZ6L ISS 12V 6Ah', 'dong-nai', 'xe-may', 12, 6, null, 6, 322000, 8, '{}'::text[], '[DỮ LIỆU MẪU] Bình khô cho xe máy có Idling Stop.', 'dry', 'new', null, null, null::timestamptz),
    ('DEMO-DN-PTZ7L', 'dong-nai-ptz7l', 'Đồng Nai PTZ7L 12V 7Ah', 'dong-nai', 'xe-may', 12, 7, null, 6, 438000, 6, '{}'::text[], '[DỮ LIỆU MẪU] Bình khô miễn bảo dưỡng 7Ah.', 'dry', 'new', null, null, null::timestamptz),
    ('DEMO-DN-PTZ9', 'dong-nai-ptz9', 'Đồng Nai PTZ9 12V 9Ah', 'dong-nai', 'xe-may', 12, 9, null, 6, 470000, 5, '{}'::text[], '[DỮ LIỆU MẪU] Bình khô miễn bảo dưỡng 9Ah.', 'dry', 'new', null, null, null::timestamptz),
    ('DEMO-DN-PA12-23', 'dong-nai-pa-12-23', 'Đồng Nai PA 12-23 12V 23Ah', 'dong-nai', 'xe-dien', 12, 23, null, 12, 793000, 4, '{}'::text[], '[DỮ LIỆU MẪU] Bình AGM cho xe máy điện và xe đạp điện.', 'agm', 'new', null, null, null::timestamptz),
    ('DEMO-USED-DN-CMF-50B24L', 'used-dong-nai-cmf-50b24l', 'Đồng Nai CMF 50B24L 12V 45Ah - Hàng cũ', 'dong-nai', 'o-to', 12, 45, null, 0, 650000, 1, '{}'::text[], '[DỮ LIỆU MẪU] Hàng cũ, cần đối chiếu kích thước và cọc bình trước khi lắp.', 'dry', 'used', 82, 'Đã kiểm tra điện áp và khả năng giữ điện; thông tin mẫu cần thay bằng kết quả thực tế.', '2026-09-20 09:00:00+07'::timestamptz),
    ('DEMO-USED-GS-NS70', 'used-gs-ns70', 'GS NS70 12V 65Ah - Hàng cũ', 'gs', 'o-to', 12, 65, null, 0, 750000, 1, '{}'::text[], '[DỮ LIỆU MẪU] Hàng cũ dòng bình nước; cần kiểm tra dung dịch trước khi giao.', 'wet', 'used', 76, 'Đã kiểm tra điện áp; cần thay bằng kết quả đo thực tế và tình trạng vỏ bình.', '2026-09-20 10:00:00+07'::timestamptz)
)
insert into public.products (
  sku,
  slug,
  name,
  brand_id,
  category_id,
  voltage,
  capacity_ah,
  cca,
  warranty_months,
  retail_price,
  stock_quantity,
  compatible_vehicles,
  description,
  battery_type,
  condition_status,
  condition_health_percent,
  condition_notes,
  tested_at
)
select
  d.sku,
  d.slug,
  d.name,
  b.id,
  c.id,
  d.voltage,
  d.capacity_ah,
  d.cca,
  d.warranty_months,
  d.retail_price,
  d.stock_quantity,
  d.compatible_vehicles,
  d.description,
  d.battery_type,
  d.condition_status,
  d.condition_health_percent,
  d.condition_notes,
  d.tested_at
from demo_products d
join public.brands b on b.slug = d.brand_slug
join public.categories c on c.slug = d.category_slug
on conflict (sku) do update set
  slug = excluded.slug,
  name = excluded.name,
  brand_id = excluded.brand_id,
  category_id = excluded.category_id,
  voltage = excluded.voltage,
  capacity_ah = excluded.capacity_ah,
  cca = excluded.cca,
  warranty_months = excluded.warranty_months,
  retail_price = excluded.retail_price,
  stock_quantity = excluded.stock_quantity,
  compatible_vehicles = excluded.compatible_vehicles,
  description = excluded.description,
  battery_type = excluded.battery_type,
  condition_status = excluded.condition_status,
  condition_health_percent = excluded.condition_health_percent,
  condition_notes = excluded.condition_notes,
  tested_at = excluded.tested_at,
  is_active = true;
