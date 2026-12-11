"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { getSupabaseEnvironment } from "@/lib/supabase/env";

export type PaymentMethod = "momo" | "bank_transfer" | "cod";

export type PaymentMethodOption = {
  value: PaymentMethod;
  title: string;
  detail: string;
  enabled: boolean;
  paymentInstructions: string;
  recipientBank: string | null;
  recipientName: string | null;
  recipientAccount: string | null;
  qrImageUrl: string | null;
};

const fallbackMethods: PaymentMethodOption[] = [
  {
    value: "momo",
    title: "Ví MoMo",
    detail: "Thanh toán MoMo thủ công theo hướng dẫn cửa hàng gửi sau khi đặt đơn.",
    enabled: false,
    paymentInstructions: "Sau khi đặt đơn, liên hệ cửa hàng để nhận hướng dẫn thanh toán MoMo.",
    recipientBank: null,
    recipientName: null,
    recipientAccount: null,
    qrImageUrl: null,
  },
  {
    value: "bank_transfer",
    title: "Chuyển khoản ngân hàng",
    detail: "Chuyển khoản thủ công theo mã đơn hàng; cửa hàng sẽ kiểm tra trước khi giao.",
    enabled: true,
    paymentInstructions: "Chuyển đúng tổng tiền và ghi mã đơn hàng trong nội dung chuyển khoản.",
    recipientBank: null,
    recipientName: null,
    recipientAccount: null,
    qrImageUrl: null,
  },
  {
    value: "cod",
    title: "Thanh toán khi nhận hàng (COD)",
    detail: "Phạm vi giao hàng và phí vận chuyển sẽ được xác nhận trước khi gửi đơn.",
    enabled: true,
    paymentInstructions: "Thanh toán khi nhận bình.",
    recipientBank: null,
    recipientName: null,
    recipientAccount: null,
    qrImageUrl: null,
  },
];

export function PaymentMethodSelector({
  value,
  onChange,
  onMethodsChange,
}: {
  value: PaymentMethod;
  onChange: (value: PaymentMethod) => void;
  onMethodsChange?: (methods: PaymentMethodOption[]) => void;
}) {
  const [methods, setMethods] = useState(fallbackMethods);

  useEffect(() => {
    onMethodsChange?.(fallbackMethods);
  }, [onMethodsChange]);

  useEffect(() => {
    if (!getSupabaseEnvironment()) return;
    const supabase = createClient();
    let active = true;
    void supabase
      .from("payment_method_settings")
      .select("code, display_name, description, is_enabled, sort_order, payment_instructions, recipient_bank, recipient_name, recipient_account, qr_image_url")
      .eq("is_public", true)
      .order("sort_order")
      .then(({ data }) => {
        if (!active || !data?.length) return;
        const nextMethods = data.map((method) => ({
          value: method.code as PaymentMethod,
          title: method.display_name,
          detail: method.description,
          enabled: method.is_enabled,
          paymentInstructions: method.payment_instructions ?? method.description,
          recipientBank: method.recipient_bank ?? null,
          recipientName: method.recipient_name ?? null,
          recipientAccount: method.recipient_account ?? null,
          qrImageUrl: method.qr_image_url ?? null,
        }));
        setMethods(nextMethods);
        onMethodsChange?.(nextMethods);
      });
    return () => { active = false; };
  }, [onMethodsChange]);

  return (
    <fieldset>
      <legend className="font-bold">Phương thức thanh toán</legend>
      <div className="mt-3 space-y-2">
        {methods.map((method) => (
          <label
            key={method.value}
            className={`flex gap-3 rounded-xl border p-4 transition ${method.enabled ? "cursor-pointer" : "cursor-not-allowed opacity-60"} ${value === method.value ? "border-[var(--forest)] bg-[var(--rose-soft)] ring-2 ring-[var(--forest)]/10" : "border-[var(--line)] bg-white hover:border-[var(--forest)]"}`}
          >
            <input
              type="radio"
              name="payment_method"
              value={method.value}
              checked={value === method.value}
              onChange={() => onChange(method.value)}
              disabled={!method.enabled}
              className="mt-1 size-4 accent-[var(--forest)]"
            />
            <span>
              <span className="block text-sm font-semibold">{method.title}</span>
              <span className="mt-1 block text-xs leading-5 text-[var(--muted)]">{method.detail}</span>
              {!method.enabled && <span className="mt-2 inline-block text-[11px] font-bold uppercase tracking-wide text-amber-700">Chưa kích hoạt</span>}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
