"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useLang } from "@/components/LanguageProvider";
import { PROJECTS, tr, type Lang } from "./data";
import Header from "./Header";

/* Original Atlas halftone form: twin Atlas peaks inside a Moroccan arch,
   rendered as a dot-matrix gradient (violet crown to peach base).
   Mirrored at both hero edges, facing the centred headline. */
function HalftoneForm({ side }: { side: "left" | "right" }) {
  const gid = `vy-grad-${side}`;
  const pid = `vy-dots-${side}`;
  return (
    <svg className={`vy-form vy-form-${side}`} viewBox="0 0 420 640" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={gid} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="150" y2="640">
          <stop offset="0%" stopColor="#6d5df6" />
          <stop offset="42%" stopColor="#a07fd6" />
          <stop offset="72%" stopColor="#e59a7e" />
          <stop offset="100%" stopColor="#f2b183" />
        </linearGradient>
        <pattern id={pid} width="13" height="13" patternUnits="userSpaceOnUse">
          <circle cx="3.2" cy="3.2" r="2.7" fill={`url(#${gid})`} />
        </pattern>
        <radialGradient id={`vy-fade-${side}`} cx="0.5" cy="0.42" r="0.75">
          <stop offset="55%" stopColor="#fff" stopOpacity="1" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <mask id={`vy-mask-${side}`}>
          <rect width="420" height="640" fill={`url(#vy-fade-${side})`} />
        </mask>
      </defs>
      <g mask={`url(#vy-mask-${side})`}>
        <path
          d="M210 18 C300 90 372 190 388 330 L404 640 L16 640 L32 330 C48 190 120 90 210 18 Z"
          fill={`url(#${pid})`}
          opacity="0.9"
        />
        <path
          d="M52 640 L168 300 L228 452 L292 252 L392 640 Z"
          fill={`url(#${pid})`}
          opacity="0.75"
        />
      </g>
    </svg>
  );
}

export default function Hero() {
  const { lang } = useLang();
  const l = (lang === "ar" || lang === "fr" ? lang : "en") as Lang;
  const heroRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".dk-hero-anim", { y: 34, opacity: 0 }, { y: 0, opacity: 1, duration: 1.05, stagger: 0.11, ease: "power3.out", delay: 0.1 });
      gsap.fromTo(".vy-form", { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 1.5, stagger: 0.14, ease: "power2.out" });
    }, heroRef);
    return () => ctx.revert();
  }, []);
  return (
    <section className="dk-hero" id="top" ref={heroRef}>
      <Header />
      <div className="vy-orbit vy-orbit-1" aria-hidden="true" />
      <div className="vy-orbit vy-orbit-2" aria-hidden="true" />
      <HalftoneForm side="left" />
      <HalftoneForm side="right" />
      <div className="dk-hero-inner">
        <p className="dk-eyebrow dk-hero-anim"><span className="dk-eyebrow-dot" aria-hidden="true" />{tr(l, "hero.eyebrow2")}</p>
        <h1 className="dk-hero-anim">
          {tr(l, "hero.line1")} {tr(l, "hero.line2")}
          <br />
          {tr(l, "hero.line3a")} <em>{tr(l, "hero.line3b")}</em>
        </h1>
        <p className="dk-hero-sub dk-hero-anim">{tr(l, "hero.support")}</p>
        <div className="dk-hero-actions dk-hero-anim">
          <a href="#work" className="dk-btn dk-btn-gold">{tr(l, "hero.explore")} <span aria-hidden="true">{l === "ar" ? "←" : "→"}</span></a>
        </div>
      </div>
      <div className="dk-marquee" aria-label={tr(l, "work.brands")}>
        <div className="dk-marquee-track" aria-hidden="true">
          {[0, 1].map((copy) => (
            <span key={copy} className="dk-marquee-set">
              {PROJECTS.map((p) => (
                <span key={p.id} className="dk-marquee-item">{p.name}<i>·</i></span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
