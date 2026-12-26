"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./CustomerQuotes.module.css";
import SectionHead from "./SectionHead";
import Headline from "./Headline";
import Reveal from "./Reveal";
import Em from "./Em";
import { useLocale } from "@/lib/i18n";

/* Selected work: each slide shows the project's real website preview
   (authentic poster frame of the live demo) and links to the live demo. */
const QUOTES = [
  {
    logo: "/assets/img/logo-maison-table.svg",
    name: "Maison Table",
    slug: "maison-table",
    titleClass: "titleMaison",
    poster: "/assets/img/preview-maison-table.jpg",
  },
  {
    logo: "/assets/img/logo-amara-cafe.svg",
    name: "Amara Café",
    slug: "amara-cafe",
    titleClass: "titleAmara",
    poster: "/assets/img/preview-amara-cafe.jpg",
  },
  {
    logo: "/assets/img/logo-forma-estates.svg",
    name: "Forma Estates",
    slug: "forma-estates",
    titleClass: "titleForma",
    poster: "/assets/img/preview-forma-estates.jpg",
  },
  {
    logo: "/assets/img/logo-azur-hotel.svg",
    name: "Azur Hotel",
    slug: "azur-hotel",
    titleClass: "titleAzur",
    poster: "/assets/img/preview-azur-hotel.jpg",
  },
  {
    logo: "/assets/img/logo-bun-club.svg",
    name: "Bun Club",
    slug: "bun-club",
    titleClass: "titleBun",
    poster: "/assets/img/preview-bun-club.jpg",
  },
  {
    logo: "/assets/img/logo-fresh-press.svg",
    name: "Fresh Press",
    slug: "fresh-press",
    titleClass: "titleFresh",
    poster: "/assets/img/preview-fresh-press.jpg",
  },
];

/* Horizontal slide matching original Voyc (Flickity): physics settle
   (attraction/friction fitted to Voyc's sampled curve), drag/swipe,
   wrap-around via clones, no autoplay. RTL mirrors direction. */
const SLIDES = [QUOTES[QUOTES.length - 1], ...QUOTES, QUOTES[0]];
const realIndex = (v: number) => (v - 1 + QUOTES.length) % QUOTES.length;

export default function CustomerQuotes() {
  const { t, locale } = useLocale();
  const rtl = locale === "ar";
  const sign = rtl ? 1 : -1;
  const [index, setIndex] = useState(0);
  const sliderRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const vRef = useRef(1); // virtual index incl. clones (0 and 7)
  const xRef = useRef<number | null>(null);
  const velRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const dragRef = useRef<{ startX: number; startPos: number; startV: number; lastX: number; lastT: number; moved: boolean } | null>(null);
  const suppressClick = useRef(false);

  const cellW = () => sliderRef.current?.clientWidth ?? 0;
  const applyX = (x: number) => {
    xRef.current = x;
    if (trackRef.current) trackRef.current.style.transform = `translateX(${x}px)`;
  };
  const reduced = () =>
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const settle = useCallback(() => {
    // Jump from clone to the real slide without animation (wrap-around).
    if (vRef.current === 0) vRef.current = QUOTES.length;
    if (vRef.current === QUOTES.length + 1) vRef.current = 1;
    applyX(sign * vRef.current * cellW());
    velRef.current = 0;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sign]);

  const animateTo = useCallback(
    (v: number) => {
      vRef.current = Math.max(0, Math.min(QUOTES.length + 1, v));
      setIndex(realIndex(vRef.current));
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      const target = sign * vRef.current * cellW();
      if (reduced() || xRef.current === null) {
        applyX(target);
        settle();
        return;
      }
      const step = () => {
        const x = xRef.current ?? target;
        velRef.current += (target - x) * 0.035;
        velRef.current *= 1 - 0.28;
        const nx = x + velRef.current;
        applyX(nx);
        if (Math.abs(target - nx) < 0.5 && Math.abs(velRef.current) < 0.5) {
          settle();
          rafRef.current = null;
          return;
        }
        rafRef.current = requestAnimationFrame(step);
      };
      rafRef.current = requestAnimationFrame(step);
    },
    [sign, settle]
  );

  const go = useCallback((dir: number) => animateTo(vRef.current + dir), [animateTo]);

  useEffect(() => {
    applyX(sign * vRef.current * cellW());
    const onResize = () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      applyX(sign * vRef.current * cellW());
    };
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sign]);

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.button !== undefined && e.button !== 0) return;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    dragRef.current = {
      startX: e.clientX,
      startPos: xRef.current ?? sign * vRef.current * cellW(),
      startV: vRef.current,
      lastX: e.clientX,
      lastT: performance.now(),
      moved: false,
    };
    velRef.current = 0;
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = dragRef.current;
    if (!d) return;
    const dx = e.clientX - d.startX;
    if (Math.abs(dx) > 6) d.moved = true;
    if (!d.moved) return;
    const now = performance.now();
    const dt = Math.max(1, now - d.lastT);
    velRef.current = ((e.clientX - d.lastX) / dt) * 16.7;
    d.lastX = e.clientX;
    d.lastT = now;
    applyX(d.startPos + dx);
  };
  const onPointerUp = (e: React.PointerEvent) => {
    const d = dragRef.current;
    if (!d) return;
    dragRef.current = null;
    if (!d.moved) return;
    suppressClick.current = true;
    const dx = e.clientX - d.startX;
    const flick = Math.abs(velRef.current) > 2;
    if (Math.abs(dx) > 40 || flick) {
      const dirSign = (flick ? velRef.current : dx) < 0 ? 1 : -1;
      animateTo(d.startV + (rtl ? -dirSign : dirSign));
    } else {
      animateTo(d.startV);
    }
  };

  return (
    <section className={`${styles.customerQuotes} ${styles.frontpage}`}>
      {/* Demo display fonts, subset to the six titles only. */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@1,600&family=Cormorant+Garamond:ital,wght@0,600;1,600&family=Fraunces:wght@600&family=Anton&family=Baloo+2:wght@700&text=MaisonTableAmaraCaf%C3%A9FormaEstatesAZURHOTELBUNCLUBFreshPress%20&display=swap"
      />
      <div className={styles.inner}>
        <SectionHead label={t.workLabel} color="#ff724a">
          <Headline level="h2">
            <span className="line">
              <span className="lineInner">{t.workA}</span>
            </span>
            <span className="line">
              <span className="lineInner">
                <Em tail=".">{t.workEm}</Em>
              </span>
            </span>
          </Headline>
        </SectionHead>

        <Reveal rise duration={0.7}>
          <div
            className={styles.slider}
            ref={sliderRef}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            onClickCapture={(e) => {
              if (suppressClick.current) {
                e.preventDefault();
                e.stopPropagation();
                suppressClick.current = false;
              }
            }}
            onDragStart={(e) => e.preventDefault()}
          >
            <div
              className={styles.track}
              ref={trackRef}
              style={{ transform: `translateX(${rtl ? 100 : -100}%)` }}
            >
            {SLIDES.map((q, v) => {
              const i = realIndex(v);
              const isClone = v === 0 || v === SLIDES.length - 1;
              return (
              <div
                key={`${q.name}-${v}`}
                className={styles.quote}
                aria-hidden={isClone || i !== index}
              >
                <div className={styles.quoteInner}>
                  <div className={styles.quoteText}>
                    <div>
                      <div className={styles.quoteTop}>
                        <span className={`${styles.quoteLogo} ${styles[q.titleClass]}`} dir="ltr">
                          {q.name}
                        </span>
                      </div>
                      <blockquote className={`typo quote ${styles.quoteTitle}`}>{t.quotes[i][0]}</blockquote>
                    </div>
                    <div className={styles.quoteBottom}>
                      <div className={styles.quoteAuthorData}>
                        <div className={styles.quoteAuthor}>
                          <div>
                            <div className={`typo h4 ${styles.authorName} ${styles[q.titleClass]}`} dir="ltr">{q.name}</div>
                            <div className="typo label">{t.quotes[i][1]}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <a
                    className={styles.preview}
                    href={`/ATLAS-STUDIO-DEMO-WEBSITES/${q.slug}/index.html`}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${t.viewLive}: ${q.name}`}
                    tabIndex={!isClone && i === index ? 0 : -1}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={q.poster} alt={q.name} className={styles.previewImg} loading="lazy" />
                    <span className={styles.previewPill}>
                      <span className={styles.liveDot} aria-hidden="true" />
                      {t.viewLive}
                      <span aria-hidden="true">↗</span>
                    </span>
                  </a>
                </div>
              </div>
              );
            })}
            </div>
          </div>
        </Reveal>

        <div className={styles.controls}>
          <Reveal duration={0.6}>
            <button
              type="button"
              className={`${styles.arrow} ${styles.prev}`}
              aria-label={t.prev}
              onClick={() => go(-1)}
            >
              <svg width="7" height="12" viewBox="0 0 7 12" fill="none" aria-hidden="true">
                <path
                  d="M5.85366 11.8537L0 6L5.85366 0.146344C6.04893 -0.0488155 6.36554 -0.0488842 6.56076 0.146344C6.75599 0.341572 6.75592 0.65818 6.56076 0.85345L1.41421 6L6.56076 11.1465C6.75592 11.3418 6.75599 11.6584 6.56076 11.8537C6.36554 12.0489 6.04893 12.0488 5.85366 11.8537Z"
                  fill="black"
                />
              </svg>
            </button>
          </Reveal>
          <Reveal duration={0.6} delay={0.08}>
            <div className={styles.dots}>
              {QUOTES.map((q, i) => (
                <button
                  key={q.name}
                  type="button"
                  aria-label={t.showQuote(i + 1)}
                  className={`${styles.dot} ${i === index ? styles.active : ""}`}
                  onClick={() => animateTo(i + 1)}
                />
              ))}
            </div>
          </Reveal>
          <Reveal duration={0.6} delay={0.16}>
            <button
              type="button"
              className={`${styles.arrow} ${styles.rotated}`}
              aria-label={t.next}
              onClick={() => go(1)}
            >
              <svg width="7" height="12" viewBox="0 0 7 12" fill="none" aria-hidden="true">
                <path
                  d="M5.85366 11.8537L0 6L5.85366 0.146344C6.04893 -0.0488155 6.36554 -0.0488842 6.56076 0.146344C6.75599 0.341572 6.75592 0.65818 6.56076 0.85345L1.41421 6L6.56076 11.1465C6.75592 11.3418 6.75599 11.6584 6.56076 11.8537C6.36554 12.0489 6.04893 12.0488 5.85366 11.8537Z"
                  fill="black"
                />
              </svg>
            </button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
