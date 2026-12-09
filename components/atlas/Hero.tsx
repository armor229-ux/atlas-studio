"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useLang } from "@/components/LanguageProvider";
import { HERO_IMG, tr, type Lang } from "./data";
import Header from "./Header";

export default function Hero({ onReel }: { onReel: () => void }) {
  const { lang } = useLang();
  const l = (lang === "ar" || lang === "fr" ? lang : "en") as Lang;
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".dk-hero-anim",
        { y: 36, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.1, stagger: 0.12, ease: "power3.out", delay: 0.15 }
      );
      gsap.fromTo(
        ".dk-hero-img",
        { scale: 1.12, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.6, ease: "power2.out" }
      );
    }, heroRef);
    return () => ctx.revert();
  }, []);

  const onHeroMouse = (e: React.MouseEvent) => {
    const r = heroRef.current?.getBoundingClientRect();
    if (!r) return;
    setMouse({ x: (e.clientX - r.left) / r.width - 0.5, y: (e.clientY - r.top) / r.height - 0.5 });
  };

  return (
    <section className="dk-hero" id="top" ref={heroRef} onMouseMove={onHeroMouse}>
      <Header inHero />
      <div className="dk-hero-bg" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="dk-hero-img"
          src={HERO_IMG}
          alt=""
          fetchPriority="high"
          style={{ transform: `translate(${mouse.x * -14}px, ${mouse.y * -10}px) scale(1.06)` }}
        />
        <div className="dk-hero-shade" />
        <div className="dk-hero-glow" style={{ transform: `translate(${mouse.x * 40}px, ${mouse.y * 30}px)` }} />
        <svg className="dk-hero-arc" viewBox="0 0 640 420" fill="none" aria-hidden="true">
          <path d="M-20 400 C 180 260, 420 120, 660 -20" stroke="url(#arcGold)" strokeWidth="1.5" />
          <defs>
            <linearGradient id="arcGold" x1="0" y1="420" x2="640" y2="0" gradientUnits="userSpaceOnUse">
              <stop stopColor="#d8b98a" stopOpacity="0" />
              <stop offset="0.55" stopColor="#d8b98a" stopOpacity="0.75" />
              <stop offset="1" stopColor="#d8b98a" stopOpacity="0.15" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      <div className="dk-hero-inner">
        <p className="dk-eyebrow dk-hero-anim">
          {tr(l, "hero.eyebrow2")} <span className="dk-eyebrow-line" />
        </p>
        <h1 className="dk-hero-anim">
          {tr(l, "hero.line1")}
          <br />
          {tr(l, "hero.line2")}
          <br />
          {tr(l, "hero.line3a")} <em>{tr(l, "hero.line3b")}</em>
        </h1>
        <p className="dk-hero-sub dk-hero-anim">{tr(l, "hero.support")}</p>
        <div className="dk-hero-actions dk-hero-anim">
          <a href="#work" className="dk-btn dk-btn-gold">
            {tr(l, "hero.explore")} <span>→</span>
          </a>
          <button type="button" className="dk-reel-btn" onClick={onReel}>
            <span className="dk-play" aria-hidden="true">
              <svg width="13" height="14" viewBox="0 0 13 14" fill="currentColor">
                <path d="M1 1.5 L12 7 L1 12.5 Z" />
              </svg>
            </span>{" "}
            {tr(l, "hero.reel")}
          </button>
        </div>
      </div>
      <div className="dk-hero-card dk-hero-anim" aria-label="06 premium projects">
        <strong>06</strong>
        <span>{tr(l, "hero.count")}</span>
        <i className="dk-bars" aria-hidden="true">
          <b />
          <b />
          <b />
          <b />
        </i>
      </div>
      <a href="#work" className="dk-scroll" aria-label={tr(l, "hero.scroll")}>
        <span className="dk-mouse">
          <i />
        </span>{" "}
        {tr(l, "hero.scroll")}
      </a>
    </section>
  );
}
