"use client";

import { useEffect, useState } from "react";
import styles from "./Header.module.css";
import { useLocale } from "@/lib/i18n";

const NAV_HREFS = [
  "https://atlas-studio-topaz.vercel.app/#work",
  "https://atlas-studio-topaz.vercel.app/#services",
  "https://atlas-studio-topaz.vercel.app/#pricing",
  "https://atlas-studio-topaz.vercel.app/#process",
];

export default function Header() {
  const { t } = useLocale();
  const NAV = [...t.nav.map((label, i) => ({ label, href: NAV_HREFS[i], variant: "nav" })), { label: t.start, href: "#contact", variant: "navBig" }];
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 24);
        if (!open) {
          setHidden(y > 400 && y > lastY + 4);
        }
        lastY = y;
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`${styles.header} ${scrolled ? styles.scrolled : ""} ${
        hidden ? styles.hidden : ""
      } ${open ? styles.open : ""}`}
    >
      <div className={styles.trans}>
        <div className={styles.tint} />
        <div className={styles.inner}>
          <a
            className={styles.link}
            href="https://atlas-studio-topaz.vercel.app/"
            aria-label={t.home}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/img/svg-logo-header.svg" alt="Atlas Studio" className={styles.logo} />
          </a>
          <nav className={styles.nav} aria-label={t.mainNav}>
            {NAV.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.variant.includes("login") ? "_blank" : undefined}
                rel={item.variant.includes("login") ? "noreferrer" : undefined}
                data-text={item.label}
                className={`button ${item.variant}`}
              >
                <span>{item.label}</span>
              </a>
            ))}
          </nav>
          <div className={styles.mobile}>
            <a href="#contact" className={`button default ${styles.mobileCta}`}>
              <span>{t.start}</span>
            </a>
            <button
              type="button"
              className={styles.burger}
              aria-label={open ? t.closeMenu : t.openMenu}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </div>
      <div className={styles.mobileMenu}>
        <nav className={styles.mobileNav} aria-label={t.mobileNav}>
          {NAV.map((item) => (
            <a
              key={item.label}
              href={item.href}
              data-text={item.label}
              className={`button ${item.variant}`}
              onClick={() => setOpen(false)}
            >
              <span>{item.label}</span>
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
