"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Statement.module.css";
import Reveal from "./Reveal";
import { useLocale } from "@/lib/i18n";

const CIRCLES_SVG = `<svg width="1440" height="950" viewBox="0 0 1440 950" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="720" cy="475" r="752" fill="url(#sc-paint0)" fill-opacity="0.72"></circle><circle cx="720" cy="475" r="487" fill="url(#sc-paint1)" fill-opacity="0.72"></circle><circle cx="720" cy="475" r="324" fill="url(#sc-paint2)" fill-opacity="0.7"></circle><ellipse cx="720.5" cy="475" rx="198.5" ry="199" fill="url(#sc-paint3)"></ellipse><defs><radialGradient id="sc-paint0" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(720 475) rotate(90.0516) scale(674.329)"><stop offset="0.748868" stop-color="#A798CE" stop-opacity="0.45"></stop><stop offset="1" stop-color="#E7E7E7" stop-opacity="0.3"></stop></radialGradient><radialGradient id="sc-paint1" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(720 475) rotate(90) scale(579)"><stop offset="0.623503" stop-color="#A798CE" stop-opacity="0.45"></stop><stop offset="1" stop-color="#E7E7E7" stop-opacity="0.3"></stop></radialGradient><radialGradient id="sc-paint2" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(720 475) rotate(90) scale(273.839)"><stop offset="0.246339" stop-color="#A798CE" stop-opacity="0.46"></stop><stop offset="1" stop-color="#E7E7E7" stop-opacity="0.7"></stop></radialGradient><radialGradient id="sc-paint3" cx="0" cy="0" r="1" gradientTransform="matrix(5.1922 212.986 -212.451 5.18268 720.5 475)" gradientUnits="userSpaceOnUse"><stop stop-color="#A798CE" stop-opacity="0.6"></stop><stop offset="1" stop-color="#E7E7E7" stop-opacity="0.8"></stop></radialGradient></defs></svg>`;

export default function Statement() {
  const { t } = useLocale();
  const sectionRef = useRef<HTMLElement>(null);
  const [pinned, setPinned] = useState(false);
  const [parallax, setParallax] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const io = new IntersectionObserver(
      ([entry]) => setPinned(entry.isIntersecting),
      { threshold: 0 }
    );
    io.observe(section);

    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const rect = section.getBoundingClientRect();
        const vh = window.innerHeight;
        // 0 when the section enters at the bottom, 0.5 while centered, 1 when it leaves the top
        const progress = Math.min(Math.max((vh - rect.top) / (vh + rect.height), 0), 1);
        setParallax(Math.round((0.5 - progress) * vh * 0.16));
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={sectionRef} className={styles.statement}>
      <div
        className={styles.fixed}
        style={{
          opacity: pinned ? 1 : 0,
          ["--parallax" as never]: `${parallax}px`,
        }}
        aria-hidden={!pinned}
      >
        <div className={styles.dots} />
        <div className={styles.circles} dangerouslySetInnerHTML={{ __html: CIRCLES_SVG }} />
        <div className={styles.grain} />
        <div className={styles.inner}>
          <div className={styles.container}>
            <p className="typo h1" style={{ maxWidth: "18em", textAlign: "center", margin: 0 }}>
              {t.statementA}
              <em>{t.statementEm}</em>
              {t.statementB}
            </p>
            <div className={`${styles.image} ${styles.imageOne}`}>
              <Reveal delay={0.35} duration={0.9}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/assets/img/ai-era_image-1.svg" alt="" width={544} height={221} />
              </Reveal>
            </div>
            <div className={`${styles.image} ${styles.imageTwo}`}>
              <Reveal delay={0.5} duration={0.9}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/assets/img/ai-era_image-2-2.svg" alt="" width={315} height={236} />
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
