"use client";

import type { CSSProperties } from "react";
import Link from "next/link";
import Image from "next/image";
import type { Demo, MenuSection } from "@/lib/demos";
import { getTheme, type DemoTheme } from "@/lib/themes";
import { LANGS } from "@/lib/i18n";
import { useLang } from "@/components/LanguageProvider";
import BookingForm from "@/components/BookingForm";

/** Anchor id from a section title: first word, lowercased ("Memberships" -> "memberships"). */
function slugify(title: string): string {
  return title
    .split(" ")[0]
    .toLowerCase()
    .replace(/[^a-z0-9\u0600-\u06ff]/g, "");
}

function SectionList({ sections, theme }: { sections: MenuSection[]; theme: DemoTheme }) {
  const { tr } = useLang();
  const seen = new Map<string, number>();
  return (
    <>
      {sections.map((s) => {
        const base = slugify(s.title);
        const n = (seen.get(base) ?? 0) + 1;
        seen.set(base, n);
        const id = n > 1 ? `${base}-${n}` : base;
        return (
          <div key={`${s.title}-${n}`} id={id} className="menu-section">
            <h2>{s.title}</h2>
            {theme.menu === "leaders" ? (
              s.items.map((it) => (
                <div key={it.name} className="menu-item menu-leader">
                  <div>
                    <div className="mname">{it.name}</div>
                    {it.desc ? <div className="mdesc">{it.desc.replace("Mountain gîte night", tr("travel.inc.gite"))}</div> : null}
                    {it.unit ? <div className="mdesc">{it.unit}</div> : null}
                  </div>
                  {it.price > 0 ? <span className="leader" aria-hidden="true" /> : null}
                  {it.price > 0 ? <span className="mprice">{it.price.toLocaleString()} MAD</span> : null}
                </div>
              ))
            ) : theme.menu === "listings" ? (
              <div className="menu-listings">
                {s.items.map((it) => (
                  <article key={it.name} className="menu-listing">
                    <div>
                      <div className="mname">{it.name}</div>
                      {it.desc ? <div className="mdesc">{it.desc.replace("Mountain gîte night", tr("travel.inc.gite"))}</div> : null}
                      {it.unit ? <div className="mdesc">{it.unit}</div> : null}
                    </div>
                    <div className="listing-foot">
                      {it.price > 0 ? <span className="mprice">{it.price.toLocaleString()} MAD</span> : null}
                      <a href="#book" className="listing-cta">{tr("demo.nav.book")} →</a>
                    </div>
                  </article>
                ))}
              </div>
            ) : theme.sections === "rows" ? (
              s.items.map((it) => (
                <div key={it.name} className="menu-item">
                  <div>
                    <div className="mname">{it.name}</div>
                    {it.desc ? <div className="mdesc">{it.desc.replace("Mountain gîte night", tr("travel.inc.gite"))}</div> : null}
                    {it.unit ? <div className="mdesc">{it.unit}</div> : null}
                  </div>
                  {it.price > 0 ? <span className="mprice">{it.price.toLocaleString()} MAD</span> : null}
                </div>
              ))
            ) : (
              <div className={theme.sections === "tiles" ? "menu-tiles" : "menu-grid"}>
                {s.items.map((it) => (
                  <div key={it.name} className="menu-card">
                    <div className="mname">{it.name}</div>
                    {it.desc ? <div className="mdesc">{it.desc.replace("Mountain gîte night", tr("travel.inc.gite"))}</div> : null}
                    {it.unit ? <div className="mdesc">{it.unit}</div> : null}
                    {it.price > 0 ? <span className="mprice">{it.price.toLocaleString()} MAD</span> : null}
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </>
  );
}

/** Hero secondary CTA label depends on what the business sells. */
function heroCtaKey(demo: Demo): string {
  if (demo.heroCtaKey === "viewShop") return "demo.nav.viewShop";
  switch (demo.bookingKind) {
    case "stay": return "demo.nav.viewRooms";
    case "travel": return "demo.nav.viewTrips";
    case "join": return "demo.nav.viewClasses";
    case "viewing": return "demo.nav.viewListings";
    case "appointment": return "demo.nav.viewServices";
    default: return "demo.nav.viewMenu";
  }
}

/** The nav's "main content" link depends on what the business sells. */
function mainLinkKey(demo: Demo): string {
  switch (demo.bookingKind) {
    case "stay":
      return "demo.nav.rooms";
    case "appointment":
      return "demo.nav.services";
    case "join":
      return "demo.nav.classes";
    case "viewing":
      return "demo.nav.listings";
    case "travel":
      return "demo.nav.trips";
    case "order":
      return demo.slug === "zina" ? "demo.nav.products" : "demo.nav.menu";
    default:
      return "demo.nav.menu";
  }
}

export default function DemoClient({ demo }: { demo: Demo }) {
  const { lang, setLang, tr } = useLang();
  const theme = getTheme(demo.slug);

  const vars = {
    "--d-bg": theme.bg,
    "--d-ink": theme.ink,
    "--d-muted": theme.muted,
    "--d-line": theme.line,
    "--d-accent": theme.accent,
    "--d-accent2": theme.accent2,
    "--d-soft": theme.soft,
    "--d-surface": theme.surface,
    "--d-radius": theme.radius,
    "--d-head":
      theme.headFont === "serif"
        ? "var(--font-serif), 'Playfair Display', Georgia, serif"
        : "var(--font-body), 'Source Sans 3', system-ui, sans-serif",
  } as CSSProperties;

  const navLinks: { href: string; label: string }[] = [
    { href: "#top", label: tr("demo.nav.home") },
    { href: "#menu", label: tr(mainLinkKey(demo)) },
    ...(demo.bookingKind === "join" ? [{ href: "#memberships", label: tr("demo.nav.memberships") }] : []),
    { href: "#gallery", label: tr("demo.nav.gallery") },
    { href: "#visit", label: tr("demo.nav.visit") },
  ];

  return (
    <div
      id="top"
      className={`demo-page demo-site theme-${demo.slug} hero-${theme.hero} sec-${theme.sections} gal-${theme.gallery} btn-${theme.button}${theme.headUpper ? " head-upper" : ""}`}
      style={vars}
    >
      {/* The business's own navigation bar — like a real website. */}
      <header className="demo-nav">
        <div className="demo-nav-inner">
          <a href="#top" className="demo-brand">
            <span className="demo-brand-mark" aria-hidden="true">
              {demo.name.charAt(0)}
            </span>
            <span className="demo-brand-name">{demo.name}</span>
          </a>
          <nav className="demo-links">
            {navLinks.map((l) => (
              <a key={l.href + l.label} href={l.href}>
                {l.label}
              </a>
            ))}
          </nav>
          <div className="demo-nav-right">
            <div className="lang-switch demo-lang" role="group" aria-label="Language">
              {LANGS.map((l) => (
                <button
                  key={l.code}
                  type="button"
                  className={lang === l.code ? "active" : ""}
                  onClick={() => setLang(l.code)}
                >
                  {l.label}
                </button>
              ))}
            </div>
            <a href="#book" className="btn demo-nav-cta">
              {tr("demo.nav.book")}
            </a>
          </div>
        </div>
      </header>

      {/* Full-bleed hero: the photo, the headline, the call to action. */}
      <section className="demo-hero">
        <div className="demo-hero-media">
          <Image
            src={demo.image}
            alt={`${demo.name} — ${demo.category}`}
            width={1600}
            height={900}
            priority
          />
          <div className="demo-hero-shade" aria-hidden="true" />
        </div>
        <div className="wrap demo-hero-content">
          <p className="label demo-hero-kicker">{demo.category}</p>
          <h1>{demo.name}</h1>
          <p className="lede">{demo.tagline}</p>
          <div className="hero-actions">
            <a href="#book" className="btn">
              {tr("demo.nav.book")}
            </a>
            <a href="#menu" className="btn ghost">
              {tr(heroCtaKey(demo))}
            </a>
          </div>
          <p className="demo-hero-meta">
            {demo.hours} · {demo.location}
          </p>
        </div>
      </section>

      {/* Scrolling promo strip (fast-food / shop / juice-bar pattern). Text only from existing demo data. */}
      {theme.strip ? (
        <div className="demo-strip" aria-hidden="true">
          <div className="demo-strip-track">
            {Array.from({ length: 6 }).map((_, i) => (
              <span key={i}>{demo.name} ✦ {demo.category} ✦ {demo.tagline} ✦&nbsp;</span>
            ))}
          </div>
        </div>
      ) : null}

      {/* Quick-facts bar under the hero (hotel / restaurant / travel pattern). */}
      {theme.heroBar ? (
        <div className="demo-herobar">
          <div className="wrap demo-herobar-inner">
            <div>
              <p className="label">{tr("demo.hours")}</p>
              <p>{demo.hours}</p>
            </div>
            <div>
              <p className="label">{tr("demo.location")}</p>
              <p>{demo.location}</p>
            </div>
            <a href="#book" className="btn">{tr("demo.nav.book")}</a>
          </div>
        </div>
      ) : null}

      {/* About: what this place is, in its own words. */}
      <section className="demo-about">
        <div className="wrap demo-about-inner">
          <div>
            <p className="label">{tr("demo.nav.ourStory")}</p>
            <h2>{demo.tagline}</h2>
            <p>{demo.description}</p>
          </div>
          <div className="demo-about-card">
            <p className="label">{tr("demo.hours")}</p>
            <p>{demo.hours}</p>
            <p className="label">{tr("demo.location")}</p>
            <p>{demo.location}</p>
            {demo.note ? <p className="demo-note">{demo.note}</p> : null}
          </div>
        </div>
      </section>

      {/* The real content: menu / products / rooms / services / trips. */}
      <section className="demo-content">
        <div className="wrap" id="menu">
          {demo.sections ? <SectionList sections={demo.sections} theme={theme} /> : null}
        </div>
      </section>

      {/* Gallery. */}
      <section className="demo-gallery-sec" id="gallery">
        <div className="wrap">
          <p className="label">{demo.category}</p>
          <h2>{tr("demo.gallery.title")}</h2>
          <div className="gallery">
            {demo.gallery.map((g, i) => (
              <Image key={i} src={g} alt={`${demo.name} photo ${i + 1}`} width={800} height={600} />
            ))}
          </div>
        </div>
      </section>

      {/* Visit + booking, side by side like a real site's contact section. */}
      <section className="demo-visit" id="visit">
        <div className="wrap demo-visit-inner">
          <div>
            <p className="label">{demo.category}</p>
            <h2>{tr("demo.visit.title")}</h2>
            <div className="info-box">
              <p className="label">{tr("demo.hours")}</p>
              <p>{demo.hours}</p>
            </div>
            <div className="info-box">
              <p className="label">{tr("demo.location")}</p>
              <p>{demo.location}</p>
              {demo.note ? <p>{demo.note}</p> : null}
            </div>
          </div>
          <div id="book" className="demo-book-box">
            <h2>{tr("demo.book")}</h2>
            <BookingForm demo={demo} />
          </div>
        </div>
      </section>

      {/* The business's own footer. */}
      <footer className="demo-footer">
        <div className="wrap demo-footer-inner">
          <div>
            <p className="demo-footer-brand">{demo.name}</p>
            <p>{demo.tagline}</p>
            <p>
              {demo.hours} · {demo.location}
            </p>
          </div>
          <nav className="demo-footer-links">
            {navLinks.map((l) => (
              <a key={l.href + l.label} href={l.href}>
                {l.label}
              </a>
            ))}
            <a href="#book">{tr("demo.nav.book")}</a>
          </nav>
          <p className="demo-footer-credit">
            <Link href="/#demos">{tr("demo.byAtlas")}</Link> ·{" "}
            <Link href="/#demos">{tr("demo.allDemos")}</Link>
          </p>
        </div>
      </footer>
    </div>
  );
}
