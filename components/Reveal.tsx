"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Reveal wrapper — fades / rises content into view on scroll.
 * Mirrors the original `reveal` + `revealrise` modules.
 */
export default function Reveal({
  children,
  rise = false,
  delay = 0,
  duration = 0.7,
  distance = 120,
  className = "",
  as: Tag = "div",
}: {
  children: React.ReactNode;
  rise?: boolean;
  delay?: number;
  duration?: number;
  distance?: number;
  className?: string;
  as?: "div" | "section" | "li" | "span";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -5% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref as never}
      className={`reveal ${rise ? "rise" : ""} ${inView ? "inView" : ""} ${className}`}
      style={
        {
          "--reveal-delay": `${delay}s`,
          "--reveal-duration": `${duration}s`,
          "--reveal-distance": `${distance}px`,
        } as React.CSSProperties
      }
    >
      {children}
    </Tag>
  );
}
