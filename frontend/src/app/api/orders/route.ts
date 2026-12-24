import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { orderingPausedMessage, storefrontConfig } from "@/lib/storefront-config";

type OrderRequest = {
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
  payment_method: "momo" | "bank_transfer" | "cod";
  note: string | null;
};

export async function POST(request: Request) {
  if (!storefrontConfig.onlineOrderingEnabled) {
    return NextResponse.json(
      { code: "ONLINE_ORDERING_PAUSED", message: orderingPausedMessage },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }

  let rawPayload: unknown;
  try {
    rawPayload = await request.json();
  } catch {
    return NextResponse.json({ message: "Dữ liệu đặt hàng không hợp lệ." }, { status: 400 });
  }

  if (!rawPayload || typeof rawPayload !== "object") {
    return NextResponse.json({ message: "Dữ liệu đặt hàng không hợp lệ." }, { status: 400 });
  }

  const payload = rawPayload as OrderRequest;
  if (!Array.isArray(payload.items) || !payload.shipping_address || !payload.payment_method) {
    return NextResponse.json({ message: "Thiếu thông tin đặt hàng." }, { status: 400 });
  }

  try {
    const supabase = await createClient();
    const { data, error } = await supabase.rpc("create_order", {
      p_items: payload.items,
      p_shipping_address: payload.shipping_address,
      p_payment_method: payload.payment_method,
      p_note: payload.note,
    });

    if (error) {
      return NextResponse.json({ message: error.message }, { status: 400 });
    }

    return NextResponse.json(data, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Không thể kết nối database.";
    return NextResponse.json({ message }, { status: 503 });
  }
}
