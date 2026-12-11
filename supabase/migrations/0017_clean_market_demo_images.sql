-- Replace promotional listing images with clean product-only demo assets.
-- Swap these files for shop-owned or manufacturer-authorized photos before publishing.
update public.products p
set images = case b.slug
  when 'dong-nai' then array['/products/market-demo/dong-nai-clean.png']::text[]
  when 'gs' then array['/products/market-demo/gs-clean.png']::text[]
  when 'solite' then array['/products/market-demo/solite-clean.png']::text[]
  when 'europower' then array['/products/market-demo/europower-clean.png']::text[]
  when 'rocket' then array['/products/market-demo/rocket-clean.png']::text[]
  when 'prolite' then array['/products/market-demo/prolite-clean.png']::text[]
  else p.images
end
from public.brands b
where p.brand_id = b.id
  and p.sku like 'CAT-%';

notify pgrst, 'reload schema';
