"use client";

import type { PaymentMethod } from "@/components/checkout/payment-method-selector";

const API_BASE_URL = (process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000").replace(/\/$/, "");

export type OrderValidationPayload = {
  items: Array<{ product_id: string; quantity: number }>;
  shipping_address: {
    full_name: string;
    phone: string;
    email: string | null;
    address_line: string;
    ward: string;
    district: string;
    province: string;
  };
  payment_method: PaymentMethod;
  note: string | null;
};

export type OrderValidationResponse = {
  valid: boolean;
  item_count: number;
  payment_method: PaymentMethod;
  persistence: "review_only";
  message: string;
};

export type CreateOrderResponse = {
  order_id: string;
  order_code: string;
  item_count: number;
  subtotal: number;
  shipping_fee: number;
  total: number;
  status: "pending";
  payment_status: "pending";
};

export async function validateOrder(payload: OrderValidationPayload): Promise<OrderValidationResponse> {
  const response = await fetch(`${API_BASE_URL}/api/orders/validate`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(payload),
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Không thể kiểm tra checkout với máy chủ.");
  }

  return response.json() as Promise<OrderValidationResponse>;
}

export async function createOrder(payload: OrderValidationPayload): Promise<CreateOrderResponse> {
  const response = await fetch("/api/orders", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(payload),
    cache: "no-store",
  });

  const data = await response.json().catch(() => null) as CreateOrderResponse | { message?: string } | null;
  if (!response.ok) {
    throw new Error(data && "message" in data && data.message ? data.message : "Không thể tạo đơn hàng.");
  }

  return data as CreateOrderResponse;
}
