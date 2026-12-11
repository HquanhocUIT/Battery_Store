"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

export type ProductActionState = {
  ok: boolean;
  message: string;
};

const initialState: ProductActionState = { ok: false, message: "" };

const optionalNumber = (integer = false) => z.preprocess(
  (value) => value === "" || value === null || value === undefined ? null : Number(value),
  (integer ? z.number().int() : z.number()).nullable(),
);

const productSchema = z.object({
  id: z.string().uuid().or(z.literal("")),
  sku: z.string().trim().min(1).max(80),
  slug: z.string().trim().min(1).max(160).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  name: z.string().trim().min(2).max(180),
  brand_id: z.string().uuid(),
  category_id: z.string().uuid(),
  voltage: z.coerce.number().positive().max(1000),
  capacity_ah: z.coerce.number().positive().max(10000),
  cca: optionalNumber(true).refine((value) => value === null || value > 0, "CCA không hợp lệ"),
  warranty_months: z.coerce.number().int().min(0).max(120),
  retail_price: z.coerce.number().int().min(0),
  compare_at_price: optionalNumber(true).refine((value) => value === null || value >= 0, "Giá niêm yết không hợp lệ"),
  stock_quantity: z.coerce.number().int().min(0),
  battery_type: z.string().trim().min(1).max(40),
  condition_status: z.string().trim().min(1).max(40),
  condition_health_percent: optionalNumber().refine((value) => value === null || (value >= 0 && value <= 100), "Phần trăm sức khỏe phải từ 0 đến 100"),
  condition_notes: z.string().trim().max(1000),
  tested_at: z.string().trim(),
  description: z.string().trim().max(3000),
  compatible_vehicles: z.string().trim().max(1000),
  is_active: z.enum(["on"]).optional(),
});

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

export async function saveProductAction(_previousState: ProductActionState = initialState, formData: FormData): Promise<ProductActionState> {
  const parsed = productSchema.safeParse({
    id: field(formData, "id"), sku: field(formData, "sku"), slug: field(formData, "slug"), name: field(formData, "name"),
    brand_id: field(formData, "brand_id"), category_id: field(formData, "category_id"), voltage: field(formData, "voltage"),
    capacity_ah: field(formData, "capacity_ah"), cca: field(formData, "cca"), warranty_months: field(formData, "warranty_months"),
    retail_price: field(formData, "retail_price"), compare_at_price: field(formData, "compare_at_price"), stock_quantity: field(formData, "stock_quantity"), battery_type: field(formData, "battery_type"),
    condition_status: field(formData, "condition_status"), condition_health_percent: field(formData, "condition_health_percent"),
    condition_notes: field(formData, "condition_notes"), tested_at: field(formData, "tested_at"), description: field(formData, "description"),
    compatible_vehicles: field(formData, "compatible_vehicles"), is_active: formData.get("is_active") === "on" ? "on" : undefined,
  });
  if (!parsed.success) return { ok: false, message: "Vui lòng kiểm tra lại các trường bắt buộc và định dạng slug." };

  const { supabase, authorized } = await requireAdmin();
  if (!authorized) return { ok: false, message: "Bạn không có quyền quản lý sản phẩm." };

  const input = parsed.data;
  const payload = {
    sku: input.sku, slug: input.slug, name: input.name, brand_id: input.brand_id, category_id: input.category_id,
    voltage: input.voltage, capacity_ah: input.capacity_ah, cca: input.cca, warranty_months: input.warranty_months,
    retail_price: input.retail_price, compare_at_price: input.compare_at_price, stock_quantity: input.stock_quantity, battery_type: input.battery_type,
    condition_status: input.condition_status, condition_health_percent: input.condition_health_percent,
    condition_notes: input.condition_notes || null, tested_at: input.tested_at ? new Date(input.tested_at).toISOString() : null,
    description: input.description || null,
    compatible_vehicles: input.compatible_vehicles ? input.compatible_vehicles.split(",").map((item) => item.trim()).filter(Boolean) : [],
    is_active: input.is_active === "on",
  };

  const result = input.id ? await supabase.from("products").update(payload).eq("id", input.id) : await supabase.from("products").insert(payload);
  if (result.error) return { ok: false, message: result.error.message };
  revalidatePath("/admin/san-pham");
  revalidatePath("/san-pham");
  revalidatePath("/");
  return { ok: true, message: input.id ? "Đã cập nhật sản phẩm." : "Đã thêm sản phẩm." };
}

export async function archiveProductAction(formData: FormData) {
  const id = field(formData, "id");
  if (!z.string().uuid().safeParse(id).success) return;
  const { supabase, authorized } = await requireAdmin();
  if (!authorized) return;
  await supabase.from("products").update({ is_active: false }).eq("id", id);
  revalidatePath("/admin/san-pham");
  revalidatePath("/san-pham");
  revalidatePath("/");
}
