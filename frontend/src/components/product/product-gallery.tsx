"use client";

import { useState } from "react";
import { BatteryCharging } from "lucide-react";
import { getPublicProductImageUrl } from "@/lib/productImage";

type ProductGalleryProps = {
  name: string;
  sku: string;
  capacityAh: number;
  images: string[];
};

export function ProductGallery({ name, sku, capacityAh, images }: ProductGalleryProps) {
  const usableImages = images
    .map((path) => ({ path, url: getPublicProductImageUrl(path) }))
    .filter((image): image is { path: string; url: string } => Boolean(image.url));
  const [activeIndex, setActiveIndex] = useState(0);
  const selectedIndex = activeIndex < usableImages.length ? activeIndex : 0;
  const activeImage = usableImages[selectedIndex];

  return (
    <div>
      <div className="group/gallery relative flex aspect-square max-h-[620px] items-center justify-center overflow-hidden rounded-[28px] border border-[var(--line)] bg-[var(--media-bg)]">
        <div className="absolute inset-0 opacity-60" style={{ backgroundImage: "radial-gradient(var(--line) 0.8px, transparent 0.8px)", backgroundSize: "18px 18px" }} aria-hidden="true" />
        <div className="absolute size-[65%] rounded-full bg-[var(--media-accent)]/70 blur-[70px] transition duration-700 group-hover/gallery:scale-110" aria-hidden="true" />
        {activeImage ? (
          <img src={activeImage.url} alt={name} fetchPriority="high" decoding="async" className="relative z-10 h-full w-full object-contain p-8 drop-shadow-[0_24px_24px_rgba(16,32,42,0.2)] transition duration-700 ease-out group-hover/gallery:-translate-y-1 group-hover/gallery:scale-105" />
        ) : (
          <div className="relative flex aspect-[1.25/1] w-[62%] items-center justify-center rounded-[28px] border-[6px] border-slate-500/25 bg-gradient-to-br from-slate-100 to-slate-400 shadow-[0_35px_65px_rgba(16,32,42,0.22)]">
            <span className="absolute -top-3 left-1/4 h-6 w-10 rounded-t bg-amber-600/80" />
            <span className="absolute -top-3 right-1/4 h-6 w-10 rounded-t bg-slate-500/70" />
            <BatteryCharging className="text-[var(--forest)]/45" size={86} strokeWidth={1.2} aria-hidden="true" />
            <span className="absolute bottom-4 font-mono text-xs font-bold text-slate-700/60">12V · {capacityAh}Ah</span>
          </div>
        )}
        {activeImage && <span className="pointer-events-none absolute inset-y-0 left-0 z-20 w-1/3 -translate-x-[180%] skew-x-[-18deg] bg-white/25 blur-md transition duration-1000 ease-out group-hover/gallery:translate-x-[420%]" aria-hidden="true" />}
        <span className="absolute bottom-5 left-5 rounded-full bg-white/85 px-3 py-1.5 font-mono text-xs font-bold text-[var(--forest)]">{sku}</span>
      </div>
      {usableImages.length > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto" role="group" aria-label="Ảnh sản phẩm">
          {usableImages.map((image, index) => (
            <button
              key={image.path}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Xem ảnh ${index + 1} của ${name}`}
              aria-pressed={selectedIndex === index}
              className={`size-20 shrink-0 overflow-hidden rounded-xl border bg-white p-1.5 transition ${selectedIndex === index ? "border-[var(--forest)] ring-2 ring-[var(--forest)]/15" : "border-[var(--line)] hover:border-[var(--forest)]"}`}
            >
              <img src={image.url} alt="" loading="lazy" className="h-full w-full object-contain" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
