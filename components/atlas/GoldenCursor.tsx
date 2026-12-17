"use client";

import { useEffect, useRef } from "react";

/**
 * Trailing cursor dot — precise pointers only. A small violet dot
 * follows with eased lag and expands into a ring over interactive
 * elements. Touch devices never see it; the native cursor stays
 * visible and text fields keep the native I-beam.
 */
export default function GoldenCursor() {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let x = -100, y = -100, tx = -100, ty = -100, raf = 0, seen = false;
    const loop = () => {
      const k = reduced ? 1 : 0.32;
      x += (tx - x) * k;
      y += (ty - y) * k;
      el.style.transform = `translate3d(${x}px,${y}px,0) translate(-50%,-50%)`;
      if (Math.abs(tx - x) > 0.1 || Math.abs(ty - y) > 0.1) raf = requestAnimationFrame(loop);
      else raf = 0;
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(loop); };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      tx = e.clientX; ty = e.clientY;
      if (!seen) { seen = true; x = tx; y = ty; el.classList.add("on"); }
      const t = e.target as HTMLElement | null;
      const textField = t?.closest("input,textarea,select,[contenteditable='true']");
      const interactive = t?.closest("a,button,[role='button'],label,.dk-master-thumb");
      el.classList.toggle("is-text", !!textField);
      el.classList.toggle("is-hover", !!interactive && !textField);
      el.classList.toggle("is-card", !!t?.closest(".dk-master-thumb") && !textField);
      kick();
    };
    const onLeave = () => el.classList.remove("on");
    const onDown = () => el.classList.add("is-down");
    const onUp = () => el.classList.remove("is-down");

    document.documentElement.classList.add("dk-has-cursor");
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    return () => {
      document.documentElement.classList.remove("dk-has-cursor");
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={ref} className="dk-cursor" aria-hidden="true">
      <span className="dk-cursor-glow" />
      <span className="dk-cursor-ring" />
      <span className="dk-cursor-dot" />
    </div>
  );
}
