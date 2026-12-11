import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    { error: "not_implemented", message: "Webhook n8n chưa được cấu hình." },
    { status: 501 }
  );
}
