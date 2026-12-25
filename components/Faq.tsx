"use client";

import { useState } from "react";
import styles from "./Faq.module.css";
import SectionHead from "./SectionHead";
import Headline from "./Headline";
import Reveal from "./Reveal";
import Em from "./Em";
import Calculator from "./Calculator";
import { useLocale } from "@/lib/i18n";


export default function Faq() {
  const { t } = useLocale();
  const FAQS = t.faqs.map(([q,a])=>({q,a}));
  /* all items closed by default — matches the Voyc reference */
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className={styles.faq}>
      <div className={styles.inner}>
        <SectionHead label={t.estimateLabel} color="#9b8fee" center>
          <Headline level="h2">
            <span className="line">
              <span className="lineInner">{t.costA}</span>
            </span>
            <span className="line">
              <span className="lineInner">
                <Em tail={t.costEm === "cost" ? "?" : ""}>{t.costEm}</Em>
              </span>
            </span>
          </Headline>
          <p className={`typo p ${styles.sub}`}>
            {t.estimateSub}
          </p>
        </SectionHead>

        <Calculator />

        <SectionHead label={t.faqLabel} color="#9b8fee" center>
          <h3 className={`typo h3 ${styles.faqTitle}`}>{t.faqTitle}</h3>
        </SectionHead>

        <ul className={styles.list}>
          {FAQS.map((item, i) => (
            <li key={item.q} className={styles.itemWrap}>
              <Reveal rise delay={i * 0.06} duration={0.6} className={styles.revealLi}>
                <div
                  className={styles.item}
                  data-open={open === i ? "true" : "false"}
                >
                  <h3 className={`typo h5 ${styles.heading}`}>
                    <button
                      type="button"
                      className={styles.question}
                      aria-expanded={open === i}
                      onClick={() => setOpen(open === i ? null : i)}
                    >
                      {item.q}
                      <span className={styles.icon}>
                        <svg
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeLinecap="round"
                          aria-hidden="true"
                        >
                          <path d="M6.2 12h11.6" />
                          <path d="M12 6.2v11.6" />
                        </svg>
                      </span>
                    </button>
                  </h3>
                  <div className={styles.answer}>
                    <div className={styles.answerClip}>
                      <div className={`typo p ${styles.answerText}`}>
                        <p>{item.a}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
