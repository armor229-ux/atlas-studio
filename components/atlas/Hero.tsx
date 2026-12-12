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
  // Arabic-only hero photograph (baked-in "06" card removed), lazy-loaded
  // so EN/FR First Load JS is unchanged. Until it arrives the reference
  // photograph shows; the chunk is same-origin and lands immediately.
  const [arImg, setArImg] = useState<string | null>(null);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (l !== "ar" || arImg) return;
    let live = true;
    import("./heroArImage").then((m) => {
      if (live) setArImg(m.HERO_IMG_AR);
    });
    return () => {
      live = false;
    };
  }, [l, arImg]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".dk-hero-anim",
        { y: 36, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.1, stagger: 0.12, ease: "power3.out", delay: 0.15 }
      );
      gsap.fromTo(
        ".dk-hero-photo",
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
      <div className="dk-hero-bg">
        <div
          className="dk-hero-photo"
          style={{ transform: `translate(${mouse.x * -14}px, ${mouse.y * -10}px) scale(1.06)` }}
        >
          {/* Exact building photograph from the first reference screenshot:
              tree, building, lit ground floor with LED lights, golden arc.
              Height-matched to the hero band so the whole photo shows
              uncropped. The live "06" card sits exactly over the card baked
              into the screenshot, so the baked one never shows through. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {/* Arabic uses the same photograph with the baked-in "06" card
              removed: the live card sits on the left in RTL, so it no
              longer covers the baked one. EN/FR keep the exact reference. */}
          <img className="dk-hero-img" src={l === "ar" && arImg ? arImg : HERO_IMG} alt="" fetchPriority="high" />
          {/* Golden arc overlay — traces the arc exactly as it renders on
              screen (photo-local (169,0) -> (64,120) -> (12,180)), so it
              lands on the photo's own dim arc and extends its lower sweep
              over the tree, like the FIRST reference screenshot. */}
          <svg className="dk-hero-arc-svg" viewBox="0 0 677 500" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <filter id="dk-arc-blur" x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="2.5" />
              </filter>
            </defs>
            <path d="M 169,-10 Q 112,55 64,120 L 12,180" fill="none" stroke="#d8b98a" strokeWidth="5" opacity="0.38" filter="url(#dk-arc-blur)" strokeLinecap="round" />
            <path d="M 169,-10 Q 112,55 64,120 L 12,180" fill="none" stroke="#d8b98a" strokeWidth="2" opacity="1" strokeLinecap="round" />
          </svg>
          <div className="dk-hero-card dk-hero-anim" aria-label="06 premium projects">
            <div className="dk-hero-card-text">
              <strong>06</strong>
              <span>{tr(l, "hero.count")}</span>
            </div>
            <i className="dk-bars" aria-hidden="true">
              <b />
              <b />
              <b />
              <b />
            </i>
          </div>
        </div>
        <div className="dk-hero-shade" />
        <div className="dk-hero-glow" style={{ transform: `translate(${mouse.x * 40}px, ${mouse.y * 30}px)` }} />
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
            {tr(l, "hero.explore")} <span>{l === "ar" ? "←" : "→"}</span>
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
      <a href="#work" className="dk-scroll" aria-label={tr(l, "hero.scroll")}>
        <span className="dk-mouse">
          <i />
        </span>{" "}
        {tr(l, "hero.scroll")}
      </a>
    </section>
  );
}
