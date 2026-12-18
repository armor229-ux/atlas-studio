"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLang } from "@/components/LanguageProvider";
import { PROJECTS, tr, type Lang } from "./data";
import Header from "./Header";
import { PROFILE } from "./heroImages";

/* Original Atlas hero artwork: a faceless classical human bust in
   three-quarter profile — smooth head silhouette with no facial
   features — rendered in halftone dots (violet back of head
   dissolving to peach front and hand), created for Atlas. Mirrored
   at both hero edges so the two busts face the centred headline. */
function HalftoneForm({ side }: { side: "left" | "right" }) {
  /* ONE clean figure per side. The earlier sliced torso/face/hand
     layers duplicated the figure: the torso slice still contained
     the head and hand, so moving the upper layers revealed ghost
     copies underneath. A single image cannot duplicate; life comes
     from autonomous wavy sway (CSS, runs before any mouse input)
     plus a mouse lean whose rotation pivot sits low, so the head
     and hand travel furthest and the base stays planted. */
  return (
    <div className={`vy-form vy-form-${side}`} aria-hidden="true">
      <div className="vy-figure">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="vy-figure-img" src={PROFILE} alt="" draggable={false} />
        <div className="vy-shimmer" />
      </div>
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
      gsap.fromTo(".vy-form", { opacity: 0, y: 26 }, { opacity: () => (window.innerWidth <= 700 ? 0.4 : window.innerWidth <= 1020 ? 0.52 : 0.74), y: 0, duration: 1.5, stagger: 0.14, ease: "power2.out" });
      if (!reduced) {
        /* Scroll-linked hero, deliberately gentle and short: a slight
           grow/drift over the first half-viewport of scroll, then the
           figures settle — they must not keep morphing for the whole
           hero height (that read as lag and hid the mouse reaction).
           Scrubbed — reverses exactly on scroll up. */
        const tl = gsap.timeline({ defaults: { ease: "none" },
          scrollTrigger: { trigger: heroRef.current, start: "top top", end: () => "+=" + Math.round(window.innerHeight * 0.55), scrub: 0.35 } });
        tl.to(".vy-form-left", { scale: 1.09, xPercent: -3, yPercent: 5 }, 0)
          .to(".vy-form-right", { scale: 1.09, scaleX: -1.09, xPercent: 3, yPercent: 5 }, 0)
          .to(".vy-orbit", { scale: 1.08, opacity: 0.5 }, 0)
          .to(".dk-hero-inner", { y: -40, opacity: 0.45 }, 0)
          .to(".dk-hero-cool", { opacity: 0.7 }, 0);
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
        /* Fast enough to be clearly seen following the cursor. */
        current += (target - current) * 0.16;
        if (Math.abs(target - current) < 0.0004) current = target;
        const scale = Math.min(1, window.innerWidth / 1440);
        /* Whole-figure drift plus a low-pivot lean: at the extremes
           the base moves ~34px while head/hand, ~700px above the
           pivot, travel roughly 34 + tan(3.6deg)*700 ≈ 78px. */
        hero.style.setProperty("--mx-fig", `${(current * 34 * scale).toFixed(2)}px`);
        hero.style.setProperty("--mx-rot", `${(current * 3.6).toFixed(3)}deg`);
        if (current !== target) raf = requestAnimationFrame(tick);
        else raf = 0;
      };
      const onMove = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        /* Listen on window, not just the hero box: the fixed header
           and marquee sit above parts of the hero, and moves there
           must still register while the hero is on screen. */
        if (window.scrollY > hero.offsetHeight) return;
        target = Math.max(-1, Math.min(1, (e.clientX / window.innerWidth - 0.5) * 2));
        if (!raf) raf = requestAnimationFrame(tick);
      };
      window.addEventListener("pointermove", onMove, { passive: true });
      cleanupMouse = () => window.removeEventListener("pointermove", onMove);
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
      <div className="vy-depth-halo" aria-hidden="true" />
      <div className="vy-depth-ring" aria-hidden="true" />
      <div className="dk-mix-ghost" aria-hidden="true" dir="ltr">ATLAS</div>
      <div className="dk-mix-ring" aria-hidden="true"><i /><i /><i /></div>
      <div className="dk-mix-chrome" aria-hidden="true"><span /></div>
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
          <a href="#pricing" className="dk-btn dk-btn-ghost">{tr(l, "nav.pricing")}</a>
        </div>
        <ul className="dk-hero-proof dk-hero-anim">
          <li><b dir="ltr">06</b><span>{tr(l, "hero.stat1")}</span></li>
          <li><b dir="ltr">EN · FR · AR</b><span>{tr(l, "hero.count")}</span></li>
          <li><b dir="ltr">50%</b><span>{tr(l, "hero.stat3")}</span></li>
        </ul>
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
