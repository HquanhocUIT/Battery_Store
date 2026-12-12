"use client";

interface ProductFilterProps {
  brands: readonly string[];
  brandCounts: ReadonlyMap<string, number>;
  totalCount: number;
  selectedBrands: readonly string[];
  multiSelect: boolean;
  onToggleBrand: (brand: string) => void;
  onClearBrands: () => void;
  onMultiSelectChange: (enabled: boolean) => void;
}

export function ProductFilter({
  brands,
  brandCounts,
  totalCount,
  selectedBrands,
  multiSelect,
  onToggleBrand,
  onClearBrands,
  onMultiSelectChange,
}: ProductFilterProps) {
  const options = [...new Set([...brands, ...selectedBrands])];

  function tabClass(active: boolean) {
    return (
      "relative inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-2 border-b-2 px-1.5 pb-2.5 pt-1 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--forest)] " +
      (active
        ? "border-[var(--forest)] font-bold text-[var(--ink)]"
        : "border-transparent font-medium text-[var(--muted)] hover:border-[var(--brand-secondary)] hover:text-[var(--ink)]")
    );
  }

  return (
    <div className="flex flex-1 flex-wrap items-center justify-between gap-x-6 gap-y-2">
      <div
        role="group"
        aria-label="Lọc theo thương hiệu"
        className="-mb-px flex items-center gap-5 overflow-x-auto sm:flex-wrap sm:gap-6"
      >
        <button
          type="button"
          aria-pressed={selectedBrands.length === 0}
          onClick={onClearBrands}
          className={tabClass(selectedBrands.length === 0)}
        >
          <span>Tất cả</span>
          <span className="font-mono text-xs text-[var(--muted)]">{totalCount}</span>
        </button>

        {options.map((brand) => {
          const active = selectedBrands.includes(brand);
          const count = brandCounts.get(brand) ?? 0;
          return (
            <button
              key={brand}
              type="button"
              aria-pressed={active}
              onClick={() => onToggleBrand(brand)}
              className={tabClass(active)}
            >
              <span>{brand}</span>
              <span className="font-mono text-xs text-[var(--muted)]">{count}</span>
            </button>
          );
        })}
      </div>

      <label className="inline-flex min-h-9 cursor-pointer items-center gap-2 pb-1 text-xs font-medium text-[var(--muted)] transition hover:text-[var(--ink)]">
        <input
          type="checkbox"
          checked={multiSelect}
          onChange={(event) => onMultiSelectChange(event.target.checked)}
          className="size-3.5 cursor-pointer rounded border-[var(--line)] accent-[var(--forest)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--forest)]"
        />
        Chọn nhiều hãng
      </label>
    </div>
  );
}
