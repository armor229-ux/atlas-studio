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
  const [stuck, setStuck] = useState(false);
  const [active, setActive] = useState(0);
  const [hover, setHover] = useState<number | null>(null);
  const [dot, setDot] = useState<{ left: number; show: boolean }>({ left: 0, show: false });
  const navRef = useRef<HTMLElement>(null);
  const linkRefs = useRef<Array<HTMLAnchorElement | null>>([]);

  const links = [
    { href: "#top", key: "nav.home" },
    { href: "#work", key: "nav.work" },
    { href: "#about", key: "nav.about" },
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
          <div className="dk-lang" role="group" aria-label="Language">
            {(["en", "fr", "ar"] as Lang[]).map((code) => (
              <button key={code} type="button" className={l === code ? "on" : ""} onClick={() => setLang(code)}>
                {code.toUpperCase()}
              </button>
            ))}
          </div>
          <a href="#contact" className="dk-talk">
            {tr(l, "nav.talk")} <span className="dk-talk-arrow">{l === "ar" ? "←" : "→"}</span>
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
          {/* Language switcher on phones: the desktop .dk-lang pill is
              hidden below 620px, so without this a phone visitor could
              never switch language (or switch back). */}
          <div className="dk-mmenu-lang" role="group" aria-label="Language">
            {(["en", "fr", "ar"] as Lang[]).map((code) => (
              <button
                key={code}
                type="button"
                className={l === code ? "on" : ""}
                onClick={() => {
                  setLang(code);
                  setMenu(false);
                }}
              >
                {code.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
