"use client";

import { useEffect, useState } from "react";

/**
 * Golden scroll LED — the vertical scroll indicator from the first
 * reference screenshot: a thin subtle line on the right edge with small
 * dots for each section. The active dot glows warm champagne-gold and
 * moves as the user scrolls; clicking a dot smooth-scrolls to its section.
 * Hidden on small screens so it never overlaps content.
 */
const SECTIONS = [
  { id: "top", label: "Home" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "work", label: "Projects" },
  { id: "process", label: "Process" },
  { id: "contact", label: "Contact" },
];

export default function ScrollLed() {
  const [active, setActive] = useState("top");

  useEffect(() => {
    const onScroll = () => {
      const mid = window.scrollY + window.innerHeight * 0.42;
      let current = "top";
      for (const s of SECTIONS) {
        const el = document.getElementById(s.id);
        if (el && el.offsetTop <= mid) current = s.id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <nav className="dk-led" aria-label="Sections">
      <span className="dk-led-line" aria-hidden="true" />
      {SECTIONS.map((s) => (
        <button
          key={s.id}
          type="button"
          className={`dk-led-dot${active === s.id ? " on" : ""}`}
          aria-label={s.label}
          title={s.label}
          onClick={() => document.getElementById(s.id)?.scrollIntoView({ behavior: "smooth" })}
        />
      ))}
    </nav>
  );
}
