-- Payment methods are data-driven so credentials and instructions can be
-- changed in Supabase Studio without changing the checkout UI.

create table if not exists public.payment_method_settings (
  code text primary key check (code in ('momo', 'bank_transfer', 'cod')),
  display_name text not null,
  description text not null,
  is_enabled boolean not null default false,
  is_public boolean not null default true,
  sort_order integer not null default 0,
  updated_at timestamptz not null default now()
);

insert into public.payment_method_settings (code, display_name, description, is_enabled, sort_order)
values
  ('cod', 'Thanh toán khi nhận hàng (COD)', 'Thanh toán trực tiếp khi nhận bình. Cửa hàng sẽ gọi xác nhận trước khi giao.', true, 1),
  ('bank_transfer', 'Chuyển khoản ngân hàng', 'Thông tin tài khoản nhận tiền sẽ được cửa hàng xác nhận sau khi tiếp nhận đơn.', true, 2),
  ('momo', 'Ví MoMo', 'Chưa cấu hình tài khoản MoMo doanh nghiệp.', false, 3)
on conflict (code) do update
set display_name = excluded.display_name,
    description = excluded.description,
    sort_order = excluded.sort_order;

alter table public.payment_method_settings enable row level security;

drop policy if exists payment_method_settings_public_read on public.payment_method_settings;
create policy payment_method_settings_public_read
  on public.payment_method_settings for select to anon, authenticated
  using (is_public);

drop policy if exists payment_method_settings_admin_manage on public.payment_method_settings;
create policy payment_method_settings_admin_manage
  on public.payment_method_settings for all to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

revoke all on public.payment_method_settings from public;
grant select on public.payment_method_settings to anon, authenticated;
grant insert, update, delete on public.payment_method_settings to authenticated;

drop trigger if exists payment_method_settings_set_updated_at on public.payment_method_settings;
create trigger payment_method_settings_set_updated_at
  before update on public.payment_method_settings
  for each row execute function public.set_updated_at();

create or replace function public.check_payment_method_enabled()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  if not exists (
    select 1
    from public.payment_method_settings
    where code = new.payment_method and is_enabled
  ) then
    raise exception 'Phương thức thanh toán hiện chưa được kích hoạt.' using errcode = 'P0001';
  end if;
  return new;
end;
$$;

drop trigger if exists orders_payment_method_enabled on public.orders;
create trigger orders_payment_method_enabled
  before insert on public.orders
  for each row execute function public.check_payment_method_enabled();

notify pgrst, 'reload schema';
