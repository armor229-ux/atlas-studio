"use client";

import { useEffect, useRef } from "react";
import styles from "./Footer.module.css";
import FooterStage from "./FooterStage";
import { useLocale } from "@/lib/i18n";


/**
 * Footer — the reference (chunk 32, module 48117) drives .content with
 * GSAP ScrollTrigger: from yPercent -50 to 0, scrubbed over
 * min(footer height, viewport height) as the footer enters from the bottom,
 * on min-width 740px with motion allowed.
 */
export default function Footer({ logoSvg }: { logoSvg: string }) {
  const { t } = useLocale();
  const COLUMNS = [
    { overline: t.footMain, links: [
      { label: t.nav[0], href: "https://atlas-studio-topaz.vercel.app/#work" },
      { label: t.nav[1], href: "https://atlas-studio-topaz.vercel.app/#services" },
      { label: t.nav[2], href: "https://atlas-studio-topaz.vercel.app/#pricing" },
      { label: t.nav[3], href: "https://atlas-studio-topaz.vercel.app/#process" },
      { label: t.contact, href: "#contact" } ] },
    { overline: t.footWork, links: [
      { label: "Maison Table", href: "https://atlas-studio-topaz.vercel.app/ATLAS-STUDIO-DEMO-WEBSITES/maison-table/index.html" },
      { label: "Amara Café", href: "https://atlas-studio-topaz.vercel.app/ATLAS-STUDIO-DEMO-WEBSITES/amara-cafe/index.html" },
      { label: "Forma Estates", href: "https://atlas-studio-topaz.vercel.app/ATLAS-STUDIO-DEMO-WEBSITES/forma-estates/index.html" },
      { label: "Azur Hotel", href: "https://atlas-studio-topaz.vercel.app/ATLAS-STUDIO-DEMO-WEBSITES/azur-hotel/index.html" } ] },
    { overline: t.footLang, links: [
      { label: "English", href: "/" }, { label: "Français", href: "/fr" },
      { label: "العربية", href: "/ar" } ] },
  ];
  const footerRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const footer = footerRef.current;
    const content = contentRef.current;
    if (!footer || !content) return;
    const mq = window.matchMedia("(min-width: 740px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    let raf = 0;
    const apply = () => {
      raf = 0;
      if (!mq.matches || reduced.matches) {
        content.style.transform = "";
        return;
      }
      const top = footer.getBoundingClientRect().top;
      const vh = window.innerHeight;
      const distance = Math.min(footer.offsetHeight, vh);
      // progress: 0 when the footer top hits the viewport bottom, 1 after `distance`
      const p = Math.min(Math.max((vh - top) / distance, 0), 1);
      const yPercent = -50 * (1 - p); // -50 -> 0, ease none, scrub
      content.style.transform = yPercent
        ? `translate3d(0, ${yPercent}%, 0)`
        : "";
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(apply);
    };
    apply();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    const onMq = () => apply();
    mq.addEventListener("change", onMq);
    reduced.addEventListener("change", onMq);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      mq.removeEventListener("change", onMq);
      reduced.removeEventListener("change", onMq);
      if (raf) cancelAnimationFrame(raf);
      content.style.transform = "";
    };
  }, []);

  return (
    <footer ref={footerRef} className={styles.footer}>
      <div ref={contentRef} className={styles.content}>
        <div className={styles.stage} aria-hidden="true">
          <FooterStage />
        </div>

        <div className={styles.top}>
          {/* inline svg so fill="currentColor" resolves against the footer's
              white text color, exactly like the reference */}
          <span
            className={styles.logoWrap}
            aria-label="Atlas Studio"
            role="img"
            dangerouslySetInnerHTML={{ __html: logoSvg }}
          />
          <div className={styles.main}>
            {COLUMNS.map((col) => (
              <div key={col.overline} className={styles.mainRow}>
                <div className={styles.mainOverline}>{col.overline}</div>
                {col.links.map((l) => (
                  <a key={l.label} href={l.href} className={`button footer ${styles.footerLink}`}>
                    <span>{l.label}</span>
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className={styles.meta}>
          <div className={`${styles.metaRow} ${styles.madeBy}`}>
            <a href="https://atlas-studio-topaz.vercel.app/#top" className={`button legal ${styles.legal}`}>
              <span>{t.madeIn}</span>
            </a>
          </div>
          <div className={styles.metaRow}>
            <div>
              <a href="https://atlas-studio-topaz.vercel.app/#work" className={`button legal ${styles.legal}`}>
                <span>{t.nav[0]}</span>
              </a>
            </div>
            <div>
              <a href="https://atlas-studio-topaz.vercel.app/#pricing" className={`button legal ${styles.legal}`}>
                <span>{t.nav[2]}</span>
              </a>
            </div>
            <div>
              <a href="#contact" className={`button legal ${styles.legal}`}>
                <span>{t.contact}</span>
              </a>
            </div>
          </div>
          <div>
            <span className={styles.copyright}>© </span>{t.rights}
          </div>
        </div>
      </div>
    </footer>
  );
}
