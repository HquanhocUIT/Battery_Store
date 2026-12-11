import { AdminInventoryManager } from "@/components/admin/admin-inventory-manager";
import { getAdminInventoryData } from "@/server/repositories/adminInventoryRepository";

export default async function AdminInventoryPage() {
  const { products, error } = await getAdminInventoryData();

  return (
    <section className="mx-auto max-w-6xl">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--forest)]">Vận hành</p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight">Kho hàng</h1>
      <p className="mt-2 text-sm text-[var(--muted)]">Theo dõi tồn kho, cảnh báo sắp hết và ghi nhận các lần điều chỉnh.</p>
      {error ? <p className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800" role="alert">Không tải được dữ liệu kho: {error}</p> : <div className="mt-7"><AdminInventoryManager products={products} /></div>}
    </section>
  );
}
