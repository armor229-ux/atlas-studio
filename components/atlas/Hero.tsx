"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLang } from "@/components/LanguageProvider";
import { PROJECTS, tr, type Lang } from "./data";
import Header from "./Header";
import { PROFILE } from "./heroImages";

/* Atlas hero, monochrome replacement direction: the studio's own
   halftone profile bust, monumental and grayscale, behind a giant
   staggered three-line headline anchored in the lower half. Small
   labels sit in the corners; a hairline proof row and the project
   marquee close the first screen. All copy is Atlas's existing copy,
   split across the stagger without changing a word. */
export default function Hero() {
  const { lang } = useLang();
  const l = (lang === "ar" || lang === "fr" ? lang : "en") as Lang;
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      if (reduced) return;
      gsap.fromTo(
        ".dk-hero-anim",
        { y: 44, opacity: 0, filter: "blur(10px)" },
        { y: 0, opacity: 1, filter: "blur(0px)", duration: 1.1, stagger: 0.12, ease: "power3.out", delay: 0.08 }
      );
      gsap.fromTo(
        ".dk-hero-bust",
        { opacity: 0, scale: 1.07 },
        { opacity: 1, scale: 1, duration: 1.8, ease: "power2.out" }
      );
      gsap.fromTo(
        ".dk-hero-fade",
        { opacity: 0 },
        { opacity: 1, duration: 1, delay: 0.55, ease: "power2.out" }
      );
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: () => "+=" + Math.round(window.innerHeight * 0.8),
          scrub: 0.4,
        },
      });
      tl.to(".dk-hero-bust", { scale: 1.06, yPercent: 4, opacity: 0.45 }, 0)
        .to(".dk-hero-inner", { y: -34, opacity: 0.55 }, 0);
    }, heroRef);

    const hero = heroRef.current;
    let raf = 0;
    let cleanupMouse = () => {};
    if (hero && !reduced && window.matchMedia("(pointer: fine)").matches) {
      let tx = 0, ty = 0, cx = 0, cy = 0;
      const tick = () => {
        cx += (tx - cx) * 0.055;
        cy += (ty - cy) * 0.055;
        hero.style.setProperty("--px", `${(cx * 20).toFixed(2)}px`);
        hero.style.setProperty("--py", `${(cy * 12).toFixed(2)}px`);
        if (Math.abs(tx - cx) > 0.0006 || Math.abs(ty - cy) > 0.0006) {
          raf = requestAnimationFrame(tick);
        } else raf = 0;
      };
      const onMove = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        if (window.scrollY > hero.offsetHeight) return;
        tx = Math.max(-1, Math.min(1, (e.clientX / window.innerWidth - 0.5) * 2));
        ty = Math.max(-1, Math.min(1, (e.clientY / window.innerHeight - 0.5) * 2));
        if (!raf) raf = requestAnimationFrame(tick);
      };
      window.addEventListener("pointermove", onMove, { passive: true });
      cleanupMouse = () => window.removeEventListener("pointermove", onMove);
    }
    return () => { cleanupMouse(); if (raf) cancelAnimationFrame(raf); ctx.revert(); };
  }, []);

  const line2 = tr(l, "hero.line2");
  const splitAt = line2.indexOf(" ");
  const headA = tr(l, "hero.line1");
  const headB = splitAt > 0 ? line2.slice(0, splitAt) : line2;
  const headC = splitAt > 0 ? line2.slice(splitAt + 1) : "";

  return (
    <section className="dk-hero" id="top" ref={heroRef}>
      <Header />
      <div className="dk-hero-bust" aria-hidden="true">
        <div className="dk-hero-bust-drift">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="dk-hero-bust-img" src={PROFILE} alt="" draggable={false} />
        </div>
      </div>
      <div className="dk-hero-scrim" aria-hidden="true" />

      <div className="dk-hero-inner">
        <p className="dk-eyebrow dk-hero-label dk-hero-anim">{tr(l, "hero.eyebrow2")}</p>
        <h1>
          <span className="dk-hline dk-hline-1 dk-hero-anim">{headA}</span>
          <span className="dk-hline dk-hline-2 dk-hero-anim">
            <span className="dk-hero-pill" aria-hidden="true">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={PROFILE} alt="" draggable={false} />
            </span>
            <span>{headB}</span>
          </span>
          <span className="dk-hline dk-hline-3 dk-hero-anim">{headC}</span>
        </h1>
        <p className="dk-hero-line3 dk-hero-anim">
          {tr(l, "hero.line3a")} {tr(l, "hero.line3b")}
        </p>

        <div className="dk-hero-bottom dk-hero-fade">
          <div className="dk-hero-left">
            <p className="dk-hero-sub">{tr(l, "hero.support")}</p>
            <div className="dk-hero-actions">
              <a href="#work" className="dk-btn dk-btn-gold">
                {tr(l, "hero.explore")} <span aria-hidden="true">{l === "ar" ? "←" : "→"}</span>
              </a>
              <a href="#pricing" className="dk-btn dk-btn-ghost">{tr(l, "nav.pricing")}</a>
            </div>
          </div>
          <p className="dk-hero-scroll" aria-hidden="true">({tr(l, "hero.scroll")})</p>
          <div className="dk-hero-meta" aria-hidden="true">
            <span>{l === "ar" ? "حرّك للاستكشاف" : l === "fr" ? "BOUGEZ POUR EXPLORER" : "MOVE TO EXPLORE"}</span>
            <span dir="ltr">FÈS · MOROCCO</span>
          </div>
        </div>
      </div>

      <ul className="dk-hero-proof dk-hero-fade">
        <li><b dir="ltr">06</b><span>{tr(l, "hero.stat1")}</span></li>
        <li><b dir="ltr">EN · FR · AR</b><span>{tr(l, "hero.count")}</span></li>
        <li><b dir="ltr">50%</b><span>{tr(l, "hero.stat3")}</span></li>
      </ul>

      <div className="dk-marquee" dir="ltr" aria-label={tr(l, "work.brands")}>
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
