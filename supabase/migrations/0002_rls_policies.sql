create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.profiles
    where id = (select auth.uid()) and role = 'admin'
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated;

-- Do not expose wholesale pricing or exact inventory through the public API.
create or replace view public.products_admin
with (security_barrier = true)
as
select *
from public.products
where (select public.is_admin());

revoke all on public.products_admin from public;
grant select on public.products_admin to authenticated;

revoke all on public.products from anon, authenticated;
grant insert, update, delete on public.products to authenticated;

alter table public.brands enable row level security;
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.profiles enable row level security;
alter table public.addresses enable row level security;
alter table public.carts enable row level security;
alter table public.cart_items enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.payments enable row level security;
alter table public.warranty_claims enable row level security;
alter table public.messaging_contacts enable row level security;
alter table public.coupons enable row level security;

drop policy if exists brands_public_read on public.brands;
create policy brands_public_read
  on public.brands for select to anon, authenticated
  using (is_active);
drop policy if exists brands_admin_manage on public.brands;
create policy brands_admin_manage
  on public.brands for all to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

drop policy if exists categories_public_read on public.categories;
create policy categories_public_read
  on public.categories for select to anon, authenticated
  using (is_active);
drop policy if exists categories_admin_manage on public.categories;
create policy categories_admin_manage
  on public.categories for all to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

drop policy if exists products_public_read on public.products;
create policy products_public_read
  on public.products for select to anon, authenticated
  using (is_active);
drop policy if exists products_admin_manage on public.products;
create policy products_admin_manage
  on public.products for all to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

drop policy if exists profiles_read_own_or_admin on public.profiles;
create policy profiles_read_own_or_admin
  on public.profiles for select to authenticated
  using (id = (select auth.uid()) or (select public.is_admin()));
drop policy if exists profiles_admin_update on public.profiles;
create policy profiles_admin_update
  on public.profiles for update to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

drop policy if exists addresses_own_manage on public.addresses;
create policy addresses_own_manage
  on public.addresses for all to authenticated
  using (profile_id = (select auth.uid()) or (select public.is_admin()))
  with check (profile_id = (select auth.uid()) or (select public.is_admin()));

drop policy if exists carts_own_manage on public.carts;
create policy carts_own_manage
  on public.carts for all to authenticated
  using (profile_id = (select auth.uid()) or (select public.is_admin()))
  with check (profile_id = (select auth.uid()) or (select public.is_admin()));
drop policy if exists cart_items_own_manage on public.cart_items;
create policy cart_items_own_manage
  on public.cart_items for all to authenticated
  using (
    exists (
      select 1 from public.carts
      where carts.id = cart_items.cart_id
        and (carts.profile_id = (select auth.uid()) or (select public.is_admin()))
    )
  )
  with check (
    exists (
      select 1 from public.carts
      where carts.id = cart_items.cart_id
        and (carts.profile_id = (select auth.uid()) or (select public.is_admin()))
    )
  );

drop policy if exists orders_read_own_or_admin on public.orders;
create policy orders_read_own_or_admin
  on public.orders for select to authenticated
  using (profile_id = (select auth.uid()) or (select public.is_admin()));
drop policy if exists orders_admin_manage on public.orders;
create policy orders_admin_manage
  on public.orders for all to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

drop policy if exists order_items_read_own_or_admin on public.order_items;
create policy order_items_read_own_or_admin
  on public.order_items for select to authenticated
  using (
    exists (
      select 1 from public.orders
      where orders.id = order_items.order_id
        and (orders.profile_id = (select auth.uid()) or (select public.is_admin()))
    )
  );
drop policy if exists order_items_admin_manage on public.order_items;
create policy order_items_admin_manage
  on public.order_items for all to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

drop policy if exists payments_admin_manage on public.payments;
create policy payments_admin_manage
  on public.payments for all to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

drop policy if exists warranty_claims_read_own_or_admin on public.warranty_claims;
create policy warranty_claims_read_own_or_admin
  on public.warranty_claims for select to authenticated
  using (profile_id = (select auth.uid()) or (select public.is_admin()));
drop policy if exists warranty_claims_submit_own on public.warranty_claims;
create policy warranty_claims_submit_own
  on public.warranty_claims for insert to authenticated
  with check (
    profile_id = (select auth.uid())
    and status = 'submitted'
    and exists (
      select 1
      from public.order_items
      join public.orders on orders.id = order_items.order_id
      where order_items.id = warranty_claims.order_item_id
        and orders.profile_id = (select auth.uid())
    )
  );
drop policy if exists warranty_claims_admin_manage on public.warranty_claims;
create policy warranty_claims_admin_manage
  on public.warranty_claims for all to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

drop policy if exists messaging_contacts_admin_manage on public.messaging_contacts;
create policy messaging_contacts_admin_manage
  on public.messaging_contacts for all to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

drop policy if exists coupons_public_read_active on public.coupons;
create policy coupons_public_read_active
  on public.coupons for select to anon, authenticated
  using (is_active and (expires_at is null or expires_at > now()));
drop policy if exists coupons_admin_manage on public.coupons;
create policy coupons_admin_manage
  on public.coupons for all to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

-- No customer or anonymous insert/update policy is granted for orders or payments.
-- Create orders and process payment callbacks through trusted server code only.
