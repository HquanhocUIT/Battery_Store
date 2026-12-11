import Link from "next/link";
import { ArrowUpRight, BatteryCharging, Clock3, Mail, MapPin, Phone } from "lucide-react";

export function SiteFooter() {
  return (
    <footer id="footer" className="border-t border-[var(--footer-line)] bg-[var(--footer-bg)] text-[var(--footer-ink)]">
      <div className="page-wrap">
        <span aria-hidden="true" className="-mt-px block h-[3px] w-20 rounded-full bg-[var(--footer-accent)]" />
      </div>
      <div className="page-wrap grid gap-10 py-14 md:grid-cols-[1.25fr_0.75fr_0.95fr_0.95fr]">
        <div>
          <Link href="/" className="group inline-flex items-center gap-2.5 text-lg font-extrabold text-[var(--footer-ink)]">
            <span className="grid size-10 place-items-center rounded-xl bg-[var(--footer-badge-bg)] text-[var(--footer-badge-ink)] transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3">
              <BatteryCharging size={23} aria-hidden="true" />
            </span>
            Ắc Quy Thanh Tuấn
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-7 text-[var(--footer-description)]">
            Chọn đúng ắc quy theo thông số xe, kèm thông tin sản phẩm và thời hạn bảo hành minh bạch cho ô tô và xe máy.
          </p>
          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--brand-paper)] px-3.5 py-1.5 text-xs font-semibold text-[var(--footer-copy)]">
            <Clock3 size={14} className="text-[var(--footer-accent)]" aria-hidden="true" />
            7:00 – 17:00 · Thứ Hai – Chủ nhật
          </div>
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--footer-accent)]">Danh mục & hỗ trợ</h2>
          <ul className="mt-4 space-y-3 text-sm text-[var(--footer-copy)]">
            <li>
              <Link className="group inline-flex items-center gap-1.5 transition hover:text-[var(--footer-accent)]" href="/san-pham">
                Tra cứu sản phẩm
                <ArrowUpRight size={14} className="opacity-0 -translate-x-1 transition group-hover:translate-x-0 group-hover:opacity-100" aria-hidden="true" />
              </Link>
            </li>
            <li>
              <Link className="group inline-flex items-center gap-1.5 transition hover:text-[var(--footer-accent)]" href="/bao-hanh">
                Thông tin bảo hành
                <ArrowUpRight size={14} className="opacity-0 -translate-x-1 transition group-hover:translate-x-0 group-hover:opacity-100" aria-hidden="true" />
              </Link>
            </li>
            <li>
              <Link className="group inline-flex items-center gap-1.5 transition hover:text-[var(--footer-accent)]" href="/lien-he">
                Liên hệ & bản đồ
                <ArrowUpRight size={14} className="opacity-0 -translate-x-1 transition group-hover:translate-x-0 group-hover:opacity-100" aria-hidden="true" />
              </Link>
            </li>
            <li>
              <Link className="group inline-flex items-center gap-1.5 transition hover:text-[var(--footer-accent)]" href="/dang-nhap">
                Tài khoản của tôi
                <ArrowUpRight size={14} className="opacity-0 -translate-x-1 transition group-hover:translate-x-0 group-hover:opacity-100" aria-hidden="true" />
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--footer-accent)]">Thông tin cửa hàng</h2>
          <div className="mt-4 space-y-3.5 text-sm leading-6 text-[var(--footer-copy)]">
            <p className="flex gap-2.5">
              <MapPin className="mt-1 shrink-0 text-[var(--footer-accent)]" size={16} aria-hidden="true" />
              <span>301 Cộng Hòa, Tân Bình, TP.HCM</span>
            </p>
            <a className="flex items-center gap-2.5 font-semibold transition hover:text-[var(--footer-accent)]" href="tel:0914973978">
              <Phone className="shrink-0 text-[var(--footer-accent)]" size={16} aria-hidden="true" />
              0914 973 978
            </a>
            <a className="flex items-center gap-2.5 break-all transition hover:text-[var(--footer-accent)]" href="mailto:nguyenphanhoangquan123@gmail.com">
              <Mail className="shrink-0 text-[var(--footer-accent)]" size={16} aria-hidden="true" />
              nguyenphanhoangquan123@gmail.com
            </a>
          </div>
        </div>

        <div className="rounded-2xl border border-[var(--line)] bg-[var(--brand-paper)] p-5">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--footer-accent)]">Tư vấn chọn bình</p>
          <p className="mt-2 text-sm leading-6 text-[var(--footer-description)]">
            Cần đối chiếu đúng mã bình hoặc kích thước cọc? Gọi trực tiếp để được hỗ trợ nhanh.
          </p>
          <a
            href="tel:0914973978"
            className="mt-4 inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-full bg-[var(--action)] px-4 text-xs font-bold text-[var(--on-action)] transition hover:bg-[var(--action-hover)]"
          >
            <Phone size={14} aria-hidden="true" />
            Gọi 0914 973 978
          </a>
        </div>
      </div>

      <div className="border-t border-[var(--footer-line)] bg-[var(--brand-paper)]">
        <div className="page-wrap flex items-center justify-between py-4 text-xs text-[var(--footer-muted)]">
          <span>© {new Date().getFullYear()} Ắc Quy Thanh Tuấn</span>
        </div>
      </div>
    </footer>
  );
}
