"use client";

import { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { filterCatalogProducts, getCatalogBrands, readCatalogFilters, writeCatalogFilters, type CatalogFilters, type CatalogSort } from "@/lib/catalog-filters";
import type { Product } from "@/types/product";

export function useCatalogFilters(products: readonly Product[]) {
  const searchParams = useSearchParams();
  const filters = useMemo(() => readCatalogFilters(searchParams), [searchParams]);
  const brands = useMemo(() => getCatalogBrands(products), [products]);
  const results = useMemo(() => filterCatalogProducts(products, filters), [products, filters]);
  const hasActiveFilters = filters.brands.length > 0 || filters.query.trim().length > 0 || filters.sort !== "newest";

  function update(patch: Partial<CatalogFilters>, history: "push" | "replace" = "push") {
    // Read the latest URL so consecutive edits never overwrite another filter.
    const currentParams = new URLSearchParams(window.location.search);
    const next = writeCatalogFilters(currentParams, { ...readCatalogFilters(currentParams), ...patch });
    const queryString = next.toString();
    const url = window.location.pathname + (queryString ? "?" + queryString : "") + window.location.hash;
    if (url === window.location.pathname + window.location.search + window.location.hash) return;
    if (history === "replace") window.history.replaceState(null, "", url);
    else window.history.pushState(null, "", url);
  }

  function toggleBrand(brand: string) {
    const current = readCatalogFilters(new URLSearchParams(window.location.search));
    const selected = current.brands.includes(brand);
    update({ brands: current.multiSelect ? (selected ? current.brands.filter((item) => item !== brand) : [...current.brands, brand]) : (selected ? [] : [brand]) });
  }

  function setMultiSelect(multiSelect: boolean) {
    const current = readCatalogFilters(new URLSearchParams(window.location.search));
    update({ multiSelect, brands: multiSelect ? current.brands : current.brands.slice(0, 1) });
  }

  return {
    filters,
    brands,
    results,
    hasActiveFilters,
    toggleBrand,
    clearBrands: () => update({ brands: [] }),
    setMultiSelect,
    setQuery: (query: string) => update({ query }, "replace"),
    setSort: (sort: CatalogSort) => update({ sort }),
    clearFilters: () => update({ brands: [], query: "", sort: "newest" }),
  };
}
