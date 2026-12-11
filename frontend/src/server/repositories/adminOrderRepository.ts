import { createClient } from "@/lib/supabase/server";

export type AdminOrderItem = {
  id: string;
  sku: string;
  product_name: string;
  quantity: number;
  unit_price: number;
  subtotal: number;
};

export type AdminOrder = {
  id: string;
  order_code: string;
  status: string;
  payment_method: string;
  payment_status: string;
  subtotal: number;
  shipping_fee: number;
  total: number;
  shipping_address: Record<string, unknown>;
  note: string | null;
  created_at: string;
  items: AdminOrderItem[];
};

export async function getAdminOrderData() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("orders")
    .select("id, order_code, status, payment_method, payment_status, subtotal, shipping_fee, total, shipping_address, note, created_at, order_items(id, sku, product_name, quantity, unit_price, subtotal)")
    .order("created_at", { ascending: false });

  if (error) return { orders: [] as AdminOrder[], error: error.message };

  const orders = (data ?? []).map((order) => ({
    id: order.id,
    order_code: order.order_code,
    status: order.status,
    payment_method: order.payment_method,
    payment_status: order.payment_status,
    subtotal: Number(order.subtotal),
    shipping_fee: Number(order.shipping_fee),
    total: Number(order.total),
    shipping_address: (order.shipping_address && typeof order.shipping_address === "object" && !Array.isArray(order.shipping_address)
      ? order.shipping_address
      : {}) as Record<string, unknown>,
    note: order.note,
    created_at: order.created_at,
    items: (Array.isArray(order.order_items) ? order.order_items : []).map((item) => ({
      id: item.id,
      sku: item.sku,
      product_name: item.product_name,
      quantity: item.quantity,
      unit_price: Number(item.unit_price),
      subtotal: Number(item.subtotal),
    })),
  })) as AdminOrder[];

  return { orders, error: null };
}
