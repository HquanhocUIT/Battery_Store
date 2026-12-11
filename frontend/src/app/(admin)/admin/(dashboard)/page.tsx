import Link from "next/link";
import { ArrowRight, Boxes, ClipboardList, CreditCard, Package } from "lucide-react";

const sections = [
  { href: "/admin/san-pham", label: "Sản phẩm", detail: "Danh mục và giá bán lẻ", icon: Package },
  { href: "/admin/don-hang", label: "Đơn hàng", detail: "Xem đơn và cập nhật trạng thái", icon: ClipboardList },
  { href: "/admin/kho", label: "Tồn kho", detail: "Theo dõi số lượng và cảnh báo", icon: Boxes },
  { href: "/admin/thanh-toan", label: "Thanh toán", detail: "Phương thức, hướng dẫn và QR", icon: CreditCard },
];

export default function AdminDashboardPage() {
  return (
    <div className="mx-auto max-w-6xl">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--forest)]">Quản trị</p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight">Tổng quan cửa hàng</h1>
      <p className="mt-2 text-sm text-[var(--muted)]">Các chỉ số sẽ hiển thị khi kết nối dữ liệu sản phẩm và đơn hàng.</p>
      <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {sections.map(({ href, label, detail, icon: Icon }) => (
          <Link key={href} href={href} className="group rounded-2xl border border-[var(--line)] bg-white p-5 transition hover:border-[var(--forest)] hover:shadow-[0_12px_32px_rgba(16,32,42,0.07)]">
            <span className="grid size-11 place-items-center rounded-xl bg-[var(--rose-soft)] text-[var(--forest)]"><Icon size={20} aria-hidden="true" /></span>
            <h2 className="mt-5 font-bold">{label}</h2>
            <p className="mt-1 text-sm text-[var(--muted)]">{detail}</p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[var(--forest)]">Mở quản lý <ArrowRight size={15} className="transition group-hover:translate-x-1" aria-hidden="true" /></span>
          </Link>
        ))}
      </div>
    </div>
  );
}
