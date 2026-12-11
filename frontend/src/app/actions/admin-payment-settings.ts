"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

export type PaymentSettingsActionState = {
  ok: boolean;
  message: string;
};

function field(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

async function requireAdmin() {
  const supabase = await createClient();
  const { data: claims } = await supabase.auth.getClaims();
  const userId = typeof claims?.claims?.sub === "string" ? claims.claims.sub : null;
  if (!userId) return { supabase, authorized: false };
  const { data: profile } = await supabase.from("profiles").select("role").eq("id", userId).maybeSingle();
  return { supabase, authorized: profile?.role === "admin" };
}

export async function updatePaymentSettingsAction(formData: FormData): Promise<PaymentSettingsActionState> {
  const parsed = z.object({
    code: z.enum(["momo", "bank_transfer", "cod"]),
    displayName: z.string().min(2).max(80),
    description: z.string().min(2).max(300),
    paymentInstructions: z.string().max(2000),
    recipientBank: z.string().max(120),
    recipientName: z.string().max(120),
    recipientAccount: z.string().max(120),
    qrImageUrl: z.string().max(1000),
    isEnabled: z.boolean(),
  }).safeParse({
    code: field(formData, "code"),
    displayName: field(formData, "display_name"),
    description: field(formData, "description"),
    paymentInstructions: field(formData, "payment_instructions"),
    recipientBank: field(formData, "recipient_bank"),
    recipientName: field(formData, "recipient_name"),
    recipientAccount: field(formData, "recipient_account"),
    qrImageUrl: field(formData, "qr_image_url"),
    isEnabled: formData.get("is_enabled") === "on",
  });

  if (!parsed.success) return { ok: false, message: "Kiểm tra lại nội dung cấu hình thanh toán." };

  const { supabase, authorized } = await requireAdmin();
  if (!authorized) return { ok: false, message: "Bạn không có quyền sửa cấu hình thanh toán." };

  const { error } = await supabase
    .from("payment_method_settings")
    .update({
      display_name: parsed.data.displayName,
      description: parsed.data.description,
      payment_instructions: parsed.data.paymentInstructions,
      recipient_bank: parsed.data.recipientBank || null,
      recipient_name: parsed.data.recipientName || null,
      recipient_account: parsed.data.recipientAccount || null,
      qr_image_url: parsed.data.qrImageUrl || null,
      is_enabled: parsed.data.isEnabled,
    })
    .eq("code", parsed.data.code);

  if (error) return { ok: false, message: error.message };

  revalidatePath("/admin/thanh-toan");
  revalidatePath("/thanh-toan");
  revalidatePath("/");
  return { ok: true, message: "Đã lưu cấu hình thanh toán." };
}
