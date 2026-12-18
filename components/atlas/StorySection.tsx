"use client";

import { useEffect, useRef, useState } from "react";
import { useLang } from "@/components/LanguageProvider";
import { PROJECTS, tr, type Lang } from "./data";
import { IMG_PLACEHOLDER, useProjectImages } from "./lazyImages";

/**
 * "Every brand has a story." — scroll-driven storytelling, minimal.
 * Four chapters about the studio's own process (no client names, no
 * testimonials). The visual panel crossfades as chapters scroll into view;
 * images are captures of the actual demo website heroes.
 */
export default function StorySection() {
  const { lang } = useLang();
  const l = (lang === "ar" || lang === "fr" ? lang : "en") as Lang;
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLDivElement | null)[]>([]);
  const sectionRef = useRef<HTMLElement | null>(null);
  /* Small shots load (dynamic import, once) when this section nears the
   * viewport — shared with the gallery's chunk, not in First Load JS. */
  const images = useProjectImages(sectionRef);

  const imgs = [
    images?.[PROJECTS[0].id]?.shot ?? IMG_PLACEHOLDER,
    images?.[PROJECTS[2].id]?.shot ?? IMG_PLACEHOLDER,
    images?.[PROJECTS[1].id]?.shot ?? IMG_PLACEHOLDER,
    images?.[PROJECTS[3].id]?.shot ?? IMG_PLACEHOLDER,
  ];
  const chapters = [
    { n: "01", t: "story.c1t", b: "story.c1b" },
    { n: "02", t: "story.c2t", b: "story.c2b" },
    { n: "03", t: "story.c3t", b: "story.c3b" },
    { n: "04", t: "story.c4t", b: "story.c4b" },
  ];

  const imgRefs = useRef<(HTMLImageElement | null)[]>([]);
  const fillRef = useRef<HTMLSpanElement | null>(null);
  const chaptersRef = useRef<HTMLDivElement | null>(null);
  /* A chapter chosen by click or keyboard stays selected until the
     visitor deliberately scrolls away; otherwise the scroll scrub
     immediately overrides the manual selection. */
  const manualRef = useRef<{ index: number; y: number } | null>(null);
  const updateRef = useRef<(() => void) | null>(null);
  const selectChapter = (i: number) => {
    manualRef.current = { index: i, y: window.scrollY };
    setActive(i);
    requestAnimationFrame(() => updateRef.current?.());
  };
  useEffect(() => {
    /* Scroll-scrubbed: panel crossfade, chapter opacity and progress
       fill are direct functions of scroll position — mid-scroll shows
       two states ghosted, scrolling up reverses symmetrically. */
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight, mid = vh / 2;
      let best = 0, bestW = -1;
      const weights = refs.current.map((el) => {
        if (!el) return 0;
        const r = el.getBoundingClientRect();
        const d = Math.abs(r.top + r.height / 2 - mid);
        return Math.max(0, 1 - d / (vh * 0.5));
      });
      weights.forEach((w, i) => { if (w > bestW) { bestW = w; best = i; } });
      const manual = manualRef.current;
      if (manual && Math.abs(window.scrollY - manual.y) <= 80) {
        best = manual.index;
        weights.fill(0);
        weights[best] = 1;
      } else if (manual) {
        manualRef.current = null;
      }
      refs.current.forEach((el, i) => {
        if (!el) return;
        const w = weights[i];
        if (!reduced) {
          el.style.opacity = String(0.45 + 0.55 * w);
          const img = imgRefs.current[i];
          /* One clean image at a time: the active chapter's capture
             is fully opaque, the rest fully hidden, and a short CSS
             opacity transition crossfades only when the chapter
             actually changes. The old scrub ghosted up to three
             captures over each other mid-scroll, which read as a
             confusing double exposure. */
          if (img) img.style.opacity = i === best ? "1" : "0";
        }
      });
      setActive((a) => (a === best ? a : best));
      const box = chaptersRef.current, fill = fillRef.current;
      if (box && fill) {
        const r = box.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (mid - r.top) / r.height));
        fill.style.transform = `scaleY(${p})`;
      }
    };
    updateRef.current = update;
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { updateRef.current = null; window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); if (raf) cancelAnimationFrame(raf); };
  }, []);

  return (
    <section className="dk-story" id="story" aria-label={tr(l, "story.title")} ref={sectionRef}>
      <div className="dk-story-inner">
        <div className="dk-story-head reveal">
          <p className="dk-eyebrow"><span className="dk-eyebrow-dot" aria-hidden="true" />{tr(l, "story.kicker")}</p>
          <h2>{tr(l, "story.title")}</h2>
          <p className="dk-sec-sub">{tr(l, "story.sub")}</p>
        </div>
        <div className="dk-story-grid">
          <div className="dk-story-visual" aria-hidden="true">
            {imgs.map((src, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={i}
                ref={(el) => { imgRefs.current[i] = el; }}
                src={src}
                alt=""
                className={i === active ? "on" : ""}
                loading={i === 0 ? "eager" : "lazy"}
              />
            ))}
            {/* dir="ltr": inside the RTL page the bidi algorithm would flip
                "01 / 04" into "04 / 01". */}
            <span className="dk-story-chip dk-story-chip-a">{PROJECTS[[0,2,1,3][active]].name}</span>
            <span className="dk-story-chip dk-story-chip-b">{PROJECTS[[0,2,1,3][active]].cat[l]}</span>
            <span className="dk-story-count" dir="ltr">
              {String(active + 1).padStart(2, "0")} / 04
            </span>
          </div>
          <div className="dk-story-chapters" ref={chaptersRef}>
            <span className="dk-story-progress" aria-hidden="true"><span ref={fillRef} /></span>
            {chapters.map((c, i) => (
              <div
                key={c.n}
                data-i={i}
                ref={(el) => {
                  refs.current[i] = el;
                }}
                className={`dk-chapter reveal${i === active ? " active" : ""}`}
                onClick={() => selectChapter(i)}
                role="button"
                tabIndex={0}
                aria-pressed={i === active}
                aria-current={i === active ? "true" : undefined}
                onKeyDown={(e) => {
                  if (e.target !== e.currentTarget) return;
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    selectChapter(i);
                  }
                }}
              >
                <span className="dk-chapter-num">{c.n}</span>
                <div>
                  <h3>{tr(l, c.t)}</h3>
                  <div className="dk-chapter-body">
                    <p>{tr(l, c.b)}</p>
                    <a href="#work" className="dk-btn dk-btn-gold dk-chapter-cta" onClick={(e) => e.stopPropagation()}>
                      {tr(l, "hero.explore")} <span aria-hidden="true">{l === "ar" ? "←" : "→"}</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
