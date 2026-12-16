"use client";

import { useEffect, useRef, useState } from "react";
import { useLang } from "@/components/LanguageProvider";
import dynamic from "next/dynamic";
const ExhibitionHall = dynamic(() => import("./ExhibitionHall"), { ssr: false });
import { PROJECTS, tr, type Lang } from "./data";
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
  const project = PROJECTS[active];
  const sectionRef = useRef<HTMLElement | null>(null);
  /* Screenshots load (dynamic import, once) when this section nears the
   * viewport — they are not in First Load JS. */
  const images = useProjectImages(sectionRef);

  /* The showreel needs the small shots even if the user opens it from the
   * hero without scrolling to the gallery first. */
  useEffect(() => {
    if (reel) loadProjectImages();
  }, [reel]);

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

  /* No auto-advance: the exhibition stays where the visitor put it.
   * Arrows and keyboard move the featured frame and bring it into view. */
  const goTo = (i: number) => {
    setActive((i + PROJECTS.length) % PROJECTS.length);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setModal(false);
        setReel(false);
      }
      if (modal || reel) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable)) return;
      if (e.key === "ArrowRight") goTo(active + (l === "ar" ? -1 : 1));
      if (e.key === "ArrowLeft") goTo(active + (l === "ar" ? 1 : -1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [modal, reel, active, l]);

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
    setDevice("desktop");
    setModal(true);
  };

  return (
    <>
      <section className="dk-work" id="work" ref={sectionRef}>
        <span className="dk-work-arc" aria-hidden="true" />
        <span className="dk-work-glow" aria-hidden="true" />
        <div className="dk-work-head reveal">
          <h2>{tr(l, "work.kicker")}</h2>
          <span className="dk-work-rule" aria-hidden="true" />
          <p>{tr(l, "work.note")}</p>
          <span className="dk-work-count" dir="ltr" aria-hidden="true">
            {String(active + 1).padStart(2, "0")} / 06
          </span>
          <div className="dk-work-arrows">
            <button
              type="button"
              aria-label="Previous project"
              onClick={() => goTo(active - 1)}
            >
              {l === "ar" ? "→" : "←"}
            </button>
            <button
              type="button"
              aria-label="Next project"
              onClick={() => goTo(active + 1)}
            >
              {l === "ar" ? "←" : "→"}
            </button>
          </div>
        </div>
        <div className="dk-hall reveal">
          <ExhibitionHall active={active} images={images} onSelect={goTo} onOpen={openDemo} label={tr(l, "hall.label")} rtl={l === "ar"} />
          <div className="dk-hall-caption">
            <span className="dk-hall-num" dir="ltr">{String(active + 1).padStart(2, "0")}</span>
            <div className="dk-hall-info">
              <span className="dk-hall-cat">{project.cat[l]} — {tr(l, "work.live")}</span>
              <h3>{project.name}</h3>
              <p>{project.blurb[l]}</p>
            </div>
            <div className="dk-hall-actions">
              <button type="button" className="dk-btn dk-btn-gold" onClick={() => openDemo(active)}>
                {tr(l, "work.open")}
              </button>
              <a className="dk-btn dk-btn-ghost" href={project.url} target="_blank" rel="noreferrer">
                {tr(l, "work.visit")} {l === "ar" ? "↖" : "↗"}
              </a>
            </div>
          </div>
          <nav className="dk-hall-rail" aria-label="Exhibits">
            {PROJECTS.map((p, i) => (
              <button
                key={p.id}
                type="button"
                className={i === active ? "on" : ""}
                aria-current={i === active}
                onClick={() => goTo(i)}
              >
                <span dir="ltr">{String(i + 1).padStart(2, "0")}</span>
                <em>{p.name}</em>
              </button>
            ))}
          </nav>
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
                  {project.cat[l]} — {tr(l, "work.live")}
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
                {tr(l, "work.visit")} {l === "ar" ? "↖" : "↗"}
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
