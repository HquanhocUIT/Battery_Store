-- Manual payment details stay editable in Supabase Studio.
-- Personal account credentials, OTPs, and API secrets are intentionally not stored here.

alter table public.payment_method_settings
  add column if not exists payment_instructions text not null default '',
  add column if not exists recipient_bank text,
  add column if not exists recipient_name text,
  add column if not exists recipient_account text,
  add column if not exists qr_image_url text;

update public.payment_method_settings
set
  description = 'Chuyển khoản thủ công. Sau khi đặt đơn, chuyển đúng số tiền và ghi mã đơn trong nội dung.',
  payment_instructions = 'Chuyển đúng tổng tiền của đơn hàng. Nội dung chuyển khoản: mã đơn hàng. Cửa hàng sẽ kiểm tra và xác nhận thủ công.',
  is_enabled = true
where code = 'bank_transfer';

update public.payment_method_settings
set
  description = 'Thanh toán MoMo thủ công bằng mã QR hoặc thông tin cửa hàng gửi sau khi nhận đơn.',
  payment_instructions = 'Sau khi đặt đơn, liên hệ cửa hàng để nhận mã QR MoMo hiện hành. Gửi ảnh xác nhận cùng mã đơn để cửa hàng đối soát thủ công.',
  is_enabled = true
where code = 'momo';

update public.payment_method_settings
set
  payment_instructions = 'Thanh toán khi nhận bình. Cửa hàng sẽ gọi xác nhận trước khi giao.'
where code = 'cod';

notify pgrst, 'reload schema';
