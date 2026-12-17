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

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const i = Number((e.target as HTMLElement).dataset.i);
            setActive(i);
          }
        }),
      { rootMargin: "-42% 0px -42% 0px" }
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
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
          <div className="dk-story-chapters">
            {chapters.map((c, i) => (
              <div
                key={c.n}
                data-i={i}
                ref={(el) => {
                  refs.current[i] = el;
                }}
                className={`dk-chapter reveal${i === active ? " active" : ""}`}
                onClick={() => setActive(i)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") setActive(i);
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
