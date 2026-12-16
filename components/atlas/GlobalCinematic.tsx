"use client";

/**
 * GLOBAL CINEMATIC ARCHITECTURE — one stage for the whole website.
 *
 * Depth compositing: the Energy Fibres scene renders in two passes
 * sharing one timeline/camera/formation state — a full back stage
 * behind the DOM and a near-camera foreground strand pass above it,
 * so fibres occupy real space in front of and behind the interface. One global scroll-progress system maps the page's
 * real anchor positions onto one normalized story timeline
 * (Hero → About → Services → six project worlds → Process/Pricing →
 * Contact iris), exponential smoothing drives WebGL + DOM together,
 * and scrolling backwards reverses the entire environment. There is
 * no isolated showroom and no second scroll controller.
 *
 * Fallback: no WebGL2 or prefers-reduced-motion renders no canvas at
 * all and the conventional opaque site remains fully readable.
 */

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { PROJECTS } from "./data";
import type { EfShared } from "./showroom/EnergyFibres";

const EnergyFibres = dynamic(() => import("./showroom/EnergyFibres"), {
  ssr: false,
  loading: () => null,
});

/* Anchor id → story progress on the engine's formation timeline.
   Formation dwells in the engine: fan 0–.11, wall .17, brush .23,
   structure .29–.36, hourglass .42, projects .455–.79 (centres
   .4725 + i*.06), braid .85–.905, iris .965–1. */
const STOPS: [string, number][] = [
  ["top", 0.02],
  ["about", 0.2],
  ["story", 0.29],
  ["services", 0.36],
  ["work", 0.435],
  ...PROJECTS.map((p, i) => [`project-${p.id}`, 0.4725 + i * 0.06] as [string, number]),
  ["process", 0.87],
  ["pricing", 0.92],
  ["contact", 0.985],
];

function webgl2Available(): boolean {
  try {
    return !!document.createElement("canvas").getContext("webgl2");
  } catch {
    return false;
  }
}

export default function GlobalCinematic({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<"pending" | "on" | "off">("pending");
  const [quality, setQuality] = useState<"high" | "low">("high");
  const [visible, setVisible] = useState(true);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const threadRef = useRef<HTMLElement | null>(null);
  const shared = useRef<EfShared>({
    progress: 0.02,
    pointer: { x: 0, y: 0 },
    accent: PROJECTS[0].accent,
  });

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setMode(webgl2Available() && !reduced ? "on" : "off");
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    setQuality(coarse || window.innerWidth < 1024 ? "low" : "high");
    const onVis = () => setVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  /* The one global scroll engine. */
  useEffect(() => {
    if (mode !== "on") return;
    let raf = 0;
    let last = performance.now();
    let stops: { y: number; p: number }[] = [];
    let measuredAt = 0;

    const measure = () => {
      const vh = window.innerHeight;
      stops = STOPS.flatMap(([id, p]) => {
        const el = document.getElementById(id);
        if (!el) return [];
        const y = el.getBoundingClientRect().top + window.scrollY - vh * 0.32;
        return [{ y: Math.max(y, 0), p }];
      }).sort((a, b) => a.y - b.y);
      // enforce monotone y so interpolation never runs backwards
      for (let i = 1; i < stops.length; i++)
        if (stops[i].y <= stops[i - 1].y) stops[i].y = stops[i - 1].y + 1;
      measuredAt = performance.now();
    };
    measure();

    const targetAt = (scrollY: number) => {
      if (!stops.length) return 0;
      if (scrollY <= stops[0].y) return stops[0].p;
      for (let i = 1; i < stops.length; i++) {
        if (scrollY <= stops[i].y) {
          const a = stops[i - 1];
          const b = stops[i];
          const t = (scrollY - a.y) / Math.max(b.y - a.y, 1);
          // smoothstep between anchors: resting tangents at each act
          const s = t * t * (3 - 2 * t);
          return a.p + (b.p - a.p) * s;
        }
      }
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const tail = max > stops[stops.length - 1].y
        ? (scrollY - stops[stops.length - 1].y) / (max - stops[stops.length - 1].y)
        : 1;
      return Math.min(stops[stops.length - 1].p + tail * 0.015, 1);
    };

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      // re-measure periodically: images/fonts/language can shift anchors
      if (now - measuredAt > 1600) measure();
      const target = targetAt(window.scrollY);
      const dt = Math.min((now - last) / 1000, 0.25);
      last = now;
      const k = 1 - Math.exp(-dt * 4.6);
      const s = shared.current;
      s.progress += (target - s.progress) * k;
      if (Math.abs(target - s.progress) < 0.00004) s.progress = target;
      const p = s.progress;

      let idx = 0;
      let best = 1e9;
      PROJECTS.forEach((_, i) => {
        const d = Math.abs(p - (0.4725 + i * 0.06));
        if (d < best) { best = d; idx = i; }
      });
      s.accent = PROJECTS[idx].accent;

      const root = rootRef.current;
      if (root) {
        root.style.setProperty("--story-progress", p.toFixed(4));
        const act = p < 0.14 ? "1" : p < 0.325 ? "2" : p < 0.42 ? "3" : p < 0.825 ? "4" : p < 0.945 ? "5" : "6";
        if (root.dataset.act !== act) root.dataset.act = act;
        if (root.dataset.project !== String(idx)) root.dataset.project = String(idx);
      }
      if (threadRef.current)
        threadRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
    };
    raf = requestAnimationFrame(tick);

    const onPointer = (e: PointerEvent) => {
      shared.current.pointer = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -((e.clientY / window.innerHeight) * 2 - 1),
      };
    };
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("resize", measure);
    };
  }, [mode]);

  return (
    <div
      ref={rootRef}
      className="dk-global"
      data-cinematic={mode === "off" ? "off" : "on"}
    >
      {mode === "on" && (
        <div className="dk-global-stage" aria-hidden="true">
          <EnergyFibres shared={shared} quality={quality} running={visible} />
          <span className="dk-global-vignette" />
          <span className="dk-global-thread"><i ref={threadRef} /></span>
        </div>
      )}
      <div className="dk-global-content">{children}</div>
      {mode === "on" && (
        <div className="dk-global-front" aria-hidden="true">
          {/* Foreground fibre pass: same scene state/timeline/camera as
              the back stage, near-camera strands composited above the
              DOM so fibres pass in front of type and project planes.
              Pointer-events none — interface stays fully usable. */}
          <EnergyFibres shared={shared} quality={quality} running={visible} layer="front" />
        </div>
      )}
    </div>
  );
}
