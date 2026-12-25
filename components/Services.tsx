"use client";

import styles from "./Services.module.css";
import SectionHead from "./SectionHead";
import Headline from "./Headline";
import Reveal from "./Reveal";
import Em from "./Em";
import { useLocale } from "@/lib/i18n";

/**
 * Services — content from the original Atlas site (What Atlas does / 01–04 rows).
 * Presented with the Voyc design system only (SectionHead/Headline/Em, FiraMono
 * numerals, typo h5/p, hairline rows, staggered Reveal). The lede paragraph of
 * the original section already exists as the Statement text and is not repeated.
 */
const NUMS = ["01","02","03","04"];

export default function Services() {
  const { t } = useLocale();
  const SERVICES = NUMS.map((num,i)=>({num,title:t.services[i][0],text:t.services[i][1]}));
  return (
    <section className={styles.services} id="services">
      <div className={styles.inner}>
        <SectionHead label={t.servicesLabel} color="#9b8fee">
          <Headline level="h2">
            <span className="line">
              <span className="lineInner">{t.servicesA}</span>
            </span>
            <span className="line">
              <span className="lineInner">
                <Em tail=".">{t.servicesEm}</Em>
              </span>
            </span>
          </Headline>
        </SectionHead>

        <ul className={styles.rows}>
          {SERVICES.map((service, i) => (
            <Reveal
              as="li"
              key={service.num}
              rise
              delay={0.1 + i * 0.08}
              duration={0.6}
              className={styles.row}
            >
              <span className={`typo label ${styles.num}`}>{service.num}</span>
              <h3 className={`typo h5 ${styles.title}`}>{service.title}</h3>
              <p className={`typo p ${styles.text}`}>{service.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
