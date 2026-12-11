import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BatteryCharging } from "lucide-react";
import type { Product } from "@/types/product";
import { getPublicProductImageUrl } from "@/lib/productImage";
import { ProductPrice } from "@/components/product/product-price";

export function FeaturedProductCard({ product, index }: { product: Product; index: number }) {
  const image = product.images[0] ? getPublicProductImageUrl(product.images[0]) : null;
  const href = "/san-pham/" + product.slug;

  return (
    <article
      data-reveal="rise"
      data-reveal-delay={index * 110}
      data-featured-brand={product.brand}
      className="featured-product group flex h-full flex-col"
    >
      <Link href={href} className="featured-product-media" aria-label={"Xem " + product.name}>
        <div className="featured-product-plane" aria-hidden="true">
          <div className="flex w-full items-center justify-between px-5 pt-5 text-xs font-semibold tracking-wide">
            <span className="rounded-full bg-white/80 px-2.5 py-1 text-[11px] font-bold text-[var(--home-ink)] shadow-2xs">
              {product.brand}
            </span>
            <span className="font-mono text-[var(--home-muted)]">0{index + 1}</span>
          </div>
          <span className="featured-product-word">{product.brand}</span>
          <span className="featured-product-shade" />
        </div>
        <span className="featured-product-shadow" aria-hidden="true" />
        {image && (
          <div className="featured-product-reflection" aria-hidden="true">
            <Image
              src={image}
              alt=""
              fill
              sizes="(max-width: 767px) 92vw, 33vw"
              unoptimized={!image.startsWith("/")}
              className="object-contain"
            />
          </div>
        )}
        <div className="featured-product-image">
          {image ? (
            <Image
              src={image}
              alt={product.name}
              fill
              sizes="(max-width: 767px) 92vw, 33vw"
              unoptimized={!image.startsWith("/")}
              className="object-contain"
            />
          ) : (
            <BatteryCharging size={100} strokeWidth={1} aria-hidden="true" />
          )}
        </div>
        <span className="featured-product-open">
          <ArrowUpRight size={20} aria-hidden="true" />
        </span>
      </Link>

      <div className="flex flex-1 flex-col px-1 pb-2 pt-6">
        <p className="text-[11px] font-bold uppercase tracking-[.18em] text-[var(--forest)]">
          {product.brand} · {product.battery_type_name || "Ắc quy"}
        </p>
        <Link href={href} className="mt-2.5">
          <h3 className="min-h-[2.75em] text-xl font-extrabold leading-snug tracking-tight transition-colors group-hover:text-[var(--forest)] lg:text-2xl">
            {product.name}
          </h3>
        </Link>
        <dl className="mt-4 grid grid-cols-3 gap-2 rounded-xl border border-[var(--home-line)] bg-[var(--home-surface)] p-3 text-sm">
          <div>
            <dt className="text-[11px] text-[var(--home-muted)]">Điện áp</dt>
            <dd className="mt-0.5 font-mono font-bold">{product.voltage}V</dd>
          </div>
          <div className="border-l border-[var(--home-line)] pl-2.5">
            <dt className="text-[11px] text-[var(--home-muted)]">Dung lượng</dt>
            <dd className="mt-0.5 font-mono font-bold">{product.capacity_ah}Ah</dd>
          </div>
          <div className="border-l border-[var(--home-line)] pl-2.5">
            <dt className="text-[11px] text-[var(--home-muted)]">Bảo hành</dt>
            <dd className="mt-0.5 font-mono font-bold">
              {product.warranty_months > 0 ? `${product.warranty_months}T` : "Theo hãng"}
            </dd>
          </div>
        </dl>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
          <ProductPrice retailPrice={product.retail_price} compareAtPrice={product.compare_at_price} />
          <Link
            href={href}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-[var(--home-line)] bg-[var(--home-surface)] px-4 text-xs font-bold text-[var(--home-ink)] transition hover:border-[var(--forest)] hover:bg-[var(--brand-soft)] hover:text-[var(--forest)]"
          >
            Chi tiết
            <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
