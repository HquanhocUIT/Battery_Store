"use client";

import { useMemo } from "react";
import { ArrowRight, Search } from "lucide-react";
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
      <section
        aria-label="Tìm kiếm và lọc sản phẩm"
        className="rounded-xl border border-[var(--line)] bg-[var(--surface)]"
      >
        <ProductFilter
          brands={brands}
          selectedBrands={filters.brands}
          multiSelect={filters.multiSelect}
          onToggleBrand={toggleBrand}
          onClearBrands={clearBrands}
          onMultiSelectChange={setMultiSelect}
        />
        <ProductToolbar
          query={filters.query}
          sort={filters.sort}
          resultCount={results.length}
          hasActiveFilters={hasActiveFilters}
          onQueryChange={setQuery}
          onSortChange={setSort}
          onClearFilters={clearFilters}
        />
      </section>

      <div id="catalog-results" className="mt-7 scroll-mt-36" aria-label="Kết quả sản phẩm">
        {results.length ? (
          <div className="space-y-8">
            {showMultipleSections && (
              <nav
                aria-label="Chuyển nhanh đến khối hãng"
                className="flex flex-wrap items-center gap-2 text-xs"
              >
                <span className="mr-1 font-semibold text-[var(--muted)]">Đi nhanh tới hãng:</span>
                {brandGroups.map(({ brand, anchorId, items }) => (
                  <a
                    key={brand}
                    href={`#${anchorId}`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--line)] bg-[var(--surface)] px-3 py-1.5 font-semibold text-[var(--ink)] transition hover:border-[var(--forest)] hover:text-[var(--forest)]"
                  >
                    <span>{brand}</span>
                    <span className="font-mono text-[11px] text-[var(--muted)]">
                      ({items.length})
                    </span>
                  </a>
                ))}
              </nav>
            )}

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
                      <div>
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
          <div className="animate-fade-up rounded-xl border border-dashed border-[var(--line)] bg-[var(--surface)] px-5 py-16 text-center">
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
