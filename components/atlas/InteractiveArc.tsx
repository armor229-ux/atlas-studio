"use client";

/**
 * ATLAS — spatial arc showcase.
 * Original implementation inspired by the public architecture of
 * Motion3D "Arc Folio" (curved 3D card arc + Arc/Grid/Stack view
 * switcher + lightbox inspection). No template code was copied;
 * the source is a paid blueprint, so this is built from scratch
 * with spring physics on GPU transforms.
 */

import { useCallback, useEffect, useRef, useState } from "react";
import { useLang } from "@/components/LanguageProvider";
import { PROJECTS, tr, type Lang } from "./data";
import { IMG_PLACEHOLDER, useProjectImages } from "./lazyImages";

type View = "arc" | "grid" | "stack";

const LABELS: Record<string, Record<Lang, string>> = {
  drag: { en: "Drag, scroll or use arrows — click a project to centre it, click again to enter", fr: "Glissez, défilez ou utilisez les flèches — cliquez un projet pour le centrer, encore pour entrer", ar: "اسحب أو مرّر أو استخدم الأسهم — انقر مشروعًا لتوسيطه، وانقر مجددًا للدخول" },
  enter: { en: "Enter project", fr: "Entrer dans le projet", ar: "ادخل المشروع" },
  visit: { en: "Visit live site", fr: "Visiter le site", ar: "زيارة الموقع" },
  arc: { en: "Arc", fr: "Arc", ar: "قوس" },
  grid: { en: "Grid", fr: "Grille", ar: "شبكة" },
  stack: { en: "Stack", fr: "Pile", ar: "كومة" },
};

export default function InteractiveArc() {
  const { lang } = useLang();
  const l = (lang === "ar" || lang === "fr" ? lang : "en") as Lang;
  const rtl = l === "ar";
  const [view, setView] = useState<View>("arc");
  const [active, setActive] = useState(0);
  const [modal, setModal] = useState(false);
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");
  const sectionRef = useRef<HTMLElement | null>(null);
  const images = useProjectImages(sectionRef);
  const pos = useRef(0); // continuous arc position
  const vel = useRef(0);
  const target = useRef(0);
  const dragging = useRef<{ x: number; pos: number } | null>(null);
  const dragged = useRef(false);
  const [, force] = useState(0);
  const reduced = useRef(false);

  useEffect(() => {
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced.current) setView("grid");
  }, []);

  /* Spring physics loop: damped harmonic motion toward target. */
  useEffect(() => {
    if (view !== "arc") return;
    let raf = 0;
    const tick = () => {
      if (!dragging.current) {
        const k = reduced.current ? 1 : 0.045;
        vel.current += (target.current - pos.current) * k;
        vel.current *= 0.82;
        pos.current += vel.current;
        if (Math.abs(target.current - pos.current) < 0.0005 && Math.abs(vel.current) < 0.0005) {
          pos.current = target.current;
        }
      }
      force((n) => n + 1);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [view]);

  const go = useCallback((i: number) => {
    const next = Math.min(Math.max(i, 0), PROJECTS.length - 1);
    target.current = next;
    setActive(next);
  }, []);

  const onPointerDown = (e: React.PointerEvent) => {
    if (view !== "arc") return;
    dragging.current = { x: e.clientX, pos: pos.current };
    dragged.current = false;
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging.current) return;
    const dx = (e.clientX - dragging.current.x) / 220;
    if (Math.abs(e.clientX - dragging.current.x) > 8) dragged.current = true;
    pos.current = Math.min(Math.max(dragging.current.pos - (rtl ? -dx : dx), -0.6), PROJECTS.length - 0.4);
    force((n) => n + 1);
  };
  const onPointerUp = () => {
    if (!dragging.current) return;
    dragging.current = null;
    go(Math.round(pos.current));
  };

  useEffect(() => {
    if (!modal) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setModal(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [modal]);

  const project = PROJECTS[active];

  const cardTransform = (i: number): React.CSSProperties => {
    if (view === "grid") return {};
    if (view === "stack") {
      const d = i - active;
      return {
        transform: `translate(-50%,-50%) translateX(${d * 26}px) translateY(${Math.abs(d) * 10}px) rotate(${d * 3.5}deg) scale(${1 - Math.abs(d) * 0.05})`,
        zIndex: 20 - Math.abs(d),
        opacity: Math.abs(d) > 3 ? 0 : 1,
      };
    }
    const d = i - pos.current;
    const ad = Math.abs(d);
    return {
      transform:
        `translate(-50%,-50%) translateX(${d * 340}px) translateZ(${-ad * 260}px) ` +
        `rotateY(${d * -34}deg) translateY(${ad * ad * 14}px) scale(${1 - Math.min(ad, 3) * 0.06})`,
      zIndex: 20 - Math.round(ad * 2),
      opacity: ad > 3.2 ? 0 : 1 - Math.max(0, ad - 2.2) * 0.55,
      filter: `brightness(${1 - Math.min(ad, 3) * 0.16})`,
    };
  };

  return (
    <section id="top" className="dk-arc" ref={sectionRef} aria-label="Atlas Studio">
      <div className="dk-arc-head">
        <p className="dk-arc-eyebrow">{tr(l, "hero.eyebrow")}</p>
        <h1 className="dk-arc-title">
          {tr(l, "hero.titleA")} <em>{tr(l, "hero.titleB")}</em>
        </h1>
        <p className="dk-arc-sub">{tr(l, "hero.sub")}</p>
        <div className="dk-arc-controls" role="tablist" aria-label="View">
          {(["arc", "grid", "stack"] as View[]).map((v) => (
            <button key={v} role="tab" aria-selected={view === v}
              className={view === v ? "on" : ""} onClick={() => setView(v)}>
              {LABELS[v][l]}
            </button>
          ))}
        </div>
      </div>

      <div
        className={`dk-arc-stage view-${view}`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onWheel={(e) => {
          if (view !== "arc" || Math.abs(e.deltaY) < 24) return;
          go(active + (e.deltaY > 0 ? 1 : -1));
        }}
        tabIndex={0}
        role="listbox"
        aria-label={LABELS.drag[l]}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(active + (rtl ? -1 : 1));
          if (e.key === "ArrowLeft") go(active + (rtl ? 1 : -1));
          if (e.key === "Enter") setModal(true);
        }}
      >
        {PROJECTS.map((p, i) => (
          <article
            key={p.id}
            className={`dk-arc-card${i === active ? " active" : ""}`}
            style={{ ...cardTransform(i), ["--accent" as string]: p.accent }}
            role="option"
            aria-selected={i === active}
            onClick={() => { if (dragged.current) { dragged.current = false; return; } i === active ? setModal(true) : go(i); }}
          >
            <img src={images?.[p.id]?.shot ?? IMG_PLACEHOLDER} alt={`${p.name} website preview`} draggable={false} />
            <div className="dk-arc-card-meta">
              <span>{String(i + 1).padStart(2, "0")} · {p.cat[l]}</span>
              <strong>{p.name}</strong>
            </div>
          </article>
        ))}
      </div>

      <div className="dk-arc-caption" aria-live="polite">
        <div>
          <strong>{project.name}</strong>
          <p>{project.blurb[l]}</p>
        </div>
        <div className="dk-arc-actions">
          <button className="dk-btn dk-btn-gold" onClick={() => setModal(true)}>{LABELS.enter[l]}</button>
          <a className="dk-btn" href={project.url} target="_blank" rel="noreferrer">{LABELS.visit[l]}</a>
        </div>
        <div className="dk-arc-nav">
          <button aria-label="Previous" onClick={() => go(active - 1)}>←</button>
          <span>{String(active + 1).padStart(2, "0")} / 06</span>
          <button aria-label="Next" onClick={() => go(active + 1)}>→</button>
        </div>
      </div>
      <p className="dk-arc-hint">{LABELS.drag[l]}</p>

      {modal && (
        <div className="dk-modal" role="dialog" aria-modal="true" aria-label={project.name}
          onClick={() => setModal(false)}>
          <div className="dk-modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="dk-modal-head">
              <strong>{project.name}</strong>
              <div>
                <button className={device === "desktop" ? "on" : ""} onClick={() => setDevice("desktop")}>Desktop</button>
                <button className={device === "mobile" ? "on" : ""} onClick={() => setDevice("mobile")}>Mobile</button>
                <a href={project.url} target="_blank" rel="noreferrer">{LABELS.visit[l]}</a>
                <button aria-label="Close" onClick={() => setModal(false)}>✕</button>
              </div>
            </div>
            <div className={`dk-modal-frame ${device}`}><iframe title={`${project.name} live preview`} src={project.url} /></div>
          </div>
        </div>
      )}
    </section>
  );
}
