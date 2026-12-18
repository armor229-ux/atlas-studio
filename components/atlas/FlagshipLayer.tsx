"use client";
import { useEffect, useRef } from "react";

/* Living atmosphere for the whole page: a restrained particle field
   that drifts on its own, answers the pointer, changes temperature
   with the scene in view, and stops when hidden or reduced motion.
   Plus a scroll progress hairline and magnetic primary buttons. */
export default function FlagshipLayer() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.querySelector<HTMLElement>(".dk");
    /* Scene temperature: sections tint the atmosphere as they pass. */
    const scenes = Array.from(document.querySelectorAll<HTMLElement>(".dk section[id], .dk footer"));
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting && root) root.dataset.scene = (e.target as HTMLElement).id || "footer";
      }),
      { rootMargin: "-42% 0px -42% 0px" }
    );
    scenes.forEach((s) => io.observe(s));

    /* Scroll progress hairline. */
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
        if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    /* Magnetic primary buttons, precise pointers only. */
    const cleanups: Array<() => void> = [];
    if (!reduced && window.matchMedia("(pointer: fine)").matches) {
      document.querySelectorAll<HTMLElement>(".dk .dk-btn, .dk a.dk-talk").forEach((el) => {
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          const x = ((e.clientX - r.left) / r.width - 0.5) * 10;
          const y = ((e.clientY - r.top) / r.height - 0.5) * 6;
          el.style.setProperty("--mag-x", `${x.toFixed(1)}px`);
          el.style.setProperty("--mag-y", `${y.toFixed(1)}px`);
        };
        const leave = () => {
          el.style.setProperty("--mag-x", "0px");
          el.style.setProperty("--mag-y", "0px");
        };
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", leave);
        cleanups.push(() => {
          el.removeEventListener("pointermove", move);
          el.removeEventListener("pointerleave", leave);
        });
      });
    }

    /* Particle atmosphere. */
    const canvas = canvasRef.current;
    let raf = 0;
    let stopParticles = () => {};
    if (canvas && !reduced) {
      const ctx = canvas.getContext("2d");
      if (ctx) {
        const dpr = Math.min(1.5, window.devicePixelRatio || 1);
        let w = 0, h = 0;
        const pointer = { x: -9999, y: -9999 };
        type P = { x: number; y: number; vx: number; vy: number; r: number; warm: boolean; phase: number };
        let pts: P[] = [];
        /* Hairline phosphor moment: the pointer paints fading grid
           dots that decay in place. Capped, offscreen-free, and the
           whole canvas is already gated by reduced motion. */
        type Trail = { x: number; y: number; born: number };
        let trail: Trail[] = [];
        let lastTrail = 0;
        const resize = () => {
          w = window.innerWidth; h = window.innerHeight;
          canvas.width = Math.round(w * dpr);
          canvas.height = Math.round(h * dpr);
          canvas.style.width = `${w}px`;
          canvas.style.height = `${h}px`;
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          const count = w < 700 ? 34 : 72;
          pts = Array.from({ length: count }, (_, i) => ({
            x: Math.random() * w,
            y: Math.random() * h,
            vx: (Math.random() - 0.5) * 0.16,
            vy: -0.05 - Math.random() * 0.16,
            r: 0.7 + Math.random() * 1.7,
            warm: i % 3 === 0,
            phase: Math.random() * Math.PI * 2,
          }));
        };
        resize();
        window.addEventListener("resize", resize);
        const onPointer = (e: PointerEvent) => {
          pointer.x = e.clientX; pointer.y = e.clientY;
          const now = performance.now();
          if (now - lastTrail > 42) {
            lastTrail = now;
            const gx = Math.round(e.clientX / 26) * 26;
            const gy = Math.round(e.clientY / 26) * 26;
            trail.push({ x: gx, y: gy, born: now });
            if (trail.length > 90) trail = trail.slice(-90);
          }
        };
        window.addEventListener("pointermove", onPointer, { passive: true });
        let running = true;
        const onVis = () => { running = !document.hidden; if (running && !raf) raf = requestAnimationFrame(frame); };
        document.addEventListener("visibilitychange", onVis);
        const frame = (t: number) => {
          raf = 0;
          if (!running) return;
          ctx.clearRect(0, 0, w, h);
          const scene = root?.dataset.scene || "top";
          const dark = ["footer"].includes(scene);
          trail = trail.filter((d) => t - d.born < 1100);
          for (const d of trail) {
            const age = (t - d.born) / 1100;
            ctx.beginPath();
            ctx.arc(d.x, d.y, 2.6 * (1 - age) + 0.6, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(109,93,246,${(1 - age) * (dark ? 0.8 : 0.55)})`;
            ctx.fill();
          }
          for (const p of pts) {
            const dx = p.x - pointer.x, dy = p.y - pointer.y;
            const d2 = dx * dx + dy * dy;
            if (d2 < 14400 && d2 > 1) {
              const d = Math.sqrt(d2);
              const f = ((120 - d) / 120) * 0.55;
              p.x += (dx / d) * f;
              p.y += (dy / d) * f;
            }
            p.x += p.vx + Math.sin(t / 2400 + p.phase) * 0.08;
            p.y += p.vy;
            if (p.y < -6) { p.y = h + 6; p.x = Math.random() * w; }
            if (p.x < -6) p.x = w + 6;
            if (p.x > w + 6) p.x = -6;
            const tw = 0.35 + 0.3 * Math.sin(t / 1600 + p.phase * 2);
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = p.warm
              ? `rgba(217,122,74,${dark ? tw * 0.9 : tw * 0.55})`
              : dark
                ? `rgba(246,199,168,${tw * 0.8})`
                : `rgba(74,62,194,${tw * 0.45})`;
            ctx.fill();
          }
          raf = requestAnimationFrame(frame);
        };
        raf = requestAnimationFrame(frame);
        stopParticles = () => {
          window.removeEventListener("resize", resize);
          window.removeEventListener("pointermove", onPointer);
          document.removeEventListener("visibilitychange", onVis);
          if (raf) cancelAnimationFrame(raf);
        };
      }
    }
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      cleanups.forEach((c) => c());
      stopParticles();
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className="dk-atmosphere" aria-hidden="true" />
      <div className="dk-progress" aria-hidden="true"><div ref={barRef} className="dk-progress-bar" /></div>
    </>
  );
}
