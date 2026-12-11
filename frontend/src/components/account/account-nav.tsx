"use client";

import Link from "next/link";
import { LogOut, UserRound } from "lucide-react";
import { signOut } from "@/app/actions/sign-out";
import { useAuth } from "@/hooks/useAuth";

export function AccountNav() {
  const { user, loading } = useAuth();
  const metadataName = user?.user_metadata?.full_name;
  const label = typeof metadataName === "string" && metadataName.trim()
    ? metadataName.trim()
    : "Tài khoản";

  if (loading) {
    return <span className="hidden h-10 w-24 animate-pulse rounded-md bg-[var(--chrome-line-soft)] sm:inline-block" aria-label="Đang tải phiên đăng nhập" />;
  }

  return user ? (
    <>
      <Link href="/tai-khoan" className="hidden min-h-10 items-center gap-2 rounded-md px-3 text-sm font-medium text-[var(--chrome-copy)] transition-colors hover:bg-[var(--chrome-hover)] hover:text-[var(--chrome-accent)] focus-visible:outline-[var(--chrome-accent)] sm:inline-flex">
        <UserRound size={16} aria-hidden="true" /> <span className="max-w-32 truncate">{label}</span>
      </Link>
      <form action={signOut} className="hidden sm:block">
        <button type="submit" className="grid size-10 cursor-pointer place-items-center rounded-md text-[var(--chrome-muted)] transition-colors hover:bg-[var(--chrome-hover)] hover:text-[var(--chrome-accent)] focus-visible:outline-[var(--chrome-accent)]" aria-label="Đăng xuất">
          <LogOut size={17} aria-hidden="true" />
        </button>
      </form>
      <Link href="/tai-khoan" className="grid size-10 place-items-center rounded-md border border-[var(--chrome-line)] text-[var(--chrome-copy)] focus-visible:outline-[var(--chrome-accent)] sm:hidden" aria-label="Tài khoản">
        <UserRound size={17} aria-hidden="true" />
      </Link>
    </>
  ) : (
    <>
      <Link href="/dang-nhap" className="hidden h-11 items-center gap-2 rounded-md bg-[var(--chrome-accent)] px-4 text-sm font-semibold text-[var(--chrome-on-accent)] transition-colors hover:bg-[var(--chrome-accent-strong)] focus-visible:outline-[var(--chrome-accent)] sm:inline-flex">
        <UserRound size={18} aria-hidden="true" /> Đăng nhập
      </Link>
      <Link href="/dang-nhap" className="grid size-10 place-items-center rounded-md border border-[var(--chrome-line)] text-[var(--chrome-copy)] focus-visible:outline-[var(--chrome-accent)] sm:hidden" aria-label="Đăng nhập">
        <UserRound size={18} aria-hidden="true" />
      </Link>
    </>
  );
}
