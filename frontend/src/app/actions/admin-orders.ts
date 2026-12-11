"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

export type OrderActionState = {
  ok: boolean;
  message: string;
};

const orderStatus = z.enum(["pending", "confirmed", "packing", "shipping", "completed", "cancelled"]);
const paymentStatus = z.enum(["pending", "paid", "failed", "refunded"]);

function field(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

async function requireAdmin() {
  const supabase = await createClient();
  const { data: claims } = await supabase.auth.getClaims();
  const userId = typeof claims?.claims?.sub === "string" ? claims.claims.sub : null;
  if (!userId) return { supabase, authorized: false };
  const { data: profile } = await supabase.from("profiles").select("role").eq("id", userId).maybeSingle();
  return { supabase, authorized: profile?.role === "admin" };
}

export async function updateOrderAction(formData: FormData): Promise<OrderActionState> {
  const orderId = field(formData, "order_id");
  const status = orderStatus.safeParse(field(formData, "status"));
  const payment = paymentStatus.safeParse(field(formData, "payment_status"));

  if (!z.string().uuid().safeParse(orderId).success || !status.success || !payment.success) {
    return { ok: false, message: "Thông tin cập nhật đơn hàng không hợp lệ." };
  }

  const { supabase, authorized } = await requireAdmin();
  if (!authorized) return { ok: false, message: "Bạn không có quyền cập nhật đơn hàng." };

  const { error } = await supabase.rpc("admin_update_order", {
    p_order_id: orderId,
    p_status: status.data,
    p_payment_status: payment.data,
  });

  if (error) return { ok: false, message: error.message };

  revalidatePath("/admin/don-hang");
  revalidatePath("/admin");
  revalidatePath("/admin/kho");
  revalidatePath("/tai-khoan");
  revalidatePath("/tai-khoan/don-hang");
  revalidatePath("/don-hang");
  return { ok: true, message: "Đã cập nhật đơn hàng." };
}
