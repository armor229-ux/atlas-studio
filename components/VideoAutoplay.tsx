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
    const io = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        const video = ref.current;
        if (!video) return;
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [play]);

  useEffect(() => {
    if (play === undefined) return;
    const video = ref.current;
    if (!video) return;
    if (play) video.play().catch(() => {});
    else video.pause();
  }, [play]);

  return (
    <div ref={wrapRef} className={`${styles.videoAutoplay} ${className}`}>
      <video
        ref={ref}
        src={src}
        poster={poster}
        playsInline
        disablePictureInPicture
        muted
        loop
        preload="none"
      />
    </div>
  );
}
