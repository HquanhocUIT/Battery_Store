"use client";

import { useState } from "react";
import Form from "next/form";
import { CarFront, ChevronDown, Search } from "lucide-react";
import type { VehicleMakeOption } from "@/types/vehicle";

interface VehicleSearchProps {
  makes: readonly VehicleMakeOption[];
}

export function VehicleSearch({ makes }: VehicleSearchProps) {
  const [makeId, setMakeId] = useState("");
  const make = makes.find((item) => item.id === makeId);

  return (
    <div className="vehicle-search-wrap">
      <Form action="/san-pham" className="vehicle-search" aria-label="Tìm ắc quy theo xe">
        <input type="hidden" name="q" value={make?.name ?? ""} />
        <div className="vehicle-search-field">
          <CarFront size={18} className="vehicle-search-leading" aria-hidden="true" />
          <label htmlFor="vehicle-make" className="sr-only">Thương hiệu xe</label>
          <select
            id="vehicle-make"
            value={makeId}
            disabled={!makes.length}
            onChange={(event) => setMakeId(event.target.value)}
          >
            <option value="">— Chọn thương hiệu xe để tra cứu nhanh —</option>
            {makes.map((item) => (
              <option key={item.id} value={item.id}>{item.name}</option>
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
