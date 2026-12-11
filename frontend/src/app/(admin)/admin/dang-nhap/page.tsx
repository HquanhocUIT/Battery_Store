import { SignInForm } from "@/components/auth/auth-form";

type AdminSignInPageProps = { searchParams: Promise<{ error?: string }> };

export default async function AdminSignInPage({ searchParams }: AdminSignInPageProps) {
  const { error } = await searchParams;

  return (
    <main className="flex min-h-screen items-center justify-center bg-[var(--canvas)] px-5 py-12">
      <section className="w-full max-w-md rounded-3xl border border-[var(--line)] bg-white p-7 shadow-[0_18px_50px_rgba(16,32,42,0.07)] sm:p-9">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--forest)]">Quản trị cửa hàng</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight">Đăng nhập quản trị</h1>
        <p className="mt-2 mb-7 text-sm leading-6 text-[var(--muted)]">Tài khoản quản trị được cấp riêng bởi chủ cửa hàng.</p>
        <SignInForm admin error={error} />
      </section>
    </main>
  );
}
