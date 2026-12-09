"use client";

import { useEffect, useState } from "react";
import { useLang } from "@/components/LanguageProvider";
import { tr, type Lang } from "./data";

/** Atlas mark — a single gold peak "A", as in the reference screenshot. */
export function AtlasMark({ size = 30 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <path
        d="M20 3 L36 37 H29.2 L20 16.5 L10.8 37 H4 Z"
        fill="#d8b98a"
      />
      <rect x="13.4" y="26" width="13.2" height="2.6" fill="#050505" />
    </svg>
  );
}

/**
 * Header. When inHero it renders absolutely inside the hero section,
 * overlaying the hero image exactly like the reference; once the user
 * scrolls past the hero it becomes a slim fixed bar so navigation stays
 * reachable. Logo, labels and proportions are unchanged.
 */
export default function Header({ inHero = false }: { inHero?: boolean }) {
  const { lang, setLang } = useLang();
  const l = (lang === "ar" || lang === "fr" ? lang : "en") as Lang;
  const [menu, setMenu] = useState(false);
  const [stuck, setStuck] = useState(false);
  useEffect(() => {
    if (!inHero) return;
    const onScroll = () => setStuck(window.scrollY > window.innerHeight - 90);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [inHero]);
  const cls = `dk-nav${inHero && !stuck ? " dk-nav-hero" : ""}${stuck ? " dk-nav-stuck" : ""}`;
  return (
    <>
      <header className={cls}>
        <a href="#top" className="dk-brand" aria-label="Atlas Studio — home">
          <AtlasMark />
          <span>ATLAS&nbsp;STUDIO</span>
        </a>
        <nav className="dk-links" aria-label="Main">
          <a href="#top" className="on">{tr(l, "nav.home")}</a>
          <a href="#work">{tr(l, "nav.work")}</a>
          <a href="#about">{tr(l, "nav.about")}</a>
          <a href="#contact">{tr(l, "nav.contact")}</a>
        </nav>
        <div className="dk-nav-right">
          <div className="dk-lang" role="group" aria-label="Language">
            {(["en", "fr", "ar"] as Lang[]).map((code) => (
              <button key={code} type="button" className={l === code ? "on" : ""} onClick={() => setLang(code)}>
                {code.toUpperCase()}
              </button>
            ))}
          </div>
          <a href="#contact" className="dk-talk">
            {tr(l, "nav.talk")} <span className="dk-talk-arrow">→</span>
          </a>
          <button className="dk-burger" type="button" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>
            ☰
          </button>
        </div>
      </header>
      {menu && (
        <div className="dk-mmenu">
          <a href="#top" onClick={() => setMenu(false)}>{tr(l, "nav.home")}</a>
          <a href="#work" onClick={() => setMenu(false)}>{tr(l, "nav.work")}</a>
          <a href="#about" onClick={() => setMenu(false)}>{tr(l, "nav.about")}</a>
          <a href="#contact" onClick={() => setMenu(false)}>{tr(l, "nav.contact")}</a>
        </div>
      )}
    </>
  );
}
