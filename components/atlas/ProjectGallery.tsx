"use client";

import { useEffect, useRef, useState } from "react";
import { useLang } from "@/components/LanguageProvider";
import { PROJECTS, TAGLINES, tr, type Lang } from "./data";
import { IMG_PLACEHOLDER, loadProjectImages, useProjectImages } from "./lazyImages";

export default function ProjectGallery({
  reel,
  setReel,
}: {
  reel: boolean;
  setReel: (v: boolean) => void;
}) {
  const { lang } = useLang();
  const l = (lang === "ar" || lang === "fr" ? lang : "en") as Lang;
  const [active, setActive] = useState(0);
  const [device, setDevice] = useState<"desktop" | "tablet" | "mobile">("desktop");
  const [modal, setModal] = useState(false);
  /* Live-preview state: the real demo runs in an iframe at true device
   * viewport size, scaled to fit the stage. The real hero capture stays
   * as poster until the iframe verifiably loads; if embedding fails the
   * poster + an honest note remain — never a blank frame. */
  const [frameState, setFrameState] = useState<"loading" | "live" | "fallback">("loading");
  /* The demo iframe must never trap page scroll: it ignores pointer
   * events until the visitor explicitly taps "interact", and a
   * visible chip hands scroll back. Wheel/touch over the preview
   * therefore always scrolls the page, never the demo inside. */
  const [interacting, setInteracting] = useState(false);
  /* Mount the live iframe only when the section nears the viewport,
   * so its load never janks scrolling through earlier sections. */
  const [nearWork, setNearWork] = useState(false);
  const [stage, setStage] = useState({ w: 960, h: 600 });
  const project = PROJECTS[active];
  const sectionRef = useRef<HTMLElement | null>(null);
  const browserRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const VIEWPORTS = {
    desktop: { w: 1440, h: 900 },
    tablet: { w: 834, h: 1040 },
    mobile: { w: 390, h: 760 },
  } as const;
  const vp = VIEWPORTS[device];
  const scale = Math.min(stage.w / vp.w, stage.h / vp.h);
  /* Screenshots load (dynamic import, once) when this section nears the
   * viewport — they are not in First Load JS. */
  const images = useProjectImages(sectionRef);

  /* The showreel needs the small shots even if the user opens it from the
   * hero without scrolling to the gallery first. */
  useEffect(() => {
    if (reel) loadProjectImages();
  }, [reel]);

  /* On a phone, start in the mobile viewport so the preview is legible. */
  useEffect(() => {
    if (window.innerWidth < 700) setDevice("mobile");
  }, []);

  /* Measure the stage so the device viewport scales to fit exactly. */
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      const r = el.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) setStage({ w: r.width, h: r.height });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  /* If the live frame has not verifiably loaded in time, fall back to
   * the real capture + note instead of leaving a blank/pretend embed. */
  useEffect(() => {
    setFrameState("loading");
    setInteracting(false);
    if (!nearWork) return;
    const t = setTimeout(
      () => setFrameState((s) => (s === "live" ? s : "fallback")),
      9000
    );
    return () => clearTimeout(t);
  }, [active, nearWork]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setNearWork(true);
          io.disconnect();
        }
      },
      { rootMargin: "300px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  /* Scroll reveals for this section */
  useEffect(() => {
    const els = document.querySelectorAll("#work .reveal");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if ((e.key === "ArrowRight" || e.key === "ArrowLeft") && !modal && !reel && tag !== "INPUT" && tag !== "TEXTAREA" && tag !== "SELECT") {
        const r = sectionRef.current?.getBoundingClientRect();
        if (r && r.top < window.innerHeight * 0.7 && r.bottom > window.innerHeight * 0.3) {
          step(e.key === "ArrowRight" ? 1 : -1);
        }
      }
      if (e.key === "Escape") {
        setModal(false);
        setReel(false);
        setInteracting(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [modal, reel]);

  const lastFocus = useRef<HTMLElement | null>(null);
  useEffect(() => {
    if (modal || reel) {
      lastFocus.current = document.activeElement as HTMLElement | null;
      const t = setTimeout(() => document.querySelector<HTMLElement>(".dk-modal-x")?.focus(), 60);
      return () => clearTimeout(t);
    }
    lastFocus.current?.focus?.();
  }, [modal, reel]);

  const openDemo = (i: number) => {
    setActive(i);
    setModal(true);
  };
  const step = (d: number) => setActive((a) => (a + d + PROJECTS.length) % PROJECTS.length);
  /* Spatial depth on the showcase card, precise pointers only and
     never while interacting with the live demo inside it. */
  const onCardTilt = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || interacting) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    e.currentTarget.style.setProperty("--tilt-x", `${(-y * 2.4).toFixed(2)}deg`);
    e.currentTarget.style.setProperty("--tilt-y", `${(x * 3.2).toFixed(2)}deg`);
    e.currentTarget.style.setProperty("--glow-x", `${((x + 0.5) * 100).toFixed(1)}%`);
    e.currentTarget.style.setProperty("--glow-y", `${((y + 0.5) * 100).toFixed(1)}%`);
  };
  const onCardLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.style.setProperty("--tilt-x", "0deg");
    e.currentTarget.style.setProperty("--tilt-y", "0deg");
  };

  /* Fullscreen the preview itself; where the API is unavailable or
   * refused, fall back to the large modal preview. */
  const goFullscreen = async () => {
    const el = browserRef.current;
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
        return;
      }
      if (!el?.requestFullscreen) throw new Error("unsupported");
      await el.requestFullscreen();
    } catch {
      setModal(true);
    }
  };

  /* Verify the frame really shows this project (same-origin demos):
   * a blocked/blank embed must not be presented as live. */
  const onFrameLoad = (e: React.SyntheticEvent<HTMLIFrameElement>) => {
    try {
      const doc = e.currentTarget.contentDocument;
      const ok =
        !!doc &&
        doc.location.pathname.includes(`/${project.id}/`) &&
        (doc.body?.childElementCount ?? 0) > 0;
      setFrameState(ok ? "live" : "fallback");
    } catch {
      setFrameState("fallback");
    }
  };
  const CATS: Record<string, Record<Lang, string>> = {
    "maison-table": { en: "Restaurant & Gastronomy", fr: "Restaurant & gastronomie", ar: "مطعم وفن الطهي" },
    "amara-cafe": { en: "Coffee Shop", fr: "Café", ar: "مقهى" },
    "forma-estates": { en: "Real Estate", fr: "Immobilier", ar: "عقارات" },
    "azur-hotel": { en: "Hospitality", fr: "Hôtellerie", ar: "ضيافة" },
    "bun-club": { en: "Fast Food", fr: "Fast-food", ar: "وجبات سريعة" },
    "fresh-press": { en: "Juice & Fresh Food", fr: "Jus & frais", ar: "عصائر وطعام طازج" },
  };
  /* Only features that actually exist in each demo (checked in its files). */
  const SERVICES: Record<string, Record<Lang, string[]>> = {
    "maison-table": {
      en: ["Menu & tasting menu", "Table reservations", "Online ordering"],
      fr: ["Menu & menu dégustation", "Réservation de table", "Commande en ligne"],
      ar: ["القائمة وقائمة التذوّق", "حجز الطاولات", "الطلب عبر الإنترنت"],
    },
    "amara-cafe": {
      en: ["Menu & ordering", "Gallery & reviews", "Visit & opening hours"],
      fr: ["Menu & commande", "Galerie & avis", "Visite & horaires"],
      ar: ["القائمة والطلب", "المعرض والآراء", "الزيارة وساعات العمل"],
    },
    "forma-estates": {
      en: ["Home search & filters", "Viewing enquiries", "Free valuation"],
      fr: ["Recherche & filtres", "Demandes de visite", "Estimation gratuite"],
      ar: ["البحث والفلاتر", "طلبات المعاينة", "تقييم مجاني"],
    },
    "azur-hotel": {
      en: ["Rooms & availability", "Booking requests", "Dining & experiences"],
      fr: ["Chambres & disponibilité", "Demandes de réservation", "Restauration & expériences"],
      ar: ["الغرف والتوفر", "طلبات الحجز", "المطعم والتجارب"],
    },
    "bun-club": {
      en: ["Menu & combos", "Cart ordering", "Gallery & visit"],
      fr: ["Menu & formules", "Commande au panier", "Galerie & visite"],
      ar: ["القائمة والعروض", "الطلب بالسلة", "المعرض والزيارة"],
    },
    "fresh-press": {
      en: ["Menu & ordering", "Cart & delivery progress", "Hours & location"],
      fr: ["Menu & commande", "Panier & suivi de livraison", "Horaires & adresse"],
      ar: ["القائمة والطلب", "السلة وتتبّع التوصيل", "الساعات والموقع"],
    },
  };


  return (
    <>
      <section className="dk-work dk-master" id="work" ref={sectionRef} aria-label={tr(l, "work.kicker")} style={{ "--chapter": project.accent } as React.CSSProperties}>
        <div className="dk-chapter-ghost" key={`ghost-${project.id}`} aria-hidden="true" dir="ltr">{project.name.split(" ")[0].toUpperCase()}</div>
        <p className="dk-chapter-callout dk-chapter-callout-a" aria-hidden="true"><span />{CATS[project.id][l]}</p>
        <p className="dk-chapter-callout dk-chapter-callout-b" aria-hidden="true" dir="ltr"><span />{String(active + 1).padStart(2, "0")} / 06</p>
        <div className="dk-work-head reveal">
          <p className="dk-eyebrow"><span className="dk-eyebrow-dot" aria-hidden="true" />{tr(l, "work.kicker")}</p>
          <h2>{tr(l, "work.title")}</h2>
          <p className="dk-sec-sub">{tr(l, "work.note")}</p>
        </div>
        <div className="dk-master-card" onPointerMove={onCardTilt} onPointerLeave={onCardLeave}>
        <div className="dk-master-main">
          <div className="dk-master-info" key={`info-${project.id}`}>
            <p className="dk-master-counter" dir="ltr">
              <span>{String(active + 1).padStart(2, "0")}</span> / 06
              <i aria-hidden="true"><b style={{ width: `${((active + 1) / 6) * 100}%` }} /></i>
            </p>
            <p className="dk-master-cat"><span aria-hidden="true" />{CATS[project.id][l]}</p>
            <h2 className="dk-master-title">{project.name}</h2>
            <p className="dk-master-tag">{tr(l, TAGLINES[project.id])}</p>
            <p className="dk-master-blurb">{project.blurb[l]}</p>
            <div className="dk-master-services">
              <p>{tr(l, "work.services")}</p>
              <ul>
                {SERVICES[project.id][l].map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
            <a className="dk-master-explore" href={project.url} target="_blank" rel="noreferrer">
              <span>{tr(l, "work.explore")}</span>
              <i aria-hidden="true">{l === "ar" ? "←" : "→"}</i>
            </a>
          </div>

          <div className="dk-master-browser" ref={browserRef}>
            <div className="dk-master-bar">
              <span className="dk-master-dots" aria-hidden="true"><i /><i /><i /></span>
              <span className="dk-master-url" dir="ltr">
                <i className={`dk-master-live-dot ${frameState}`} aria-hidden="true" />
                {project.id} · live demo
              </span>
              <button type="button" className="dk-master-expand" onClick={goFullscreen} aria-label={tr(l, "work.fullscreen")}>⛶</button>
            </div>
            <div className={`dk-master-stage ${device}${interacting ? " interacting" : ""}`} ref={stageRef}>
              <div
                className="dk-master-viewport"
                style={{
                  width: vp.w,
                  height: vp.h,
                  transform: `translate(-50%, -50%) scale(${scale})`,
                }}
              >
                {nearWork && (
                  <iframe
                    key={project.id}
                    title={`${project.name} — live preview`}
                    src={project.url}
                    loading="lazy"
                    onLoad={onFrameLoad}
                  />
                )}
              </div>
              {frameState === "live" && (
                <button
                  type="button"
                  className={`dk-master-interact${interacting ? " on" : ""}`}
                  aria-pressed={interacting}
                  onClick={() => setInteracting((v) => !v)}
                >
                  {interacting ? tr(l, "work.doneScroll") : tr(l, "work.interact")}
                </button>
              )}
              {/* Real hero capture: poster while loading, honest fallback if blocked */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                key={`poster-${project.id}`}
                className={`dk-master-poster${frameState === "live" ? " hidden" : ""}`}
                src={images?.[project.id]?.shot ?? IMG_PLACEHOLDER}
                alt={`${project.name} — actual website hero`}
                style={{ objectPosition: project.pos }}
              />
              {frameState !== "live" && (
                <p className="dk-master-frame-note" role="status">
                  {frameState === "loading" ? (
                    tr(l, "work.loading")
                  ) : (
                    <>
                      {tr(l, "work.fallback")}{" "}
                      <a href={project.url} target="_blank" rel="noreferrer">
                        {tr(l, "work.openLive")} ↗
                      </a>
                    </>
                  )}
                </p>
              )}
            </div>
            <div className="dk-master-controls" role="group" aria-label={tr(l, "work.controls")}>
              <div className="dk-master-devices" role="group" aria-label={tr(l, "work.controls")}>
                {(
                  [
                    ["desktop", "work.desktop", "M3 5h18v11H3z M9 20h6 M12 16v4"],
                    ["tablet", "work.tablet", "M6 3h12v18H6z M11 18h2"],
                    ["mobile", "work.mobile", "M8 3h8v18H8z M11 18h2"],
                  ] as const
                ).map(([d, label, path]) => (
                  <button
                    key={d}
                    type="button"
                    className={device === d ? "on" : ""}
                    aria-pressed={device === d}
                    onClick={() => { setDevice(d); setInteracting(false); }}
                  >
                    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                      <path d={path} strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span>{tr(l, label)}</span>
                  </button>
                ))}
              </div>
              <span className="dk-master-size" dir="ltr" aria-hidden="true">
                {vp.w} × {vp.h}
              </span>
              <div className="dk-master-actions">
                <button type="button" onClick={goFullscreen}>
                  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                    <path d="M4 9V4h5 M20 9V4h-5 M4 15v5h5 M20 15v5h-5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span>{tr(l, "work.fullscreen")}</span>
                </button>
                <a href={project.url} target="_blank" rel="noreferrer">
                  <span>{tr(l, "work.openLive")}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="dk-master-strip">
          <button type="button" className="dk-master-arrow prev" onClick={() => step(-1)} aria-label={tr(l, "work.prev")}>←</button>
          <div className="dk-master-thumbs" role="tablist" aria-label={tr(l, "work.kicker")}>
            {PROJECTS.map((p, i) => (
              <button
                key={p.id}
                type="button"
                role="tab"
                aria-selected={i === active}
                className={`dk-master-thumb${i === active ? " on" : ""}`}
                onClick={() => setActive(i)}
              >
                <span className="dk-master-thumb-art">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={images?.[p.id]?.shot ?? IMG_PLACEHOLDER} alt="" loading="lazy" style={{ objectPosition: p.pos }} />
                </span>
                <span className="dk-master-thumb-label"><b dir="ltr">{String(i + 1).padStart(2, "0")}</b>{p.name}</span>
              </button>
            ))}
          </div>
          <button type="button" className="dk-master-arrow next" onClick={() => step(1)} aria-label={tr(l, "work.next")}>→</button>
        </div>

        </div>
        <div className="dk-master-brands">
          <p>{tr(l, "work.brands")}</p>
          <div className="dk-master-brand-names" aria-hidden="true">
            {PROJECTS.map((p) => <span key={p.id}>{p.name}</span>)}
          </div>
          <button type="button" className="dk-master-all" onClick={() => setReel(true)}>
            {tr(l, "work.all")} <span aria-hidden="true">{l === "ar" ? "←" : "→"}</span>
          </button>
        </div>
      </section>

      {/* ---------- DEMO MODAL ---------- */}
      {modal && (
        <div className="dk-modal" role="dialog" aria-modal="true" aria-label={project.name} onClick={() => setModal(false)}>
          <div className="dk-modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="dk-modal-head">
              <div>
                <strong>{project.name}</strong>
                <span>
                  {project.cat[l]}, {tr(l, "work.live")}
                </span>
              </div>
              <div className="dk-device" role="group" aria-label="Preview device">
                <button type="button" className={device === "desktop" ? "on" : ""} aria-pressed={device === "desktop"} onClick={() => setDevice("desktop")}>
                  {tr(l, "work.desktop")}
                </button>
                <button type="button" className={device === "tablet" ? "on" : ""} aria-pressed={device === "tablet"} onClick={() => setDevice("tablet")}>
                  {tr(l, "work.tablet")}
                </button>
                <button type="button" className={device === "mobile" ? "on" : ""} aria-pressed={device === "mobile"} onClick={() => setDevice("mobile")}>
                  {tr(l, "work.mobile")}
                </button>
              </div>
              <a className="dk-btn dk-btn-gold dk-modal-visit" href={project.url} target="_blank" rel="noreferrer">
                {tr(l, "work.openLive")} {l === "ar" ? "↖" : "↗"}
              </a>
              <button type="button" className="dk-modal-x" aria-label={tr(l, "modal.close")} onClick={() => setModal(false)}>
                ✕
              </button>
            </div>
            <div className={`dk-modal-frame ${device}`}>
              <iframe title={`${project.name} — live preview`} src={project.url} loading="lazy" />
            </div>
          </div>
        </div>
      )}

      {/* ---------- SHOWREEL MODAL ---------- */}
      {reel && (
        <div className="dk-modal" role="dialog" aria-modal="true" aria-label={tr(l, "reel.title")} onClick={() => setReel(false)}>
          <div className="dk-modal-box dk-reel-box" onClick={(e) => e.stopPropagation()}>
            <div className="dk-modal-head">
              <div>
                <strong>{tr(l, "reel.title")}</strong>
                <span>{tr(l, "reel.sub")}</span>
              </div>
              <button type="button" className="dk-modal-x" aria-label={tr(l, "modal.close")} onClick={() => setReel(false)}>
                ✕
              </button>
            </div>
            <div className="dk-reel-track">
              {[...PROJECTS, ...PROJECTS].map((p, i) => (
                <button
                  key={`${p.id}-${i}`}
                  type="button"
                  className="dk-reel-frame"
                  data-demo-url={p.url}
                  onClick={() => {
                    setReel(false);
                    openDemo(PROJECTS.findIndex((x) => x.id === p.id));
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={images?.[p.id]?.shot ?? IMG_PLACEHOLDER} alt={`${p.name} website preview`} loading="lazy" />
                  <span>{p.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
