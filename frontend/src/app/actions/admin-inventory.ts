"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

export type InventoryActionState = {
  ok: boolean;
  message: string;
};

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

export async function adjustStockAction(formData: FormData): Promise<InventoryActionState> {
  const productId = field(formData, "product_id");
  const delta = Number(field(formData, "delta"));
  const reason = field(formData, "reason").trim();
  const parsed = z.object({
    productId: z.string().uuid(),
    delta: z.number().int().min(-10000).max(10000).refine((value) => value !== 0),
    reason: z.string().min(2).max(500),
  }).safeParse({ productId, delta, reason });

  if (!parsed.success) return { ok: false, message: "Nhập số lượng khác 0 và lý do điều chỉnh hợp lệ." };

  const { supabase, authorized } = await requireAdmin();
  if (!authorized) return { ok: false, message: "Bạn không có quyền điều chỉnh tồn kho." };

  const { error } = await supabase.rpc("admin_adjust_stock", {
    p_product_id: parsed.data.productId,
    p_delta: parsed.data.delta,
    p_reason: parsed.data.reason,
  });

  if (error) return { ok: false, message: error.message };

  revalidatePath("/admin/kho");
  revalidatePath("/admin/san-pham");
  revalidatePath("/san-pham");
  revalidatePath("/");
  return { ok: true, message: "Đã cập nhật tồn kho." };
}
