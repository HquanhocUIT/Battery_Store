import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { Check, Circle, PackageCheck } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { getSupabaseEnvironment } from "@/lib/supabase/env";
import { formatVnd } from "@/lib/formatVnd";
import { orderStatusLabel, paymentMethodLabel, paymentStatusLabel } from "@/lib/orderLabels";

type OrderTrackingPageProps = {
  params: Promise<{ id: string }>;
};

const orderProgress = ["pending", "confirmed", "packing", "shipping", "completed"];

export default async function OrderTrackingPage({ params }: OrderTrackingPageProps) {
  const { id } = await params;
  if (!getSupabaseEnvironment()) {
    return (
      <div className="page-wrap py-12 sm:py-16">
        <h1 className="text-3xl font-extrabold tracking-tight">Theo dõi đơn hàng</h1>
        <p className="mt-3 text-sm leading-6 text-[var(--muted)]">Tra cứu đơn hàng hiện chưa khả dụng. Vui lòng thử lại sau.</p>
      </div>
    );
  }

  const supabase = await createClient();
  const { data: claims } = await supabase.auth.getClaims();
  const userId = typeof claims?.claims?.sub === "string" ? claims.claims.sub : null;
  if (!userId) redirect(`/dang-nhap?next=${encodeURIComponent(`/don-hang/${id}`)}`);

  const { data: order, error } = await supabase
    .from("orders")
    .select("id, order_code, status, payment_method, payment_status, subtotal, shipping_fee, total, shipping_address, note, created_at")
    .eq("id", id)
    .eq("profile_id", userId)
    .maybeSingle();

  if (error || !order) notFound();
  const { data: items, error: itemsError } = await supabase
    .from("order_items")
    .select("id, sku, product_name, quantity, unit_price, subtotal")
    .eq("order_id", order.id)
    .order("id", { ascending: true });
  const address = order.shipping_address && typeof order.shipping_address === "object" && !Array.isArray(order.shipping_address)
    ? order.shipping_address as Record<string, unknown>
    : {};
  const addressLine = [address.address_line, address.ward, address.district, address.province]
    .filter((value): value is string => typeof value === "string" && value.trim().length > 0)
    .join(", ");
  const currentIndex = orderProgress.indexOf(order.status);
  const cancelled = order.status === "cancelled";

  return (
    <div className="page-wrap py-9 sm:py-12">
      <Link href="/tai-khoan/don-hang" className="text-sm font-semibold text-[var(--forest)] hover:underline">← Lịch sử đơn hàng</Link>
      <div className="mt-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--forest)]">Theo dõi đơn hàng</p>
          <h1 className="mt-2 font-mono text-2xl font-extrabold tracking-tight sm:text-3xl">{order.order_code}</h1>
          <p className="mt-2 text-sm text-[var(--muted)]">Đặt ngày {new Date(order.created_at).toLocaleDateString("vi-VN")}</p>
        </div>
        <span className="inline-flex items-center gap-2 rounded-full bg-[var(--canvas)] px-4 py-2 text-sm font-bold">
          <PackageCheck size={17} aria-hidden="true" /> {orderStatusLabel(order.status)}
        </span>
      </div>

      {cancelled ? (
        <div className="mt-7 rounded-2xl border border-red-200 bg-red-50 p-5 text-sm text-red-900">Đơn hàng này đã được hủy. Nếu bạn cần hỗ trợ, vui lòng liên hệ cửa hàng.</div>
      ) : (
        <ol className="mt-8 grid gap-3 sm:grid-cols-5" aria-label="Tiến độ đơn hàng">
          {orderProgress.map((status, index) => {
            const complete = currentIndex >= index;
            const current = currentIndex === index;
            return (
              <li key={status} className={`flex items-center gap-3 rounded-xl border p-4 sm:flex-col sm:items-start ${current ? "border-[var(--forest)] bg-[var(--rose-soft)]" : "border-[var(--line)] bg-white"}`}>
                <span className={`grid size-8 shrink-0 place-items-center rounded-full ${complete ? "bg-[var(--action)] text-[var(--on-action)]" : "bg-[var(--canvas)] text-[var(--muted)]"}`}>
                  {complete ? <Check size={16} aria-hidden="true" /> : <Circle size={15} aria-hidden="true" />}
                </span>
                <span className={`text-sm font-semibold ${complete ? "text-[var(--ink)]" : "text-[var(--muted)]"}`}>{orderStatusLabel(status)}</span>
              </li>
            );
          })}
        </ol>
      )}

      <section className="mt-7 grid gap-4 rounded-2xl border border-[var(--line)] bg-white p-5 sm:grid-cols-3 sm:p-6">
        <div><p className="text-xs font-semibold text-[var(--muted)]">Thanh toán</p><p className="mt-1 font-semibold">{paymentMethodLabel(order.payment_method)}</p></div>
        <div><p className="text-xs font-semibold text-[var(--muted)]">Trạng thái thanh toán</p><p className="mt-1 font-semibold">{paymentStatusLabel(order.payment_status)}</p></div>
        <div><p className="text-xs font-semibold text-[var(--muted)]">Tổng đơn hàng</p><p className="mt-1 font-mono font-bold text-[var(--forest)]">{formatVnd(Number(order.total))}</p></div>
      </section>

      <section className="mt-6 grid gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="rounded-2xl border border-[var(--line)] bg-white p-5 sm:p-6">
          <h2 className="text-lg font-bold">Sản phẩm trong đơn</h2>
          {itemsError ? (
            <p className="mt-3 text-sm text-[var(--muted)]" role="status">Chưa tải được chi tiết sản phẩm. Vui lòng thử lại sau.</p>
          ) : items?.length ? (
            <ul className="mt-4 divide-y divide-[var(--line)]">
              {items.map((item) => (
                <li key={item.id} className="flex flex-wrap items-center justify-between gap-3 py-3 text-sm">
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold">{item.product_name}</p>
                    <p className="mt-1 text-xs text-[var(--muted)]">Mã {item.sku} · {item.quantity} × {formatVnd(Number(item.unit_price))}</p>
                  </div>
                  <span className="font-mono font-semibold">{formatVnd(Number(item.subtotal))}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-sm text-[var(--muted)]">Chưa có chi tiết sản phẩm cho đơn này.</p>
          )}
        </div>
        <div className="space-y-4">
          <section className="rounded-2xl border border-[var(--line)] bg-white p-5">
            <h2 className="font-bold">Địa chỉ nhận hàng</h2>
            <p className="mt-3 text-sm font-semibold">{typeof address.full_name === "string" ? address.full_name : ""}</p>
            {typeof address.phone === "string" && <p className="mt-1 text-sm text-[var(--muted)]">{address.phone}</p>}
            {addressLine && <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{addressLine}</p>}
            {order.note && <p className="mt-3 border-t border-[var(--line)] pt-3 text-sm leading-6"><span className="font-semibold">Ghi chú: </span>{order.note}</p>}
          </section>
          <section className="rounded-2xl border border-[var(--line)] bg-white p-5">
            <h2 className="font-bold">Chi phí</h2>
            <div className="mt-3 flex justify-between gap-3 text-sm"><span className="text-[var(--muted)]">Tạm tính</span><span>{formatVnd(Number(order.subtotal))}</span></div>
            <div className="mt-2 flex justify-between gap-3 text-sm"><span className="text-[var(--muted)]">Phí giao hàng</span><span>{formatVnd(Number(order.shipping_fee))}</span></div>
            <div className="mt-3 flex justify-between gap-3 border-t border-[var(--line)] pt-3 text-sm font-bold"><span>Tổng cộng</span><span className="font-mono">{formatVnd(Number(order.total))}</span></div>
          </section>
        </div>
      </section>
    </div>
  );
}
