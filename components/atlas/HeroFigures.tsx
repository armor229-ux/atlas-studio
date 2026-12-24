"use client";

/**
 * Original Atlas hero figures.
 *
 * The busts/hands artwork was generated specifically for Atlas Studio
 * on 2026-12-23 (no reference model, image, code or asset is reused).
 * Three copies of the same original artwork form depth layers: a base
 * field plus left/right figure layers that lean gently toward the
 * pointer, while the headline moves on a shallower plane. Scroll adds
 * a slower vertical parallax and fade. Touch devices and
 * prefers-reduced-motion keep the finished static composition.
 */
import { useEffect, useRef } from "react";

import { HERO_BASE_IMG as BASE, HERO_LEFT_IMG as LEFT, HERO_RIGHT_IMG as RIGHT } from "./heroFiguresImages";

export default function HeroFigures() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    const hero = root?.closest<HTMLElement>(".vx-hero");
    if (!root || !hero) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let tx = 0;
    let ty = 0;
    let mx = 0;
    let my = 0;
    let visible = true;
    let hasMouse = false;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const start = performance.now();

    const render = () => {
      if (!hasMouse && coarse) {
        const t = (performance.now() - start) / 1000;
        tx = Math.sin(t * 0.45) * 0.38;
        ty = Math.cos(t * 0.36) * 0.28;
      }
      mx += (tx - mx) * 0.09;
      my += (ty - my) * 0.09;
      hero.style.setProperty("--mx", mx.toFixed(4));
      hero.style.setProperty("--my", my.toFixed(4));
      if (visible && (coarse && !hasMouse || Math.abs(tx - mx) > 0.0005 || Math.abs(ty - my) > 0.0005)) {
        raf = requestAnimationFrame(render);
      } else {
        raf = 0;
      }
    };
    const kick = () => {
      if (!raf && visible) raf = requestAnimationFrame(render);
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      hasMouse = true;
      const r = hero.getBoundingClientRect();
      tx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2));
      ty = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - 0.5) * 2));
      kick();
    };
    const onLeave = () => {
      tx = 0;
      ty = 0;
      kick();
    };
    const onScroll = () => {
      const y = Math.min(window.scrollY, window.innerHeight);
      hero.style.setProperty("--hero-scroll", String(Math.round(y)));
    };
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { visible = e.isIntersecting; if (visible) kick(); }),
      { threshold: 0.02 }
    );
    io.observe(hero);
    onScroll();
    if (coarse) kick();
    hero.addEventListener("pointermove", onMove, { passive: true });
    hero.addEventListener("pointerleave", onLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div ref={ref} className="vx-hero-figures" aria-hidden="true">
      <span className="vx-hero-field" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="vx-fig-base" src={BASE} alt="" fetchPriority="high" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="vx-fig vx-fig-left" src={LEFT} alt="" fetchPriority="high" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="vx-fig vx-fig-right" src={RIGHT} alt="" fetchPriority="high" />
      <span className="vx-hero-orbits" />
      <span className="vx-hero-glow" />
      <span className="vx-hero-dots" />
    </div>
  );
}
