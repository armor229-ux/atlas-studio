"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./HeroStage.module.css";

/**
 * Mounts the WebGL hero stage inside the existing masked .stage container.
 * Falls back to the static capture if WebGL is unavailable or the model
 * fails to load (the reference site has no such fallback — it shows nothing).
 */
export default function HeroStage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let stage: import("./hero-stage/HeroStage").HeroStage | null = null;
    let ro: ResizeObserver | null = null;
    let cancelled = false;

    // dynamic import keeps three.js out of the initial JS payload
    import("./hero-stage/HeroStage").then(({ HeroStage: Ctor }) => {
      if (cancelled) return;
      try {
        stage = new Ctor(
          canvas,
          () => document.getElementById("front-hero-copy")?.getBoundingClientRect().width ?? 0,
          () => setFailed(true), // model failed — show the static capture
        );
        // re-run layout when the hero copy resizes (R3F: ResizeObserver -> state)
        const copy = document.getElementById("front-hero-copy");
        if (copy) {
          ro = new ResizeObserver(() => stage?.onCopyResize());
          ro.observe(copy);
        }
      } catch {
        setFailed(true); // no WebGL context
      }
    });

    return () => {
      cancelled = true;
      ro?.disconnect();
      stage?.dispose();
    };
  }, []);

  if (failed) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img className={styles.stageImg} src="/assets/img/hero@2x.png" alt="" />
    );
  }

  return <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />;
}
