"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./FooterStage.module.css";

/**
 * Mounts the WebGL stage inside the footer's masked .stage strip — the same
 * scene as the hero (same model, gestures, sway, camera), rendered with the
 * footer palette: gray halftone figures (#6D6D6D / #ADADAD dots) over white
 * backdrop dots, exactly like voyc.ai's footer (`<Stage footer />`).
 * Falls back to the previous static capture only if WebGL/model fails.
 */
export default function FooterStage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let stage: import("./hero-stage/HeroStage").HeroStage | null = null;
    let cancelled = false;

    import("./hero-stage/HeroStage").then(({ HeroStage: Ctor }) => {
      if (cancelled) return;
      try {
        stage = new Ctor(
          canvas,
          () => 0, // footer has no #front-hero-copy — fixed 480px fallback
          () => setFailed(true),
          "footer",
        );
      } catch {
        setFailed(true); // no WebGL context
      }
    });

    return () => {
      cancelled = true;
      stage?.dispose();
    };
  }, []);

  if (failed) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img className={styles.fallbackImg} src="/assets/img/hero@2x.png" alt="" />
    );
  }

  return <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />;
}
