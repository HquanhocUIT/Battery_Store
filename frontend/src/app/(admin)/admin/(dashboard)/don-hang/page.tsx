import { AdminOrderManager } from "@/components/admin/admin-order-manager";
import { getAdminOrderData } from "@/server/repositories/adminOrderRepository";

export default async function AdminOrdersPage() {
  const { orders, error } = await getAdminOrderData();

  return (
    <section className="mx-auto max-w-6xl">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--forest)]">Vận hành</p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight">Quản lý đơn hàng</h1>
      <p className="mt-2 text-sm text-[var(--muted)]">Xác nhận đơn, cập nhật tiến độ giao và quản lý thanh toán.</p>
      {error ? <p className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800" role="alert">Không tải được danh sách đơn hàng: {error}</p> : <div className="mt-7"><AdminOrderManager orders={orders} /></div>}
    </section>
  );
}
