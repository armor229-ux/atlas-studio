"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useLang } from "@/components/LanguageProvider";
import { HERO_IMG, PROJECTS, tr, type Lang } from "./data";
import Header from "./Header";

export default function Hero({ onReel }: { onReel: () => void }) {
  const { lang } = useLang();
  const l = (lang === "ar" || lang === "fr" ? lang : "en") as Lang;
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  // Cleaned hero photograph (baked-in "06" card removed), lazy-loaded
  // so FR First Load JS is unchanged. EN and AR use it: the live glass
  // card is translucent, so the baked card in the reference photograph
  // showed through as a duplicated ghost ("06", label and border
  // doubled) behind the live one. Until the chunk arrives the
  // reference photograph shows; it is same-origin and lands
  // immediately. FR keeps the exact reference photograph.
  const [cleanImg, setCleanImg] = useState<string | null>(null);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (l === "fr" || cleanImg) return;
    let live = true;
    import("./heroArImage").then((m) => {
      if (live) setCleanImg(m.HERO_IMG_AR);
    });
    return () => {
      live = false;
    };
  }, [l, cleanImg]);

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
              uncropped. The live "06" card sits at the reference card's
              exact position and size; EN/AR use the cleaned photograph
              (baked card removed) so no duplicate shows through the
              translucent glass. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {/* EN/AR use the same photograph with the baked-in "06" card
              removed, so nothing duplicates behind the translucent
              live card. FR keeps the exact reference photograph. */}
          <img className="dk-hero-img" src={l !== "fr" && cleanImg ? cleanImg : HERO_IMG} alt="" fetchPriority="high" />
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
          <div className="dk-hero-card dk-hero-anim" aria-label="06 websites, live">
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
      <div className="dk-marquee" aria-hidden="true">
        <div className="dk-marquee-track">
          {[0, 1].map((copy) => (
            <span key={copy} className="dk-marquee-set">
              {PROJECTS.map((p) => (
                <span key={p.id} className="dk-marquee-item">{p.name}<i>·</i></span>
              ))}
            </span>
          ))}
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
