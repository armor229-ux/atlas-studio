"use client";

import styles from "./FooterCTA.module.css";
import Headline from "./Headline";
import Reveal from "./Reveal";
import Em from "./Em";
import { useLocale } from "@/lib/i18n";

export default function FooterCTA() {
  const { t } = useLocale();
  return (
    <section className={styles.footerCTA}>
      <div className={styles.background} aria-hidden="true" />
      <div className={styles.inner}>
        <Headline level="h1" as="h2" extra={styles.headline}>
          <span className="line">
            <span className="lineInner">{t.ctaA}</span>
          </span>
          <span className="line">
            <span className="lineInner">
              {t.ctaB} <Em tail=".">{t.ctaEm}</Em>
            </span>
          </span>
        </Headline>
        <Reveal delay={0.2} duration={0.7}>
          <a
            href="#contact"
            className={`button default ${styles.button}`}
            data-text={t.start}
          >
            <span>{t.start}</span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
