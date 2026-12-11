"use client";

import { useRef } from "react";
import { TAGLINES, tr, type Lang } from "./data";

import { IMG_PLACEHOLDER } from "./lazyImages";

export type Project = {
  id: string;
  name: string;
  cat: Record<Lang, string>;
  url: string;
  pos: string;
  accent: string;
  blurb: Record<Lang, string>;
};

/**
 * One project as a floating 3D browser mockup in the showroom.
 *
 * The mockup frames the REAL screenshot of that demo (lazy-loaded, same
 * base64 as before — no placeholder, no stock image); the large immersive
 * preview (modal) loads the actual working website in a live iframe.
 *
 * 3D is lightweight CSS only, no WebGL: the stage sets perspective, the
 * mockup rotates on pointer position (direct DOM style writes, no
 * re-renders), a gentle float animation and a floor shadow + reflection
 * sell the depth. Tilt is mouse-only (pointerType === "mouse" and
 * hover-capable) and fully off under prefers-reduced-motion. On touch
 * devices the mockup is simply a large tap target that opens the preview.
 */
export default function ProjectCard({
  project,
  index,
  active,
  lang,
  onOpen,
  img,
}: {
  project: Project;
  index: number;
  active: boolean;
  lang: Lang;
  onOpen: (i: number) => void;
  /** Screenshot data URI once the lazy chunk has loaded; until then the
   *  transparent placeholder keeps the aspect-ratio box (no layout shift). */
  img?: string;
}) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const browserRef = useRef<HTMLButtonElement | null>(null);
  const shadowRef = useRef<HTMLSpanElement | null>(null);

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover)").matches) return;
    const stage = stageRef.current;
    const browser = browserRef.current;
    if (!stage || !browser) return;
    const r = stage.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5; // -0.5 .. 0.5
    const py = (e.clientY - r.top) / r.height - 0.5;
    const rtl = stage.closest('[dir="rtl"]') != null;
    const ry = (rtl ? -1 : 1) * px * 12;
    const rx = -py * 9;
    browser.style.setProperty("--rx", rx.toFixed(2) + "deg");
    browser.style.setProperty("--ry", ry.toFixed(2) + "deg");
    if (shadowRef.current) {
      shadowRef.current.style.setProperty("--shx", (px * 16).toFixed(1) + "px");
    }
  };

  const onLeave = () => {
    const browser = browserRef.current;
    if (!browser) return;
    browser.style.setProperty("--rx", "0deg");
    browser.style.setProperty("--ry", "0deg");
    if (shadowRef.current) shadowRef.current.style.setProperty("--shx", "0px");
  };

  const shortUrl = `atlas-studio-topaz.vercel.app/${project.id}`;

  return (
    <article
      className={`dk-show ${active ? "active" : ""}`}
      style={{ "--i": index } as React.CSSProperties}
    >
      <div
        className="dk-show-stage"
        ref={stageRef}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
      >
        <div className="dk-show-float">
          <button
            type="button"
            className="dk-browser"
            ref={browserRef}
            data-demo-url={project.url}
            onClick={() => onOpen(index)}
            aria-label={`${project.name} — ${tr(lang, "work.view")}`}
          >
            <span className="dk-browser-bar" aria-hidden="true">
              <span className="dk-browser-dots">
                <i />
                <i />
                <i />
              </span>
              <span className="dk-browser-url">{shortUrl}</span>
              {active && <span className="dk-browser-live">{tr(lang, "work.live")}</span>}
            </span>
            <span className="dk-browser-screen">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={img ?? IMG_PLACEHOLDER}
                alt={`${project.name} website preview`}
                loading="lazy"
                style={{ objectPosition: project.pos }}
              />
              <span className="dk-browser-sheen" aria-hidden="true" />
            </span>
          </button>
        </div>
        <span className="dk-show-shadow" ref={shadowRef} aria-hidden="true" />
        <span className="dk-show-reflect" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={img ?? IMG_PLACEHOLDER}
            alt=""
            loading="lazy"
            style={{ objectPosition: project.pos }}
          />
        </span>
      </div>
      <div className="dk-show-cap">
        <span className="dk-show-cat">
          <b>0{index + 1}</b> / {project.cat[lang]}
        </span>
        <div className="dk-show-cap-row">
          <button
            type="button"
            className="dk-show-open"
            onClick={() => onOpen(index)}
            aria-label={`${project.name} — ${tr(lang, "work.view")}`}
          >
            <h3>{project.name}</h3>
            <p>{tr(lang, TAGLINES[project.id])}</p>
          </button>
          <button
            type="button"
            className="dk-show-go"
            onClick={() => onOpen(index)}
            aria-label={`${project.name} — ${tr(lang, "work.view")}`}
          >
            {lang === "ar" ? "←" : "→"}
          </button>
        </div>
      </div>
    </article>
  );
}
