"use client";

import { useRef } from "react";
import { ChevronDown, Search, X } from "lucide-react";
import { catalogSortOptions, isCatalogSort, type CatalogSort } from "@/lib/catalog-filters";

interface ProductToolbarProps {
  query: string;
  sort: CatalogSort;
  resultCount: number;
  hasActiveFilters: boolean;
  onQueryChange: (query: string) => void;
  onSortChange: (sort: CatalogSort) => void;
  onClearFilters: () => void;
}

export function ProductToolbar({
  query,
  sort,
  resultCount,
  hasActiveFilters,
  onQueryChange,
  onSortChange,
  onClearFilters,
}: ProductToolbarProps) {
  const searchInput = useRef<HTMLInputElement>(null);

  return (
    <div className="space-y-3 p-4 sm:px-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-md">
          <label htmlFor="catalog-search" className="sr-only">
            Tìm tên hoặc mã bình
          </label>
          <Search
            size={17}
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
            placeholder="Tìm theo tên hoặc mã bình (VD: 55D23L, Q85, DIN80)…"
            autoComplete="off"
            spellCheck={false}
            aria-controls="catalog-results"
            className="h-10 w-full rounded-lg border border-[var(--line)] bg-[var(--canvas)] pl-10 pr-10 text-sm text-[var(--ink)] transition placeholder:text-[var(--muted)]/80 focus:border-[var(--ink)] focus:bg-white focus:outline-none [&::-webkit-search-cancel-button]:appearance-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                onQueryChange("");
                searchInput.current?.focus();
              }}
              aria-label="Xóa từ khóa tìm kiếm"
              className="absolute right-0 top-0 grid size-10 cursor-pointer place-items-center rounded-lg text-[var(--muted)] transition hover:text-[var(--ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--forest)]"
            >
              <X size={16} aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="flex items-center justify-between gap-4 sm:justify-end">
          <p role="status" aria-live="polite" aria-atomic="true" className="text-xs text-[var(--muted)]">
            <span className="font-mono font-semibold tabular-nums text-[var(--ink)]">
              {resultCount.toLocaleString("vi-VN")}
            </span>{" "}
            sản phẩm
          </p>

          <div className="relative w-44 sm:w-48">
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
              className="h-10 w-full cursor-pointer appearance-none rounded-lg border border-[var(--line)] bg-[var(--canvas)] pl-3 pr-9 text-sm text-[var(--ink)] transition focus:border-[var(--ink)] focus:bg-white focus:outline-none"
            >
              {catalogSortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <ChevronDown
              size={15}
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[var(--muted)]"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>

      {hasActiveFilters && (
        <div className="flex items-center justify-end border-t border-[var(--line)] pt-2.5">
          <button
            type="button"
            onClick={onClearFilters}
            className="cursor-pointer text-xs font-semibold text-[var(--forest)] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--forest)]"
          >
            Xóa bộ lọc đang chọn
          </button>
        </div>
      )}
    </div>
  );
}
