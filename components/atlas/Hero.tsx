"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLang } from "@/components/LanguageProvider";
import { PROJECTS, tr, type Lang } from "./data";
import Header from "./Header";
import { PROFILE_TORSO, PROFILE_FACE, PROFILE_HAND } from "./heroImages";

/* Original Atlas hero artwork: a faceless classical human bust in
   three-quarter profile — smooth head silhouette with no facial
   features — rendered in halftone dots (violet back of head
   dissolving to peach front and hand), created for Atlas. Mirrored
   at both hero edges so the two busts face the centred headline. */
function HalftoneForm({ side }: { side: "left" | "right" }) {
  /* Depth layers sliced from the same original artwork: torso base,
     face/head, and the foreground hand. Mouse X moves each layer a
     different amount (hand most, face least) so the figure feels
     alive; the wrapper keeps the scroll zoom. */
  return (
    <div className={`vy-form vy-form-${side}`} aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="vy-layer vy-layer-torso" src={PROFILE_TORSO} alt="" draggable={false} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="vy-layer vy-layer-face" src={PROFILE_FACE} alt="" draggable={false} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="vy-layer vy-layer-hand" src={PROFILE_HAND} alt="" draggable={false} />
      <div className="vy-shimmer" />
    </div>
  );
}

export default function Hero() {
  const { lang } = useLang();
  const l = (lang === "ar" || lang === "fr" ? lang : "en") as Lang;
  const heroRef = useRef<HTMLElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      gsap.fromTo(".dk-hero-anim", { y: 34, opacity: 0 }, { y: 0, opacity: 1, duration: 1.05, stagger: 0.11, ease: "power3.out", delay: 0.1 });
      gsap.fromTo(".vy-form", { opacity: 0, y: 26 }, { opacity: () => (window.innerWidth <= 700 ? 0.4 : window.innerWidth <= 1020 ? 0.46 : 0.62), y: 0, duration: 1.5, stagger: 0.14, ease: "power2.out" });
      if (!reduced) {
        /* Scroll-linked hero: forms grow/crop, headline exits faster,
           background cools to the next scene so there is no seam.
           Scrubbed — reverses exactly on scroll up. */
        const tl = gsap.timeline({ defaults: { ease: "none" },
          scrollTrigger: { trigger: heroRef.current, start: "top top", end: "bottom top", scrub: 0.6 } });
        tl.to(".vy-form-left", { scale: 1.24, xPercent: -7, yPercent: 14 }, 0)
          .to(".vy-form-right", { scale: 1.24, scaleX: -1.24, xPercent: 7, yPercent: 14 }, 0)
          .to(".vy-orbit", { scale: 1.18, opacity: 0.35 }, 0)
          .to(".dk-hero-inner", { y: -90, opacity: 0.15 }, 0)
          .to(".dk-hero-cool", { opacity: 1 }, 0);
      }
    }, heroRef);
    /* Live mouse reaction, measured on the reference: both figures
       drift the same horizontal direction as the cursor, depth-graded
       (hands ~82px at the extremes, face ~16px, torso ~10px), no
       vertical movement, centre is neutral, smooth proportional
       settle with no overshoot. Mouse X only; touch and
       reduced-motion stay static. */
    const hero = heroRef.current;
    let raf = 0;
    let cleanupMouse = () => {};
    if (hero && !reduced && window.matchMedia("(pointer: fine)").matches) {
      let target = 0;
      let current = 0;
      const tick = () => {
        current += (target - current) * 0.11;
        if (Math.abs(target - current) < 0.0004) current = target;
        const scale = Math.min(1, window.innerWidth / 1440);
        hero.style.setProperty("--mx-hand", `${(current * 82 * scale).toFixed(2)}px`);
        hero.style.setProperty("--mx-face", `${(current * 16 * scale).toFixed(2)}px`);
        hero.style.setProperty("--mx-torso", `${(current * 10 * scale).toFixed(2)}px`);
        if (current !== target) raf = requestAnimationFrame(tick);
        else raf = 0;
      };
      const onMove = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        const r = hero.getBoundingClientRect();
        target = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2));
        if (!raf) raf = requestAnimationFrame(tick);
      };
      hero.addEventListener("pointermove", onMove);
      cleanupMouse = () => hero.removeEventListener("pointermove", onMove);
    }
    return () => { cleanupMouse(); if (raf) cancelAnimationFrame(raf); ctx.revert(); };
  }, []);
  return (
    <section className="dk-hero" id="top" ref={heroRef}>
      <Header />
      <div className="dk-hero-cool" aria-hidden="true" />
      <div className="vy-spokes" aria-hidden="true" />
      <div className="vy-orbit vy-orbit-1" aria-hidden="true" />
      <div className="vy-orbit vy-orbit-2" aria-hidden="true" />
      <HalftoneForm side="left" />
      <HalftoneForm side="right" />
      <div className="dk-hero-inner">
        <p className="dk-eyebrow dk-hero-anim"><span className="dk-eyebrow-dot" aria-hidden="true" />{tr(l, "hero.eyebrow2")}</p>
        <h1 className="dk-hero-anim">
          <span className="dk-line"><span>{tr(l, "hero.line1")} {tr(l, "hero.line2")}</span></span>
          <span className="dk-line"><span>{tr(l, "hero.line3a")} <em>{tr(l, "hero.line3b")}</em></span></span>
        </h1>
        <p className="dk-hero-sub dk-hero-anim">{tr(l, "hero.support")}</p>
        <div className="dk-hero-actions dk-hero-anim">
          <a href="#work" className="dk-btn dk-btn-gold">{tr(l, "hero.explore")} <span aria-hidden="true">{l === "ar" ? "←" : "→"}</span></a>
        </div>
      </div>
      <div className="dk-hero-micro" aria-hidden="true">
        <span>{l === "ar" ? "حرّك للاستكشاف" : l === "fr" ? "BOUGEZ POUR EXPLORER" : "MOVE TO EXPLORE"}</span>
        <span dir="ltr">+ {tr(l, "hero.scroll").toUpperCase()} +</span>
        <span dir="ltr">FÈS · MOROCCO</span>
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
