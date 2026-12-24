"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { BatteryCharging, Menu, X } from "lucide-react";
import { CartCount } from "@/components/cart/cart-count";
import { AccountNav } from "@/components/account/account-nav";
import { storefrontConfig } from "@/lib/storefront-config";

const navigation = [
  { href: "/", label: "Trang chủ" },
  { href: "/san-pham", label: "Sản phẩm" },
  { href: "/bao-hanh", label: "Bảo hành" },
  { href: "/lien-he", label: "Liên hệ" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-scrolled={scrolled}
      className="site-header sticky top-0 z-40 border-b border-t-[3px] border-b-[var(--chrome-line)] border-t-[var(--chrome-accent)] text-[var(--chrome-ink)]"
    >
      <div className="page-wrap site-header-row">
        <Link
          href="/"
          className="group inline-flex shrink-0 items-center gap-2.5 rounded-lg focus-visible:outline-[var(--chrome-accent)]"
          aria-label="Ắc Quy Thanh Tuấn, trang chủ"
        >
          <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[var(--chrome-accent)] to-[var(--chrome-accent-strong)] text-[var(--chrome-on-accent)] shadow-sm transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3 sm:size-10">
            <BatteryCharging size={21} strokeWidth={1.9} aria-hidden="true" />
          </span>
          <span className="leading-tight">
            <span className="block text-xs font-extrabold tracking-tight sm:text-base">
              Ắc Quy <span className="text-[var(--chrome-accent)]">Thanh Tuấn</span>
            </span>
          </span>
        </Link>

        <nav
          id="main-navigation"
          className={"site-header-navigation" + (menuOpen ? " is-open" : "")}
          aria-label="Điều hướng chính"
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              setMenuOpen(false);
              document.getElementById("navigation-toggle")?.focus();
            }
          }}
        >
          {navigation.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : !item.href.includes("#") &&
                  (pathname === item.href || pathname.startsWith(item.href + "/"));
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                aria-current={active ? "page" : undefined}
                className={
                  "nav-link-pill inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-lg px-3.5 text-sm font-semibold transition-colors focus-visible:outline-[var(--chrome-accent)] " +
                  (active
                    ? "bg-[var(--chrome-soft)] text-[var(--chrome-accent)]"
                    : "text-[var(--chrome-nav)] hover:bg-[var(--chrome-soft)] hover:text-[var(--chrome-accent)]")
                }
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          {storefrontConfig.onlineOrderingEnabled && <CartCount />}
          <AccountNav />
          <button
            id="navigation-toggle"
            type="button"
            aria-label={menuOpen ? "Đóng menu" : "Mở menu"}
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
            className="grid min-h-11 w-10 place-items-center rounded-lg text-[var(--chrome-ink)] transition-colors hover:bg-[var(--chrome-soft)] lg:hidden"
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  );
}
