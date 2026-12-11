import { AdminPaymentSettingsManager } from "@/components/admin/admin-payment-settings-manager";
import { getAdminPaymentSettings } from "@/server/repositories/adminPaymentSettingsRepository";

export default async function AdminPaymentSettingsPage() {
  const { methods, error } = await getAdminPaymentSettings();

  return (
    <section className="mx-auto max-w-5xl">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--forest)]">Cấu hình</p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight">Thanh toán</h1>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--muted)]">Bật hoặc tắt phương thức thanh toán, sửa hướng dẫn nhận tiền và thay ảnh QR. Thay đổi sẽ áp dụng ngay cho checkout.</p>
      <div className="mt-7 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950">Chỉ lưu thông tin nhận tiền công khai. Không nhập mật khẩu, mã OTP, secret key hoặc thông tin đăng nhập ngân hàng.</div>
      {error ? <p className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800" role="alert">Không tải được cấu hình thanh toán: {error}</p> : <div className="mt-6"><AdminPaymentSettingsManager methods={methods} /></div>}
    </section>
  );
}
