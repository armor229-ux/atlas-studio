"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./VideoAutoplay.module.css";

/**
 * Muted looping video that autoplays when scrolled into view
 * (mirrors the original videoAutoplay module). When `play` is provided it
 * takes over from the visibility check — used by the features accordion,
 * where only the active feature's video plays.
 */
export default function VideoAutoplay({
  src,
  poster,
  className = "",
  play,
}: {
  src: string;
  poster: string;
  className?: string;
  play?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || play !== undefined) return;
    // Hysteresis: start at 25% visible, stop only when fully out of view.
    // A single threshold toggled play/pause (poster<->video swap) repeatedly
    // while scrolling across the boundary, which read as shaking previews.
    const io = new IntersectionObserver(
      ([entry]) =>
        setInView((prev) =>
          entry.intersectionRatio >= 0.25 ? true : entry.isIntersecting ? prev : false
        ),
      { threshold: [0, 0.25] }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [play]);

  /* play only when wanted, on screen, tab visible, motion allowed;
     the poster background shows otherwise */
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const apply = () => {
      const want = play !== undefined ? play : inView;
      if (want && !document.hidden && !reduced) video.play().catch(() => {});
      else video.pause();
    };
    apply();
    document.addEventListener("visibilitychange", apply);
    return () => document.removeEventListener("visibilitychange", apply);
  }, [play, inView]);

  return (
    <div
      ref={wrapRef}
      className={`${styles.videoAutoplay} ${className}`}
      style={{
        backgroundImage: `url(${poster})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <video
        ref={ref}
        src={src}
        poster={poster}
        playsInline
        disablePictureInPicture
        muted
        loop
        preload="metadata"
      />
    </div>
  );
}
