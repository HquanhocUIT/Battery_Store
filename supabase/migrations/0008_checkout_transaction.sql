-- Transactional checkout for both signed-in customers and guests.
-- The function is the only public write path for customer orders. It reads the
-- current price, locks each product row, and decrements stock atomically.

create or replace function public.create_order(
  p_items jsonb,
  p_shipping_address jsonb,
  p_payment_method text,
  p_note text default null
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_profile_id uuid := auth.uid();
  v_order_id uuid := gen_random_uuid();
  v_order_code text;
  v_subtotal bigint := 0;
  v_shipping_fee bigint := 0;
  v_item_count integer;
  v_item jsonb;
  v_product_id uuid;
  v_quantity integer;
  v_product public.products%rowtype;
  v_item_snapshots jsonb := '[]'::jsonb;
  v_shipping_address jsonb;
  v_full_name text;
  v_phone text;
  v_email text;
  v_address_line text;
  v_ward text;
  v_district text;
  v_province text;
begin
  if p_items is null or jsonb_typeof(p_items) <> 'array' then
    raise exception 'Danh sách sản phẩm không hợp lệ.' using errcode = '22023';
  end if;

  v_item_count := jsonb_array_length(p_items);
  if v_item_count < 1 or v_item_count > 100 then
    raise exception 'Đơn hàng phải có từ 1 đến 100 sản phẩm.' using errcode = '22023';
  end if;

  if (
    select count(*) from jsonb_array_elements(p_items)
  ) <> (
    select count(distinct value ->> 'product_id') from jsonb_array_elements(p_items)
  ) then
    raise exception 'Sản phẩm bị lặp trong giỏ hàng.' using errcode = '22023';
  end if;

  if p_payment_method not in ('momo', 'bank_transfer', 'cod') then
    raise exception 'Phương thức thanh toán không hợp lệ.' using errcode = '22023';
  end if;

  if p_shipping_address is null or jsonb_typeof(p_shipping_address) <> 'object' then
    raise exception 'Thông tin nhận hàng không hợp lệ.' using errcode = '22023';
  end if;

  v_full_name := nullif(trim(p_shipping_address ->> 'full_name'), '');
  v_phone := nullif(trim(p_shipping_address ->> 'phone'), '');
  v_email := nullif(trim(p_shipping_address ->> 'email'), '');
  v_address_line := nullif(trim(p_shipping_address ->> 'address_line'), '');
  v_ward := nullif(trim(p_shipping_address ->> 'ward'), '');
  v_district := nullif(trim(p_shipping_address ->> 'district'), '');
  v_province := nullif(trim(p_shipping_address ->> 'province'), '');

  if v_full_name is null or length(v_full_name) < 2 or length(v_full_name) > 120
    or v_phone is null or v_phone !~ '^0[0-9]{9,10}$'
    or v_address_line is null or length(v_address_line) < 5 or length(v_address_line) > 300
    or v_ward is null or v_district is null or v_province is null then
    raise exception 'Thông tin nhận hàng chưa đầy đủ hoặc không hợp lệ.' using errcode = '22023';
  end if;

  if v_email is not null and length(v_email) > 254 then
    raise exception 'Email không hợp lệ.' using errcode = '22023';
  end if;

  if p_note is not null and length(p_note) > 1000 then
    raise exception 'Ghi chú giao hàng quá dài.' using errcode = '22023';
  end if;

  if v_profile_id is not null and not exists (
    select 1 from public.profiles where id = v_profile_id
  ) then
    raise exception 'Tài khoản chưa sẵn sàng để đặt hàng.' using errcode = '42501';
  end if;

  v_shipping_address := jsonb_build_object(
    'full_name', v_full_name,
    'phone', v_phone,
    'email', v_email,
    'address_line', v_address_line,
    'ward', v_ward,
    'district', v_district,
    'province', v_province
  );

  -- Sort by product id so concurrent checkouts lock rows in the same order.
  for v_item in
    select value
    from jsonb_array_elements(p_items)
    order by value ->> 'product_id'
  loop
    begin
      v_product_id := (v_item ->> 'product_id')::uuid;
      v_quantity := (v_item ->> 'quantity')::integer;
    exception when others then
      raise exception 'Sản phẩm hoặc số lượng không hợp lệ.' using errcode = '22023';
    end;

    if v_quantity is null or v_quantity < 1 or v_quantity > 99 then
      raise exception 'Số lượng sản phẩm phải từ 1 đến 99.' using errcode = '22023';
    end if;

    select * into v_product
    from public.products
    where id = v_product_id and is_active
    for update;

    if not found then
      raise exception 'Sản phẩm không còn được bán.' using errcode = 'P0001';
    end if;

    if v_product.retail_price <= 0 then
      raise exception 'Sản phẩm chưa có giá niêm yết.' using errcode = 'P0001';
    end if;

    if v_product.stock_quantity < v_quantity then
      raise exception 'Sản phẩm "%" chỉ còn % trong kho.', v_product.name, v_product.stock_quantity using errcode = 'P0001';
    end if;

    update public.products
    set stock_quantity = stock_quantity - v_quantity
    where id = v_product.id;

    v_subtotal := v_subtotal + (v_product.retail_price * v_quantity);
    v_item_snapshots := v_item_snapshots || jsonb_build_array(
      jsonb_build_object(
        'product_id', v_product.id,
        'sku', v_product.sku,
        'product_name', v_product.name,
        'quantity', v_quantity,
        'unit_price', v_product.retail_price,
        'item_subtotal', v_product.retail_price * v_quantity
      )
    );
  end loop;

  v_order_code := 'TT-' || to_char(clock_timestamp(), 'YYYYMMDDHH24MISS') || '-' || upper(substr(replace(v_order_id::text, '-', ''), 1, 6));

  insert into public.orders (
    id, order_code, profile_id, payment_method, subtotal, shipping_fee, total,
    shipping_address, note
  ) values (
    v_order_id, v_order_code, v_profile_id, p_payment_method, v_subtotal,
    v_shipping_fee, v_subtotal + v_shipping_fee, v_shipping_address,
    nullif(trim(p_note), '')
  );

  insert into public.order_items (
    order_id, product_id, sku, product_name, quantity, unit_price, subtotal
  )
  select
    v_order_id, item.product_id, item.sku, item.product_name,
    item.quantity, item.unit_price, item.item_subtotal
  from jsonb_to_recordset(v_item_snapshots) as item(
    product_id uuid,
    sku text,
    product_name text,
    quantity integer,
    unit_price bigint,
    item_subtotal bigint
  );

  insert into public.payments (order_id, provider, amount, status)
  values (v_order_id, p_payment_method, v_subtotal + v_shipping_fee, 'pending');

  return jsonb_build_object(
    'order_id', v_order_id,
    'order_code', v_order_code,
    'item_count', v_item_count,
    'subtotal', v_subtotal,
    'shipping_fee', v_shipping_fee,
    'total', v_subtotal + v_shipping_fee,
    'status', 'pending',
    'payment_status', 'pending'
  );
end;
$$;

revoke all on function public.create_order(jsonb, jsonb, text, text) from public;
grant execute on function public.create_order(jsonb, jsonb, text, text) to anon, authenticated;
