"use client";

import { useEffect, useRef, type PointerEvent, type ReactNode } from "react";

export function HeroMotion({ children }: { children: ReactNode }) {
  const section = useRef<HTMLElement>(null);
  const bounds = useRef<DOMRect | null>(null);
  const frame = useRef<number | null>(null);
  const enabled = useRef(false);
  const rippleLayer = useRef<HTMLDivElement>(null);
  const ripples = useRef(new Map<Animation, HTMLElement>());
  const lastRipple = useRef({ time: 0, x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0, px: 0, py: 0 });
  const current = useRef({ x: 0, y: 0, px: 0, py: 0 });

  function reset() {
    if (frame.current !== null) cancelAnimationFrame(frame.current);
    frame.current = null;
    bounds.current = null;
    section.current?.style.removeProperty("--hero-x");
    section.current?.style.removeProperty("--hero-y");
    section.current?.removeAttribute("data-pointer-active");
    ripples.current.forEach((node, animation) => { animation.cancel(); node.remove(); });
    ripples.current.clear();
  }

  useEffect(() => {
    const preference = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    const update = () => {
      enabled.current = preference.matches;
      if (!preference.matches) reset();
    };
    const observer = new IntersectionObserver(([entry]) => {
      section.current?.setAttribute("data-in-view", String(entry.isIntersecting));
      if (!entry.isIntersecting) reset();
    }, { threshold: 0 });
    if (section.current) observer.observe(section.current);
    update();
    preference.addEventListener("change", update);
    window.addEventListener("scroll", reset, { passive: true });
    window.addEventListener("resize", reset);
    window.addEventListener("blur", reset);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", update);
      window.removeEventListener("scroll", reset);
      window.removeEventListener("resize", reset);
      window.removeEventListener("blur", reset);
      reset();
    };
  }, []);

  function animatePointer() {
    const position = current.current;
    const destination = target.current;
    for (const key of ["x", "y", "px", "py"] as const) {
      position[key] += (destination[key] - position[key]) * 0.2;
    }
    const node = section.current;
    node?.style.setProperty("--hero-x", String(position.x));
    node?.style.setProperty("--hero-y", String(position.y));
    node?.style.setProperty("--hero-pointer-x", `${position.px}px`);
    node?.style.setProperty("--hero-pointer-y", `${position.py}px`);
    const moving = Math.abs(destination.px - position.px) + Math.abs(destination.py - position.py) > 0.3;
    frame.current = moving ? requestAnimationFrame(animatePointer) : null;
  }

  function addRipple(x: number, y: number) {
    const now = performance.now();
    const previous = lastRipple.current;
    if (!rippleLayer.current || now - previous.time < 140 || Math.hypot(x - previous.x, y - previous.y) < 35 || ripples.current.size >= 6) return;
    lastRipple.current = { time: now, x, y };
    const node = document.createElement("span");
    node.className = "store-hero-ripple";
    node.style.left = `${x}px`;
    node.style.top = `${y}px`;
    rippleLayer.current.append(node);
    const animation = node.animate(
      [{ opacity: 0.35, transform: "scale(.35)" }, { opacity: 0, transform: "scale(2.8)" }],
      { duration: 1100, easing: "cubic-bezier(.22, 1, .36, 1)", fill: "forwards" },
    );
    ripples.current.set(animation, node);
    animation.onfinish = () => { node.remove(); ripples.current.delete(animation); };
  }

  function move(event: PointerEvent<HTMLElement>) {
    if (!enabled.current || event.pointerType === "touch") return;
    bounds.current ??= event.currentTarget.getBoundingClientRect();
    const x = Math.max(-1, Math.min(1, ((event.clientX - bounds.current.left) / bounds.current.width) * 2 - 1));
    const y = Math.max(-1, Math.min(1, ((event.clientY - bounds.current.top) / bounds.current.height) * 2 - 1));
    const pointerX = event.clientX - bounds.current.left;
    const pointerY = event.clientY - bounds.current.top;
    target.current = { x, y, px: pointerX, py: pointerY };
    if (!section.current?.hasAttribute("data-pointer-active")) current.current = { ...target.current };
    section.current?.setAttribute("data-pointer-active", "true");
    if (frame.current === null) frame.current = requestAnimationFrame(animatePointer);
    addRipple(pointerX, pointerY);
  }

  return (
    <section ref={section} className="store-hero" aria-labelledby="store-hero-title" onPointerMove={move} onPointerLeave={reset} onPointerCancel={reset}>
      <div className="store-hero-pattern" aria-hidden="true" />
      <div ref={rippleLayer} className="store-hero-ripples" aria-hidden="true" />
      {children}
    </section>
  );
}
