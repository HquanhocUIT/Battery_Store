"use client";

import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { useCartStore } from "@/hooks/useCart";
import { useCartHydrated } from "@/components/cart/cart-hydrator";

export function CartCount() {
  const hydrated = useCartHydrated();
  const count = useCartStore((state) =>
    state.lines.reduce((total, line) => total + line.quantity, 0),
  );

  return (
    <Link
      href="/gio-hang"
      aria-label={count ? "Giỏ hàng, " + count + " sản phẩm" : "Giỏ hàng"}
      className="group relative inline-flex min-h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg px-2 text-xs font-semibold text-[var(--chrome-copy)] transition-colors hover:bg-[var(--chrome-soft)] hover:text-[var(--chrome-accent)] focus-visible:outline-[var(--chrome-accent)] sm:gap-2 sm:px-3 sm:text-sm"
    >
      <ShoppingCart
        size={19}
        strokeWidth={1.8}
        className="transition-transform duration-200 group-hover:-translate-y-0.5"
        aria-hidden="true"
      />
      <span className="hidden sm:inline">Giỏ hàng</span>
      {hydrated && count > 0 && (
        <span
          key={count}
          className="animate-pop-in absolute -right-0.5 top-0.5 min-w-5 rounded-full bg-[var(--chrome-accent)] px-1.5 text-center text-[11px] font-bold leading-5 text-[var(--chrome-on-accent)] shadow-sm sm:static"
        >
          {count > 99 ? "99+" : count}
        </span>
      )}
    </Link>
  );
}
