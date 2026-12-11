import type { ReactNode } from "react";
import Link from "next/link";
import { BatteryCharging } from "lucide-react";

export default function AuthLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <main className="grid min-h-screen bg-[var(--surface)] lg:grid-cols-[0.9fr_1.1fr]">
      <aside className="relative hidden overflow-hidden bg-[var(--brand-secondary-soft)] p-12 text-[var(--ink)] lg:flex lg:flex-col lg:justify-between">
        <div className="hero-grid absolute inset-0 opacity-70" aria-hidden="true" />
        <div
          className="hero-ambient-orb -left-16 bottom-12 h-64 w-64 bg-[#f3cdc4]/60"
          aria-hidden="true"
        />
        <Link href="/" className="relative inline-flex items-center gap-2.5 font-extrabold">
          <span className="grid size-9 place-items-center rounded-xl bg-[var(--forest)] text-white">
            <BatteryCharging size={19} aria-hidden="true" />
          </span>
          Ắc Quy Thanh Tuấn
        </Link>
        <div className="relative max-w-md">
          <p className="home-eyebrow">ĐỒNG HÀNH MỖI HÀNH TRÌNH</p>
          <h1 className="mt-4 text-4xl font-extrabold leading-tight">
            Thông tin bảo hành và đơn hàng, trong tầm tay.
          </h1>
          <p className="mt-4 text-sm leading-6 text-[var(--muted)]">
            Tạo tài khoản để lưu địa chỉ giao hàng và theo dõi lịch sử mua sắm.
          </p>
        </div>
        <span aria-hidden="true" />
      </aside>
      <section className="flex items-center justify-center bg-[var(--canvas)] px-5 py-12 sm:px-10">
        <div className="animate-fade-up w-full max-w-md rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-7 shadow-[var(--shadow-card)] sm:p-8">
          {children}
        </div>
      </section>
    </main>
  );
}
