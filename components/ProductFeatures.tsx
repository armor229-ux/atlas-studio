"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./ProductFeatures.module.css";
import SectionHead from "./SectionHead";
import Headline from "./Headline";
import Reveal from "./Reveal";
import Em from "./Em";
import { useLocale } from "@/lib/i18n";

const FEATURE_MEDIA = [{ pillow: "01" }, { pillow: "02" }, { pillow: "03" }];

const DEMO_POSTERS = [
  "/assets/img/poster-maison-table-wide.jpg",
  "/assets/img/poster-amara-cafe-wide.jpg",
  "/assets/img/poster-forma-estates-wide.jpg",
  "/assets/img/poster-azur-hotel-square.jpg",
  "/assets/img/poster-bun-club-square.jpg",
  "/assets/img/poster-fresh-press-square.jpg",
];

const DEMOS = [
  { name: "Maison Table", slug: "maison-table" },
  { name: "Amara Café", slug: "amara-cafe" },
  { name: "Forma Estates", slug: "forma-estates" },
  { name: "Azur Hotel", slug: "azur-hotel" },
  { name: "Bun Club", slug: "bun-club" },
  { name: "Fresh Press", slug: "fresh-press" },
];

/* Each step gets its own visual inside the same Voyc frame:
   01 the six live demos, 02 the three languages, 03 the 50/50 payment. */
function FeatureVisual({ index, active }: { index: number; active: boolean }) {
  const { t } = useLocale();
  const cls = `${styles.visual} ${active ? styles.visible : ""}`;
  if (index === 0) {
    return (
      <div className={cls} aria-hidden={!active}>
        <div className={styles.demoGrid}>
          {DEMOS.map((demo, i) => (
            <a
              key={demo.slug}
              href={`/ATLAS-STUDIO-DEMO-WEBSITES/${demo.slug}/index.html`}
              target="_blank"
              rel="noreferrer"
              aria-label={demo.name}
              tabIndex={active ? 0 : -1}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={DEMO_POSTERS[i]} alt={demo.name} loading="lazy" />
            </a>
          ))}
        </div>
        <span className={styles.visualPill}>
          <span className={styles.liveDot} />
          {t.visualLabels[0]} · {t.features[0][1]}
        </span>
      </div>
    );
  }
  if (index === 1) {
    const langs = [
      { code: "EN", name: "English", dir: "ltr" as const, img: DEMO_POSTERS[0] },
      { code: "FR", name: "Français", dir: "ltr" as const, img: DEMO_POSTERS[1] },
      { code: "AR", name: "العربية", dir: "rtl" as const, img: "/assets/img/poster-atlas-ar.jpg" },
    ];
    return (
      <div className={cls} aria-hidden="true">
        <div className={styles.langGrid}>
          {langs.map((l) => (
            <div key={l.code} className={styles.langCard} dir={l.dir}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={l.img} alt="" loading="lazy" />
              <span className={styles.langCode}>{l.code}</span>
              <span className={styles.langName}>{l.name}</span>
            </div>
          ))}
        </div>
        <span className={styles.visualPill}>{t.features[1][1]}</span>
      </div>
    );
  }
  return (
    <div className={cls} aria-hidden="true">
      <div className={styles.payGrid}>
        <div className={styles.payHalf}>
          <span className={styles.payPct}>50%</span>
          <span className={styles.payLabel}>{t.visualLabels[1]}</span>
        </div>
        <div className={`${styles.payHalf} ${styles.payHalfAlt}`}>
          <span className={styles.payPct}>50%</span>
          <span className={styles.payLabel}>{t.visualLabels[2]}</span>
        </div>
      </div>
      <span className={styles.visualPill}>{t.features[2][1]}</span>
    </div>
  );
}

/**
 * One accordion row. The collapse height is measured from the DOM and set
 * inline (height: inner + 10px when active, 0 otherwise) — verbatim the
 * reference feature module (chunk 24, module 7342).
 */
function Feature({
  feature,
  active,
  onSelect,
}: {
  feature: { pillow: string; title: string; text: string };
  active: boolean;
  onSelect: () => void;
}) {
  const { t } = useLocale();
  const innerRef = useRef<HTMLDivElement>(null);
  const [innerH, setInnerH] = useState(0);

  useEffect(() => {
    const measure = () => {
      const el = innerRef.current;
      if (el) setInnerH(el.getBoundingClientRect().height);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  return (
    <article
      className={`${styles.feature} ${active ? styles.active : ""}`}
      onClick={onSelect}
      role="button"
      tabIndex={0}
      aria-expanded={active}
      aria-label={`${feature.pillow} ${feature.title}`}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect();
        }
      }}
    >
      <div className={styles.timeline} />
      <div className={styles.overline}>
        <span>{feature.pillow}</span>
      </div>
      <h3 className="typo h4">{feature.title}</h3>
      <div className={styles.collapse} style={{ height: active ? `${innerH + 10}px` : 0 }}>
        <div className={styles.collapseInner} ref={innerRef}>
          <p className={`typo pSmall ${styles.text}`}>{feature.text}</p>
          <div className={styles.button}>
            <a
              href="#contact"
              className="button default noShadow"
              data-text={t.start}
            >
              <span>{t.start}</span>
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function ProductFeatures() {
  const { t } = useLocale();
  const FEATURES = FEATURE_MEDIA.map((m, i) => ({ ...m, title: t.features[i][0], text: t.features[i][1] }));
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  /* inView gating — reference: useInView() with defaults, resets to the first
     feature every time the section (re)enters the viewport. */
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      setInView(entry.isIntersecting);
      if (entry.isIntersecting) setActive(0);
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  /* auto-cycle — reference: 8s timeout, (re)armed whenever inView or the
     active index changes, only while the section is in view. */
  useEffect(() => {
    if (!inView) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const id = setTimeout(
      () => setActive((i) => (i + 1) % FEATURES.length),
      8000,
    );
    return () => clearTimeout(id);
  }, [inView, active]);

  /* pin — verbatim from the reference: while scrolling past the section
     (desktop >= 980px), translate it down just enough to keep its bottom edge
     glued to the viewport bottom, so the next section slides over it. */
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const mq = window.matchMedia("(min-width: 980px)");
    let i = 0;
    const update = () => {
      if (!mq.matches) {
        i = 0;
        section.style.transform = "";
        return;
      }
      const bottom = section.getBoundingClientRect().bottom - i;
      const vh = window.innerHeight;
      i = Math.min(Math.max(vh - bottom, 0), vh);
      section.style.transform = i ? `translate3d(0, ${i}px, 0)` : "";
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    mq.addEventListener("change", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      mq.removeEventListener("change", update);
      section.style.transform = "";
    };
  }, []);

  /* snap — reference: Lenis Snap { type: "proximity", distanceThreshold: "10%" }
     with this section registered at align "start". 500ms after the last wheel
     event, if the settled scroll is within 10% of the viewport height of the
     section's (untransformed) top, glide there with a lerp-0.1 ease. */
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const snapTarget = () => {
      let n = 0;
      let el: HTMLElement | null = section;
      while (el) {
        n += el.offsetTop;
        el = el.offsetParent as HTMLElement | null;
      }
      return Math.ceil(n);
    };
    let timer: ReturnType<typeof setTimeout> | null = null;
    let raf = 0;

    const stopGlide = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    };
    const glide = (to: number) => {
      stopGlide();
      const start = performance.now();
      let last = start;
      const tick = (now: number) => {
        const dt = Math.min((now - last) / 1000, 0.1);
        last = now;
        const cur = window.scrollY;
        const step = (to - cur) * (1 - Math.exp(-6 * dt)); // lenis lerp 0.1
        // finish when the remaining step falls under a pixel (or 1.5s cap) —
        // scrollTo rounds to integers, so tinier steps would never land
        if (Math.abs(step) < 1 || now - start > 1500) {
          window.scrollTo(0, to);
          raf = 0;
          return;
        }
        window.scrollTo(0, cur + step);
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };
    const check = () => {
      timer = null;
      const to = snapTarget();
      if (Math.abs(window.scrollY - to) <= 0.1 * window.innerHeight) glide(to);
    };
    const onWheel = () => {
      stopGlide(); // user input always wins
      if (timer) clearTimeout(timer);
      timer = setTimeout(check, 500);
    };

    window.addEventListener("wheel", onWheel, { passive: true });
    return () => {
      window.removeEventListener("wheel", onWheel);
      stopGlide();
      if (timer) clearTimeout(timer);
    };
  }, []);

  const select = (i: number) => {
    setActive(i);
  };

  return (
    <section
      ref={sectionRef}
      id="work"
      className={`${styles.productFeatures} ${inView ? styles.inView : ""}`}
    >
      <div className={styles.inner}>
        <SectionHead label={t.whyLabel} color="#9b8fee">
          <Headline level="h2">
            <span className="line">
              <span className="lineInner">
                {t.whyA} <Em tail=".">{t.whyEm1}</Em>
              </span>
            </span>
            <span className="line">
              <span className="lineInner">
                {t.whyB} <Em tail=".">{t.whyEm2}</Em>
              </span>
            </span>
          </Headline>
        </SectionHead>

        <Reveal duration={0.7} className={styles.features}>
          <div className={styles.images}>
              {FEATURES.map((f, i) => (
                <FeatureVisual key={f.pillow} index={i} active={i === active} />
              ))}
            </div>
            <div className={styles.content}>
              {FEATURES.map((f, i) => (
                <Feature
                  key={f.pillow}
                  feature={f}
                  active={i === active && inView}
                  onSelect={() => select(i)}
                />
              ))}
            </div>
        </Reveal>
      </div>
    </section>
  );
}
