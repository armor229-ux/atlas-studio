"use client";

import { useEffect, useState } from "react";
import styles from "./Loader.module.css";

/**
 * Loading sequence replica:
 * 1. counter 0 → 100 (Tartufo italic, ~2.4s) over the animated data-stream
 * 2. loader plane fades out, curtain panel (#e9e9e9 + logo) takes over
 * 3. curtain fades, page revealed
 */
export default function Loader() {
  const [pct, setPct] = useState(0);
  const [phase, setPhase] = useState<"count" | "cover" | "open" | "done">("count");

  useEffect(() => {
    // Initial load only: later full navigations (incl. language switches,
    // which cross root layouts) skip the sequence entirely.
    try {
      if (window.sessionStorage.getItem("atlas-loader-seen")) {
        setPct(100);
        setPhase("done");
        return;
      }
      window.sessionStorage.setItem("atlas-loader-seen", "1");
    } catch {
      // storage unavailable: fall through to the normal sequence
    }
    const el = window.document.getElementById("main");
    if (el) el.setAttribute("aria-busy", "true");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setPct(100);
      setPhase("done");
      return;
    }
    const DURATION = 2400;
    const t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / DURATION);
      const eased = 1 - Math.pow(1 - p, 2.2);
      setPct(Math.round(eased * 100));
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setPhase("cover");
        setTimeout(() => setPhase("open"), 350);
        setTimeout(() => {
          setPhase("done");
          const el2 = window.document.getElementById("main");
          if (el2) el2.removeAttribute("aria-busy");
        }, 1250);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  if (phase === "done") return null;

  const digits = String(pct).padStart(3, " ").split("");

  return (
    <>
      {/* Runs before the loader paints on repeat navigations in this
          session, so it never flashes; CSS hides both layers. */}
      <script
        dangerouslySetInnerHTML={{
          __html:
            "try{if(sessionStorage.getItem('atlas-loader-seen'))document.documentElement.dataset.atlasLoaderSeen='1'}catch(e){}",
        }}
      />
      <div
        className={`${styles.loaderVisual} ${phase !== "count" ? styles.complete : ""}`}
        aria-hidden="true"
      >
        <div className={styles.plane}>
          <div className={styles.dataStream}>
            <div className={styles.stream}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/img/svg-stream.svg" alt="" />
            </div>
            <div className={styles.glow} />
          </div>
          <p className={`${styles.label} typo h3`}>
            <em>
              {digits.map((d, i) =>
                d === " " ? null : (
                  <span key={i} className={styles.digit}>
                    {d}
                  </span>
                )
              )}
              <span>%</span>
            </em>
          </p>
        </div>
      </div>
      <div className={`${styles.curtain} ${phase === "open" ? styles.open : ""}`} aria-hidden="true">
        <div className={styles.logoContainer}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/img/atlas-logo-official.svg" alt="Atlas Studio" className={styles.logo} />
        </div>
        <div className={styles.panel} />
      </div>
    </>
  );
}
