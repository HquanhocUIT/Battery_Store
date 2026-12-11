import Link from "next/link";
import { BatteryCharging } from "lucide-react";
import { SignUpForm } from "@/components/auth/auth-form";

type SignUpPageProps = { searchParams: Promise<{ error?: string; registered?: string }> };

export default async function SignUpPage({ searchParams }: SignUpPageProps) {
  const params = await searchParams;

  return (
    <>
      <Link href="/" className="inline-flex items-center gap-2 text-sm font-bold text-[var(--forest)] lg:hidden">
        <BatteryCharging size={20} aria-hidden="true" /> Ắc Quy Thanh Tuấn
      </Link>
      <p className="mt-8 text-xs font-bold uppercase tracking-[0.18em] text-[var(--forest)]">Tài khoản khách hàng</p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight">Tạo tài khoản</h1>
      <p className="mt-2 mb-7 text-sm leading-6 text-[var(--muted)]">Dùng email để lưu thông tin nhận hàng và lịch sử đơn.</p>
      <SignUpForm error={params.error} registered={Boolean(params.registered)} />
    </>
  );
}
