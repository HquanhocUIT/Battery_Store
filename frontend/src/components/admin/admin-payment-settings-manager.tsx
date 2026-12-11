"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition, type FormEvent } from "react";
import { Check, CreditCard, QrCode } from "lucide-react";
import { updatePaymentSettingsAction } from "@/app/actions/admin-payment-settings";
import type { AdminPaymentMethod } from "@/server/repositories/adminPaymentSettingsRepository";

const fieldClass = "mt-1.5 min-h-10 w-full rounded-lg border border-[var(--line)] bg-white px-3 text-sm text-[var(--ink)] outline-none focus:border-[var(--forest)]";

function PaymentMethodCard({ method }: { method: AdminPaymentMethod }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [message, setMessage] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(async () => {
      const result = await updatePaymentSettingsAction(formData);
      setMessage(result.message);
      if (result.ok) router.refresh();
    });
  }

  return (
    <form onSubmit={submit} className="rounded-2xl border border-[var(--line)] bg-white p-5 sm:p-6">
      <input type="hidden" name="code" value={method.code} />
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <span className="grid size-10 place-items-center rounded-xl bg-[var(--rose-soft)] text-[var(--forest)]"><CreditCard size={19} aria-hidden="true" /></span>
          <div><h2 className="font-bold">{method.display_name}</h2><p className="mt-1 text-xs text-[var(--muted)]">Mã phương thức: <code>{method.code}</code></p></div>
        </div>
        <label className="inline-flex min-h-9 items-center gap-2 rounded-full border border-[var(--line)] px-3 text-xs font-bold text-[var(--muted)]"><input type="checkbox" name="is_enabled" defaultChecked={method.is_enabled} className="size-4 accent-[var(--forest)]" /> Đang bật</label>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <label className="text-xs font-semibold text-[var(--muted)] sm:col-span-2">Tên hiển thị
          <input name="display_name" defaultValue={method.display_name} required maxLength={80} className={fieldClass} />
        </label>
        <label className="text-xs font-semibold text-[var(--muted)] sm:col-span-2">Mô tả ngắn
          <input name="description" defaultValue={method.description} required maxLength={300} className={fieldClass} />
        </label>
        <label className="text-xs font-semibold text-[var(--muted)] sm:col-span-2">Hướng dẫn cho khách
          <textarea name="payment_instructions" defaultValue={method.payment_instructions} maxLength={2000} className={`${fieldClass} min-h-24 py-2.5`} />
        </label>
        <label className="text-xs font-semibold text-[var(--muted)]">Ngân hàng / ví
          <input name="recipient_bank" defaultValue={method.recipient_bank ?? ""} maxLength={120} className={fieldClass} placeholder="BIDV, MoMo..." />
        </label>
        <label className="text-xs font-semibold text-[var(--muted)]">Tên người nhận
          <input name="recipient_name" defaultValue={method.recipient_name ?? ""} maxLength={120} className={fieldClass} />
        </label>
        <label className="text-xs font-semibold text-[var(--muted)]">Số tài khoản / số nhận
          <input name="recipient_account" defaultValue={method.recipient_account ?? ""} maxLength={120} className={fieldClass} />
        </label>
        <label className="text-xs font-semibold text-[var(--muted)]">Đường dẫn ảnh QR (tuỳ chọn)
          <div className="relative"><QrCode size={15} className="pointer-events-none absolute left-3 top-3 text-[var(--muted)]" aria-hidden="true" /><input name="qr_image_url" defaultValue={method.qr_image_url ?? ""} maxLength={1000} className={`${fieldClass} pl-9`} placeholder="/payment/momo-qr.png" /></div>
        </label>
      </div>

      {message && <p className={`mt-4 rounded-lg px-3 py-2 text-xs ${message.startsWith("Đã") ? "bg-emerald-50 text-emerald-800" : "bg-red-50 text-red-800"}`} role="status">{message}</p>}
      <button type="submit" disabled={pending} className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[var(--action)] px-5 text-sm font-bold text-[var(--on-action)] hover:bg-[var(--action-hover)] disabled:cursor-not-allowed disabled:bg-slate-300"><Check size={16} aria-hidden="true" />{pending ? "Đang lưu..." : "Lưu cấu hình"}</button>
    </form>
  );
}

export function AdminPaymentSettingsManager({ methods }: { methods: AdminPaymentMethod[] }) {
  return <div className="grid gap-5">{methods.map((method) => <PaymentMethodCard key={method.code} method={method} />)}</div>;
}
