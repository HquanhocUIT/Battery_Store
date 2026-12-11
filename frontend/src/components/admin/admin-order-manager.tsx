"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition, type FormEvent } from "react";
import { Check, PackageCheck, Phone } from "lucide-react";
import { updateOrderAction } from "@/app/actions/admin-orders";
import type { AdminOrder } from "@/server/repositories/adminOrderRepository";
import { formatVnd } from "@/lib/formatVnd";
import { orderStatusLabel, paymentMethodLabel, paymentStatusLabel } from "@/lib/orderLabels";

const statusOptions: Record<string, string[]> = {
  pending: ["pending", "confirmed", "cancelled"],
  confirmed: ["confirmed", "packing", "cancelled"],
  packing: ["packing", "shipping", "cancelled"],
  shipping: ["shipping", "completed", "cancelled"],
  completed: ["completed"],
  cancelled: ["cancelled"],
};

function addressValue(address: Record<string, unknown>, key: string) {
  const value = address[key];
  return typeof value === "string" ? value : "";
}

function OrderCard({ order }: { order: AdminOrder }) {
  const router = useRouter();
  const [status, setStatus] = useState(order.status);
  const [paymentStatus, setPaymentStatus] = useState(order.payment_status);
  const [message, setMessage] = useState("");
  const [pending, startTransition] = useTransition();
  const address = ["address_line", "ward", "district", "province"]
    .map((key) => addressValue(order.shipping_address, key))
    .filter(Boolean)
    .join(", ");
  const receiver = addressValue(order.shipping_address, "full_name");
  const phone = addressValue(order.shipping_address, "phone");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(async () => {
      const result = await updateOrderAction(formData);
      setMessage(result.message);
      if (result.ok) router.refresh();
    });
  }

  return (
    <article className="rounded-2xl border border-[var(--line)] bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--rose-soft)] px-3 py-1 text-xs font-bold text-[var(--forest)]"><PackageCheck size={14} aria-hidden="true" />{orderStatusLabel(order.status)}</span>
            <span className="text-xs text-[var(--muted)]">{new Date(order.created_at).toLocaleString("vi-VN")}</span>
          </div>
          <h2 className="mt-3 font-mono text-lg font-extrabold tracking-tight">{order.order_code}</h2>
        </div>
        <div className="text-right"><p className="font-mono text-lg font-bold text-[var(--forest)]">{formatVnd(order.total)}</p><p className="mt-1 text-xs text-[var(--muted)]">{paymentMethodLabel(order.payment_method)} · {paymentStatusLabel(order.payment_status)}</p></div>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_290px]">
        <div>
          <div className="rounded-xl bg-[var(--canvas)] p-4">
            <div className="flex flex-wrap items-center gap-2 text-sm font-semibold"><span>{receiver}</span>{phone && <a href={`tel:${phone}`} className="inline-flex items-center gap-1 text-[var(--forest)] hover:underline"><Phone size={14} aria-hidden="true" />{phone}</a>}</div>
            {address && <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{address}</p>}
            {order.note && <p className="mt-2 border-t border-[var(--line)] pt-2 text-xs leading-5 text-[var(--muted)]"><strong>Ghi chú:</strong> {order.note}</p>}
          </div>
          <ul className="mt-4 divide-y divide-[var(--line)] border-y border-[var(--line)]">
            {order.items.map((item) => <li key={item.id} className="flex flex-wrap items-center justify-between gap-3 py-3 text-sm"><span className="min-w-0"><span className="block font-semibold">{item.product_name}</span><span className="mt-1 block text-xs text-[var(--muted)]">{item.sku} · {item.quantity} × {formatVnd(item.unit_price)}</span></span><span className="font-mono font-semibold">{formatVnd(item.subtotal)}</span></li>)}
          </ul>
        </div>

        <form onSubmit={submit} className="rounded-xl border border-[var(--line)] bg-white p-4">
          <input type="hidden" name="order_id" value={order.id} />
          <label className="block text-xs font-semibold text-[var(--muted)]">Trạng thái đơn
            <select name="status" value={status} onChange={(event) => setStatus(event.target.value)} className="mt-1.5 min-h-11 w-full rounded-xl border border-[var(--line)] bg-white px-3 text-sm text-[var(--ink)] outline-none focus:border-[var(--forest)]">
              {(statusOptions[order.status] ?? [order.status]).map((option) => <option key={option} value={option}>{orderStatusLabel(option)}</option>)}
            </select>
          </label>
          <label className="mt-4 block text-xs font-semibold text-[var(--muted)]">Trạng thái thanh toán
            <select name="payment_status" value={paymentStatus} onChange={(event) => setPaymentStatus(event.target.value)} className="mt-1.5 min-h-11 w-full rounded-xl border border-[var(--line)] bg-white px-3 text-sm text-[var(--ink)] outline-none focus:border-[var(--forest)]">
              {(["pending", "paid", "failed", "refunded"] as const).map((option) => <option key={option} value={option}>{paymentStatusLabel(option)}</option>)}
            </select>
          </label>
          <p className="mt-4 text-xs leading-5 text-[var(--muted)]">Sau khi kiểm tra giao dịch thủ công, chọn <strong>Đã thanh toán</strong> rồi bấm lưu. Huỷ đơn sẽ hoàn tồn kho một lần.</p>
          {message && <p className={`mt-4 rounded-lg px-3 py-2 text-xs ${message.startsWith("Đã") ? "bg-emerald-50 text-emerald-800" : "bg-red-50 text-red-800"}`} role="status">{message}</p>}
          <button type="submit" disabled={pending} className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-[var(--action)] px-4 text-sm font-bold text-[var(--on-action)] hover:bg-[var(--action-hover)] disabled:cursor-not-allowed disabled:bg-slate-300"><Check size={16} aria-hidden="true" />{pending ? "Đang cập nhật..." : "Lưu trạng thái"}</button>
        </form>
      </div>
    </article>
  );
}

export function AdminOrderManager({ orders }: { orders: AdminOrder[] }) {
  const [filter, setFilter] = useState("all");
  const visibleOrders = filter === "all" ? orders : orders.filter((order) => order.status === filter);
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3"><p className="text-sm text-[var(--muted)]">{visibleOrders.length} đơn đang hiển thị</p><label className="text-xs font-semibold text-[var(--muted)]">Lọc trạng thái<select value={filter} onChange={(event) => setFilter(event.target.value)} className="ml-2 min-h-9 rounded-lg border border-[var(--line)] bg-white px-2 text-xs text-[var(--ink)]"><option value="all">Tất cả</option>{["pending", "confirmed", "packing", "shipping", "completed", "cancelled"].map((status) => <option key={status} value={status}>{orderStatusLabel(status)}</option>)}</select></label></div>
      {visibleOrders.length ? <div className="grid gap-4">{visibleOrders.map((order) => <OrderCard key={order.id} order={order} />)}</div> : <div className="rounded-2xl border border-dashed border-[var(--line)] bg-white p-10 text-center text-sm text-[var(--muted)]">Chưa có đơn hàng ở trạng thái này.</div>}
    </div>
  );
}
