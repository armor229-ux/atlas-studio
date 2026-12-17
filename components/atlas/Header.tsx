"use client";

import { useEffect, useRef, useState } from "react";
import { useLang } from "@/components/LanguageProvider";
import { LOGO_IMG, tr, type Lang } from "./data";

/**
 * Header. When inHero it renders absolutely inside the hero section,
 * overlaying the hero image exactly like the reference; once the user
 * scrolls past the hero it becomes a slim fixed bar so navigation stays
 * reachable. Logo, labels and proportions are unchanged.
 *
 * Logo: the exact logo cropped from the first reference screenshot
 * (gold "A" mark + "ATLAS STUDIO" wordmark), embedded as LOGO_IMG.
 *
 * Nav indicator: ONE tiny champagne dot that slides smoothly to the
 * hovered / active nav item (like the reference), instead of a static
 * dot under each item.
 */
export default function Header({ inHero = false }: { inHero?: boolean }) {
  const { lang, setLang } = useLang();
  const l = (lang === "ar" || lang === "fr" ? lang : "en") as Lang;
  const [menu, setMenu] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const langDropRef = useRef<HTMLDivElement>(null);

  /* Close the language dropdown on outside click / Escape. */
  useEffect(() => {
    if (!langOpen) return;
    const onDown = (e: MouseEvent) => {
      if (langDropRef.current && !langDropRef.current.contains(e.target as Node)) setLangOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLangOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [langOpen]);

  const LANGS = [
    { code: "en" as Lang, name: "English" },
    { code: "fr" as Lang, name: "Français" },
    { code: "ar" as Lang, name: "العربية" },
  ];
  const [stuck, setStuck] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState(1);
  const [hover, setHover] = useState<number | null>(null);
  const [dot, setDot] = useState<{ left: number; show: boolean }>({ left: 0, show: false });
  const navRef = useRef<HTMLElement>(null);
  const linkRefs = useRef<Array<HTMLAnchorElement | null>>([]);

  const links = [
    { href: "#top", key: "nav.home" },
    { href: "#work", key: "nav.work" },
    { href: "#about", key: "nav.about" },
    { href: "#services", key: "nav.services" },
    { href: "#contact", key: "nav.contact" },
  ] as const;

  /* Position the dot under the hovered item, or the active item. */
  const placeDot = (idx: number) => {
    const nav = navRef.current;
    const el = linkRefs.current[idx];
    if (!nav || !el) return;
    const nr = nav.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    setDot({ left: r.left - nr.left + r.width / 2, show: true });
  };

  useEffect(() => {
    placeDot(hover ?? active);
    // Re-measure after fonts / language changes settle.
    const t = setTimeout(() => placeDot(hover ?? active), 350);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [l, hover, active, menu]);

  useEffect(() => {
    const onResize = () => placeDot(hover ?? active);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hover, active]);

  useEffect(() => {
    if (!inHero) return;
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setStuck(y > window.innerHeight - 90);
      if (y <= window.innerHeight) { setHidden(false); lastY = y; }
      else if (y > lastY + 24) { setHidden(true); lastY = y; }
      else if (y < lastY - 24) { setHidden(false); lastY = y; }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [inHero]);

  const cls = `dk-nav${inHero && !stuck ? " dk-nav-hero" : ""}${stuck ? " dk-nav-stuck" : ""}${hidden && !menu ? " dk-nav-hidden" : ""}`;
  return (
    <>
      <header className={cls}>
        <a href="#top" className="dk-brand" aria-label="Atlas Studio — home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="dk-brand-img" src={LOGO_IMG} alt="Atlas Studio" height={34} />
        </a>
        <nav className="dk-links" aria-label="Main" ref={navRef} onMouseLeave={() => setHover(null)}>
          {links.map((it, i) => (
            <a
              key={it.href}
              href={it.href}
              ref={(el) => {
                linkRefs.current[i] = el;
              }}
              className={active === i ? "on" : ""}
              onMouseEnter={() => setHover(i)}
              onClick={() => setActive(i)}
            >
              {tr(l, it.key)}
            </a>
          ))}
          <span
            className="dk-nav-dot"
            aria-hidden="true"
            style={{ left: dot.left, opacity: dot.show ? 1 : 0 }}
          />
        </nav>
        <div className="dk-nav-right">
          <div className={`dk-lang-drop${langOpen ? " open" : ""}`} ref={langDropRef}>
            <button
              className="dk-lang-btn"
              type="button"
              aria-haspopup="true"
              aria-expanded={langOpen}
              aria-label="Language"
              onClick={() => setLangOpen((o) => !o)}
            >
              {l.toUpperCase()}
              <span className="dk-lang-chev" aria-hidden="true">▾</span>
            </button>
            {langOpen && (
              <ul className="dk-lang-menu" role="menu" aria-label="Language">
                {LANGS.map((it) => (
                  <li key={it.code}>
                    <button
                      type="button"
                      role="menuitem"
                      data-lang={it.code}
                      className={l === it.code ? "on" : ""}
                      onClick={() => {
                        setLang(it.code);
                        setLangOpen(false);
                      }}
                    >
                      <span>{it.name}</span>
                      {l === it.code && (
                        <span className="dk-lang-check" aria-hidden="true">✓</span>
                      )}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <a href="#contact" className="dk-talk">
            {tr(l, "nav.talk")} <span className="dk-talk-arrow">{l === "ar" ? "←" : "→"}</span>
          </a>
          <button className="dk-burger" type="button" aria-label="Menu" aria-expanded={menu} onClick={() => { setMenu(!menu); setLangOpen(false); }}>
            ☰
          </button>
        </div>
      </header>
      {menu && (
        <div className="dk-mmenu">
          <a href="#top" onClick={() => setMenu(false)}>{tr(l, "nav.home")}</a>
          <a href="#work" onClick={() => setMenu(false)}>{tr(l, "nav.work")}</a>
          <a href="#about" onClick={() => setMenu(false)}>{tr(l, "nav.about")}</a>
          <a href="#services" onClick={() => setMenu(false)}>{tr(l, "nav.services")}</a>
          <a href="#contact" onClick={() => setMenu(false)}>{tr(l, "nav.contact")}</a>
        </div>
      )}
    </>
  );
}
