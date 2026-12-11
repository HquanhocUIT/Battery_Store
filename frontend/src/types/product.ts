export type VehicleType = "car" | "motorcycle" | "ups" | "ev" | "industrial" | "marine" | "solar" | "charger" | "accessory" | (string & {});
export type ProductCondition = "new" | "used" | "refurbished" | "open_box" | (string & {});

export interface Category {
  id: string;
  name: string;
  slug: string;
  vehicle_type: VehicleType;
  description: string | null;
}

export interface Product {
  id: string;
  sku: string;
  slug: string;
  name: string;
  brand: string;
  category_name: string;
  category_slug: string;
  vehicle_type: VehicleType;
  voltage: number;
  capacity_ah: number;
  cca: number | null;
  warranty_months: number;
  retail_price: number;
  compare_at_price: number | null;
  in_stock: boolean;
  battery_type: string | null;
  battery_type_name: string | null;
  condition_status: ProductCondition;
  condition_name: string;
  condition_health_percent: number | null;
  condition_notes: string | null;
  tested_at: string | null;
  images: string[];
  compatible_vehicles: string[];
  description: string | null;
}
