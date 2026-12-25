"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Headline — typo heading with the em letter-wave animation,
 * triggered when scrolled into view.
 */
export default function Headline({
  level = "h2",
  as,
  extra = "",
  children,
}: {
  level?: "h1" | "h2" | "h3" | "h4" | "h5";
  /* semantic tag when it must differ from the visual typo level */
  as?: "h1" | "h2" | "h3" | "h4" | "h5";
  extra?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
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
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const Tag = (as ?? level) as "h1" | "h2" | "h3" | "h4" | "h5";

  return (
    <Tag ref={ref} className={`typo ${level} headline ${inView ? "inView" : ""} ${extra}`}>
      {children}
    </Tag>
  );
}
