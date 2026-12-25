"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Integration.module.css";
import { useLocale } from "@/lib/i18n";



const STEP_LABELS = ["01", "02", "03", "04"];

export default function Integration({ graphics }: { graphics: string[] }) {
  const { t } = useLocale();
  const STEPS = t.steps.map(([top,bottom,text])=>({top,bottom,text,badge:false}));
  const sectionRef = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);
  const [fills, setFills] = useState([0, 0, 0, 0]);
  const [progressVisible, setProgressVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;
      const span = Math.max((rect.height - vh) / STEPS.length, 1);
      const traveled = Math.min(Math.max(-rect.top, 0), rect.height - vh);
      const rawStep = Math.floor(traveled / span);
      const current = Math.min(STEPS.length - 1, Math.max(0, rawStep));
      const fillInStep = Math.min(1, Math.max(0, (traveled - current * span) / span));
      const nextFills = STEP_LABELS.map((_, i) =>
        i < current ? 1 : i === current ? fillInStep : 0
      );
      setStep(current);
      setFills(nextFills);
      setProgressVisible(rect.top < vh * 0.5 && rect.bottom > vh * 0.5);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const bgClass = (i: number) => (i <= step ? styles.active : "");

  return (
    <section ref={sectionRef} className={styles.integration} id="process">
      <div className={styles.frame}>
        <div className={styles.backgrounds} aria-hidden="true">
          <div className={`${styles.background} ${styles.hub} ${bgClass(0)}`} />
          <div className={`${styles.background} ${styles.systems} ${bgClass(1)}`} />
          <div className={`${styles.background} ${styles.picture} ${bgClass(2)}`} />
          <div className={`${styles.background} ${styles.llm} ${bgClass(3)}`} />
        </div>
        <div className={styles.fadeTop} aria-hidden="true" />

        <div className={`${styles.inner} ${styles.centered}`}>
          <div className={styles.copy}>
            <div className={styles.label}>
              <div className={styles.labelInner}>{t.howLabel}</div>
            </div>
            <div className={styles.steps}>
              {STEPS.map((s, i) => (
                <div
                  key={i}
                  className={`${styles.step} ${i === step ? styles.activeStep : ""}`}
                  aria-hidden={i !== step}
                >
                  <h2 className={`typo h2 ${styles.headline}`}>
                    {s.top}
                    <br />
                    {s.bottom}
                  </h2>
                  <p className={`typo p ${styles.text}`}>{s.text}</p>
                  {s.badge ? <span className={styles.badge}>{t.early}</span> : null}
                </div>
              ))}
            </div>
          </div>

          <div className={styles.graphics} aria-hidden="true">
            {graphics.map((g, i) => (
              <div
                key={i}
                className={`${styles.graphic} ${i === 0 || i === step + 1 ? styles.activeGraphic : ""}`}
                data-active={i === 0 || i === step + 1 ? "true" : undefined}
                dangerouslySetInnerHTML={{ __html: g }}
              />
            ))}
          </div>
        </div>

        <ol className={`${styles.progress} ${progressVisible ? styles.visible : ""}`} aria-hidden="true">
          {STEP_LABELS.map((label, i) => (
            <li
              key={label}
              className={`${styles.index} ${i === step ? styles.activeIndex : ""}`}
              style={{ "--fill": fills[i] } as React.CSSProperties}
            >
              {label}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
