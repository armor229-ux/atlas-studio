"use client";
import { useEffect, useState } from "react";

/* Session-gated preloader: concentric ellipses + radial spokes converging
   on a lavender glow, percentage counter at centre. Hard timeout so it
   can never trap the page; skipped for reduced motion / repeat visits. */
export default function Preloader() {
  const [pct, setPct] = useState(0);
  const [gone, setGone] = useState(false);
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    try { if (sessionStorage.getItem("atlas-preloaded")) return; } catch {}
    setShow(true);
    const t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / 1250);
      setPct(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else finish();
    };
    const finish = () => {
      try { sessionStorage.setItem("atlas-preloaded", "1"); } catch {}
      setGone(true);
      setTimeout(() => setShow(false), 650);
    };
    raf = requestAnimationFrame(tick);
    const hard = setTimeout(finish, 2600);
    return () => { cancelAnimationFrame(raf); clearTimeout(hard); };
  }, []);
  if (!show) return null;
  return (
    <div className={`dk-preloader${gone ? " done" : ""}`} aria-hidden="true">
      <span className="dk-pre-spokes" />
      <span className="dk-pre-ellipse e1" /><span className="dk-pre-ellipse e2" />
      <span className="dk-pre-ellipse e3" /><span className="dk-pre-ellipse e4" />
      <span className="dk-pre-glow" />
      <span className="dk-pre-pct" dir="ltr">{pct}%</span>
      <span className="dk-pre-word">ATLAS STUDIO</span>
    </div>
  );
}
