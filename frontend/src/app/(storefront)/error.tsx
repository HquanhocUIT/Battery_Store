"use client";

export default function StorefrontError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="page-wrap flex min-h-[45vh] flex-col items-center justify-center py-16 text-center">
      <h1 className="text-2xl font-extrabold">Cửa hàng đang gặp sự cố tải dữ liệu</h1>
      <p className="mt-2 max-w-md text-sm leading-6 text-[var(--muted)]">Vui lòng thử tải lại. Giỏ hàng đã lưu trên thiết bị này.</p>
      <button type="button" onClick={reset} className="mt-6 min-h-11 rounded-full bg-[var(--action)] px-5 text-sm font-bold text-[var(--on-action)] hover:bg-[var(--action-hover)]">
        Thử lại
      </button>
    </div>
  );
}
