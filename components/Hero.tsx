"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Hero.module.css";
import slider from "./LogoSlider.module.css";
import Reveal from "./Reveal";
import Em from "./Em";
import HeroStage from "./HeroStage";
import { useLocale } from "@/lib/i18n";

const LOGOS = [
  { src: "/assets/img/logo-maison-table.svg", alt: "Maison Table" },
  { src: "/assets/img/logo-amara-cafe.svg", alt: "Amara Café" },
  { src: "/assets/img/logo-forma-estates.svg", alt: "Forma Estates" },
  { src: "/assets/img/logo-azur-hotel.svg", alt: "Azur Hotel" },
  { src: "/assets/img/logo-bun-club.svg", alt: "Bun Club" },
  { src: "/assets/img/logo-fresh-press.svg", alt: "Fresh Press" },
];

function LogoSlider() {
  const doubled = [...LOGOS, ...LOGOS];
  return (
    <div className={slider.logoSlider} aria-hidden="true">
      <div className={slider.slider}>
        {doubled.map((logo, i) => (
          <span className={slider.element} key={i}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logo.src} alt="" height={48} />
          </span>
        ))}
      </div>
    </div>
  );
}

function DataStream() {
  const ref = useRef<HTMLDivElement>(null);

  // scroll-linked parallax — verbatim driver from the reference:
  // r = min(scroll / vh, 1); opacity = 1 - r; --parallax = r * vh * .15
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onScroll = () => {
      const r = Math.min(window.scrollY / window.innerHeight, 1);
      el.style.setProperty("opacity", (1 - r).toFixed(3));
      el.style.setProperty("--parallax", `${(r * window.innerHeight * 0.15).toFixed(1)}px`);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className={`${styles.dataStream} ${styles.center}`} ref={ref}>
      <div className={styles.stream}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/assets/img/svg-stream.svg" alt="" />
      </div>
      <div className={styles.glow} />
    </div>
  );
}

export default function Hero() {
  const { t } = useLocale();
  const [play, setPlay] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setPlay(true);
      return;
    }
    const t = setTimeout(() => setPlay(true), 2350);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className={styles.frontHero} id="top">
      <DataStream />
      <div className={styles.stage}>
        <HeroStage />
      </div>
      <div className={styles.inner}>
        <div id="front-hero-copy">
          <h1 className={`typo h1 headline ${styles.headline} ${play ? "inView" : ""}`}>
            <span className="line">
              <span className="lineInner">
                {t.heroA} <Em tail=".">{t.heroEm1}</Em>
              </span>
            </span>
            <span className="line">
              <span className="lineInner">
                {t.heroB} <Em tail=".">{t.heroEm2}</Em>
              </span>
            </span>
          </h1>
          <p className="typo p">
            {t.heroSub}
          </p>
        </div>
        <Reveal delay={play ? 0.15 : 2.5} duration={0.7}>
          <a href="#contact" className="button default" data-text={t.start}>
            <span>{t.start}</span>
          </a>
        </Reveal>
      </div>
      <div className={styles.logos}>
        <Reveal delay={play ? 0.3 : 2.65} duration={0.8} className={styles.logosReveal}>
          <LogoSlider />
        </Reveal>
      </div>
    </section>
  );
}
