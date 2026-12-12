"use client";

import { useMemo } from "react";
import Link from "next/link";
import { ArrowRight, ChevronRight, RotateCcw, Search } from "lucide-react";
import type { Product } from "@/types/product";
import { useCatalogFilters } from "@/hooks/useCatalogFilters";
import { ProductFilter } from "@/components/product/product-filter";
import { ProductToolbar } from "@/components/product/product-toolbar";
import { ProductCard } from "@/components/product/product-card";

function brandAnchorId(brand: string) {
  return (
    "hang-" +
    brand
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
  );
}

export function ProductCatalog({ products }: { products: readonly Product[] }) {
  const {
    filters,
    brands,
    results,
    hasActiveFilters,
    toggleBrand,
    clearBrands,
    setMultiSelect,
    setQuery,
    setSort,
    clearFilters,
  } = useCatalogFilters(products);

  const brandCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const product of products) {
      const name = product.brand || "Khác";
      counts.set(name, (counts.get(name) ?? 0) + 1);
    }
    return counts;
  }, [products]);

  const brandGroups = useMemo(() => {
    const grouped = new Map<string, Product[]>();
    for (const product of results) {
      const brandName = product.brand || "Khác";
      const list = grouped.get(brandName);
      if (list) list.push(product);
      else grouped.set(brandName, [product]);
    }

    const orderedBrands = [
      ...brands.filter((brand) => grouped.has(brand)),
      ...[...grouped.keys()].filter((brand) => !brands.includes(brand)),
    ];

    return orderedBrands.map((brand) => ({
      brand,
      anchorId: brandAnchorId(brand),
      items: grouped.get(brand) ?? [],
    }));
  }, [brands, results]);

  const showMultipleSections = brandGroups.length > 1;

  return (
    <>
      <nav aria-label="Đường dẫn" className="flex items-center gap-2 text-xs text-[var(--muted)]">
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

      <header className="mt-4 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex items-baseline gap-3">
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Danh mục ắc quy
          </h1>
          <span
            role="status"
            aria-live="polite"
            aria-atomic="true"
            className="rounded-full bg-[var(--brand-secondary-soft)] px-2.5 py-0.5 font-mono text-xs font-bold tabular-nums text-[var(--ink)]"
          >
            {results.length.toLocaleString("vi-VN")}
          </span>
        </div>

        <ProductToolbar
          query={filters.query}
          sort={filters.sort}
          onQueryChange={setQuery}
          onSortChange={setSort}
        />
      </header>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)]">
        <ProductFilter
          brands={brands}
          brandCounts={brandCounts}
          totalCount={products.length}
          selectedBrands={filters.brands}
          multiSelect={filters.multiSelect}
          onToggleBrand={toggleBrand}
          onClearBrands={clearBrands}
          onMultiSelectChange={setMultiSelect}
        />
        {hasActiveFilters && (
          <button
            type="button"
            onClick={clearFilters}
            className="mb-2 inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[var(--forest)] transition hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--forest)]"
          >
            <RotateCcw size={13} aria-hidden="true" />
            Đặt lại
          </button>
        )}
      </div>

      <div id="catalog-results" className="mt-8 scroll-mt-36" aria-label="Kết quả sản phẩm">
        {results.length ? (
          <div className="space-y-9">
            {brandGroups.map(({ brand, anchorId, items }, sectionIndex) => {
              const isWarmTint = sectionIndex % 2 === 1;
              const isSingleSelectedBrand =
                filters.brands.length === 1 && filters.brands[0] === brand;

              return (
                <section
                  key={brand}
                  id={anchorId}
                  aria-labelledby={`${anchorId}-title`}
                  className={
                    "scroll-mt-28 rounded-2xl border border-[var(--line)] p-5 sm:p-7 " +
                    (isWarmTint ? "bg-[#f3ece6]/70" : "bg-[var(--surface)]")
                  }
                >
                  <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] pb-4">
                    <div className="flex items-center gap-3.5">
                      <span
                        className="h-7 w-1 rounded-full bg-[var(--forest)]"
                        aria-hidden="true"
                      />
                      <div className="flex items-baseline gap-2.5">
                        <h2
                          id={`${anchorId}-title`}
                          className="text-xl font-extrabold tracking-tight text-[var(--ink)] sm:text-2xl"
                        >
                          Ắc quy {brand}
                        </h2>
                        <span className="font-mono text-xs font-semibold text-[var(--muted)]">
                          {items.length} mẫu
                        </span>
                      </div>
                    </div>

                    {showMultipleSections ? (
                      <button
                        type="button"
                        onClick={() => toggleBrand(brand)}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--line)] bg-[var(--canvas)] px-3 py-1.5 text-xs font-semibold text-[var(--ink)] transition hover:border-[var(--forest)] hover:text-[var(--forest)]"
                      >
                        Xem riêng {brand}
                        <ArrowRight size={13} aria-hidden="true" />
                      </button>
                    ) : (
                      isSingleSelectedBrand && (
                        <button
                          type="button"
                          onClick={clearBrands}
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--line)] bg-[var(--canvas)] px-3 py-1.5 text-xs font-semibold text-[var(--forest)] transition hover:border-[var(--forest)] hover:bg-[var(--rose-soft)]"
                        >
                          Xem tất cả các hãng
                        </button>
                      )
                    )}
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {items.map((product, index) => (
                      <div
                        key={product.id}
                        className="animate-fade-up"
                        style={{ animationDelay: `${Math.min(index, 7) * 35}ms` }}
                      >
                        <ProductCard product={product} />
                      </div>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        ) : (
          <div className="animate-fade-up rounded-2xl border border-dashed border-[var(--line)] bg-[var(--surface)] px-5 py-16 text-center">
            <Search
              size={26}
              strokeWidth={1.5}
              className="mx-auto mb-3 text-[var(--muted)]"
              aria-hidden="true"
            />
            <h2 className="text-lg font-bold text-[var(--ink)]">
              {products.length ? "Không tìm thấy sản phẩm phù hợp" : "Danh mục đang được cập nhật"}
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[var(--muted)]">
              {products.length
                ? "Thử mã bình ngắn hơn hoặc bỏ bớt thương hiệu đang chọn."
                : "Vui lòng quay lại sau hoặc liên hệ cửa hàng để được tư vấn."}
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="mt-5 inline-flex min-h-10 cursor-pointer items-center justify-center rounded-lg border border-[var(--ink)] bg-[var(--ink)] px-4 text-xs font-semibold text-white transition hover:border-[var(--forest)] hover:bg-[var(--forest)]"
              >
                Xem tất cả sản phẩm
              </button>
            )}
          </div>
        )}
      </div>
    </>
  );
}
