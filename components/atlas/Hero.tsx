"use client";

/**
 * ACT 01 — opening composition, rebuilt from zero.
 * No photograph, no hero container, no glass card: the visitor enters
 * the fibre environment directly. Giant outlined ATLAS lettering is
 * part of the spatial composition (foreground strands cross it),
 * the headline is split across the frame with editorial offsets,
 * and "06" survives only as a typographic index, not a card.
 */

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useLang } from "@/components/LanguageProvider";
import { tr, type Lang } from "./data";
import Header from "./Header";

export default function Hero({ onReel }: { onReel: () => void }) {
  const { lang } = useLang();
  const l = (lang === "ar" || lang === "fr" ? lang : "en") as Lang;
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".dk-hero2-anim",
        { y: 54 },
        { y: 0, duration: 1.25, stagger: 0.14, ease: "power3.out", delay: 0.2 }
      );
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <section className="dk-hero2" id="top" ref={heroRef}>
      <Header inHero />
      <span className="dk-hero2-atlas" aria-hidden="true">ATLAS</span>
      <div className="dk-hero2-inner">
        <p className="dk-hero2-kicker dk-hero2-anim">
          {tr(l, "ef.act1.kicker")} <span aria-hidden="true" />
        </p>
        <h1 className="dk-hero2-title">
          <span className="dk-hero2-line dk-hero2-anim">{tr(l, "hero.line1").split(" ").map((w, i) => (<span key={i} className="dk-word" style={{ animationDelay: `${0.25 + i * 0.16}s` }}>{w}{" "}</span>))}</span>
          <span className="dk-hero2-line dk-hero2-shift dk-hero2-anim">{tr(l, "hero.line2").split(" ").map((w, i) => (<span key={i} className="dk-word" style={{ animationDelay: `${0.55 + i * 0.16}s` }}>{w}{" "}</span>))}</span>
          <span className="dk-hero2-line dk-hero2-anim">
            {tr(l, "hero.line3a")} <em>{tr(l, "hero.line3b")}</em>
          </span>
        </h1>
        <div className="dk-hero2-row dk-hero2-anim">
          <p className="dk-hero2-sub">{tr(l, "ef.act1.sub")}</p>
          <div className="dk-hero2-actions">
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
      </div>
      <div className="dk-hero2-index dk-hero2-anim" aria-label="06 premium projects">
        <strong dir="ltr">06</strong>
        <span>{tr(l, "hero.count")}</span>
        <i aria-hidden="true" />
      </div>
      <a href="#about" className="dk-hero2-scroll" aria-label={tr(l, "hero.scroll")}>
        <span aria-hidden="true" />
        {tr(l, "ef.act1.scroll")}
      </a>
    </section>
  );
}
