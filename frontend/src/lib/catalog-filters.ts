export const catalogSortOptions = [
  { value: "newest", label: "Mới cập nhật" },
  { value: "price-asc", label: "Giá thấp đến cao" },
  { value: "price-desc", label: "Giá cao đến thấp" },
] as const;

export type CatalogSort = (typeof catalogSortOptions)[number]["value"];

export interface CatalogFilters {
  brands: string[];
  query: string;
  sort: CatalogSort;
  multiSelect: boolean;
}

interface CatalogItem {
  name: string;
  sku: string;
  brand: string;
  retail_price: number;
  description?: string | null;
  battery_type_name?: string | null;
  compatible_vehicles?: readonly string[];
}

export function isCatalogSort(value: string): value is CatalogSort {
  return catalogSortOptions.some((option) => option.value === value);
}

export function normalizeCatalogText(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/đ/g, "d").replace(/[^a-z0-9]/g, "");
}

export function readCatalogFilters(params: Pick<URLSearchParams, "get" | "getAll">): CatalogFilters {
  const brands = [...new Set(params.getAll("hang").map((brand) => brand.trim()).filter(Boolean))];
  const sort = params.get("sapXep") || "newest";
  return {
    brands,
    query: params.get("q") || "",
    sort: isCatalogSort(sort) ? sort : "newest",
    multiSelect: params.get("multi") === "1" || brands.length > 1,
  };
}

export function writeCatalogFilters(params: URLSearchParams, filters: CatalogFilters) {
  const next = new URLSearchParams(params);
  for (const key of ["hang", "q", "sapXep", "multi"]) next.delete(key);
  filters.brands.forEach((brand) => next.append("hang", brand));
  if (filters.query) next.set("q", filters.query);
  if (filters.sort !== "newest") next.set("sapXep", filters.sort);
  if (filters.multiSelect) next.set("multi", "1");
  return next;
}

export function getCatalogBrands(products: readonly CatalogItem[]) {
  return [...new Set(products.map((product) => product.brand).filter(Boolean))].sort((a, b) => a.localeCompare(b, "vi"));
}

export function filterCatalogProducts<T extends CatalogItem>(products: readonly T[], filters: CatalogFilters): T[] {
  const selected = new Set(filters.brands);
  const terms = filters.query.trim().split(/\s+/).map(normalizeCatalogText).filter(Boolean);
  const filtered = products.filter((product) => {
    if (selected.size && !selected.has(product.brand)) return false;
    if (!terms.length) return true;
    const searchable = normalizeCatalogText([product.name, product.sku, product.brand, product.description, product.battery_type_name, ...(product.compatible_vehicles ?? [])].filter(Boolean).join(" "));
    return terms.every((term) => searchable.includes(term));
  });

  // Newest-first order is supplied by the product repository.
  if (filters.sort === "newest") return filtered;
  return filtered.sort((a, b) => {
    // Contact-only prices must never be presented as zero-priced bargains.
    const aPriced = Number.isFinite(a.retail_price) && a.retail_price > 0;
    const bPriced = Number.isFinite(b.retail_price) && b.retail_price > 0;
    if (aPriced !== bPriced) return aPriced ? -1 : 1;
    if (!aPriced) return 0;
    return filters.sort === "price-asc" ? a.retail_price - b.retail_price : b.retail_price - a.retail_price;
  });
}
