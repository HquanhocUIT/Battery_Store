"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, MessageCircle, ShoppingBag } from "lucide-react";
import type { Product } from "@/types/product";
import { useCartStore } from "@/hooks/useCart";
import { useCartHydrated } from "@/components/cart/cart-hydrator";
import { storefrontConfig } from "@/lib/storefront-config";

export function AddToCartButton({ product }: { product: Product }) {
  const add = useCartStore((state) => state.add);
  const hydrated = useCartHydrated();
  const [added, setAdded] = useState(false);

  function handleAdd() {
    add(product);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1600);
  }

  if (!storefrontConfig.onlineOrderingEnabled) {
    return (
      <Link
        href="/lien-he"
        className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-[var(--forest)] px-4 text-sm font-semibold text-white transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--forest)]"
      >
        <MessageCircle size={16} aria-hidden="true" />
        Liên hệ tư vấn
      </Link>
    );
  }

  const disabled = !hydrated || !product.in_stock || product.retail_price <= 0;

  return (
    <button
      type="button"
      onClick={handleAdd}
      disabled={disabled}
      className={
        "inline-flex min-h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-lg px-4 text-sm font-semibold text-white transition duration-200 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--forest)] disabled:cursor-not-allowed disabled:bg-stone-300 disabled:text-stone-600 " +
        (added
          ? "bg-[var(--forest)]"
          : "bg-[var(--ink)] hover:bg-[var(--forest)]")
      }
      aria-live="polite"
    >
      {added ? (
        <Check size={16} className="animate-pop-in" aria-hidden="true" />
      ) : (
        <ShoppingBag size={16} aria-hidden="true" />
      )}
      {!hydrated
        ? "Đang tải giỏ hàng"
        : !product.in_stock
          ? "Tạm hết hàng"
          : product.retail_price <= 0
            ? "Liên hệ báo giá"
            : added
              ? "Đã thêm vào giỏ"
              : "Thêm vào giỏ"}
    </button>
  );
}
