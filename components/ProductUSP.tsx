"use client";

import styles from "./ProductUSP.module.css";
import SectionHead from "./SectionHead";
import Headline from "./Headline";
import VideoAutoplay from "./VideoAutoplay";
import Reveal from "./Reveal";
import Em from "./Em";
import { useLocale } from "@/lib/i18n";

const CARDS = [
  {
    title: "1,500 MAD",
    video: "/assets/video/demo-bun-club-square.mp4",
    poster: "/assets/img/poster-bun-club-square.jpg",
  },
  {
    title: "2,900 MAD",
    video: "/assets/video/demo-azur-hotel-square.mp4",
    poster: "/assets/img/poster-azur-hotel-square.jpg",
  },
  {
    title: "4,900 MAD",
    video: "/assets/video/demo-fresh-press-square.mp4",
    poster: "/assets/img/poster-fresh-press-square.jpg",
  },
];

export default function ProductUSP() {
  const { t } = useLocale();
  return (
    <section className={styles.productUSP} id="pricing">
      <div className={styles.inner}>
        <SectionHead label={t.pricingLabel} color="#9b8fee">
          <Headline level="h2">
            <span className="line">
              <span className="lineInner">{t.pricingA}</span>
            </span>
            <span className="line">
              <span className="lineInner">
                <Em tail=".">{t.pricingEm}</Em>
              </span>
            </span>
          </Headline>
        </SectionHead>

        <div className={styles.features}>
          {CARDS.map((card, i) => (
            <Reveal key={card.title} rise delay={i * 0.08} duration={0.7} className={styles.uspReveal}>
              <div className={`${styles.uspCard} ${i === 1 ? styles.featured : ""}`}>
                <div className={`${styles.pillow} ${i === 1 ? styles.pillowFeatured : ""}`}>{t.cards[i][0]}</div>
                <div
                  className={styles.image}
                  style={{ "--aspect-mobile": "1.25" } as React.CSSProperties}
                >
                  <VideoAutoplay src={card.video} poster={card.poster} />
                </div>
                <h3 className={styles.price}><bdi dir="ltr">{card.title}</bdi></h3>
                <p className={`typo p ${styles.text}`}>{t.cards[i][1]}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
