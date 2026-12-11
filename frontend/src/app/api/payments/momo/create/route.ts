import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    { error: "not_implemented", message: "Thanh toán MoMo chưa được cấu hình." },
    { status: 501 }
  );
}
