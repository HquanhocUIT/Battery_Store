-- Local demo images sourced from public product listings. Replace these paths
-- with shop-owned or manufacturer-authorized assets before publishing.
update public.products p
set images = case b.slug
  when 'dong-nai' then array['/products/market-demo/dong-nai.jpg']::text[]
  when 'gs' then array['/products/market-demo/gs.jpg']::text[]
  when 'solite' then array['/products/market-demo/solite.jpg']::text[]
  when 'europower' then array['/products/market-demo/europower.jpg']::text[]
  when 'rocket' then array['/products/market-demo/rocket.jpg']::text[]
  when 'prolite' then array['/products/market-demo/prolite.jpg']::text[]
  else p.images
end
from public.brands b
where p.brand_id = b.id
  and p.sku like 'CAT-%';

notify pgrst, 'reload schema';
