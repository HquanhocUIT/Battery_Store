"use client";

import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import type { CartLine } from "@/store/cartStore";
import { useCartStore } from "@/hooks/useCart";
import { formatVnd } from "@/lib/formatVnd";
import { getPublicProductImageUrl } from "@/lib/productImage";

export function CartItem({ line }: { line: CartLine }) {
  const { product, quantity } = line;
  const setQuantity = useCartStore((state) => state.setQuantity);
  const remove = useCartStore((state) => state.remove);
  const imageUrl = product.images[0] ? getPublicProductImageUrl(product.images[0]) : null;

  return (
    <article className="flex flex-wrap items-center gap-4 rounded-2xl border border-[var(--line)] bg-white p-4 sm:flex-nowrap">
      <Link href={`/san-pham/${product.slug}`} className="grid size-20 shrink-0 place-items-center overflow-hidden rounded-xl bg-[var(--rose-soft)] text-[var(--forest)]" aria-label={`Xem ${product.name}`}>
        {imageUrl ? <img src={imageUrl} alt="" className="h-full w-full object-contain p-2" /> : <ShoppingBag size={26} aria-hidden="true" />}
      </Link>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">{product.brand} · {product.sku}</p>
        <Link href={`/san-pham/${product.slug}`} className="mt-1 block font-semibold leading-5 hover:text-[var(--forest)]">{product.name}</Link>
        <p className="mt-1 text-sm font-bold text-[var(--forest)]">{product.retail_price ? formatVnd(product.retail_price) : "Liên hệ báo giá"}</p>
      </div>
      <div className="flex items-center gap-1 rounded-full border border-[var(--line)] p-1" aria-label={`Số lượng ${product.name}`}>
        <button type="button" onClick={() => setQuantity(product.id, quantity - 1)} disabled={quantity <= 1} aria-label={`Giảm số lượng ${product.name}`} className="grid size-10 place-items-center rounded-full hover:bg-[var(--canvas)] disabled:opacity-40"><Minus size={15} aria-hidden="true" /></button>
        <span className="w-6 text-center font-mono text-sm font-semibold" aria-live="polite">{quantity}</span>
        <button type="button" onClick={() => setQuantity(product.id, quantity + 1)} disabled={quantity >= 99} aria-label={`Tăng số lượng ${product.name}`} className="grid size-10 place-items-center rounded-full hover:bg-[var(--canvas)] disabled:opacity-40"><Plus size={15} aria-hidden="true" /></button>
      </div>
      <span className="w-28 text-right font-mono text-sm font-bold text-[var(--ink)]">{product.retail_price > 0 ? formatVnd(product.retail_price * quantity) : "Chưa có giá"}</span>
      <button type="button" onClick={() => remove(product.id)} aria-label={`Xóa ${product.name} khỏi giỏ`} className="grid size-10 place-items-center rounded-full text-[var(--muted)] hover:bg-red-50 hover:text-red-700"><Trash2 size={17} aria-hidden="true" /></button>
    </article>
  );
}
