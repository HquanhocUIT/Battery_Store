"use client";

import { useRef } from "react";
import { ChevronDown, Search, X } from "lucide-react";
import { catalogSortOptions, isCatalogSort, type CatalogSort } from "@/lib/catalog-filters";
import { storefrontConfig } from "@/lib/storefront-config";

interface ProductToolbarProps {
  query: string;
  sort: CatalogSort;
  onQueryChange: (query: string) => void;
  onSortChange: (sort: CatalogSort) => void;
}

export function ProductToolbar({
  query,
  sort,
  onQueryChange,
  onSortChange,
}: ProductToolbarProps) {
  const searchInput = useRef<HTMLInputElement>(null);

  return (
    <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
      <div className="relative w-full sm:w-72">
        <label htmlFor="catalog-search" className="sr-only">
          Tìm tên hoặc mã bình
        </label>
        <Search
          size={16}
          className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--muted)]"
          aria-hidden="true"
        />
        <input
          ref={searchInput}
          id="catalog-search"
          type="search"
          name="q"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="Tìm mã bình (VD: 55D23L, Q85)…"
          autoComplete="off"
          spellCheck={false}
          aria-controls="catalog-results"
          className="h-10 w-full rounded-full border border-[var(--line)] bg-[var(--surface)] pl-10 pr-9 text-sm text-[var(--ink)] shadow-[var(--shadow-sm)] transition placeholder:text-[var(--muted)]/80 focus:border-[var(--ink)] focus:outline-none [&::-webkit-search-cancel-button]:appearance-none"
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              onQueryChange("");
              searchInput.current?.focus();
            }}
            aria-label="Xóa từ khóa tìm kiếm"
            className="absolute right-0.5 top-0 grid size-10 cursor-pointer place-items-center rounded-full text-[var(--muted)] transition hover:text-[var(--ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--forest)]"
          >
            <X size={15} aria-hidden="true" />
          </button>
        )}
      </div>

      <div className="relative w-full sm:w-44">
        <label htmlFor="catalog-sort" className="sr-only">
          Sắp xếp
        </label>
        <select
          id="catalog-sort"
          value={sort}
          onChange={(event) => {
            if (isCatalogSort(event.target.value)) onSortChange(event.target.value);
          }}
          aria-controls="catalog-results"
          className="h-10 w-full cursor-pointer appearance-none rounded-full border border-[var(--line)] bg-[var(--surface)] pl-4 pr-9 text-sm font-medium text-[var(--ink)] shadow-[var(--shadow-sm)] transition focus:border-[var(--ink)] focus:outline-none"
        >
          {catalogSortOptions.filter((option) => storefrontConfig.showPrices || option.value === "newest").map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          size={15}
          className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[var(--muted)]"
          aria-hidden="true"
        />
      </div>
    </div>
  );
}
