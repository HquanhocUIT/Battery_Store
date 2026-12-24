import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BatteryCharging } from "lucide-react";
import type { Product } from "@/types/product";
import { getPublicProductImageUrl } from "@/lib/productImage";
import { AddToCartButton } from "@/components/product/add-to-cart-button";
import { ProductPrice } from "@/components/product/product-price";
import { storefrontConfig } from "@/lib/storefront-config";

export function ProductCard({ product }: { product: Product }) {
  const imageUrl = product.images[0] ? getPublicProductImageUrl(product.images[0]) : null;
  const href = "/san-pham/" + product.slug;

  return (
    <article
      data-catalog-product
      data-product-brand={product.brand}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--surface)] transition duration-300 ease-out hover:-translate-y-0.5 hover:border-[var(--brand-secondary)] hover:shadow-[0_14px_30px_-14px_rgba(44,34,34,0.12)]"
    >
      <Link
        href={href}
        className="relative flex aspect-[4/3] items-center justify-center overflow-hidden border-b border-[var(--line)] bg-[#f4eee9] focus-visible:outline-[var(--forest)]"
        aria-label={"Xem " + product.name}
      >
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={product.name}
            fill
            sizes="(max-width: 639px) 92vw, (max-width: 1023px) 46vw, (max-width: 1279px) 30vw, 280px"
            unoptimized={!imageUrl.startsWith("/")}
            className="object-contain p-5 mix-blend-multiply transition-transform duration-500 ease-out group-hover:scale-105"
          />
        ) : (
          <BatteryCharging
            size={60}
            strokeWidth={1.2}
            className="text-[var(--muted)]/45 transition-transform duration-500 group-hover:scale-105"
            aria-hidden="true"
          />
        )}
        {product.retail_price > 0 && (
          <span
            className={
              "absolute left-3 top-3 rounded-md px-2 py-0.5 text-[11px] font-medium " +
              (product.in_stock
                ? "bg-white/90 text-[var(--ink)]"
                : "bg-white/75 text-[var(--muted)]")
            }
          >
            {product.in_stock ? "Sẵn hàng" : "Tạm hết"}
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2 text-[11px]">
          <span className="font-bold uppercase tracking-[0.14em] text-[var(--forest)]">
            {product.brand}
          </span>
          {product.warranty_months > 0 && (
            <span className="font-medium text-[var(--muted)]">
              BH {product.warranty_months} tháng
            </span>
          )}
        </div>

        <Link href={href} className="mt-2 rounded-sm focus-visible:outline-[var(--forest)]">
          <h2 className="line-clamp-2 min-h-[2.75rem] text-base font-bold leading-snug text-[var(--ink)] transition-colors group-hover:text-[var(--forest)]">
            {product.name}
          </h2>
        </Link>

        <p className="mt-2.5 text-xs text-[var(--muted)]">
          <span className="font-mono font-medium text-[var(--ink)]">{product.voltage}V</span>
          <span aria-hidden="true" className="mx-1.5 text-[var(--line)]">|</span>
          <span className="font-mono font-medium text-[var(--ink)]">{product.capacity_ah}Ah</span>
          {product.battery_type_name && (
            <>
              <span aria-hidden="true" className="mx-1.5 text-[var(--line)]">|</span>
              <span>{product.battery_type_name}</span>
            </>
          )}
        </p>

        <div className="mt-auto space-y-3.5 pt-5">
          <ProductPrice retailPrice={product.retail_price} compareAtPrice={product.compare_at_price} />
          {!storefrontConfig.onlineOrderingEnabled || product.retail_price <= 0 ? (
            <Link
              href={href}
              className="flex min-h-10 items-center justify-between rounded-lg border border-[var(--line)] bg-[var(--canvas)] px-3.5 text-sm font-semibold text-[var(--ink)] transition hover:border-[var(--ink)] hover:bg-white focus-visible:outline-[var(--forest)]"
            >
              Xem chi tiết <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          ) : (
            <AddToCartButton product={product} />
          )}
        </div>
      </div>
    </article>
  );
}
