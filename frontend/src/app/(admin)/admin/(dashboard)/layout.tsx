import type { ReactNode } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { LayoutDashboard, Package, ClipboardList, Boxes, CreditCard, LogOut } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { signOut } from "@/app/actions/sign-out";

const links = [
  { href: "/admin", label: "Tổng quan", icon: LayoutDashboard },
  { href: "/admin/san-pham", label: "Sản phẩm", icon: Package },
  { href: "/admin/don-hang", label: "Đơn hàng", icon: ClipboardList },
  { href: "/admin/kho", label: "Kho hàng", icon: Boxes },
  { href: "/admin/thanh-toan", label: "Thanh toán", icon: CreditCard },
];

export default async function AdminLayout({ children }: Readonly<{ children: ReactNode }>) {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const userId = data?.claims?.sub;
  if (!userId) redirect("/admin/dang-nhap");

  const { data: profile } = await supabase.from("profiles").select("role").eq("id", userId).maybeSingle();
  if (profile?.role !== "admin") redirect("/");

  return (
    <div className="min-h-screen bg-[var(--canvas)] md:grid md:grid-cols-[240px_1fr]">
      <aside className="flex flex-col border-b border-[var(--line)] bg-[var(--brand-secondary-soft)] px-4 py-5 text-[var(--ink)] md:min-h-screen md:border-b-0 md:border-r md:px-5">
        <Link href="/admin" className="flex items-center gap-2 font-bold">
          <span className="grid size-9 place-items-center rounded-xl bg-white/10 text-[var(--forest)]"><Package size={18} aria-hidden="true" /></span>
          Ắc Quy Thanh Tuấn
        </Link>
        <nav className="mt-7 flex gap-2 overflow-x-auto md:flex-col" aria-label="Quản trị">
          {links.map(({ href, label, icon: Icon }) => (
            <Link key={href} href={href} className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-lg px-3 text-sm font-medium text-[var(--muted)] hover:bg-white/60 hover:text-[var(--forest)]">
              <Icon size={17} aria-hidden="true" /> {label}
            </Link>
          ))}
        </nav>
        <form action={signOut} className="mt-5 md:mt-auto">
          <button className="inline-flex min-h-10 items-center gap-2 rounded-lg px-3 text-sm font-medium text-[var(--muted)] hover:bg-white/60 hover:text-[var(--forest)]">
            <LogOut size={17} aria-hidden="true" /> Đăng xuất
          </button>
        </form>
      </aside>
      <main className="min-w-0 p-5 sm:p-8">{children}</main>
    </div>
  );
}
