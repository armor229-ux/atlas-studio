"use client";

/**
 * ACT 04 — THE SIX DIGITAL WORLDS.
 *
 * The projects are no longer an isolated showroom: each project is a
 * full-height world inside the page flow, and the ONE global
 * cinematic stage (GlobalCinematic) transforms the fibre environment
 * behind it as the visitor scrolls. This component owns no canvas
 * and no scroll controller — only project content, spatial rail
 * navigation, the live-preview modal and the showreel.
 */

import { useCallback, useEffect, useRef, useState } from "react";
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
  const rtl = l === "ar";
  const [active, setActive] = useState(0);
  const [device, setDevice] = useState<"desktop" | "tablet" | "mobile">("desktop");
  const [modal, setModal] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  const images = useProjectImages(sectionRef);
  const project = PROJECTS[active];

  useEffect(() => {
    if (reel) loadProjectImages();
  }, [reel]);

  /* Rail active state follows the one global timeline. */
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".dk-global");
    if (!root) return;
    const sync = () => {
      const i = Number(root.dataset.project ?? 0);
      if (Number.isFinite(i)) setActive(i);
    };
    sync();
    const mo = new MutationObserver(sync);
    mo.observe(root, { attributes: true, attributeFilter: ["data-project"] });
    return () => mo.disconnect();
  }, []);

  const goTo = useCallback((i: number) => {
    const next = Math.min(Math.max(i, 0), PROJECTS.length - 1);
    document
      .getElementById(`project-${PROJECTS[next].id}`)
      ?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, []);

  const openDemo = (i: number) => {
    setActive(i);
    setDevice("desktop");
    setModal(true);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setModal(false);
        setReel(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setReel]);

  return (
    <>
      <section className="dk-work dk-worlds" id="work" ref={sectionRef}>
        <div className="dk-work-head reveal">
          <p className="dk-ef-kicker">{tr(l, "ef.act4.kicker")}</p>
          <h2>{tr(l, "work.kicker")}</h2>
          <span className="dk-work-rule" aria-hidden="true" />
          <p>{tr(l, "work.note")}</p>
          <div className="dk-work-arrows">
            <button type="button" aria-label={tr(l, "pav.prev")} onClick={() => goTo(active - 1)}>
              {rtl ? "→" : "←"}
            </button>
            <button type="button" aria-label={tr(l, "pav.next")} onClick={() => goTo(active + 1)}>
              {rtl ? "←" : "→"}
            </button>
          </div>
        </div>

        <nav className="dk-world-rail" aria-label={tr(l, "work.kicker")}>
          {PROJECTS.map((p, i) => (
            <button
              key={p.id}
              type="button"
              aria-label={`${tr(l, "pav.exhibit")} 0${i + 1} — ${p.name}`}
              aria-current={i === active}
              className={i === active ? "on" : ""}
              onClick={() => goTo(i)}
            >
              <span>0{i + 1}</span>
              <i aria-hidden="true" />
            </button>
          ))}
        </nav>

        {PROJECTS.map((p, i) => (
          <article
            key={p.id}
            id={`project-${p.id}`}
            data-project-world={i}
            className={`dk-world${i % 2 ? " flip" : ""}${i === active ? " active" : ""}`}
            style={{ ["--ef-accent" as string]: p.accent }}
          >
            <span className="dk-ef-ghost" aria-hidden="true">0{i + 1}</span>
            <div className="dk-ef-proj-text">
              <span className="dk-ef-index">
                <b>0{i + 1}</b>
                <i aria-hidden="true" />
                {tr(l, `ef.cat.${p.id}`)}
              </span>
              <h3>{p.name}</h3>
              <p className="dk-ef-tag">{tr(l, TAGLINES[p.id])}</p>
              <p className="dk-ef-blurb">{p.blurb[l]}</p>
              <div className="dk-ef-actions">
                <button type="button" className="dk-btn dk-btn-gold" onClick={() => openDemo(i)}>
                  {tr(l, "ef.enter")}
                </button>
                <a className="dk-ef-visit" href={p.url} target="_blank" rel="noreferrer">
                  {tr(l, "work.visit")} {rtl ? "↖" : "↗"}
                </a>
              </div>
            </div>
            <button
              type="button"
              className="dk-ef-shot"
              onClick={() => openDemo(i)}
              aria-label={`${tr(l, "ef.enter")} — ${p.name}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={images?.[p.id]?.shot ?? IMG_PLACEHOLDER}
                alt={`${p.name} website preview`}
                loading="lazy"
              />
              <span aria-hidden="true" />
            </button>
          </article>
        ))}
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
                <button type="button" className={device === "desktop" ? "on" : ""} onClick={() => setDevice("desktop")}>
                  {tr(l, "work.desktop")}
                </button>
                <button type="button" className={device === "tablet" ? "on" : ""} onClick={() => setDevice("tablet")}>
                  {tr(l, "work.tablet")}
                </button>
                <button type="button" className={device === "mobile" ? "on" : ""} onClick={() => setDevice("mobile")}>
                  {tr(l, "work.mobile")}
                </button>
              </div>
              <a className="dk-btn dk-btn-gold dk-modal-visit" href={project.url} target="_blank" rel="noreferrer">
                {tr(l, "work.visit")} {rtl ? "↖" : "↗"}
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
