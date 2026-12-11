import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getSupabaseEnvironment } from "@/lib/supabase/env";
import { formatVnd } from "@/lib/formatVnd";
import { orderStatusLabel, paymentStatusLabel } from "@/lib/orderLabels";

export default async function OrderHistoryPage() {
  if (!getSupabaseEnvironment()) {
    return (
      <div className="page-wrap py-12 sm:py-16">
        <h1 className="text-3xl font-extrabold tracking-tight">Lịch sử đơn hàng</h1>
        <p className="mt-3 text-sm leading-6 text-[var(--muted)]">Lịch sử đơn hàng hiện chưa khả dụng. Vui lòng thử lại sau.</p>
      </div>
    );
  }

  const supabase = await createClient();
  const { data: claims } = await supabase.auth.getClaims();
  const userId = typeof claims?.claims?.sub === "string" ? claims.claims.sub : null;
  if (!userId) redirect("/dang-nhap?next=%2Ftai-khoan%2Fdon-hang");

  const { data: orders, error } = await supabase
    .from("orders")
    .select("id, order_code, status, payment_status, total, created_at")
    .eq("profile_id", userId)
    .order("created_at", { ascending: false });

  return (
    <div className="page-wrap py-9 sm:py-12">
      <Link href="/tai-khoan" className="text-sm font-semibold text-[var(--forest)] hover:underline">← Tài khoản</Link>
      <p className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-[var(--forest)]">Tài khoản</p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight">Lịch sử đơn hàng</h1>

      {error ? (
        <p className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950" role="status">
          Chưa tải được lịch sử đơn hàng. Vui lòng thử lại sau.
        </p>
      ) : orders?.length ? (
        <ul className="mt-6 divide-y divide-[var(--line)] overflow-hidden rounded-2xl border border-[var(--line)] bg-white">
          {orders.map((order) => (
            <li key={order.id} className="flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5">
              <div className="min-w-40">
                <Link href={`/don-hang/${order.id}`} className="font-mono text-sm font-bold text-[var(--forest)] hover:underline">{order.order_code}</Link>
                <p className="mt-1 text-xs text-[var(--muted)]">{new Date(order.created_at).toLocaleDateString("vi-VN")}</p>
              </div>
              <div className="text-sm">
                <span className="block font-semibold">{orderStatusLabel(order.status)}</span>
                <span className="mt-1 block text-xs text-[var(--muted)]">{paymentStatusLabel(order.payment_status)}</span>
              </div>
              <span className="font-mono text-sm font-bold">{formatVnd(Number(order.total))}</span>
              <Link href={`/don-hang/${order.id}`} className="text-sm font-semibold text-[var(--forest)] hover:underline">Chi tiết</Link>
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-6 rounded-2xl border border-dashed border-[var(--line)] bg-white p-8 text-center">
          <h2 className="font-bold">Chưa có đơn hàng</h2>
          <p className="mt-2 text-sm text-[var(--muted)]">Đơn hàng của bạn sẽ xuất hiện ở đây sau khi đặt mua.</p>
          <Link href="/san-pham" className="mt-4 inline-flex min-h-10 items-center rounded-full bg-[var(--action)] px-4 text-sm font-bold text-[var(--on-action)]">Xem sản phẩm</Link>
        </div>
      )}
    </div>
  );
}
