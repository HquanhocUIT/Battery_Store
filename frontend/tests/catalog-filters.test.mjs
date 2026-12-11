import assert from "node:assert/strict";
import test from "node:test";
import { filterCatalogProducts, getCatalogBrands, readCatalogFilters, writeCatalogFilters } from "../src/lib/catalog-filters.ts";

const products = [
  { name: "GS MF 55D23L", sku: "GS-55D23L", brand: "GS", retail_price: 1400000 },
  { name: "Đồng Nai CMF 55D23L", sku: "DN-55D23L", brand: "Đồng Nai", retail_price: 1200000 },
  { name: "Rocket Q85", sku: "RK-Q85", brand: "Rocket", retail_price: 2200000 },
  { name: "GS DIN80", sku: "GS-DIN80", brand: "GS", retail_price: 0 },
  { name: "Varta DIN80", sku: "VA-DIN80", brand: "Varta", retail_price: 2600000 },
];
const defaults = { brands: [], query: "", sort: "newest", multiSelect: false };
const names = (items) => items.map((item) => item.name);

test("brand options come from all data and remain available when another brand is selected", () => {
  assert.deepEqual(new Set(getCatalogBrands(products)), new Set(["GS", "Đồng Nai", "Rocket", "Varta"]));
  assert.equal(getCatalogBrands([...products, products[0]]).length, 4);
});

test("brand selections use OR while the search query narrows that union", () => {
  const selected = { ...defaults, brands: ["GS", "Đồng Nai"], multiSelect: true };
  assert.equal(filterCatalogProducts(products, selected).length, 3);
  assert.deepEqual(names(filterCatalogProducts(products, { ...selected, query: "55D23L" })), ["GS MF 55D23L", "Đồng Nai CMF 55D23L"]);
});

test("search accepts Vietnamese without accents, mixed case, and punctuated battery codes", () => {
  assert.deepEqual(names(filterCatalogProducts(products, { ...defaults, query: "  dong NAI 55d23-l " })), ["Đồng Nai CMF 55D23L"]);
  assert.deepEqual(names(filterCatalogProducts(products, { ...defaults, query: "GS 55D23L" })), ["GS MF 55D23L"]);
  assert.equal(filterCatalogProducts(products, { ...defaults, query: "DIN-80" }).length, 2);
});

test("zero results remain empty and clearing filters restores all products", () => {
  assert.equal(filterCatalogProducts(products, { ...defaults, brands: ["Rocket"], query: "55D23L" }).length, 0);
  assert.equal(filterCatalogProducts(products, defaults).length, products.length);
  assert.equal(filterCatalogProducts([], defaults).length, 0);
});

test("price sorts keep contact-only products last in either direction without changing source order", () => {
  const original = names(products);
  assert.deepEqual(filterCatalogProducts(products, { ...defaults, sort: "price-asc" }).map((p) => p.retail_price), [1200000, 1400000, 2200000, 2600000, 0]);
  assert.deepEqual(filterCatalogProducts(products, { ...defaults, sort: "price-desc" }).map((p) => p.retail_price), [2600000, 2200000, 1400000, 1200000, 0]);
  assert.deepEqual(names(products), original);
  assert.deepEqual(names(filterCatalogProducts(products, defaults)), original);
});

test("shared multi-brand URLs preserve encoded names and unrelated parameters", () => {
  const selected = { ...defaults, brands: ["Đồng Nai", "GS"], query: "55D23L ", sort: "price-asc", multiSelect: true };
  const params = writeCatalogFilters(new URLSearchParams("utm_source=homepage&hang=Rocket"), selected);
  assert.equal(params.get("utm_source"), "homepage");
  assert.deepEqual(readCatalogFilters(params), selected);
  const cleared = writeCatalogFilters(params, defaults);
  assert.equal(cleared.toString(), "utm_source=homepage");
});

test("duplicate brands, invalid sort values, and multi-brand deep links are handled predictably", () => {
  assert.deepEqual(readCatalogFilters(new URLSearchParams("hang=GS&hang=GS&sapXep=bad")), { ...defaults, brands: ["GS"] });
  assert.equal(readCatalogFilters(new URLSearchParams("hang=GS&hang=Rocket")).multiSelect, true);
});


test("vehicle searches match recorded compatibility while unassigned products stay excluded", () => {
  const assigned = [
    { ...products[0], compatible_vehicles: ["Toyota Vios"] },
    { ...products[1], compatible_vehicles: ["Honda City"] },
    products[2],
  ];
  assert.deepEqual(names(filterCatalogProducts(assigned, { ...defaults, query: "Toyota Vios" })), [products[0].name]);
  assert.equal(filterCatalogProducts(assigned, { ...defaults, query: "Toyota Camry" }).length, 0);
});
