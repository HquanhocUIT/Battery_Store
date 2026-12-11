"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition, type FormEvent } from "react";
import { AlertTriangle, Boxes } from "lucide-react";
import { adjustStockAction } from "@/app/actions/admin-inventory";
import type { AdminInventoryProduct } from "@/server/repositories/adminInventoryRepository";
import { formatVnd } from "@/lib/formatVnd";

function StockAdjustment({ product }: { product: AdminInventoryProduct }) {
  const router = useRouter();
  const [delta, setDelta] = useState("");
  const [reason, setReason] = useState("");
  const [message, setMessage] = useState("");
  const [pending, startTransition] = useTransition();

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(async () => {
      const result = await adjustStockAction(formData);
      setMessage(result.message);
      if (result.ok) {
        setDelta("");
        setReason("");
        router.refresh();
      }
    });
  }

  return (
    <form onSubmit={submit} className="mt-4 rounded-xl border border-[var(--line)] bg-[var(--canvas)] p-4">
      <input type="hidden" name="product_id" value={product.id} />
      <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--muted)]">Điều chỉnh tồn kho</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-[130px_minmax(0,1fr)_auto]">
        <label className="text-xs font-semibold text-[var(--muted)]">Số lượng (+/-)
          <input name="delta" type="number" value={delta} onChange={(event) => setDelta(event.target.value)} required className="mt-1.5 min-h-10 w-full rounded-lg border border-[var(--line)] bg-white px-3 text-sm text-[var(--ink)]" placeholder="+10 / -2" />
        </label>
        <label className="text-xs font-semibold text-[var(--muted)]">Lý do
          <input name="reason" value={reason} onChange={(event) => setReason(event.target.value)} required minLength={2} maxLength={500} className="mt-1.5 min-h-10 w-full rounded-lg border border-[var(--line)] bg-white px-3 text-sm text-[var(--ink)]" placeholder="Nhập hàng, kiểm kê, hư hỏng..." />
        </label>
        <button type="submit" disabled={pending} className="mt-5 inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full bg-[var(--action)] px-4 text-xs font-bold text-[var(--on-action)] hover:bg-[var(--action-hover)] disabled:bg-slate-300">{pending ? "Đang lưu" : "Lưu"}</button>
      </div>
      {message && <p className={`mt-3 text-xs ${message.startsWith("Đã") ? "text-emerald-700" : "text-red-700"}`} role="status">{message}</p>}
    </form>
  );
}

export function AdminInventoryManager({ products }: { products: AdminInventoryProduct[] }) {
  const [query, setQuery] = useState("");
  const [lowOnly, setLowOnly] = useState(false);
  const [threshold, setThreshold] = useState(3);
  const normalizedQuery = query.trim().toLowerCase();
  const visibleProducts = products.filter((product) => {
    const matchesQuery = !normalizedQuery || `${product.name} ${product.sku} ${product.brand_name}`.toLowerCase().includes(normalizedQuery);
    const matchesStock = !lowOnly || product.stock_quantity <= Math.max(threshold, product.low_stock_threshold);
    return matchesQuery && matchesStock;
  });
  const lowStockCount = products.filter((product) => product.stock_quantity <= Math.max(threshold, product.low_stock_threshold)).length;
  const outOfStockCount = products.filter((product) => product.stock_quantity === 0).length;

  return (
    <div className="space-y-6">
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border border-[var(--line)] bg-white p-4"><p className="text-xs font-semibold text-[var(--muted)]">Tổng sản phẩm</p><p className="mt-2 text-2xl font-extrabold">{products.length}</p></div>
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4"><p className="text-xs font-semibold text-amber-800">Sắp hết hàng</p><p className="mt-2 text-2xl font-extrabold text-amber-900">{lowStockCount}</p></div>
        <div className="rounded-2xl border border-red-200 bg-red-50 p-4"><p className="text-xs font-semibold text-red-800">Hết hàng</p><p className="mt-2 text-2xl font-extrabold text-red-900">{outOfStockCount}</p></div>
      </div>

      <div className="flex flex-wrap items-end gap-3 rounded-2xl border border-[var(--line)] bg-white p-4">
        <label className="min-w-56 flex-1 text-xs font-semibold text-[var(--muted)]">Tìm theo tên, SKU, hãng
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} className="mt-1.5 min-h-10 w-full rounded-lg border border-[var(--line)] px-3 text-sm font-normal text-[var(--ink)]" placeholder="GS, DEMO-GS..." />
        </label>
        <label className="text-xs font-semibold text-[var(--muted)]">Ngưỡng cảnh báo
          <input type="number" min={0} max={9999} value={threshold} onChange={(event) => setThreshold(Number(event.target.value) || 0)} className="mt-1.5 min-h-10 w-32 rounded-lg border border-[var(--line)] px-3 text-sm font-normal text-[var(--ink)]" />
        </label>
        <label className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[var(--line)] px-3 text-xs font-semibold text-[var(--muted)]"><input type="checkbox" checked={lowOnly} onChange={(event) => setLowOnly(event.target.checked)} className="accent-[var(--forest)]" />Chỉ xem sắp hết</label>
      </div>

      <div className="grid gap-4">
        {visibleProducts.length ? visibleProducts.map((product) => {
          const low = product.stock_quantity <= Math.max(threshold, product.low_stock_threshold);
          return <article key={product.id} className="rounded-2xl border border-[var(--line)] bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex min-w-0 items-start gap-3"><span className={`grid size-10 shrink-0 place-items-center rounded-xl ${product.stock_quantity === 0 ? "bg-red-100 text-red-700" : low ? "bg-amber-100 text-amber-700" : "bg-[var(--rose-soft)] text-[var(--forest)]"}`}><Boxes size={19} aria-hidden="true" /></span><div className="min-w-0"><h2 className="font-bold">{product.name}</h2><p className="mt-1 font-mono text-xs text-[var(--muted)]">{product.sku} · {product.brand_name} · {product.category_name}</p></div></div>
              <div className="text-right"><p className={`font-mono text-xl font-extrabold ${product.stock_quantity === 0 ? "text-red-700" : low ? "text-amber-700" : "text-[var(--forest)]"}`}>{product.stock_quantity}</p><p className="text-xs text-[var(--muted)]">ngưỡng {product.low_stock_threshold} · {formatVnd(product.retail_price)}</p></div>
            </div>
            {low && <p className={`mt-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${product.stock_quantity === 0 ? "bg-red-50 text-red-800" : "bg-amber-50 text-amber-800"}`}><AlertTriangle size={14} aria-hidden="true" />{product.stock_quantity === 0 ? "Đã hết hàng" : "Cần nhập thêm hàng"}</p>}
            <StockAdjustment product={product} />
          </article>;
        }) : <div className="rounded-2xl border border-dashed border-[var(--line)] bg-white p-10 text-center text-sm text-[var(--muted)]">Không có sản phẩm phù hợp.</div>}
      </div>
    </div>
  );
}
