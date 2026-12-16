"use client";

/**
 * ENERGY FIBRES — cinematic scroll-driven showroom.
 *
 * One continuous story inside a tall scroll track with a sticky
 * full-screen stage: golden fibres (real-time WebGL2, see
 * showroom/EnergyFibres.tsx) morph through six acts while DOM
 * typography and project panels are choreographed from the same
 * smoothed progress value. Scrolling backwards reverses the story.
 * The classic grid remains the graceful fallback (no WebGL2,
 * reduced motion, or Simple view) with every link intact.
 */

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { useLang } from "@/components/LanguageProvider";
import ProjectCard from "./ProjectCard";
import { PROJECTS, TAGLINES, tr, type Lang } from "./data";
import { IMG_PLACEHOLDER, loadProjectImages, useProjectImages } from "./lazyImages";
import type { EfShared } from "./showroom/EnergyFibres";

const EnergyFibres = dynamic(() => import("./showroom/EnergyFibres"), {
  ssr: false,
  loading: () => null,
});

/* Story layout: project i owns progress centre PC[i]. */
const PC = PROJECTS.map((_, i) => 0.4725 + i * 0.06);

function webgl2Available(): boolean {
  try {
    return !!document.createElement("canvas").getContext("webgl2");
  } catch {
    return false;
  }
}

/** Fade window: 1 inside [a,b], easing out over `f` on both sides. */
function windowOpacity(p: number, a: number, b: number, f = 0.022) {
  if (p < a - f || p > b + f) return 0;
  if (p < a) return (p - (a - f)) / f;
  if (p > b) return 1 - (p - b) / f;
  return 1;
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
  const [inView, setInView] = useState(false);
  const [quality, setQuality] = useState<"high" | "low">("high");
  const project = PROJECTS[active];
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const shared = useRef<EfShared>({
    progress: 0,
    pointer: { x: 0, y: 0 },
    accent: PROJECTS[0].accent,
  });
  const targetRef = useRef(0);
  const activeRef = useRef(0);
  const images = useProjectImages(sectionRef);

  const hall = canGl && !simple;

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setCanGl(webgl2Available() && !reduced);
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    setQuality(coarse || window.innerWidth < 1024 ? "low" : "high");
  }, []);

  useEffect(() => {
    if (reel) loadProjectImages();
  }, [reel]);

  /* Scroll → story progress. Exponential smoothing (Lenis-style,
     custom): the smoothed value drives WebGL + DOM together, and
     reversing scroll reverses the whole experience. */
  useEffect(() => {
    if (!hall) return;
    let raf = 0;
    let last = performance.now();
    const overlays = () =>
      stageRef.current?.querySelectorAll<HTMLElement>("[data-ef]") ?? [];
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const track = trackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      const span = Math.max(rect.height - window.innerHeight, 1);
      targetRef.current = Math.min(Math.max(-rect.top / span, 0), 1);
      setInView(rect.bottom > 0 && rect.top < window.innerHeight);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const k = 1 - Math.exp(-dt * 5.2);
      const s = shared.current;
      s.progress += (targetRef.current - s.progress) * k;
      if (Math.abs(targetRef.current - s.progress) < 0.00004)
        s.progress = targetRef.current;
      const p = s.progress;

      /* active project from story position */
      let idx = 0;
      let best = 1e9;
      PC.forEach((c, i) => {
        const d = Math.abs(p - c);
        if (d < best) {
          best = d;
          idx = i;
        }
      });
      if (idx !== activeRef.current) {
        activeRef.current = idx;
        setActive(idx);
      }
      s.accent = PROJECTS[idx].accent;

      /* DOM choreography, direct style writes (no re-render) */
      overlays().forEach((el) => {
        const kind = el.dataset.ef!;
        let o = 0;
        let ty = 0;
        if (kind === "act1") o = windowOpacity(p, -0.05, 0.095, 0.03);
        else if (kind === "act3") o = windowOpacity(p, 0.262, 0.345);
        else if (kind === "act4k") o = windowOpacity(p, 0.425, 0.475, 0.018);
        else if (kind === "act6") o = windowOpacity(p, 0.94, 1.05, 0.025);
        else if (kind.startsWith("proj")) {
          const i = Number(kind.slice(4));
          o = windowOpacity(p, PC[i] - 0.026, PC[i] + 0.026, 0.016);
          ty = (PC[i] - p) * 900;
        } else if (kind === "thread") {
          el.style.transform = `scaleX(${p})`;
          return;
        } else if (kind === "rail") {
          o = windowOpacity(p, 0.42, 0.83, 0.03);
        }
        el.style.opacity = String(o);
        el.style.transform = `translateY(${ty.toFixed(1)}px)`;
        el.style.pointerEvents = o > 0.55 ? "auto" : "none";
        el.style.visibility = o <= 0.01 ? "hidden" : "visible";
      });
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [hall]);

  /* Scroll reveals for the section head / fallback grid */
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

  const scrollToProgress = useCallback((p: number) => {
    const track = trackRef.current;
    if (!track) return;
    const span = track.offsetHeight - window.innerHeight;
    const top = track.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + p * span, behavior: "smooth" });
  }, []);

  const go = useCallback(
    (dir: 1 | -1) => {
      if (hall) {
        const next = Math.min(Math.max(activeRef.current + dir, 0), PROJECTS.length - 1);
        scrollToProgress(PC[next]);
      } else {
        setActive((a) => (a + dir + PROJECTS.length) % PROJECTS.length);
      }
    },
    [hall, scrollToProgress]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setModal(false);
        setReel(false);
      }
      if (modal || reel || !hall) return;
      if (e.key === "ArrowRight") go(rtl ? -1 : 1);
      if (e.key === "ArrowLeft") go(rtl ? 1 : -1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [modal, reel, go, rtl, hall]);

  const openDemo = (i: number) => {
    setActive(i);
    activeRef.current = i;
    setDevice("desktop");
    setModal(true);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const r = stageRef.current?.getBoundingClientRect();
    if (!r) return;
    shared.current.pointer = {
      x: ((e.clientX - r.left) / r.width) * 2 - 1,
      y: -(((e.clientY - r.top) / r.height) * 2 - 1),
    };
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
          <div className="dk-ef-track" ref={trackRef}>
            <div
              className="dk-ef-stage"
              ref={stageRef}
              role="region"
              aria-roledescription="3D exhibition"
              aria-label={`${tr(l, "work.kicker")} — ${project.name}`}
              onPointerMove={onPointerMove}
            >
              <EnergyFibres shared={shared} quality={quality} running={inView && !modal} />
              <span className="dk-ef-vignette" aria-hidden="true" />
              <span className="dk-ef-thread" aria-hidden="true">
                <i data-ef="thread" />
              </span>

              <button type="button" className="dk-pav-toggle dk-ef-toggle" onClick={() => setSimple(true)}>
                {tr(l, "ef.simple")}
              </button>

              {/* ACT 01 — Creative Origin */}
              <div className="dk-ef-act dk-ef-act1" data-ef="act1">
                <span className="dk-ef-kicker">{tr(l, "ef.act1.kicker")}</span>
                <h3>{tr(l, "ef.act1.title")}</h3>
                <p>{tr(l, "ef.act1.sub")}</p>
                <span className="dk-ef-scrollcue">{tr(l, "ef.act1.scroll")} ↓</span>
              </div>

              {/* ACT 03 — Studio Philosophy */}
              <div className="dk-ef-act dk-ef-act3" data-ef="act3">
                <span className="dk-ef-kicker">{tr(l, "ef.act3.kicker")}</span>
                <h3>{tr(l, "ef.act3.title")}</h3>
                <p>{tr(l, "ef.act3.sub")}</p>
              </div>

              <span className="dk-ef-act4k" data-ef="act4k" aria-hidden="true">
                {tr(l, "ef.act4.kicker")}
              </span>

              {/* ACT 04 — six project environments */}
              {PROJECTS.map((p, i) => (
                <article
                  key={p.id}
                  className="dk-ef-proj"
                  data-ef={`proj${i}`}
                  style={{ ["--ef-accent" as string]: p.accent }}
                  aria-hidden={i !== active}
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
                      <button
                        type="button"
                        className="dk-btn dk-btn-gold"
                        onClick={() => openDemo(i)}
                        tabIndex={i === active ? 0 : -1}
                      >
                        {tr(l, "ef.enter")}
                      </button>
                      <a
                        className="dk-ef-visit"
                        href={p.url}
                        target="_blank"
                        rel="noreferrer"
                        tabIndex={i === active ? 0 : -1}
                      >
                        {tr(l, "work.visit")} {rtl ? "↖" : "↗"}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="dk-ef-shot"
                    onClick={() => openDemo(i)}
                    tabIndex={i === active ? 0 : -1}
                    aria-label={`${tr(l, "ef.enter")} — ${p.name}`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={images?.[p.id]?.img ?? IMG_PLACEHOLDER}
                      alt={`${p.name} website preview`}
                      loading="lazy"
                    />
                    <span aria-hidden="true" />
                  </button>
                </article>
              ))}

              {/* ACT 06 — Final Iris */}
              <div className="dk-ef-act dk-ef-act6" data-ef="act6">
                <span className="dk-ef-kicker">Atlas Studio</span>
                <h3>{tr(l, "ef.act6.title")}</h3>
                <p>{tr(l, "ef.act6.sub")}</p>
                <div className="dk-ef-actions center">
                  <button type="button" className="dk-btn dk-btn-gold" onClick={() => scrollToProgress(PC[0])}>
                    {tr(l, "hero.explore")}
                  </button>
                  <a className="dk-ef-visit" href="#contact">
                    {tr(l, "banner.cta")} {rtl ? "↖" : "↗"}
                  </a>
                </div>
              </div>

              {/* Spatial project navigation */}
              <nav className="dk-ef-rail" data-ef="rail" aria-label={tr(l, "work.kicker")}>
                {PROJECTS.map((p, i) => (
                  <button
                    key={p.id}
                    type="button"
                    aria-label={`${tr(l, "pav.exhibit")} 0${i + 1} — ${p.name}`}
                    aria-current={i === active}
                    className={i === active ? "on" : ""}
                    onClick={() => scrollToProgress(PC[i])}
                  >
                    <span>0{i + 1}</span>
                    <i aria-hidden="true" />
                  </button>
                ))}
              </nav>
            </div>
          </div>
        ) : (
          <>
            {canGl && (
              <div className="dk-pav-simplebar reveal">
                <button type="button" className="dk-pav-toggle static" onClick={() => setSimple(false)}>
                  {tr(l, "ef.hall")}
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
