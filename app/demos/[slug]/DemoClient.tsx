"use client";

import type { CSSProperties } from "react";
import Link from "next/link";
import Image from "next/image";
import type { Demo, MenuSection } from "@/lib/demos";
import { getTheme, type DemoTheme } from "@/lib/themes";
import { useLang } from "@/components/LanguageProvider";
import BookingForm from "@/components/BookingForm";

function SectionList({ sections, theme }: { sections: MenuSection[]; theme: DemoTheme }) {
  const { tr } = useLang();
  return (
    <>
      {sections.map((s) => (
        <div key={s.title} className="menu-section">
          <h2>{s.title}</h2>
          {theme.sections === "rows" ? (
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
      ))}
    </>
  );
}

export default function DemoClient({ demo }: { demo: Demo }) {
  const { tr } = useLang();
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

  const head = (
    <>
      <p className="label">
        <Link href="/#demos">Atlas Studio</Link> — {demo.category} · {demo.style}
      </p>
      <h1>{demo.name}</h1>
      <p className="lede">{demo.tagline}</p>
      <p>{demo.description}</p>
    </>
  );

  const heroImg = (
    <Image
      className="hero-img"
      src={demo.image}
      alt={`${demo.name} — ${demo.category}`}
      width={1200}
      height={525}
      priority
    />
  );

  return (
    <div
      className={`demo-page theme-${demo.slug} hero-${theme.hero} sec-${theme.sections} gal-${theme.gallery} btn-${theme.button}${theme.headUpper ? " head-upper" : ""}`}
      style={vars}
    >
      <section>
        <div className="wrap">
          {theme.hero === "split" ? (
            <div className="hero-split">
              <div>{head}</div>
              <div>{heroImg}</div>
            </div>
          ) : theme.hero === "center" ? (
            <div className="hero-center">
              {head}
              {heroImg}
            </div>
          ) : theme.hero === "band" ? (
            <>
              <div className="hero-band">
                <div className="hero-band-inner">{head}</div>
              </div>
              {heroImg}
            </>
          ) : (
            <>
              {head}
              {heroImg}
            </>
          )}

          <div className="info-grid">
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

          <div className="gallery">
            {demo.gallery.map((g, i) => (
              <Image key={i} src={g} alt={`${demo.name} photo ${i + 1}`} width={800} height={600} />
            ))}
          </div>

          {demo.sections ? <SectionList sections={demo.sections} theme={theme} /> : null}

          <div className="menu-section">
            <h2>{tr("demo.book")}</h2>
            <BookingForm demo={demo} />
          </div>
        </div>
      </section>
    </div>
  );
}
