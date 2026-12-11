import { AdminProductManager } from "@/components/admin/admin-product-manager";
import { getAdminProductData } from "@/server/repositories/adminProductRepository";

export default async function AdminProductsPage() {
  const { products, brands, categories, batteryTypes, conditions, error } = await getAdminProductData();

  return (
    <section className="mx-auto max-w-6xl">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--forest)]">Danh mục</p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight">Quản lý sản phẩm</h1>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--muted)]">Thêm, sửa giá, cập nhật tồn kho, loại bình và tình trạng hàng trực tiếp trong database local.</p>
      {error ? <div className="mt-7 rounded-2xl border border-red-200 bg-red-50 p-6 text-sm text-red-800">Không tải được dữ liệu quản trị: {error}</div> : <div className="mt-7"><AdminProductManager products={products} brands={brands} categories={categories} batteryTypes={batteryTypes} conditions={conditions} /></div>}
    </section>
  );
}
