"use client";

/**
 * THE ATLAS PAVILION — flagship exhibition hall (replaces the former
 * CSS-3D card grid as the primary presentation; the grid remains as
 * the graceful fallback).
 *
 * Journey: the visitor arrives at a monumental night gallery, the
 * camera dollies in as the section enters view, then travels
 * laterally between six exhibits (drag / swipe / arrows / index
 * rail / clicking a neighbouring monolith). "Enter exhibit" opens
 * the live website in the immersive preview modal; "Visit full
 * site" leaves to the real demo. A Simple view toggle — and
 * automatic fallback for no-WebGL or reduced-motion — restores the
 * classic grid with every link intact.
 */

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { useLang } from "@/components/LanguageProvider";
import ProjectCard from "./ProjectCard";
import { PROJECTS, TAGLINES, tr, type Lang } from "./data";
import { IMG_PLACEHOLDER, loadProjectImages, useProjectImages } from "./lazyImages";

const ShowroomScene = dynamic(() => import("./showroom/ShowroomScene"), {
  ssr: false,
  loading: () => null,
});

function webglAvailable(): boolean {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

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
  const [simple, setSimple] = useState(false);
  const [canGl, setCanGl] = useState(false);
  const [entered, setEntered] = useState(false);
  const [inView, setInView] = useState(false);
  const [quality, setQuality] = useState<"high" | "low">("high");
  const [interacting, setInteracting] = useState(false);
  const project = PROJECTS[active];
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const dragRef = useRef(0);
  const dragState = useRef<{ x: number; t: number; vx: number; moved: boolean } | null>(null);
  const settleRef = useRef<number | null>(null);
  const images = useProjectImages(sectionRef);

  const hall = canGl && !simple;

  /* Capability gate: WebGL + motion preference + device class.
     Phones/tablets get the low tier (no reflector, capped DPR). */
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setCanGl(webglAvailable() && !reduced);
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    setQuality(coarse || window.innerWidth < 1024 ? "low" : "high");
  }, []);

  useEffect(() => {
    if (reel) loadProjectImages();
  }, [reel]);

  /* Entrance + render pause off-screen */
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          setInView(e.isIntersecting);
          if (e.isIntersecting && e.intersectionRatio > 0.25) setEntered(true);
        }),
      { threshold: [0, 0.25, 0.5] }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [hall]);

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
  }, [hall]);

  const go = useCallback(
    (dir: 1 | -1) =>
      setActive((a) => (a + dir + PROJECTS.length) % PROJECTS.length),
    []
  );

  /* Slow auto-tour while the hall is on screen and untouched */
  useEffect(() => {
    if (modal || reel || interacting || !inView) return;
    const id = setInterval(() => go(1), 9000);
    return () => clearInterval(id);
  }, [modal, reel, interacting, inView, go]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setModal(false);
        setReel(false);
      }
      if (modal || reel) return;
      // Direction-aware: in RTL, "forward" is visually leftward.
      if (e.key === "ArrowRight") go(rtl ? -1 : 1);
      if (e.key === "ArrowLeft") go(rtl ? 1 : -1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [modal, reel, go, rtl]);

  const openDemo = (i: number) => {
    setActive(i);
    setDevice("desktop");
    setModal(true);
  };

  /* Drag / swipe to travel the hall. The camera follows the drag
     (dragRef, in world units) and settles on the nearest exhibit. */
  const onPointerDown = (e: React.PointerEvent) => {
    if (settleRef.current) cancelAnimationFrame(settleRef.current);
    dragState.current = { x: e.clientX, t: performance.now(), vx: 0, moved: false };
    setInteracting(true);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = dragState.current;
    if (!d) return;
    const now = performance.now();
    const dt = Math.max(now - d.t, 1);
    d.vx = 0.75 * d.vx + 0.25 * ((e.clientX - (d as { lx?: number }).lx!) / dt || 0);
    (d as { lx?: number }).lx = e.clientX;
    d.t = now;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 6) d.moved = true;
    const w = stageRef.current?.clientWidth || 1;
    // Resistance past one room: the hall has weight.
    const raw = (-dx / w) * 8.2;
    dragRef.current = THREE_CLAMP(raw, -8.2, 8.2) * (Math.abs(raw) > 4.1 ? 0.82 : 1);
  };
  const endDrag = (e: React.PointerEvent) => {
    const d = dragState.current;
    dragState.current = null;
    setInteracting(false);
    if (!d) return;
    const dx = e.clientX - d.x;
    const flick = Math.abs(d.vx) > 0.45;
    if (dx < -56 || (flick && d.vx < 0)) go(rtl ? -1 : 1);
    else if (dx > 56 || (flick && d.vx > 0)) go(rtl ? 1 : -1);
    // Spring the drag offset home instead of snapping it.
    const from = dragRef.current;
    const start = performance.now();
    const tick = (now: number) => {
      const k = Math.min((now - start) / 420, 1);
      const ease = 1 - Math.pow(1 - k, 3);
      dragRef.current = from * (1 - ease);
      if (k < 1) settleRef.current = requestAnimationFrame(tick);
      else dragRef.current = 0;
    };
    settleRef.current = requestAnimationFrame(tick);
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
          <div className="dk-work-arrows">
            <button type="button" aria-label={tr(l, "pav.prev")} onClick={() => go(-1)}>
              {rtl ? "→" : "←"}
            </button>
            <button type="button" aria-label={tr(l, "pav.next")} onClick={() => go(1)}>
              {rtl ? "←" : "→"}
            </button>
          </div>
        </div>

        {hall ? (
          <div className="dk-pav reveal">
            <div
              className="dk-pav-stage"
              style={{ ["--pav-accent" as string]: project.accent }}
              ref={stageRef}
              role="region"
              aria-roledescription="3D exhibition"
              aria-label={`${tr(l, "work.kicker")} — ${project.name}`}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={endDrag}
              onPointerCancel={endDrag}
              onPointerLeave={() => setInteracting(false)}
            >
              {/* Progressive poster: the real screenshot holds the
                  stage until the hall renders its first frame. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="dk-pav-poster"
                src={images?.[project.id]?.img ?? IMG_PLACEHOLDER}
                alt=""
                aria-hidden="true"
              />
              <ShowroomScene
                active={active}
                images={images}
                entered={entered}
                quality={quality}
                dragRef={dragRef}
                rtl={rtl}
                frameloop={inView ? "always" : "demand"}
                onSelect={setActive}
                onOpen={openDemo}
              />
              <span className="dk-pav-vignette" aria-hidden="true" />
              <span className="dk-pav-ghost" key={`ghost-${project.id}`} aria-hidden="true">
                0{active + 1}
              </span>
              <span className="dk-pav-progress" aria-hidden="true">
                <i style={{ width: `${((active + 1) / PROJECTS.length) * 100}%` }} />
              </span>

              <button
                type="button"
                className="dk-pav-toggle"
                onClick={() => setSimple(true)}
              >
                {tr(l, "pav.simple")}
              </button>

              <div className="dk-pav-cap" key={project.id} aria-live="polite">
                <span className="dk-pav-index">
                  <b>0{active + 1}</b>
                  <i aria-hidden="true" />
                  {project.cat[l]} · {tr(l, `pav.room.${project.id}`)}
                </span>
                <h3>{project.name}</h3>
                <p className="dk-pav-tag">{tr(l, TAGLINES[project.id])}</p>
                <p className="dk-pav-blurb">{project.blurb[l]}</p>
                <div className="dk-pav-actions">
                  <button
                    type="button"
                    className="dk-btn dk-btn-gold dk-pav-enter"
                    onClick={() => openDemo(active)}
                  >
                    {tr(l, "pav.enter")}
                  </button>
                  <a
                    className="dk-pav-visit"
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {tr(l, "work.visit")} {rtl ? "↖" : "↗"}
                  </a>
                </div>
              </div>

              <div className="dk-pav-rail" role="tablist" aria-label={tr(l, "work.kicker")}>
                {PROJECTS.map((p, i) => (
                  <button
                    key={p.id}
                    type="button"
                    role="tab"
                    aria-selected={i === active}
                    aria-label={`${tr(l, "pav.exhibit")} 0${i + 1} — ${p.name}`}
                    className={i === active ? "on" : ""}
                    onClick={() => setActive(i)}
                  >
                    <span>0{i + 1}</span>
                    <i aria-hidden="true" />
                  </button>
                ))}
              </div>

              <button
                type="button"
                className="dk-pav-nav dk-pav-prev"
                aria-label={tr(l, "pav.prev")}
                onClick={() => go(-1)}
              >
                {rtl ? "→" : "←"}
              </button>
              <button
                type="button"
                className="dk-pav-nav dk-pav-next"
                aria-label={tr(l, "pav.next")}
                onClick={() => go(1)}
              >
                {rtl ? "←" : "→"}
              </button>
              <span className="dk-pav-hint" aria-hidden="true">
                {tr(l, "pav.drag")}
              </span>
            </div>
          </div>
        ) : (
          <>
            {canGl && (
              <div className="dk-pav-simplebar reveal">
                <button type="button" className="dk-pav-toggle static" onClick={() => setSimple(false)}>
                  {tr(l, "pav.hall")}
                </button>
              </div>
            )}
            <div className="dk-grid reveal">
              {PROJECTS.map((p, i) => (
                <ProjectCard
                  key={p.id}
                  project={p}
                  index={i}
                  active={i === active}
                  lang={l}
                  onOpen={openDemo}
                  img={images?.[p.id]?.img}
                />
              ))}
            </div>
          </>
        )}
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

function THREE_CLAMP(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v));
}
