import Link from "next/link";
import { notFound } from "next/navigation";
import {
  BatteryCharging,
  CheckCircle2,
  ChevronRight,
  MessageCircle,
  Phone,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { AddToCartButton } from "@/components/product/add-to-cart-button";
import { ProductGallery } from "@/components/product/product-gallery";
import { getProductBySlug } from "@/server/repositories/productRepository";
import { ProductPrice } from "@/components/product/product-price";
import { storefrontConfig } from "@/lib/storefront-config";

type ProductDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: ProductDetailPageProps) {
  const { slug } = await params;
  const { product } = await getProductBySlug(slug);
  return {
    title: product?.name ?? "Sản phẩm",
    description: product?.description ?? "Thông số và thông tin bảo hành sản phẩm ắc quy.",
  };
}

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const { slug } = await params;
  const { product } = await getProductBySlug(slug);
  if (!product) notFound();

  return (
    <div className="page-wrap py-7 sm:py-11">
      <nav aria-label="Đường dẫn" className="flex flex-wrap items-center gap-2 text-xs text-[var(--muted)]">
        <Link href="/" className="transition hover:text-[var(--forest)]">
          Trang chủ
        </Link>
        <ChevronRight size={13} aria-hidden="true" />
        <Link href="/san-pham" className="transition hover:text-[var(--forest)]">
          Sản phẩm
        </Link>
        <ChevronRight size={13} aria-hidden="true" />
        <span aria-current="page" className="font-semibold text-[var(--ink)]">
          {product.name}
        </span>
      </nav>

      <div className="mt-6 grid items-start gap-8 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14">
        <div className="animate-fade-up lg:sticky lg:top-24">
          <ProductGallery
            name={product.name}
            sku={product.sku}
            capacityAh={product.capacity_ah}
            images={product.images}
          />
        </div>

        <div className="animate-fade-up flex flex-col justify-center" style={{ animationDelay: "80ms" }}>
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full bg-[var(--rose-soft)] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--forest)]">
              {product.brand}
            </span>
            {product.retail_price > 0 && (
              <span
                className={
                  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold " +
                  (product.in_stock
                    ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                    : "border-[var(--line)] bg-white text-[var(--muted)]")
                }
              >
                {product.in_stock && <span className="size-1.5 rounded-full bg-emerald-500" aria-hidden="true" />}
                {product.in_stock ? "Còn hàng" : "Tạm hết hàng"}
              </span>
            )}
          </div>

          <h1 className="mt-3.5 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
            {product.name}
          </h1>
          <p className="mt-2.5 text-sm leading-6 text-[var(--muted)]">
            Mã sản phẩm:{" "}
            <span className="rounded-md bg-[var(--brand-secondary-soft)] px-2 py-0.5 font-mono font-bold text-[var(--ink)]">
              {product.sku}
            </span>
          </p>

          <div className="mt-6 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 shadow-[var(--shadow-sm)]">
            <ProductPrice
              retailPrice={product.retail_price}
              compareAtPrice={product.compare_at_price}
              large
            />
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {[
              { label: "Điện áp", value: product.voltage + " V", icon: Zap },
              { label: "Dung lượng", value: product.capacity_ah + " Ah", icon: BatteryCharging },
              {
                label: "Dòng khởi động CCA",
                value: product.cca ? product.cca + " A" : "Chưa có dữ liệu",
                icon: Zap,
              },
              {
                label: "Bảo hành",
                value: product.warranty_months > 0 ? product.warranty_months + " tháng" : "Liên hệ cửa hàng",
                icon: ShieldCheck,
              },
              {
                label: "Loại bình",
                value: product.battery_type_name ?? "Chưa phân loại",
                icon: BatteryCharging,
              },
              ...(product.tested_at
                ? [
                    {
                      label: "Kiểm tra gần nhất",
                      value: new Intl.DateTimeFormat("vi-VN", {
                        day: "2-digit",
                        month: "2-digit",
                        year: "numeric",
                      }).format(new Date(product.tested_at)),
                      icon: CheckCircle2,
                    },
                  ]
                : []),
            ].map(({ label, value, icon: Icon }) => (
              <div
                key={label}
                className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 transition duration-200 hover:-translate-y-0.5 hover:border-[var(--forest)]/40 hover:shadow-sm"
              >
                <span className="flex items-center gap-2 text-xs font-medium text-[var(--muted)]">
                  <Icon size={15} className="text-[var(--forest)]" aria-hidden="true" />
                  {label}
                </span>
                <span className="mt-2 block text-sm font-bold text-[var(--ink)]">{value}</span>
              </div>
            ))}
          </div>

          {product.description && (
            <p className="mt-6 text-sm leading-7 text-[var(--muted)]">{product.description}</p>
          )}
          {product.condition_notes && (
            <p className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950">
              <strong>Ghi chú tình trạng:</strong> {product.condition_notes}
            </p>
          )}

          {product.compatible_vehicles.length > 0 && (
            <div className="mt-6">
              <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--muted)]">
                Dòng xe tương thích
              </h2>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {product.compatible_vehicles.map((vehicle) => (
                  <span
                    key={vehicle}
                    className="rounded-full bg-[var(--surface)] px-3.5 py-1.5 text-xs font-semibold text-[var(--ink)] ring-1 ring-[var(--line)]"
                  >
                    {vehicle}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="mt-7">
            <div className="flex flex-wrap items-center gap-3 sm:flex-nowrap">
              {storefrontConfig.onlineOrderingEnabled && (
                <div className="w-full sm:flex-1">
                  <AddToCartButton product={product} />
                </div>
              )}
              <a
                href="tel:0914973978"
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-5 text-sm font-bold text-[var(--ink)] transition hover:border-[var(--forest)] hover:bg-[var(--rose-soft)] hover:text-[var(--forest)] sm:w-auto"
              >
                <Phone size={15} aria-hidden="true" />
                Gọi tư vấn báo giá
              </a>
              <a
                href="https://zalo.me/0914973978"
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-5 text-sm font-bold text-[var(--ink)] transition hover:border-[var(--forest)] hover:bg-[var(--rose-soft)] hover:text-[var(--forest)] sm:w-auto"
              >
                <MessageCircle size={15} aria-hidden="true" />
                Zalo
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
