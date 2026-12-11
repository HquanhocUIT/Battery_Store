import Link from "next/link";
import { SearchX } from "lucide-react";

export default function StorefrontNotFound() {
  return (
    <div className="page-wrap flex min-h-[50vh] flex-col items-center justify-center py-16 text-center">
      <SearchX size={42} className="text-[var(--forest)]" aria-hidden="true" />
      <h1 className="mt-5 text-2xl font-extrabold">Không tìm thấy sản phẩm</h1>
      <p className="mt-2 max-w-md text-sm leading-6 text-[var(--muted)]">Sản phẩm có thể đã ngừng kinh doanh hoặc đường dẫn không còn hiệu lực.</p>
      <Link href="/san-pham" className="mt-6 inline-flex min-h-11 items-center rounded-full bg-[var(--action)] px-5 text-sm font-bold text-[var(--on-action)] hover:bg-[var(--action-hover)]">Quay lại danh mục</Link>
    </div>
  );
}
