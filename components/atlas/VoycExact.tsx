"use client";

/**
 * Atlas Studio homepage in the Voyc composition (local preview):
 * fixed transparent header, centred modest headline between two
 * dot-matrix figures, chapter fields, showcase screen, three white
 * cards, pinned 01–04 node-diagram chapter, FAQ, gradient final CTA,
 * giant-wordmark footer. Layout/motion follow the 2026-12-22 live
 * study; all code, copy, colours, fonts and artwork are Atlas's own.
 * No Voyc branding, text, proprietary assets or fonts are used.
 */
import React, { useEffect, useRef, useState } from "react";
import { useLang } from "@/components/LanguageProvider";
import { CSS } from "./styles";
import { VOYC_CSS } from "./voycStyles";
import { LOGO_IMG, PLANS, PROJECTS, tr, type Lang } from "./data";
import FaqCalculator, { WhatsAppFloat } from "./FaqCalculator";
import ContactSection from "./ContactSection";
import HeroFigures from "./HeroFigures";
import Lenis from "lenis";

type Copy = Record<Lang, string>;
const C: Record<string, Copy> = {
  heroA: { en: "A website customers", fr: "Un site que vos clients", ar: "موقع يتذكّره" },
  heroEm: { en: "remember.", fr: "retiennent.", ar: "زبناؤك." },
  heroB: { en: "Built to", fr: "Conçu pour", ar: "ومبنيّ" },
  heroEm2: { en: "sell.", fr: "vendre.", ar: "ليبيع." },
  heroSub: {
    en: "Complete websites for restaurants, cafés, hotels and shops.",
    fr: "Des sites complets pour restaurants, cafés, hôtels et boutiques.",
    ar: "مواقع كاملة للمطاعم والمقاهي والفنادق والمتاجر.",
  },
  scaleLabel: { en: "Why Atlas", fr: "Pourquoi Atlas", ar: "لماذا أطلس" },
  scaleH: { en: "Catch the customers who", fr: "Captez les clients qui", ar: "اكسب الزبائن الذين" },
  scaleEm: { en: "search first.", fr: "cherchent d'abord.", ar: "يبحثون أولًا." },
  scaleH2: { en: "Grow what your place does", fr: "Développez ce que votre lieu fait", ar: "وكبّر ما يميّز مكانك" },
  scaleEm2: { en: "best.", fr: "le mieux.", ar: "فعلًا." },
  scaleLede: {
    en: "Most customers meet you on a phone before they meet you in person. Your site is that first meeting — make it count.",
    fr: "La plupart des clients vous rencontrent sur un téléphone avant de vous rencontrer en personne. Votre site est cette première rencontre.",
    ar: "معظم الزبائن يلتقون بك على الهاتف قبل أن يلتقوا بك شخصيًا. موقعك هو ذلك اللقاء الأول — اجعله يستحق.",
  },
  showLabel: { en: "Selected work", fr: "Réalisations", ar: "أعمال مختارة" },
  showH: { en: "Six complete websites,", fr: "Six sites complets,", ar: "ستة مواقع كاملة،" },
  showEm: { en: "live right now.", fr: "en ligne dès maintenant.", ar: "مباشرة الآن." },
  showLede: {
    en: "Not mock-ups. Open one, use the menu, try the booking — this is the standard your site is built to.",
    fr: "Pas des maquettes. Ouvrez-en un, utilisez le menu, essayez la réservation — c'est le niveau de votre futur site.",
    ar: "ليست نماذج. افتح واحدًا، جرّب القائمة والحجز — هذا هو مستوى موقعك القادم.",
  },
  svcLabel: { en: "What Atlas does", fr: "Ce que fait Atlas", ar: "ماذا يفعل أطلس" },
  svcH: { en: "Everything handled,", fr: "Tout est pris en charge,", ar: "كل شيء مُدار،" },
  svcEm: { en: "start to finish.", fr: "du début à la fin.", ar: "من البداية إلى النهاية." },
  cardsLabel: { en: "Pricing", fr: "Tarifs", ar: "الأسعار" },
  cardsH: { en: "Three prices. That is", fr: "Trois prix. C'est", ar: "ثلاثة أسعار. هذه هي" },
  cardsEm: { en: "the whole list.", fr: "toute la liste.", ar: "القائمة كاملة." },
  cardsLede: {
    en: "50% to start, 50% on delivery. You approve the finished site before the final payment.",
    fr: "50% pour démarrer, 50% à la livraison. Vous approuvez le site fini avant le paiement final.",
    ar: "50% للبدء و50% عند التسليم. توافق على الموقع المكتمل قبل الدفع النهائي.",
  },
  pinLabel: { en: "How it works", fr: "Comment ça marche", ar: "كيف نعمل" },
  footerMain: { en: "Main", fr: "Principal", ar: "الرئيسية" },
  footerStudio: { en: "Studio", fr: "Studio", ar: "الاستوديو" },
  footerLang: { en: "Language", fr: "Langue", ar: "اللغة" },
  madeIn: { en: "Made in Fès, Morocco", fr: "Conçu à Fès, Maroc", ar: "صُنع في فاس، المغرب" },
  openSite: { en: "Open live site", fr: "Ouvrir le site", ar: "افتح الموقع" },
  coreSub: { en: "One studio", fr: "Un seul studio", ar: "استوديو واحد" },
  diagramTitle: { en: "Your next customer, already looking", fr: "Votre prochain client cherche déjà", ar: "زبونك القادم يبحث الآن" },
  prev: { en: "Previous project", fr: "Projet précédent", ar: "المشروع السابق" },
  next: { en: "Next project", fr: "Projet suivant", ar: "المشروع التالي" },
  desktopView: { en: "Desktop", fr: "Bureau", ar: "حاسوب" },
  feature1: { en: "See it live, then decide", fr: "Voyez-le en ligne, puis décidez", ar: "شاهده مباشرة، ثم قرّر" },
  feature2: { en: "One site, three languages", fr: "Un site, trois langues", ar: "موقع واحد، ثلاث لغات" },
  feature3: { en: "Pay the rest on delivery", fr: "Le reste à la livraison", ar: "والباقي عند التسليم" },
  mobileView: { en: "Mobile", fr: "Mobile", ar: "هاتف" },
};
const c = (l: Lang, k: string) => C[k][l];

function Letters({ text, em, base }: { text: string; em?: boolean; base: number }) {
  let i = base;
  return (
    <>
      {text.split(" ").map((word, wi) => (
        <span key={wi} className="vx-word">
          {[...word].map((ch, ci) => (
            <span key={ci} className="vx-ch" style={{ animationDelay: `${(i++) * 26}ms` }}>
              {em ? <em>{ch}</em> : ch}
            </span>
          ))}
          {wi < text.split(" ").length - 1 ? "\u00A0" : ""}
        </span>
      ))}
    </>
  );
}

export default function VoycExact() {
  const { lang, setLang } = useLang();
  const l = (lang === "ar" || lang === "fr" ? lang : "en") as Lang;
  const [menu, setMenu] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [headHidden, setHeadHidden] = useState(false);
  const [feature, setFeature] = useState(0);
  const featurePause = useRef(false);
  const [proj, setProj] = useState(0);
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");
  const [frameLoaded, setFrameLoaded] = useState(false);
  const [scene, setScene] = useState(0);
  const [progress, setProgress] = useState(0);
  const pinRef = useRef<HTMLDivElement>(null);
  const showRef = useRef<HTMLDivElement>(null);
  const showPause = useRef(false);
  const [showInView, setShowInView] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      // Downloaded-source header behaviour: hide on scroll down, return on scroll up.
      if (y <= 180) { setHeadHidden(false); lastY = y; }
      else if (y > lastY + 24) { setHeadHidden(true); lastY = y; }
      else if (y < lastY - 24) { setHeadHidden(false); lastY = y; }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Smooth scroll + full-site scroll storytelling (2026-12-24):
  // Lenis drives GSAP ScrollTrigger; each main chapter pins briefly
  // while its own content evolves with scroll, then releases.
  // Audit: hero/about/work/services/pricing pin (desktop/tablet);
  // process already pins via its 3600px sticky wrap (orbits scrub);
  // FAQ/calculator/contact are forms — scrub-reveal only, never
  // pinned (usability); footer wordmark scrubs. Mobile: no pinning
  // (tall chapters), same scrub animations. Reduced-motion: none.
  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true, syncTouch: false, anchors: true, respectReducedMotion: true });
    let ctx: { revert: () => void } | undefined;
    let rafId = 0;
    let cancelled = false;
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      import("gsap").then(async ({ gsap }) => {
        const { ScrollTrigger } = await import("gsap/ScrollTrigger");
        if (cancelled) return;
        gsap.registerPlugin(ScrollTrigger);
        lenis.on("scroll", ScrollTrigger.update);
        const tick = (time: number) => lenis.raf(time * 1000);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);
        rafId = requestAnimationFrame(() => ScrollTrigger.refresh());
        const mm = gsap.matchMedia();
        ctx = mm;
        // Pinning is CSS-sticky wraps (React-safe); GSAP scrubs content.
        const pin = (trigger: string, _end: string, build: (tl: gsap.core.Timeline) => void) => {
          const wrap = document.querySelector(trigger)?.closest(".vx-story-wrap") || trigger;
          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: { trigger: wrap, start: "top top", end: "bottom bottom", scrub: 0.6, invalidateOnRefresh: true },
          });
          build(tl);
        };
        const scrub = (trigger: string, build: (tl: gsap.core.Timeline) => void) => {
          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: { trigger, start: "top 85%", end: "top 25%", scrub: 0.6, invalidateOnRefresh: true },
          });
          build(tl);
        };
        const chapters: Array<[string, string, (tl: gsap.core.Timeline) => void]> = [
          [".vx-hero", "+=55%", (tl) => {
            tl.fromTo(".vx-hero-mid", { y: 0, scale: 1, opacity: 1 }, { y: -70, scale: 0.96, opacity: 0.25 }, 0)
              .fromTo(".vx-proof", { y: 0, opacity: 1 }, { y: 40, opacity: 0 }, 0)
              .fromTo(".vx-hero .vx-figures, .vx-hero canvas", { scale: 1 }, { scale: 1.08 }, 0);
          }],
          ["#about", "+=75%", (tl) => {
            tl.fromTo("#about .vx-diagram-panel", { x: -60, rotate: -2, opacity: 0.4 }, { x: 0, rotate: 0, opacity: 1 }, 0)
              .fromTo("#about .vx-scale-list > *", { y: 46, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.12 }, 0.1)
              .fromTo("#about .vx-bars i", { scaleY: 0.2 }, { scaleY: 1, stagger: 0.08, transformOrigin: "bottom" }, 0.2);
          }],
          ["#work", "+=65%", (tl) => {
            tl.fromTo("#work .vx-show-head", { y: 50, opacity: 0.3 }, { y: 0, opacity: 1 }, 0)
              .fromTo("#work .vx-screen", { scale: 0.92, y: 60 }, { scale: 1, y: 0 }, 0)
              .fromTo("#work .vx-proj-pills", { y: 34, opacity: 0 }, { y: 0, opacity: 1 }, 0.45);
          }],
          ["#services", "+=75%", (tl) => {
            tl.fromTo("#services .vx-statement-circles i", { scale: 0.6, rotate: -14, opacity: 0.3 }, { scale: 1, rotate: 0, opacity: 1, stagger: 0.1 }, 0)
              .fromTo("#services .vx-svc-row", { x: 70, opacity: 0 }, { x: 0, opacity: 1, stagger: 0.14 }, 0.1);
          }],
          ["#pricing", "+=65%", (tl) => {
            tl.fromTo("#pricing .vx-card", { y: 90, rotate: 2, opacity: 0 }, { y: 0, rotate: 0, opacity: 1, stagger: 0.16 }, 0)
              .fromTo("#pricing .vx-card.pop", { scale: 1 }, { scale: 1.03 }, 0.6);
          }],
        ];
        mm.add("(min-width: 768px)", () => { chapters.forEach(([t, e, b]) => pin(t, e, b)); });
        mm.add("(max-width: 767px)", () => { chapters.forEach(([t, , b]) => scrub(t, b)); });
        // Process already pinned by sticky wrap: scrub its orbits.
        gsap.fromTo(".vx-orbits", { rotate: -8 }, {
          rotate: 8, ease: "none",
          scrollTrigger: { trigger: ".vx-pin-wrap", start: "top top", end: "bottom bottom", scrub: 0.6 },
        });
        // Forms/footer: gentle scrub, never pinned.
        scrub(".vx-footer", (tl) => {
          tl.fromTo(".vx-wordmark", { y: 80, opacity: 0.25 }, { y: 0, opacity: 1 }, 0);
        });
        ScrollTrigger.refresh();
      }).catch(() => { /* storytelling is progressive enhancement */ });
    } else {
      const loop = (time: number) => { lenis.raf(time); rafId = requestAnimationFrame(loop); };
      rafId = requestAnimationFrame(loop);
    }
    return () => { cancelled = true; cancelAnimationFrame(rafId); ctx?.revert(); lenis.destroy(); };
  }, [l]);

  // Demos rotate on their own while the showcase is on screen;
  // pause on hover/focus, when off-screen, tab hidden, or
  // reduced-motion. Manual arrows/pills reset the timer (proj dep).
  useEffect(() => {
    const el = showRef.current;
    if (!el) return;
    const io = new IntersectionObserver((es) => es.forEach((e) => setShowInView(e.isIntersecting)), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!showInView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (!showPause.current && !document.hidden) { setProj((v) => (v + 1) % PROJECTS.length); setFrameLoaded(false); }
    }, 5500);
    return () => window.clearInterval(id);
  }, [showInView, proj]);

  // Source product-features chapter: three timed accordion states (8s in DOM).
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (!featurePause.current) setFeature((f) => (f + 1) % 3);
    }, 8000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (!langOpen) return;
    const onDown = (e: MouseEvent) => { if (langRef.current && !langRef.current.contains(e.target as Node)) setLangOpen(false); };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [langOpen]);

  useEffect(() => {
    const els = document.querySelectorAll(".vx .vx-reveal, .vx .reveal");
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { threshold: 0.01, rootMargin: "0px 0px 12% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [l]);

  useEffect(() => {
    let raf = 0;
    let ticking = false;
    const update = () => {
      ticking = false;
      const el = pinRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) return;
      const total = el.offsetHeight - window.innerHeight;
      const p = Math.min(1, Math.max(0, -r.top / total));
      setProgress(p);
      setScene(Math.min(3, Math.floor(p * 4)));
    };
    const onScroll = () => { if (!ticking) { ticking = true; raf = requestAnimationFrame(update); } };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, []);

  const goScene = (i: number) => {
    const el = pinRef.current;
    if (!el) return;
    const total = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: el.offsetTop + (total * (i + 0.5)) / 4, behavior: "smooth" });
  };

  const choosePlan = (key: string) => {
    window.dispatchEvent(new CustomEvent("atlas-plan", { detail: key }));
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const nav = [
    { href: "#work", key: "nav.work" },
    { href: "#services", key: "nav.services" },
    { href: "#pricing", key: "nav.pricing" },
    { href: "#process", key: "nav.process" },
  ] as const;
  const LANGS = [
    { code: "en" as Lang, name: "English" },
    { code: "fr" as Lang, name: "Français" },
    { code: "ar" as Lang, name: "العربية" },
  ];
  const steps = [1, 2, 3, 4].map((n) => ({ t: tr(l, `proc.${n}t`), d: tr(l, `proc.${n}d`) }));
  const services = [1, 2, 3, 4].map((n) => ({ t: tr(l, `svc.${n}t`), d: tr(l, `svc.${n}d`) }));
  const active = PROJECTS[proj];

  return (
    <div className="dk vx" dir={l === "ar" ? "rtl" : "ltr"}>
      <style>{CSS}</style>
      <style>{VOYC_CSS}</style>

      {/* fixed transparent header */}
      <header className={`vx-head${scrolled ? " scrolled" : ""}${headHidden ? " hidden" : ""}`}>
        <a href="#top" className="vx-brand" aria-label="Atlas Studio">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={LOGO_IMG} alt="" height={34} /><span className="vx-brand-word">ATLAS STUDIO</span>
        </a>
        <nav className="vx-nav" aria-label="Main">
          {nav.map((n) => <a key={n.href} href={n.href}>{tr(l, n.key)}</a>)}
          <div className="vx-lang" ref={langRef}>
            <button type="button" className="vx-lang-btn" aria-haspopup="true" aria-expanded={langOpen} aria-label="Language" onClick={() => setLangOpen((o) => !o)}>
              {l.toUpperCase()} <span aria-hidden="true">▾</span>
            </button>
            {langOpen && (
              <ul className="vx-lang-menu" role="menu" aria-label="Language">
                {LANGS.map((it) => (
                  <li key={it.code}>
                    <button type="button" role="menuitem" data-lang={it.code} className={l === it.code ? "on" : ""}
                      onClick={() => { setLang(it.code); setLangOpen(false); setMenu(false); }}>
                      <span>{it.name}</span>{l === it.code && <span aria-hidden="true">✓</span>}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <a href="#contact" className="vx-pill vx-pill-gold">{tr(l, "nav.cta")}</a>
          <button type="button" className="vx-burger" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>
            {menu ? "✕" : "☰"}
          </button>
        </nav>
      </header>
      {menu && (
        <div className="vx-mmenu">
          {[...nav, { href: "#contact", key: "nav.contact" } as const].map((n) => (
            <a key={n.href} href={n.href} onClick={() => setMenu(false)}>{tr(l, n.key)}</a>
          ))}
          <div className="vx-mmenu-langs">
            {LANGS.map((it) => (
              <button key={it.code} type="button" className={l === it.code ? "on" : ""} onClick={() => { setLang(it.code); setMenu(false); }}>{it.name}</button>
            ))}
          </div>
        </div>
      )}

      {/* 1 — hero 100vh */}
      <div className="vx-story-wrap" style={{ "--story": "55svh" } as React.CSSProperties}>
      <section className="vx-hero" id="top">
        <HeroFigures />
        <div className="vx-hero-mid">
          <h1>
            {l === "ar" ? (
              <>{c(l, "heroA")} <em>{c(l, "heroEm")}</em><br />{c(l, "heroB")} <em>{c(l, "heroEm2")}</em></>
            ) : (
              <>
                <Letters text={c(l, "heroA")} base={0} />{" "}
                <Letters text={c(l, "heroEm")} em base={22} />
                <br />
                <Letters text={c(l, "heroB")} base={34} />{" "}
                <Letters text={c(l, "heroEm2")} em base={42} />
              </>
            )}
          </h1>
          <p className="vx-hero-sub">{c(l, "heroSub")}</p>
          <a href="#contact" className="vx-pill vx-pill-gold vx-hero-cta">{tr(l, "nav.cta")}</a>
        </div>
        <div className="vx-proof" aria-label={tr(l, "hero.live")}>
          {PROJECTS.map((p) => (
            <a key={p.id} href={p.url} target="_blank" rel="noreferrer">
              {p.name}<span className="vx-proof-cat">{p.cat[l]}</span>
            </a>
          ))}
        </div>
      </section>
      </div>

      {/* 2 — scale chapter ~900 */}
      <div className="vx-story-wrap" style={{ "--story": "75svh" } as React.CSSProperties}>
      <section className="vx-chapter vx-field-grey" id="about">
        <div className="vx-reveal">
          <span className="vx-label"><i />{c(l, "scaleLabel")}</span>
          <h2>{c(l, "scaleH")} <em>{c(l, "scaleEm")}</em><br />{c(l, "scaleH2")} <em>{c(l, "scaleEm2")}</em></h2>
          <p className="vx-lede">{c(l, "scaleLede")}</p>
        </div>
        <div className="vx-scale-split vx-reveal">
          <div className="vx-diagram-panel" aria-hidden="true">
            <div className="vx-panel-bar"><i /><i /><i /><span>atlas-studio</span></div>
            <p className="vx-panel-title">{c(l, "diagramTitle")}</p>
            <div className="vx-signal-card">
              <span className="vx-label"><i />{PROJECTS[0].name}</span>
              <b>{PROJECTS[0].blurb[l]}</b>
              <span className="vx-signal-cta">{c(l, "openSite")} {l === "ar" ? "←" : "→"}</span>
            </div>
            {PROJECTS.slice(1, 5).map((pr, i) => (
              <span key={pr.id} className={`vx-float-chip fc${i}`}>{pr.name} · {pr.cat[l]}</span>
            ))}
            <div className="vx-bars">
              {[38,62,45,78,55,90,66,100,72,84,58,95,70,88,64,92,76,68,98,80,60,86,74,94].map((h, i) => (
                <i key={i} style={{ height: `${h}%` }} className={i > 15 ? "hot" : ""} />
              ))}
            </div>
          </div>
          <div className="vx-scale-list" onMouseEnter={() => { featurePause.current = true; }} onMouseLeave={() => { featurePause.current = false; }} onFocus={() => { featurePause.current = true; }} onBlur={() => { featurePause.current = false; }}>
            {[{ n: "01", v: "6+", h: c(l, "feature1"), t: tr(l, "hero.stat1") }, { n: "02", v: "3", h: c(l, "feature2"), t: tr(l, "about.s2") }, { n: "03", v: "50%", h: c(l, "feature3"), t: tr(l, "hero.stat3") }].map((it, i) => (
              <button key={it.n} type="button" className={`vx-scale-item${feature === i ? " active" : ""}`} aria-expanded={feature === i} onClick={() => setFeature(i)}>
                <span className="vx-feature-timeline" aria-hidden="true">{feature === i && <i key={feature} />}</span>
                <span className="vx-num">{it.n}</span><span className="vx-feature-copy"><strong>{it.h}</strong><p>{it.v} {it.t}</p></span>
              </button>
            ))}
            <div className="vx-chips">
              {PROJECTS.map((pr) => (
                <span key={pr.id} className="vx-chip"><b>{pr.name}</b> · {pr.cat[l]}</span>
              ))}
            </div>
          </div>
        </div>
      </section>
      </div>

      {/* 3 — showcase chapter ~925 */}
      <div className="vx-story-wrap" style={{ "--story": "65svh" } as React.CSSProperties}>
      <section className="vx-chapter vx-field-gold vx-show" id="work">
        <div className="vx-show-head vx-reveal">
          <div>
            <span className="vx-label gold"><i />{c(l, "showLabel")}</span>
            <h2>{c(l, "showH")} <em>{c(l, "showEm")}</em></h2>
            <p className="vx-lede">{c(l, "showLede")}</p>
          </div>
          <a className="vx-pill vx-pill-ghost" href={active.url} target="_blank" rel="noreferrer">{c(l, "openSite")} {l === "ar" ? "←" : "→"}</a>
        </div>
        <div className="vx-show-tools vx-reveal">
          <div className="vx-device-toggle" role="group" aria-label="Device">
            <button type="button" className={device === "desktop" ? "on" : ""} aria-pressed={device === "desktop"} onClick={() => setDevice("desktop")}>{c(l, "desktopView")}</button>
            <button type="button" className={device === "mobile" ? "on" : ""} aria-pressed={device === "mobile"} onClick={() => setDevice("mobile")}>{c(l, "mobileView")}</button>
          </div>
          <span className="vx-counter" aria-live="polite">0{proj + 1} / 0{PROJECTS.length}</span>
          <div className="vx-arrows">
            <button type="button" aria-label={c(l, "prev")} onClick={() => { setProj((proj + PROJECTS.length - 1) % PROJECTS.length); setFrameLoaded(false); }}>{l === "ar" ? "→" : "←"}</button>
            <button type="button" aria-label={c(l, "next")} onClick={() => { setProj((proj + 1) % PROJECTS.length); setFrameLoaded(false); }}>{l === "ar" ? "←" : "→"}</button>
          </div>
        </div>
        <div ref={showRef} className={`vx-screen vx-reveal${device === "mobile" ? " mobile" : ""}`}
          tabIndex={0} role="region" aria-label={active.name}
          onMouseEnter={() => { showPause.current = true; }} onMouseLeave={() => { showPause.current = false; }}
          onFocus={() => { showPause.current = true; }} onBlur={() => { showPause.current = false; }}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") { setProj((proj + (l === "ar" ? PROJECTS.length - 1 : 1)) % PROJECTS.length); setFrameLoaded(false); }
            if (e.key === "ArrowLeft") { setProj((proj + (l === "ar" ? 1 : PROJECTS.length - 1)) % PROJECTS.length); setFrameLoaded(false); }
          }}>
          {!frameLoaded && (
            <div className="vx-screen-loading vx-screen-poster" aria-hidden="true">
              <span>{active.cat[l]}</span>
              <strong>{active.name}</strong>
              <small>{device === "mobile" ? c(l, "mobileView") : c(l, "desktopView")}</small>
              <i />
            </div>
          )}
          <iframe key={active.id + device} className="vx-demo-frame" src={active.url} title={active.name} loading="lazy" scrolling="no"
            onLoad={(e) => {
              setFrameLoaded(true);
              try {
                const doc = e.currentTarget.contentDocument;
                if (doc) {
                  const st = doc.createElement("style");
                  st.textContent = "html,body{overflow:hidden!important;scrollbar-width:none!important}::-webkit-scrollbar{display:none!important;width:0!important;height:0!important}";
                  doc.head.appendChild(st);
                }
              } catch { /* cross-origin guard: scrolling=no still hides the bar */ }
            }} />
          <span className="vx-rotate-bar" aria-hidden="true">{showInView && <i key={proj} />}</span>
          <div className="vx-screen-bar">
            <div><h3>{active.name}</h3><p>{active.blurb[l]}</p></div>
            <span className="vx-label"><i />{tr(l, "work.live")}</span>
          </div>
        </div>
        <div className="vx-proj-pills" role="tablist" aria-label={tr(l, "work.eyebrow")}>
          {PROJECTS.map((p, i) => (
            <button key={p.id} type="button" role="tab" aria-selected={i === proj} className={i === proj ? "on" : ""} onClick={() => { setProj(i); setFrameLoaded(false); }}>
              {p.name}
            </button>
          ))}
        </div>
        <div className="vx-quote-controls" aria-label={tr(l, "work.eyebrow")}>
          <div className="vx-quote-dots">
            {PROJECTS.map((p, i) => <button key={p.id} type="button" aria-label={p.name} aria-current={i === proj} className={i === proj ? "on" : ""} onClick={() => { setProj(i); setFrameLoaded(false); }} />)}
          </div>
        </div>
      </section>
      </div>

      {/* 4 — statement/services chapter ~900 */}
      <div className="vx-story-wrap" style={{ "--story": "75svh" } as React.CSSProperties}>
      <section className="vx-chapter vx-field-ice vx-statement" id="services">
        <div className="vx-statement-dots" aria-hidden="true" />
        <div className="vx-statement-circles" aria-hidden="true"><i /><i /><i /><i /></div>
        <div className="vx-reveal">
          <span className="vx-label"><i />{c(l, "svcLabel")}</span>
          <h2>{c(l, "svcH")} <em>{c(l, "svcEm")}</em></h2>
          <p className="vx-lede">{tr(l, "about.body")}</p>
        </div>
        <div className="vx-svc-rows vx-reveal">
          {services.map((s, i) => (
            <div key={s.t} className="vx-svc-row">
              <span className="vx-num">0{i + 1}</span>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </div>
          ))}
        </div>
      </section>
      </div>

      {/* 5 — three white cards ~1031 (pricing) */}
      <div className="vx-story-wrap" style={{ "--story": "65svh" } as React.CSSProperties}>
      <section className="vx-chapter vx-field-grey vx-cards-sec" id="pricing">
        <div className="vx-reveal">
          <span className="vx-label gold"><i />{c(l, "cardsLabel")}</span>
          <h2>{c(l, "cardsH")} <em>{c(l, "cardsEm")}</em></h2>
          <p className="vx-lede">{c(l, "cardsLede")}</p>
        </div>
        <div className="vx-cards vx-reveal">
          {PLANS.map((p, idx) => (
            <article key={p.key} className={`vx-card${p.popular ? " pop" : ""}`} style={{ position: "relative" }}>
              <span className="vx-label"><i />{tr(l, p.name)}</span>
              {p.popular && <span className="vx-pop-tag">{tr(l, "price.popular")}</span>}
              <div className="vx-diagram" aria-hidden="true"><span className="vx-mini-chip">{tr(l, p.name)} · <bdi dir="ltr">{p.price} MAD</bdi></span>
                <svg viewBox="0 0 320 190" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
                  {idx === 0 && (<>
                    <circle cx="160" cy="95" r="58" fill="none" stroke="rgba(10,18,38,.18)" />
                    <circle cx="160" cy="95" r="34" fill="rgba(155,143,238,.22)" />
                    <circle cx="160" cy="37" r="7" fill="#9b8fee" /><circle cx="218" cy="95" r="7" fill="#ff8f6b" />
                    <circle cx="160" cy="153" r="7" fill="#9b8fee" /><circle cx="102" cy="95" r="7" fill="#ff8f6b" />
                  </>)}
                  {idx === 1 && (<>
                    <path d="M30 150 L110 150 L170 84 L290 40" fill="none" stroke="#ff8f6b" strokeWidth="3" strokeLinecap="round" />
                    <path d="M30 150 L290 150" stroke="rgba(10,18,38,.2)" strokeDasharray="4 5" />
                    <circle cx="170" cy="84" r="8" fill="#fff" stroke="#ff8f6b" strokeWidth="3" />
                    <circle cx="290" cy="40" r="6" fill="#9b8fee" />
                  </>)}
                  {idx === 2 && (<>
                    <circle cx="160" cy="95" r="76" fill="rgba(155,143,238,.14)" />
                    <circle cx="160" cy="95" r="52" fill="rgba(255,143,107,.20)" />
                    <circle cx="160" cy="95" r="28" fill="rgba(10,18,38,.85)" />
                    <circle cx="160" cy="95" r="6" fill="#9b8fee" />
                  </>)}
                </svg>
              </div>
              <h3>{tr(l, p.name)}</h3>
              <p className="vx-price"><bdi dir="ltr">{p.price} <small>MAD</small></bdi></p>
              <ul>{p.features.map((f) => <li key={f}>{tr(l, f)}</li>)}</ul>
              <button type="button" className={`vx-pill ${p.popular ? "vx-pill-gold" : "vx-pill-dark"}`} onClick={() => choosePlan(p.key)}>
                {tr(l, "price.choose")}
              </button>
            </article>
          ))}
        </div>
      </section>
      </div>

      {/* 6 — pinned diagram chapter ~3600, rail 01–04 */}
      <div className="vx-pin-wrap" id="process" ref={pinRef}>
        <div className="vx-pin" data-scene={scene} style={{ "--pinp": progress } as React.CSSProperties}>
          <div className="vx-pin-copy">
            <span className="vx-label"><i />{c(l, "pinLabel")}</span>
            <h2 key={`t${scene}`} className="vx-scene-in">{steps[scene].t}</h2>
            <p key={`d${scene}`} className="vx-scene-in">{steps[scene].d}</p>
            <div className="vx-rail" role="tablist" aria-label={tr(l, "proc.eyebrow")}>
              {steps.map((s, i) => (
                <button key={s.t} type="button" role="tab" aria-selected={i === scene} className={i === scene ? "on" : ""} onClick={() => goScene(i)}>
                  <span>0{i + 1}</span><i aria-hidden="true" style={{ transform: `scaleY(${Math.min(1, Math.max(0, progress * 4 - i))})` }} />
                </button>
              ))}
            </div>
            <div className="vx-progress" aria-hidden="true"><i style={{ width: `${progress * 100}%` }} /></div>
          </div>
          <div className="vx-diagram-stage" aria-hidden="false">
            <svg className="vx-orbits" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
              <circle cx="50" cy="50" r="38" />
              <circle cx="50" cy="50" r="27" />
              {PROJECTS.map((p, i) => {
                const a = ((i / PROJECTS.length) * 360 + progress * 240 - 90) * (Math.PI / 180);
                return <line key={p.id} x1="50" y1="50" x2={50 + Math.cos(a) * 38} y2={50 + Math.sin(a) * 38} />;
              })}
            </svg>
            <div className="vx-node-core">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <strong className="vx-core-word">ATLAS</strong>
              <span>{c(l, "coreSub")} · 0{scene + 1}</span>
            </div>
            {PROJECTS.map((p, i) => {
              const a = ((i / PROJECTS.length) * 360 + progress * 240 - 90) * (Math.PI / 180);
              const left = 50 + Math.cos(a) * 38;
              const top = 50 + Math.sin(a) * 38;
              const dim = scene === 3 ? 1 : (i + scene) % 3 === 0 ? 1 : 0.78;
              return (
                <a key={p.id} className="vx-node" href={p.url} target="_blank" rel="noreferrer"
                  style={{ left: `${left}%`, top: `${top}%`, opacity: dim }} aria-label={`${p.name} — ${p.cat[l]}`}>
                  <b>{p.name}</b>
                  <span>{p.cat[l]}</span>
                  <span className="vx-plus" aria-hidden="true">+</span>
                </a>
              );
            })}
          </div>
        </div>
      </div>

      {/* 7 — FAQ + calculator ~815 */}
      <FaqCalculator />

      {/* 8 — final CTA gradient + contact form */}
      <ContactSection />
      <WhatsAppFloat />

      {/* 9 — footer ~540, giant wordmark */}
      <footer className="vx-footer">
        <div className="vx-footer-dots" aria-hidden="true" />
        <div className="vx-footer-top">
          <div className="vx-footer-brand">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={LOGO_IMG} alt="" /><span className="vx-footer-word">ATLAS STUDIO</span>
            <p>{tr(l, "footer.tag")}</p>
          </div>
          <div className="vx-footer-col">
            <h4>{c(l, "footerMain")}</h4>
            {nav.map((n) => <a key={n.href} href={n.href}>{tr(l, n.key)}</a>)}
            <a href="#contact">{tr(l, "nav.contact")}</a>
          </div>
          <div className="vx-footer-col">
            <h4>{tr(l, "work.eyebrow")}</h4>
            {PROJECTS.slice(0, 4).map((p) => (
              <a key={p.id} href={p.url} target="_blank" rel="noreferrer">{p.name}</a>
            ))}
          </div>
          <div className="vx-footer-col">
            <h4>{c(l, "footerLang")}</h4>
            {LANGS.map((it) => (
              <a key={it.code} href="#top" onClick={(e) => { e.preventDefault(); setLang(it.code); }}>{it.name}</a>
            ))}
          </div>
        </div>
        <div className="vx-wordmark" aria-hidden="true">ATLAS</div>
        <div className="vx-footer-base">
          <span>{c(l, "madeIn")}</span>
          <span>{tr(l, "footer.rights")}</span>
        </div>
      </footer>
    </div>
  );
}
