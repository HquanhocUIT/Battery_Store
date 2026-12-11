"use client";

interface ProductFilterProps {
  brands: readonly string[];
  selectedBrands: readonly string[];
  multiSelect: boolean;
  onToggleBrand: (brand: string) => void;
  onClearBrands: () => void;
  onMultiSelectChange: (enabled: boolean) => void;
}

export function ProductFilter({
  brands,
  selectedBrands,
  multiSelect,
  onToggleBrand,
  onClearBrands,
  onMultiSelectChange,
}: ProductFilterProps) {
  const options = [...new Set([...brands, ...selectedBrands])];

  function chipClass(active: boolean) {
    return (
      "inline-flex min-h-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border px-3.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--forest)] focus-visible:ring-offset-2 " +
      (active
        ? "border-[var(--ink)] bg-[var(--ink)] text-white"
        : "border-[var(--line)] bg-[var(--canvas)] text-[var(--ink)] hover:border-[var(--ink)]/40 hover:bg-white")
    );
  }

  return (
    <div className="border-b border-[var(--line)] p-4 sm:px-5">
      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--muted)]">
          Thương hiệu
        </h2>
        <label className="inline-flex min-h-8 cursor-pointer items-center gap-2 text-xs font-medium text-[var(--muted)] transition hover:text-[var(--ink)]">
          <input
            type="checkbox"
            checked={multiSelect}
            onChange={(event) => onMultiSelectChange(event.target.checked)}
            className="size-3.5 cursor-pointer rounded border-[var(--line)] accent-[var(--ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--forest)]"
          />
          Chọn nhiều hãng
        </label>
      </div>
      <div
        role="group"
        aria-label="Lọc theo thương hiệu"
        className="-mx-1 flex gap-2 overflow-x-auto px-1 py-0.5 sm:flex-wrap"
      >
        <button
          type="button"
          aria-pressed={selectedBrands.length === 0}
          onClick={onClearBrands}
          className={chipClass(selectedBrands.length === 0)}
        >
          Tất cả
        </button>
        {options.map((brand) => {
          const active = selectedBrands.includes(brand);
          return (
            <button
              key={brand}
              type="button"
              aria-pressed={active}
              onClick={() => onToggleBrand(brand)}
              className={chipClass(active)}
            >
              {brand}
            </button>
          );
        })}
      </div>
    </div>
  );
}
