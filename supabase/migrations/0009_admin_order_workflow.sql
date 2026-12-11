-- Admin order workflow. Cancelling an order restores its reserved inventory
-- exactly once; terminal orders cannot be reopened accidentally.

create or replace function public.admin_update_order(
  p_order_id uuid,
  p_status text,
  p_payment_status text default null
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_order public.orders%rowtype;
  v_payment_status text;
  v_restored_quantity integer := 0;
  v_item record;
begin
  if not public.is_admin() then
    raise exception 'Bạn không có quyền cập nhật đơn hàng.' using errcode = '42501';
  end if;

  if p_status not in ('pending', 'confirmed', 'packing', 'shipping', 'completed', 'cancelled') then
    raise exception 'Trạng thái đơn hàng không hợp lệ.' using errcode = '22023';
  end if;

  if p_payment_status is not null and p_payment_status not in ('pending', 'paid', 'failed', 'refunded') then
    raise exception 'Trạng thái thanh toán không hợp lệ.' using errcode = '22023';
  end if;

  select * into v_order
  from public.orders
  where id = p_order_id
  for update;

  if not found then
    raise exception 'Không tìm thấy đơn hàng.' using errcode = 'P0002';
  end if;

  if v_order.status in ('completed', 'cancelled') and p_status <> v_order.status then
    raise exception 'Đơn hàng đã ở trạng thái cuối và không thể mở lại.' using errcode = 'P0001';
  end if;

  if (v_order.status = 'pending' and p_status not in ('pending', 'confirmed', 'cancelled'))
    or (v_order.status = 'confirmed' and p_status not in ('confirmed', 'packing', 'cancelled'))
    or (v_order.status = 'packing' and p_status not in ('packing', 'shipping', 'cancelled'))
    or (v_order.status = 'shipping' and p_status not in ('shipping', 'completed', 'cancelled')) then
    raise exception 'Không thể chuyển đơn hàng sang trạng thái này.' using errcode = 'P0001';
  end if;

  v_payment_status := coalesce(p_payment_status, v_order.payment_status);

  if p_status = 'cancelled' and v_order.status <> 'cancelled' then
    for v_item in
      select product_id, quantity
      from public.order_items
      where order_id = v_order.id
    loop
      update public.products
      set stock_quantity = stock_quantity + v_item.quantity
      where id = v_item.product_id;
      v_restored_quantity := v_restored_quantity + v_item.quantity;
    end loop;
  end if;

  update public.orders
  set status = p_status,
      payment_status = v_payment_status
  where id = v_order.id;

  update public.payments
  set status = v_payment_status
  where order_id = v_order.id;

  return jsonb_build_object(
    'order_id', v_order.id,
    'status', p_status,
    'payment_status', v_payment_status,
    'restored_quantity', v_restored_quantity
  );
end;
$$;

revoke all on function public.admin_update_order(uuid, text, text) from public;
grant execute on function public.admin_update_order(uuid, text, text) to authenticated;
