import Link from "next/link";
import { BatteryCharging } from "lucide-react";
import { SignInForm } from "@/components/auth/auth-form";

type SignInPageProps = { searchParams: Promise<{ error?: string; registered?: string; next?: string }> };

export default async function SignInPage({ searchParams }: SignInPageProps) {
  const params = await searchParams;

  return (
    <>
      <Link href="/" className="inline-flex items-center gap-2 text-sm font-bold text-[var(--forest)] lg:hidden">
        <BatteryCharging size={20} aria-hidden="true" /> Ắc Quy Thanh Tuấn
      </Link>
      <p className="mt-8 text-xs font-bold uppercase tracking-[0.18em] text-[var(--forest)]">Tài khoản khách hàng</p>
      <h2 className="mt-2 text-3xl font-extrabold tracking-tight">Chào mừng trở lại</h2>
      <p className="mt-2 mb-7 text-sm leading-6 text-[var(--muted)]">Đăng nhập để theo dõi đơn hàng và quản lý địa chỉ giao.</p>
      {params.registered && (
        <p className="mb-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900" role="status">
          Tài khoản đã được tạo. Hãy xác nhận email nếu được yêu cầu.
        </p>
      )}
      <SignInForm error={params.error} redirectTo={params.next} />
    </>
  );
}
