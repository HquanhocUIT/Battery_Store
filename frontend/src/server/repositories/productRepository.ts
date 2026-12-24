import { getSupabaseEnvironment } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";
import { storefrontConfig } from "@/lib/storefront-config";
import type { Category, Product, ProductCondition, VehicleType } from "@/types/product";

interface ProductRow {
  id: string;
  sku: string;
  slug: string;
  name: string;
  voltage: number | string;
  capacity_ah: number | string;
  cca: number | null;
  warranty_months: number;
  retail_price: number | string;
  compare_at_price: number | string | null;
  in_stock: boolean;
  battery_type: string | null;
  battery_type_name: string | null;
  condition_status: ProductCondition | null;
  condition_name: string | null;
  condition_health_percent: number | string | null;
  condition_notes: string | null;
  tested_at: string | null;
  images: string[] | null;
  compatible_vehicles: string[] | null;
  description: string | null;
  brand: string;
  category_name: string;
  category_slug: string;
  vehicle_type: VehicleType;
}

export interface CatalogOption {
  slug: string;
  name: string;
}

function mapProduct(row: ProductRow): Product {
  return {
    id: row.id,
    sku: row.sku,
    slug: row.slug,
    name: row.name,
    brand: row.brand,
    category_name: row.category_name,
    category_slug: row.category_slug,
    vehicle_type: row.vehicle_type,
    voltage: Number(row.voltage),
    capacity_ah: Number(row.capacity_ah),
    cca: row.cca,
    warranty_months: row.warranty_months,
    retail_price: storefrontConfig.showPrices ? Number(row.retail_price) : 0,
    compare_at_price: storefrontConfig.showPrices && row.compare_at_price !== null ? Number(row.compare_at_price) : null,
    in_stock: row.in_stock,
    battery_type: row.battery_type,
    battery_type_name: row.battery_type_name,
    condition_status: row.condition_status ?? "new",
    condition_name: row.condition_name ?? "Hàng mới",
    condition_health_percent: row.condition_health_percent === null ? null : Number(row.condition_health_percent),
    condition_notes: row.condition_notes,
    tested_at: row.tested_at,
    images: row.images ?? [],
    compatible_vehicles: row.compatible_vehicles ?? [],
    description: row.description,
  };
}

const productFields =
  "id, sku, slug, name, brand, category_name, category_slug, vehicle_type, voltage, capacity_ah, cca, warranty_months, retail_price, compare_at_price, in_stock, battery_type, battery_type_name, condition_status, condition_name, condition_health_percent, condition_notes, tested_at, images, compatible_vehicles, description";

export async function getProducts(categorySlug?: string) {
  if (!getSupabaseEnvironment()) {
    return { products: [] as Product[], error: "Chưa cấu hình kết nối Supabase." };
  }

  const supabase = await createClient();
  let query = supabase
    .from("products_public")
    .select(productFields)
    .order("created_at", { ascending: false });

  if (categorySlug) {
    query = query.eq("category_slug", categorySlug);
  }

  const { data, error } = await query;
  if (error) return { products: [] as Product[], error: error.message };

  return {
    products: ((data ?? []) as unknown as ProductRow[]).map(mapProduct),
    error: null,
  };
}

export async function getProductBySlug(slug: string) {
  if (!getSupabaseEnvironment()) {
    return { product: null, error: "Chưa cấu hình kết nối Supabase." };
  }

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("products_public")
    .select(productFields)
    .eq("slug", slug)
    .maybeSingle();

  if (error) return { product: null, error: error.message };
  return {
    product: data ? mapProduct(data as unknown as ProductRow) : null,
    error: null,
  };
}

export async function getCategories() {
  if (!getSupabaseEnvironment()) {
    return { categories: [] as Category[], error: "Chưa cấu hình kết nối Supabase." };
  }

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("categories")
    .select("id, name, slug, vehicle_type, description")
    .eq("is_active", true)
    .order("sort_order", { ascending: true });

  if (error) return { categories: [] as Category[], error: error.message };
  return { categories: (data ?? []) as Category[], error: null };
}

async function getCatalogOptions(table: "battery_types" | "product_conditions") {
  if (!getSupabaseEnvironment()) return { options: [] as CatalogOption[], error: "Chưa cấu hình kết nối Supabase." };

  const supabase = await createClient();
  const { data, error } = await supabase
    .from(table)
    .select("slug, name")
    .eq("is_active", true)
    .order("sort_order", { ascending: true });

  if (error) return { options: [] as CatalogOption[], error: error.message };
  return { options: (data ?? []) as CatalogOption[], error: null };
}

export function getBatteryTypeOptions() {
  return getCatalogOptions("battery_types");
}

export function getConditionOptions() {
  return getCatalogOptions("product_conditions");
}
