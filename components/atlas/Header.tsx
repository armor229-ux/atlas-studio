"use client";
import { useEffect, useRef, useState } from "react";
import { useLang } from "@/components/LanguageProvider";
import { LOGO_IMG, tr, type Lang } from "./data";

/* Transparent floating header: Atlas logo at the inline start; links,
   language pill and outline pill CTA grouped at the inline end.
   Hides scrolling down, returns scrolling up. The exact Atlas logo
   image is rendered in white silhouette for the dark canvas. */
export default function Header() {
  const { lang, setLang } = useLang();
  const l = (lang === "ar" || lang === "fr" ? lang : "en") as Lang;
  const [menu, setMenu] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const langDropRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!langOpen) return;
    const onDown = (e: MouseEvent) => {
      if (langDropRef.current && !langDropRef.current.contains(e.target as Node)) setLangOpen(false);
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setLangOpen(false); };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDown); document.removeEventListener("keydown", onKey); };
  }, [langOpen]);
  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (y < 120) setHidden(false);
      else if (y > lastY + 8) setHidden(true);
      else if (y < lastY - 8) setHidden(false);
      lastY = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const LANGS = [
    { code: "en" as Lang, name: "English" },
    { code: "fr" as Lang, name: "Français" },
    { code: "ar" as Lang, name: "العربية" },
  ];
  const links = [
    { href: "#work", key: "nav.work" },
    { href: "#services", key: "nav.services" },
    { href: "#about", key: "nav.about" },
  ] as const;
  const menuLinks = [
    { href: "#top", key: "nav.home" }, { href: "#work", key: "nav.work" },
    { href: "#about", key: "nav.about" }, { href: "#services", key: "nav.services" },
    { href: "#pricing", key: "nav.pricing" }, { href: "#contact", key: "nav.contact" },
  ] as const;
  return (
    <>
      <header className={`dk-nav${scrolled ? " dk-nav-stuck" : ""}${hidden && !menu ? " dk-nav-hidden" : ""}`}>
        <a href="#top" className="dk-brand" aria-label="Atlas Studio — home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="dk-brand-img" src={LOGO_IMG} alt="Atlas Studio" height={36} />
        </a>
        <div className="dk-nav-right">
          <nav className="dk-links" aria-label="Main">
            {links.map((it) => <a key={it.href} href={it.href}>{tr(l, it.key)}</a>)}
          </nav>
          <div className={`dk-lang-drop${langOpen ? " open" : ""}`} ref={langDropRef}>
            <button className="dk-lang-btn" type="button" aria-haspopup="true" aria-expanded={langOpen} aria-label="Language" onClick={() => setLangOpen((o) => !o)}>
              {l.toUpperCase()}<span className="dk-lang-chev" aria-hidden="true">▾</span>
            </button>
            {langOpen && (
              <ul className="dk-lang-menu" role="menu" aria-label="Language">
                {LANGS.map((it) => (
                  <li key={it.code}>
                    <button type="button" role="menuitem" data-lang={it.code} className={l === it.code ? "on" : ""} onClick={() => { setLang(it.code); setLangOpen(false); setMenu(false); }}>
                      <span>{it.name}</span>{l === it.code && <span className="dk-lang-check" aria-hidden="true">✓</span>}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <a href="#contact" className="dk-talk">{tr(l, "nav.talk")} <span className="dk-talk-arrow">{l === "ar" ? "←" : "→"}</span></a>
          <button className="dk-burger" type="button" aria-label="Menu" aria-expanded={menu} onClick={() => { setMenu(!menu); setLangOpen(false); }}>{menu ? (l === "ar" ? "إغلاق" : l === "fr" ? "FERMER" : "CLOSE") : l === "ar" ? "القائمة" : "MENU"}</button>
        </div>
      </header>
      {menu && (
        <div className="dk-mmenu">
          {menuLinks.map((it) => <a key={it.href} href={it.href} onClick={() => setMenu(false)}>{tr(l, it.key)}</a>)}
        </div>
      )}
    </>
  );
}
