"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Scrollbar.module.css";

export default function Scrollbar() {
  const [visible, setVisible] = useState(false);
  const [slider, setSlider] = useState({ top: 0, height: 40 });
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const doc = document.documentElement;
      const scrollY = window.scrollY;
      const total = doc.scrollHeight - window.innerHeight;
      const trackH = window.innerHeight;
      const thumbH = Math.max(40, (window.innerHeight / doc.scrollHeight) * trackH);
      const top = total > 0 ? (scrollY / total) * (trackH - thumbH) : 0;
      setSlider({ top, height: thumbH });
      setVisible(true);
      if (hideTimer.current) clearTimeout(hideTimer.current);
      hideTimer.current = setTimeout(() => setVisible(false), 900);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
      if (hideTimer.current) clearTimeout(hideTimer.current);
    };
  }, []);

  return (
    <div
      className={`${styles.scrollbar} ${visible ? styles.visible : ""}`}
      aria-hidden="true"
    >
      <div className={styles.inner}>
        <div
          className={styles.slider}
          style={{ transform: `translateY(${slider.top}px)`, height: `${slider.height}px` }}
        />
      </div>
    </div>
  );
}
