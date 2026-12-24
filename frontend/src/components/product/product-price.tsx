import { formatVnd } from "@/lib/formatVnd";
import { storefrontConfig } from "@/lib/storefront-config";

export function ProductPrice({ retailPrice, compareAtPrice, large = false }: { retailPrice: number; compareAtPrice: number | null; large?: boolean }) {
  const referencePrice = retailPrice > 0 && compareAtPrice !== null && compareAtPrice > retailPrice ? compareAtPrice : null;
  const savingPercent = referencePrice ? Math.round(((referencePrice - retailPrice) / referencePrice) * 100) : 0;

  if (!storefrontConfig.showPrices || retailPrice <= 0) return <p className={large ? "text-3xl font-extrabold tracking-tight text-[var(--forest)]" : "font-mono text-lg font-extrabold tracking-tight text-[var(--forest)]"}>Liên hệ báo giá</p>;

  return (
    <div>
      <p className={large ? "text-3xl font-extrabold tracking-tight text-[var(--forest)]" : "font-mono text-lg font-extrabold tracking-tight text-[var(--forest)]"}>{formatVnd(retailPrice)}</p>
      {referencePrice !== null && <p className="mt-1 text-xs font-medium text-[var(--muted)] line-through">{formatVnd(referencePrice)}</p>}
      {referencePrice !== null && <p className="mt-1 text-xs font-bold text-[var(--forest)]">Tiết kiệm {savingPercent}%</p>}
    </div>
  );
}
