"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function ScrollReveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const animations = new Set<Animation>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          observer.unobserve(entry.target);
          if (preference.matches) continue;
          const element = entry.target as HTMLElement;
          const direction = element.dataset.reveal;
          const transform =
            direction === "left"
              ? "translate3d(-32px, 0, 0)"
              : direction === "right"
                ? "translate3d(32px, 0, 0)"
                : direction === "scale"
                  ? "translate3d(0, 18px, 0) scale(0.96)"
                  : "translate3d(0, 24px, 0)";
          const animation = element.animate(
            [
              { opacity: 0, transform },
              { opacity: 1, transform: "translate3d(0, 0, 0) scale(1)" },
            ],
            {
              duration: 780,
              delay: Math.min(Number(element.dataset.revealDelay || 0), 480),
              easing: "cubic-bezier(.22, 1, .36, 1)",
              fill: "backwards",
            },
          );
          animations.add(animation);
          animation.onfinish = () => animations.delete(animation);
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" },
    );

    root.current?.querySelectorAll("[data-reveal]").forEach((element) => observer.observe(element));
    const reduceMotion = () => {
      if (preference.matches) {
        animations.forEach((animation) => animation.cancel());
        animations.clear();
      }
    };
    preference.addEventListener("change", reduceMotion);
    return () => {
      observer.disconnect();
      animations.forEach((animation) => animation.cancel());
      preference.removeEventListener("change", reduceMotion);
    };
  }, []);

  return (
    <div ref={root} className={`home-design ${className}`.trim()}>
      {children}
    </div>
  );
}
