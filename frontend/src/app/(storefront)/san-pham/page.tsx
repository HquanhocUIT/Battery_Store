import Link from "next/link";
import { Suspense } from "react";
import type { Metadata } from "next";
import { ChevronRight } from "lucide-react";
import { getProducts } from "@/server/repositories/productRepository";
import { ProductCatalog } from "@/components/product/product-catalog";

export const metadata: Metadata = {
  title: "Danh sách ắc quy",
  description:
    "Tìm ắc quy theo thương hiệu, tên bình hoặc mã bình. So sánh thông số và lựa chọn sản phẩm phù hợp cho xe.",
};

export default async function ProductsPage() {
  const { products, error } = await getProducts();

  return (
    <div className="min-h-screen bg-[var(--canvas)] text-[var(--ink)]">
      <div className="page-wrap pb-14 pt-7 sm:pb-20 sm:pt-10">
        <nav
          aria-label="Đường dẫn"
          className="flex items-center gap-2 text-xs text-[var(--muted)]"
        >
          <Link
            href="/"
            className="rounded-sm transition hover:text-[var(--ink)] focus-visible:outline-[var(--forest)]"
          >
            Trang chủ
          </Link>
          <ChevronRight size={13} aria-hidden="true" />
          <span aria-current="page" className="font-medium text-[var(--ink)]">
            Sản phẩm
          </span>
        </nav>

        <header className="mt-5 border-b border-[var(--line)] pb-5">
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Danh mục ắc quy
          </h1>
        </header>

        <div className="mt-6">
          {error ? (
            <div
              role="status"
              className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-7 text-sm leading-6 text-[var(--muted)]"
            >
              Hiện chưa tải được danh mục. Vui lòng thử lại hoặc gọi{" "}
              <a
                href="tel:0914973978"
                className="font-semibold text-[var(--forest)] underline underline-offset-4"
              >
                0914 973 978
              </a>{" "}
              để được hỗ trợ.
            </div>
          ) : (
            <Suspense
              fallback={
                <div
                  role="status"
                  className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                >
                  {Array.from({ length: 8 }, (_, idx) => (
                    <div
                      key={idx}
                      className="overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--surface)]"
                    >
                      <div className="skeleton-shimmer aspect-[4/3]" />
                      <div className="space-y-3 p-5">
                        <div className="skeleton-shimmer h-3 w-1/3 rounded" />
                        <div className="skeleton-shimmer h-5 w-4/5 rounded" />
                        <div className="skeleton-shimmer h-4 w-1/2 rounded" />
                      </div>
                    </div>
                  ))}
                </div>
              }
            >
              <ProductCatalog products={products} />
            </Suspense>
          )}
        </div>
      </div>
    </div>
  );
}
