"use client";

import { useActionState, useEffect, useState } from "react";
import { archiveProductAction, saveProductAction, type ProductActionState } from "@/app/actions/admin-products";
import type { AdminCatalogOption, AdminProduct } from "@/server/repositories/adminProductRepository";
import { formatVnd } from "@/lib/formatVnd";

const emptyProduct: Partial<AdminProduct> = {
  id: "", sku: "", slug: "", name: "", voltage: 12, capacity_ah: 0, cca: null, warranty_months: 12,
  retail_price: 0, compare_at_price: null, stock_quantity: 0, battery_type: "dry", condition_status: "new", condition_health_percent: null,
  condition_notes: null, tested_at: null, description: null, compatible_vehicles: [], is_active: true,
};
const initialState: ProductActionState = { ok: false, message: "" };

type Props = { products: AdminProduct[]; brands: AdminCatalogOption[]; categories: AdminCatalogOption[]; batteryTypes: AdminCatalogOption[]; conditions: AdminCatalogOption[] };

function ProductEditor({ product, brands, categories, batteryTypes, conditions, onSaved, onCancel }: Omit<Props, "products"> & { product: Partial<AdminProduct>; onSaved: () => void; onCancel: () => void }) {
  const [state, action, pending] = useActionState(saveProductAction, initialState);
  useEffect(() => { if (state.ok) onSaved(); }, [state.ok, onSaved]);
  const dateValue = product.tested_at ? product.tested_at.slice(0, 10) : "";
  return (
    <form action={action} className="rounded-2xl border border-[var(--forest)]/20 bg-[var(--rose-soft)]/40 p-5 sm:p-6">
      <input type="hidden" name="id" value={product.id ?? ""} />
      <div className="flex items-start justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--forest)]">{product.id ? "Chỉnh sửa" : "Thêm mới"}</p><h2 className="mt-1 text-xl font-extrabold">Thông tin sản phẩm</h2></div><button type="button" onClick={onCancel} className="text-sm font-semibold text-[var(--muted)] hover:text-[var(--forest)]">Đóng</button></div>
      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Field label="Tên sản phẩm" name="name" defaultValue={product.name ?? ""} required /><Field label="SKU" name="sku" defaultValue={product.sku ?? ""} required /><Field label="Slug (chữ thường, dấu gạch)" name="slug" defaultValue={product.slug ?? ""} required />
        <SelectField label="Thương hiệu" name="brand_id" defaultValue={product.brand_id ?? ""} options={brands} required /><SelectField label="Danh mục" name="category_id" defaultValue={product.category_id ?? ""} options={categories} required />
        <SelectField label="Loại bình" name="battery_type" defaultValue={product.battery_type ?? batteryTypes[0]?.slug ?? ""} options={batteryTypes} required useSlug /><SelectField label="Tình trạng" name="condition_status" defaultValue={product.condition_status ?? conditions[0]?.slug ?? "new"} options={conditions} required useSlug />
        <Field label="Điện áp (V)" name="voltage" type="number" step="0.01" defaultValue={product.voltage ?? 12} required /><Field label="Dung lượng (Ah)" name="capacity_ah" type="number" step="0.01" defaultValue={product.capacity_ah || ""} required /><Field label="CCA" name="cca" type="number" defaultValue={product.cca ?? ""} />
        <Field label="Bảo hành (tháng)" name="warranty_months" type="number" defaultValue={product.warranty_months ?? 0} required /><Field label="Giá bán (VND)" name="retail_price" type="number" defaultValue={product.retail_price ?? 0} required /><Field label="Giá niêm yết (VND)" name="compare_at_price" type="number" defaultValue={product.compare_at_price ?? ""} /><Field label="Tồn kho" name="stock_quantity" type="number" defaultValue={product.stock_quantity ?? 0} required />
        <Field label="Sức khỏe (%)" name="condition_health_percent" type="number" min="0" max="100" step="0.01" defaultValue={product.condition_health_percent ?? ""} /><Field label="Ngày kiểm tra" name="tested_at" type="date" defaultValue={dateValue} />
        <label className="flex min-h-11 items-center gap-3 rounded-xl border border-[var(--line)] bg-white px-3 text-sm font-semibold text-[var(--ink)] sm:mt-6"><input type="checkbox" name="is_active" defaultChecked={product.is_active ?? true} className="size-4 accent-[var(--forest)]" />Đang hiển thị trên website</label>
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-2"><TextArea label="Xe tương thích, cách nhau bằng dấu phẩy" name="compatible_vehicles" defaultValue={(product.compatible_vehicles ?? []).join(", ")} /><TextArea label="Mô tả" name="description" defaultValue={product.description ?? ""} /><TextArea label="Ghi chú tình trạng" name="condition_notes" defaultValue={product.condition_notes ?? ""} /></div>
      {state.message && <p className={"mt-4 rounded-xl px-4 py-3 text-sm " + (state.ok ? "bg-emerald-50 text-emerald-800" : "bg-red-50 text-red-800")} role="status">{state.message}</p>}
      <div className="mt-5 flex flex-wrap gap-3"><button type="submit" disabled={pending} className="min-h-11 rounded-full bg-[var(--action)] px-5 text-sm font-bold text-[var(--on-action)] disabled:opacity-60">{pending ? "Đang lưu..." : "Lưu sản phẩm"}</button><button type="button" onClick={onCancel} className="min-h-11 rounded-full border border-[var(--line)] bg-white px-5 text-sm font-semibold text-[var(--muted)]">Hủy</button></div>
    </form>
  );
}

function Field({ label, name, defaultValue, type = "text", required = false, step, min, max }: { label: string; name: string; defaultValue: string | number; type?: string; required?: boolean; step?: string; min?: string; max?: string }) {
  return <label className="block text-xs font-semibold text-[var(--muted)]">{label}<input name={name} type={type} step={step} min={min} max={max} defaultValue={defaultValue} required={required} className="mt-1.5 min-h-11 w-full rounded-xl border border-[var(--line)] bg-white px-3 text-sm font-normal text-[var(--ink)] outline-none focus:border-[var(--forest)] focus:ring-2 focus:ring-[var(--forest)]/15" /></label>;
}

function TextArea({ label, name, defaultValue }: { label: string; name: string; defaultValue: string }) {
  return <label className="block text-xs font-semibold text-[var(--muted)]">{label}<textarea name={name} defaultValue={defaultValue} rows={3} className="mt-1.5 w-full rounded-xl border border-[var(--line)] bg-white px-3 py-2.5 text-sm font-normal text-[var(--ink)] outline-none focus:border-[var(--forest)] focus:ring-2 focus:ring-[var(--forest)]/15" /></label>;
}

function SelectField({ label, name, defaultValue, options, required, useSlug = false }: { label: string; name: string; defaultValue: string; options: AdminCatalogOption[]; required?: boolean; useSlug?: boolean }) {
  return <label className="block text-xs font-semibold text-[var(--muted)]">{label}<select name={name} defaultValue={defaultValue} required={required} className="mt-1.5 min-h-11 w-full rounded-xl border border-[var(--line)] bg-white px-3 text-sm font-normal text-[var(--ink)] outline-none focus:border-[var(--forest)] focus:ring-2 focus:ring-[var(--forest)]/15">{options.map((option) => { const value = useSlug ? (option.slug ?? option.id) : option.id; return <option key={value} value={value}>{option.name}</option>; })}</select></label>;
}

export function AdminProductManager({ products, brands, categories, batteryTypes, conditions }: Props) {
  const [editing, setEditing] = useState<Partial<AdminProduct> | null>(null);
  const [showInactive, setShowInactive] = useState(false);
  const visibleProducts = showInactive ? products : products.filter((product) => product.is_active);
  const closeEditor = () => setEditing(null);
  return (
    <div className="space-y-6">
      {editing && <ProductEditor key={editing.id || "new"} product={editing} brands={brands} categories={categories} batteryTypes={batteryTypes} conditions={conditions} onSaved={closeEditor} onCancel={closeEditor} />}
      <div className="flex flex-wrap items-center justify-between gap-3"><div><p className="text-sm text-[var(--muted)]">{visibleProducts.length} sản phẩm đang hiển thị</p><label className="mt-2 inline-flex items-center gap-2 text-xs font-semibold text-[var(--muted)]"><input type="checkbox" checked={showInactive} onChange={(event) => setShowInactive(event.target.checked)} className="accent-[var(--forest)]" />Hiện sản phẩm đã ẩn</label></div><button type="button" onClick={() => setEditing({ ...emptyProduct, brand_id: brands[0]?.id, category_id: categories[0]?.id })} className="min-h-11 rounded-full bg-[var(--action)] px-5 text-sm font-bold text-[var(--on-action)]">+ Thêm sản phẩm</button></div>
      <div className="grid gap-3">{visibleProducts.map((product) => <article key={product.id} className="rounded-2xl border border-[var(--line)] bg-white p-4 sm:p-5"><div className="flex flex-wrap items-start justify-between gap-4"><div className="min-w-0"><div className="flex flex-wrap items-center gap-2"><span className="rounded-full bg-[var(--rose-soft)] px-2.5 py-1 text-[11px] font-bold text-[var(--forest)]">{product.condition_status}</span><span className="text-xs font-semibold text-[var(--muted)]">{product.battery_type ?? "chưa phân loại"}</span>{!product.is_active && <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600">Đã ẩn</span>}</div><h2 className="mt-2 text-base font-bold text-[var(--ink)]">{product.name}</h2><p className="mt-1 font-mono text-xs text-[var(--muted)]">{product.sku} · {product.brand_name} · {product.category_name}</p></div><div className="text-right"><p className="font-mono font-bold text-[var(--forest)]">{formatVnd(product.retail_price)}</p><p className="mt-1 text-xs text-[var(--muted)]">Tồn: {product.stock_quantity}</p></div></div><div className="mt-4 flex flex-wrap gap-2"><button type="button" onClick={() => setEditing(product)} className="min-h-9 rounded-full border border-[var(--line)] px-4 text-xs font-bold text-[var(--forest)]">Sửa</button><form action={archiveProductAction}><input type="hidden" name="id" value={product.id} /><button type="submit" className="min-h-9 rounded-full border border-red-200 px-4 text-xs font-bold text-red-700">Ẩn sản phẩm</button></form></div></article>)}</div>
    </div>
  );
}
