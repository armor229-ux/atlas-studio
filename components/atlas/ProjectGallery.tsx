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

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setModal(false);
        setReel(false);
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
    setDevice("desktop");
    setModal(true);
  };


  /* Cinematic card tilt: mouse + hover-capable only, off for reduced
   * motion. Direct CSS-var writes, no re-renders. */
  const tilt = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty("--ry", ((px - 0.5) * 5).toFixed(2) + "deg");
    el.style.setProperty("--rx", ((0.5 - py) * 4).toFixed(2) + "deg");
    el.style.setProperty("--mx", (px * 100).toFixed(1) + "%");
    el.style.setProperty("--my", (py * 100).toFixed(1) + "%");
    el.style.setProperty("--px", ((px - 0.5) * -7).toFixed(1) + "px");
    el.style.setProperty("--py", ((py - 0.5) * -5).toFixed(1) + "px");
    el.classList.add("tilting");
  };
  const untilt = (e: React.PointerEvent<HTMLElement>) => {
    const el = e.currentTarget;
    el.classList.remove("tilting");
    ["--rx", "--ry", "--px", "--py"].forEach((v) => el.style.removeProperty(v));
  };

  return (
    <>
      <section className="dk-work" id="work" ref={sectionRef}>
        <div className="dk-work-head reveal">
          <h2>{tr(l, "work.kicker")}</h2>
          <span className="dk-work-rule" aria-hidden="true" />
          <p>{tr(l, "work.note")}</p>
          <span className="dk-work-count" dir="ltr" aria-hidden="true">01 — 06</span>
        </div>
        <div className="dk-poster-grid">
          {PROJECTS.map((p, i) => (
            <article
              key={p.id}
              className="dk-poster reveal"
              style={{ "--accent": p.accent } as React.CSSProperties}
              onPointerMove={(e) => tilt(e)}
              onPointerLeave={(e) => untilt(e)}
            >
              <button
                type="button"
                className="dk-poster-main"
                data-demo-url={p.url}
                onClick={() => openDemo(i)}
                aria-label={`${p.name} — ${tr(l, "work.open")}`}
              >
                <span className="dk-poster-art">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={images?.[p.id]?.shot ?? IMG_PLACEHOLDER}
                    alt={`${p.name} — actual website hero`}
                    loading="lazy"
                    style={{ objectPosition: p.pos }}
                  />
                  <span className="dk-poster-light" aria-hidden="true" />
                </span>
              </button>
              <div className="dk-poster-foot">
                <p className="dk-poster-meta">
                  <span dir="ltr">{String(i + 1).padStart(2, "0")}</span> · {p.cat[l]}
                </p>
                <h3 className="dk-poster-name">{p.name}</h3>
                <p className="dk-poster-tag">{tr(l, TAGLINES[p.id])}</p>
                <p className="dk-poster-blurb">{p.blurb[l]}</p>
                <div className="dk-poster-actions">
                  <button type="button" className="dk-text-link" onClick={() => openDemo(i)}>
                    {tr(l, "work.open")}
                  </button>
                  <a className="dk-text-link" href={p.url} target="_blank" rel="noreferrer">
                    {tr(l, "work.visit")} {l === "ar" ? "↖" : "↗"}
                  </a>
                </div>
              </div>
            </article>
          ))}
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
