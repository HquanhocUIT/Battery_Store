insert into public.brands (name, slug)
values
  ('GS', 'gs'),
  ('Đồng Nai', 'dong-nai'),
  ('Amaron', 'amaron'),
  ('Rocket', 'rocket')
on conflict (slug) do nothing;

insert into public.categories (name, slug, vehicle_type, description, sort_order)
values
  ('Ắc quy ô tô', 'o-to', 'car', 'Ắc quy cho xe sedan, SUV, bán tải và xe tải nhẹ.', 1),
  ('Ắc quy xe máy', 'xe-may', 'motorcycle', 'Ắc quy cho xe số, xe tay ga và xe côn tay.', 2)
on conflict (slug) do nothing;
