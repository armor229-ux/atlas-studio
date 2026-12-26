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
    poster: "/assets/img/preview-maison-table.jpg",
  },
  {
    logo: "/assets/img/logo-amara-cafe.svg",
    name: "Amara Café",
    slug: "amara-cafe",
    poster: "/assets/img/preview-amara-cafe.jpg",
  },
  {
    logo: "/assets/img/logo-forma-estates.svg",
    name: "Forma Estates",
    slug: "forma-estates",
    poster: "/assets/img/preview-forma-estates.jpg",
  },
  {
    logo: "/assets/img/logo-azur-hotel.svg",
    name: "Azur Hotel",
    slug: "azur-hotel",
    poster: "/assets/img/preview-azur-hotel.jpg",
  },
  {
    logo: "/assets/img/logo-bun-club.svg",
    name: "Bun Club",
    slug: "bun-club",
    poster: "/assets/img/preview-bun-club.jpg",
  },
  {
    logo: "/assets/img/logo-fresh-press.svg",
    name: "Fresh Press",
    slug: "fresh-press",
    poster: "/assets/img/preview-fresh-press.jpg",
  },
];

export default function CustomerQuotes() {
  const { t } = useLocale();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const go = useCallback((dir: number) => {
    setIndex((i) => (i + dir + QUOTES.length) % QUOTES.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    timer.current = setInterval(() => go(1), 6000);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [paused, go, index]);

  return (
    <section
      className={`${styles.customerQuotes} ${styles.frontpage}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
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
          <div className={styles.slider}>
            {QUOTES.map((q, i) => (
              <div
                key={q.name}
                className={`${styles.quote} ${i === index ? styles.active : ""}`}
              >
                <div className={styles.quoteInner}>
                  <div className={styles.quoteText}>
                    <div>
                      <div className={styles.quoteTop}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={q.logo} alt="" className={styles.quoteLogo} />
                        <span className={styles.quoteIndex} aria-hidden="true">
                          {String(i + 1).padStart(2, "0")} / {String(QUOTES.length).padStart(2, "0")}
                        </span>
                      </div>
                      <blockquote className={`typo quote ${styles.quoteTitle}`}>{t.quotes[i][0]}</blockquote>
                    </div>
                    <div className={styles.quoteBottom}>
                      <div className={styles.quoteAuthorData}>
                        <div className={styles.quoteAuthor}>
                          <div>
                            <div className={`typo h4 ${styles.authorName}`}>{q.name}</div>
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
                    tabIndex={i === index ? 0 : -1}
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
            ))}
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
                  onClick={() => setIndex(i)}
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
