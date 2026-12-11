import { createClient } from "@/lib/supabase/server";

export type AdminInventoryProduct = {
  id: string;
  sku: string;
  name: string;
  brand_name: string;
  category_name: string;
  retail_price: number;
  stock_quantity: number;
  low_stock_threshold: number;
  is_active: boolean;
};

export async function getAdminInventoryData() {
  const supabase = await createClient();
  const [productsResult, brandsResult, categoriesResult] = await Promise.all([
    supabase
      .from("products_admin")
      .select("id, sku, name, brand_id, category_id, retail_price, stock_quantity, low_stock_threshold, is_active")
      .order("stock_quantity", { ascending: true })
      .order("name", { ascending: true }),
    supabase.from("brands").select("id, name"),
    supabase.from("categories").select("id, name"),
  ]);

  const error = productsResult.error ?? brandsResult.error ?? categoriesResult.error;
  if (error) return { products: [] as AdminInventoryProduct[], error: error.message };

  const brands = new Map((brandsResult.data ?? []).map((brand) => [brand.id, brand.name]));
  const categories = new Map((categoriesResult.data ?? []).map((category) => [category.id, category.name]));
  const products = (productsResult.data ?? []).map((product) => ({
    id: product.id,
    sku: product.sku,
    name: product.name,
    brand_name: brands.get(product.brand_id) ?? "Không rõ hãng",
    category_name: categories.get(product.category_id) ?? "Không rõ danh mục",
    retail_price: Number(product.retail_price),
    stock_quantity: product.stock_quantity,
    low_stock_threshold: product.low_stock_threshold ?? 3,
    is_active: product.is_active,
  })) as AdminInventoryProduct[];

  return { products, error: null };
}
