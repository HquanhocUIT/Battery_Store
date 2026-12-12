"use client";

import Form from "next/form";
import { BatteryCharging, ChevronDown, Search } from "lucide-react";

interface BatteryBrandSearchProps {
  brands: readonly string[];
}

export function BatteryBrandSearch({ brands }: BatteryBrandSearchProps) {
  return (
    <div className="vehicle-search-wrap">
      <Form action="/san-pham" className="vehicle-search" aria-label="Tìm ắc quy theo thương hiệu bình">
        <div className="vehicle-search-field">
          <BatteryCharging size={18} className="vehicle-search-leading" aria-hidden="true" />
          <label htmlFor="battery-brand" className="sr-only">Thương hiệu bình</label>
          <select
            id="battery-brand"
            name="hang"
            defaultValue=""
            disabled={!brands.length}
          >
            <option value="">— Chọn thương hiệu bình —</option>
            {brands.map((brand) => (
              <option key={brand} value={brand}>{brand}</option>
            ))}
          </select>
          <ChevronDown size={16} className="vehicle-search-chevron" aria-hidden="true" />
        </div>
        <button type="submit">
          <Search size={18} aria-hidden="true" />
          Tìm ắc quy
        </button>
      </Form>
    </div>
  );
}
