export default function StorefrontLoading() {
  return (
    <div className="page-wrap py-10" role="status" aria-live="polite">
      <span className="text-sm font-medium text-[var(--muted)]">Đang tải cửa hàng...</span>
      <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => (
          <div key={index} className="overflow-hidden rounded-2xl border border-[var(--line)] bg-white">
            <div className="skeleton-shimmer aspect-[4/3]" />
            <div className="space-y-3 p-5">
              <div className="skeleton-shimmer h-3 w-1/3 rounded-full" />
              <div className="skeleton-shimmer h-5 w-4/5 rounded-full" />
              <div className="skeleton-shimmer h-4 w-1/2 rounded-full" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
