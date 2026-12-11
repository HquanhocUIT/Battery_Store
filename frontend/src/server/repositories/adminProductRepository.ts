import { createClient } from "@/lib/supabase/server";

export type AdminCatalogOption = {
  id: string;
  name: string;
  slug?: string;
  vehicle_type?: string;
};

export type AdminProduct = {
  id: string;
  sku: string;
  slug: string;
  name: string;
  brand_id: string;
  brand_name: string;
  category_id: string;
  category_name: string;
  voltage: number;
  capacity_ah: number;
  cca: number | null;
  warranty_months: number;
  retail_price: number;
  compare_at_price: number | null;
  stock_quantity: number;
  battery_type: string | null;
  condition_status: string;
  condition_health_percent: number | null;
  condition_notes: string | null;
  tested_at: string | null;
  description: string | null;
  compatible_vehicles: string[];
  is_active: boolean;
};

type ProductRow = Omit<AdminProduct, "brand_name" | "category_name">;

export async function getAdminProductData() {
  const supabase = await createClient();
  const [productsResult, brandsResult, categoriesResult, batteryTypesResult, conditionsResult] = await Promise.all([
    supabase
      .from("products_admin")
      .select("id, sku, slug, name, brand_id, category_id, voltage, capacity_ah, cca, warranty_months, retail_price, compare_at_price, stock_quantity, battery_type, condition_status, condition_health_percent, condition_notes, tested_at, description, compatible_vehicles, is_active")
      .order("created_at", { ascending: false }),
    supabase.from("brands").select("id, name").eq("is_active", true).order("name"),
    supabase.from("categories").select("id, name, slug, vehicle_type").eq("is_active", true).order("sort_order"),
    supabase.from("battery_types").select("slug, name").eq("is_active", true).order("sort_order"),
    supabase.from("product_conditions").select("slug, name").eq("is_active", true).order("sort_order"),
  ]);

  const error = productsResult.error ?? brandsResult.error ?? categoriesResult.error ?? batteryTypesResult.error ?? conditionsResult.error;
  if (error) {
    return { products: [] as AdminProduct[], brands: [] as AdminCatalogOption[], categories: [] as AdminCatalogOption[], batteryTypes: [] as AdminCatalogOption[], conditions: [] as AdminCatalogOption[], error: error.message };
  }

  const brands = (brandsResult.data ?? []) as AdminCatalogOption[];
  const categories = (categoriesResult.data ?? []) as AdminCatalogOption[];
  const brandNames = new Map(brands.map((brand) => [brand.id, brand.name]));
  const categoryNames = new Map(categories.map((category) => [category.id, category.name]));
  const products = ((productsResult.data ?? []) as ProductRow[]).map((product) => ({
    ...product,
    brand_name: brandNames.get(product.brand_id) ?? "Không rõ hãng",
    category_name: categoryNames.get(product.category_id) ?? "Không rõ danh mục",
  }));

  return {
    products,
    brands,
    categories,
    batteryTypes: (batteryTypesResult.data ?? []).map((item) => ({ id: item.slug, name: item.name, slug: item.slug })),
    conditions: (conditionsResult.data ?? []).map((item) => ({ id: item.slug, name: item.name, slug: item.slug })),
    error: null,
  };
}
