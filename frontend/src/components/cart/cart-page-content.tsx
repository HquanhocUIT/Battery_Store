"use client";

import Link from "next/link";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { useCartStore } from "@/hooks/useCart";
import { formatVnd } from "@/lib/formatVnd";
import { CartItem } from "@/components/cart/cart-item";
import { useCartHydrated } from "@/components/cart/cart-hydrator";

export default function CartPage() {
  const hydrated = useCartHydrated();
  const lines = useCartStore((state) => state.lines);
  const subtotal = lines.reduce(
    (total, line) => total + line.product.retail_price * line.quantity,
    0,
  );
  const hasUnpricedProducts = lines.some((line) => line.product.retail_price <= 0);

  return (
    <div className="page-wrap py-9 sm:py-12">
      <p className="home-eyebrow">GIỎ HÀNG</p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Sản phẩm đã chọn</h1>
      {!hydrated ? (
        <div
          className="mt-8 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 text-sm text-[var(--muted)]"
          role="status"
          aria-busy="true"
        >
          Đang tải giỏ hàng…
        </div>
      ) : !lines.length ? (
        <div className="animate-fade-up mt-8 rounded-2xl border border-dashed border-[var(--line)] bg-[var(--surface)] px-6 py-16 text-center">
          <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-[var(--rose-soft)] text-[var(--forest)]">
            <ShoppingBag size={28} aria-hidden="true" />
          </span>
          <h2 className="mt-4 text-xl font-extrabold">Giỏ hàng đang trống</h2>
          <p className="mt-2 text-sm text-[var(--muted)]">
            Chọn sản phẩm để xem lại thông số và số lượng tại đây.
          </p>
          <Link
            href="/san-pham"
            className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-gradient-to-r from-[var(--action)] to-[var(--forest-deep)] px-6 text-sm font-bold text-[var(--on-action)] shadow-sm transition hover:-translate-y-0.5 hover:brightness-105"
          >
            Xem sản phẩm <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      ) : (
        <div className="mt-7 grid items-start gap-7 lg:grid-cols-[1fr_360px]">
          <div className="space-y-3.5">
            {lines.map((line, index) => (
              <div
                key={line.product.id}
                className="animate-fade-up"
                style={{ animationDelay: `${Math.min(index, 8) * 50}ms` }}
              >
                <CartItem line={line} />
              </div>
            ))}
          </div>
          <aside className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 shadow-[var(--shadow-card)] lg:sticky lg:top-24">
            <h2 className="text-lg font-extrabold">Tạm tính</h2>
            <div className="mt-4 flex justify-between gap-3 text-sm text-[var(--muted)]">
              <span>Tạm tính</span>
              <span className="font-mono font-bold text-[var(--ink)]">{formatVnd(subtotal)}</span>
            </div>
            <div className="mt-3 flex justify-between gap-3 text-sm text-[var(--muted)]">
              <span>Phí giao hàng</span>
              <span>Xác nhận khi thanh toán</span>
            </div>
            {hasUnpricedProducts && (
              <p className="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs leading-5 text-amber-950">
                Một số sản phẩm chưa có giá niêm yết. Cần xác nhận với cửa hàng trước khi đặt.
              </p>
            )}
            <div className="my-5 border-t border-[var(--line)]" />
            <p className="text-sm leading-6 text-[var(--muted)]">
              Phí giao hàng và phương thức thanh toán sẽ được xác nhận trước khi gửi đơn.
            </p>
            <Link
              href="/thanh-toan"
              className="mt-5 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-gradient-to-r from-[var(--action)] to-[var(--forest-deep)] px-5 text-sm font-bold text-[var(--on-action)] shadow-[0_10px_22px_-6px_rgba(192,41,42,0.45)] transition hover:-translate-y-0.5 hover:brightness-105"
            >
              Tiếp tục thanh toán <ArrowRight size={16} className="ml-2" aria-hidden="true" />
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}
