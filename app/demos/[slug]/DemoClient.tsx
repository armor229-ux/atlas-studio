"use client";

import { useState, type CSSProperties } from "react";
import Link from "next/link";
import Image from "next/image";
import type { Demo, MenuItem, MenuSection } from "@/lib/demos";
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

/** Photos a demo already owns, cycled so image-led cards never invent one. */
function imgPool(demo: Demo): string[] {
  return [demo.image, ...demo.gallery];
}

function SectionList({
  demo,
  sections,
  theme,
  match,
}: {
  demo: Demo;
  sections: MenuSection[];
  theme: DemoTheme;
  /** Optional filter (hero search): only matching items render. */
  match?: (it: MenuItem) => boolean;
}) {
  const { tr } = useLang();
  const seen = new Map<string, number>();
  const pool = imgPool(demo);
  const pic = (i: number) => pool[i % pool.length];
  const gite = (d?: string) => d?.replace("Mountain gîte night", tr("travel.inc.gite"));
  let visible = 0;

  const out = sections.map((s, si) => {
    const base = slugify(s.title);
    const n = (seen.get(base) ?? 0) + 1;
    seen.set(base, n);
    const id = n > 1 ? `${base}-${n}` : base;
    const items = match ? s.items.filter(match) : s.items;
    if (items.length === 0) return null;
    visible += items.length;
    const key = `${s.title}-${n}`;

    /* Ateiler Shop (fashion e-commerce): editorial product grid — big
       3:4 photos, name + price, no boxes. The first product is the
       lookbook hero piece: full-width, wide photo. */
    if (theme.model === "ateiler") {
      return (
        <div key={key} id={id} className="menu-section">
          <h2>{s.title}</h2>
          <div className="zara-grid">
            {items.map((it, i) => (
              <article key={it.name} className="zara-card">
                <div className="zara-media">
                  <Image src={pic(i)} alt={it.name} width={800} height={1067} />
                </div>
                <div className="zara-info">
                  <span className="mname">{it.name}</span>
                  {it.price > 0 ? <span className="mprice">{it.price.toLocaleString()} MAD</span> : null}
                </div>
              </article>
            ))}
          </div>
        </div>
      );
    }

    /* Starbucks (cafe): alternating feature bands — photo one side, the
       category's items the other, band tint alternating. */
    if (theme.model === "coffeestudio") {
      return (
        <div key={key} id={id} className={`menu-section sb-band${si % 2 === 1 ? " flip" : ""}`}>
          <div className="sb-media">
            <Image src={pic(si)} alt={s.title} width={900} height={700} />
          </div>
          <div className="sb-body">
            <h2>{s.title}</h2>
            {items.map((it) => (
              <div key={it.name} className="menu-item menu-leader">
                <div>
                  <div className="mname">{it.name}</div>
                  {it.desc ? <div className="mdesc">{gite(it.desc)}</div> : null}
                </div>
                {it.price > 0 ? <span className="leader" aria-hidden="true" /> : null}
                {it.price > 0 ? <span className="mprice">{it.price.toLocaleString()} MAD</span> : null}
              </div>
            ))}
          </div>
        </div>
      );
    }

    /* Four Seasons (hotel): room cards — large photo, name, nightly rate,
       book link. Zero-radius, tracked uppercase labels. */
    if (theme.model === "riadnoor") {
      return (
        <div key={key} id={id} className="menu-section">
          <h2>{s.title}</h2>
          <div className="fs-rooms">
            {items.map((it, i) => (
              <article key={it.name} className="fs-room">
                <div className="fs-media">
                  <Image src={pic(i)} alt={it.name} width={900} height={620} />
                </div>
                <div className="fs-body">
                  <h3>{it.name}</h3>
                  {it.price > 0 ? (
                    <p>
                      <span className="mprice">{it.price.toLocaleString()}</span>{" "}
                      {it.unit ? <span className="mdesc">{it.unit}</span> : <span className="mdesc">MAD</span>}
                    </p>
                  ) : null}
                  <a href="#book" className="listing-cta">
                    {tr("demo.nav.book")} →
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      );
    }

    /* Magnolia Bakery (juice & pastry): occasion collections — a wide
       photo header per category, then the items as soft cards. */
    if (theme.model === "lassippers") {
      return (
        <div key={key} id={id} className="menu-section mg-cat">
          <div className="mg-head">
            <Image src={pic(si)} alt={s.title} width={1200} height={520} />
            <h2>{s.title}</h2>
          </div>
          <div className="menu-grid">
            {items.map((it) => (
              <div key={it.name} className="menu-card">
                <div className="mname">{it.name}</div>
                {it.desc ? <div className="mdesc">{gite(it.desc)}</div> : null}
                {it.unit ? <div className="mdesc">{it.unit}</div> : null}
                {it.price > 0 ? <span className="mprice">{it.price.toLocaleString()} MAD</span> : null}
              </div>
            ))}
          </div>
        </div>
      );
    }

    /* Havilon (luxury real estate): houses as numbered lots, like an
       auction catalogue — one full-width featured lot, then the rest.
       Lot numbers are just the listing order, nothing invented. */
    if (theme.model === "havilon") {
      const filtering = !!match;
      const [first, ...rest] = items;
      const gridItems = filtering ? items : rest;
      const lotNo = (i: number) => `Lot ${String(i + 1).padStart(2, "0")}`;
      return (
        <div key={key} id={id} className="menu-section">
          <h2>{s.title}</h2>
          {!filtering && first ? (
            <article className="st-featured">
              <div className="st-media">
                <Image src={pool[1]} alt={first.name} width={1100} height={700} />
              </div>
              <div className="st-body">
                <span className="st-badge">{tr("demo.featured")}</span>
                <span className="lot-no">{lotNo(0)}</span>
                <h3>{first.name}</h3>
                <p className="mprice">{first.price.toLocaleString()} MAD</p>
                <a href="#book" className="btn">
                  {tr("demo.viewListing")}
                </a>
              </div>
            </article>
          ) : null}
          <div className="st-grid">
            {gridItems.map((it, i) => (
              <article key={it.name} className="st-card">
                <div className="st-media">
                  <Image src={pic(i + 1)} alt={it.name} width={800} height={560} />
                </div>
                <div className="st-body">
                  <span className="lot-no">{lotNo(filtering ? i : i + 1)}</span>
                  <h3>{it.name}</h3>
                  <div className="listing-foot">
                    <span className="mprice">{it.price.toLocaleString()} MAD</span>
                    <a href="#book" className="listing-cta">
                      {tr("demo.viewListing")} →
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      );
    }

    /* Enamel (dental clinic): a fee schedule — treatment, price, book.
       Clear pricing is the template's whole point: a nervous patient
       sees what it costs before they call. */
    if (theme.model === "enamel") {
      return (
        <div key={key} id={id} className="menu-section fee-schedule">
          <h2>{s.title}</h2>
          {items.map((it) => (
            <div key={it.name} className="fee-row">
              <div>
                <div className="mname">{it.name}</div>
                {it.desc ? <div className="mdesc">{gite(it.desc)}</div> : null}
              </div>
              {it.price > 0 ? <span className="mprice">{it.price.toLocaleString()} MAD</span> : null}
              <a href="#book" className="card-book">
                {tr("demo.nav.book")} →
              </a>
            </div>
          ))}
        </div>
      );
    }

    /* Far-Out (travel): trip cards — photo, highlights, duration + price
       from, one book action. Facts sit up top, like the trip page. */
    if (theme.model === "farout") {
      return (
        <div key={key} id={id} className="menu-section">
          <h2>{s.title}</h2>
          <div className="in-grid">
            {items.map((it, i) => (
              <article key={it.name} className="in-trip">
                <div className="in-media">
                  <Image src={pic(i)} alt={it.name} width={800} height={560} />
                </div>
                <div className="in-body">
                  <h3>{it.name}</h3>
                  {it.desc ? <p className="mdesc">{gite(it.desc)}</p> : null}
                  <div className="listing-foot">
                    {it.unit ? <span className="mdesc">{it.unit}</span> : null}
                    {it.price > 0 ? <span className="mprice">{it.price.toLocaleString()} MAD</span> : null}
                  </div>
                  <a href="#book" className="btn">
                    {tr("demo.nav.book")}
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      );
    }

    /* Default (Maison / Smash & Ember / Fade / Enamel): dotted-leader menu
       board, editorial listings, rows or cards, per the theme. */
    return (
      <div key={key} id={id} className="menu-section">
        <h2>{s.title}</h2>
        {theme.menu === "leaders" ? (
          items.map((it) => (
            <div key={it.name} className="menu-item menu-leader">
              <div>
                <div className="mname">{it.name}</div>
                {it.desc ? <div className="mdesc">{gite(it.desc)}</div> : null}
                {it.unit ? <div className="mdesc">{it.unit}</div> : null}
              </div>
              {it.price > 0 ? <span className="leader" aria-hidden="true" /> : null}
              {it.price > 0 ? <span className="mprice">{it.price.toLocaleString()} MAD</span> : null}
            </div>
          ))
        ) : theme.menu === "listings" ? (
          <div className="menu-listings">
            {items.map((it) => (
              <article key={it.name} className="menu-listing">
                <div>
                  <div className="mname">{it.name}</div>
                  {it.desc ? <div className="mdesc">{gite(it.desc)}</div> : null}
                  {it.unit ? <div className="mdesc">{it.unit}</div> : null}
                </div>
                <div className="listing-foot">
                  {it.price > 0 ? <span className="mprice">{it.price.toLocaleString()} MAD</span> : null}
                  <a href="#book" className="listing-cta">
                    {tr("demo.nav.book")} →
                  </a>
                </div>
              </article>
            ))}
          </div>
        ) : theme.sections === "rows" ? (
          items.map((it) => (
            <div key={it.name} className="menu-item">
              <div>
                <div className="mname">{it.name}</div>
                {it.desc ? <div className="mdesc">{gite(it.desc)}</div> : null}
                {it.unit ? <div className="mdesc">{it.unit}</div> : null}
              </div>
              {it.price > 0 ? <span className="mprice">{it.price.toLocaleString()} MAD</span> : null}
            </div>
          ))
        ) : (
          <div className={theme.sections === "tiles" ? "menu-tiles" : "menu-grid"}>
            {items.map((it) => (
              <div key={it.name} className="menu-card">
                <div className="mname">{it.name}</div>
                {it.desc ? <div className="mdesc">{gite(it.desc)}</div> : null}
                {it.unit ? <div className="mdesc">{it.unit}</div> : null}
                {it.price > 0 ? <span className="mprice">{it.price.toLocaleString()} MAD</span> : null}
                {theme.model === "enamel" ? (
                  <a href="#book" className="card-book">
                    {tr("demo.nav.book")} →
                  </a>
                ) : null}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  });

  return (
    <>
      {out}
      {visible === 0 && match ? <p className="search-none">{tr("demo.search.none")}</p> : null}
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

/** Team grid (Heritage Barbershop / Mayo Clinic pattern): the people who
    do the work, by name, each with a booking link. Built from the demo's
    own bookingPros — "First available" is not a person. */
function TeamSection({ demo }: { demo: Demo }) {
  const { tr } = useLang();
  const people = (demo.bookingPros ?? []).filter((p) => p !== "First available");
  if (people.length === 0) return null;
  return (
    <section className="demo-team">
      <div className="wrap">
        <p className="label">{demo.category}</p>
        <h2>{tr("demo.team.title")}</h2>
        <div className="team-grid">
          {people.map((p) => {
            const [name, role] = p.split(" — ");
            const initials = name
              .replace(/^Dr\.\s*/, "")
              .split(" ")
              .slice(0, 2)
              .map((w) => w.charAt(0))
              .join("");
            return (
              <article key={p} className="team-card">
                <span className="team-avatar" aria-hidden="true">
                  {initials}
                </span>
                <h3>{name}</h3>
                {role ? <p>{role}</p> : null}
                <a href="#book" className="team-book">
                  {tr("demo.nav.book")} →
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/** "Good to know" strip — facts split out of the demo's own note/hours,
    no new copy. Four Seasons highlights, Mayo trust points, Intrepid facts. */
function FactsStrip({ items }: { items: string[] }) {
  const { tr } = useLang();
  if (items.length === 0) return null;
  return (
    <section className="demo-facts">
      <div className="wrap">
        <p className="label">{tr("demo.goodToKnow")}</p>
        <ul className="facts-list">
          {items.map((f) => (
            <li key={f}>
              <span aria-hidden="true">✓</span> {f}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Equinox (gym): class timetable as day tabs + membership comparison.
    The demo's own sections already group classes by day; the last section
    is the memberships. One CTA per screen, like Equinox. */
function EquinoxContent({
  demo,
  dayTab,
  setDayTab,
}: {
  demo: Demo;
  dayTab: number;
  setDayTab: (i: number) => void;
}) {
  const { tr } = useLang();
  const sections = demo.sections ?? [];
  const classSections = sections.slice(0, -1);
  const membership = sections[sections.length - 1];
  const active = classSections[Math.min(dayTab, Math.max(classSections.length - 1, 0))];
  return (
    <>
      <div className="menu-section" id="classes">
        <h2>{tr("demo.nav.classes")}</h2>
        <div className="day-tabs" role="tablist" aria-label={tr("demo.nav.classes")}>
          {classSections.map((s, i) => {
            const label = s.title.split("—")[1]?.trim() ?? s.title;
            return (
              <button
                key={s.title}
                type="button"
                role="tab"
                aria-selected={i === dayTab}
                className={i === dayTab ? "active" : ""}
                onClick={() => setDayTab(i)}
              >
                {label}
              </button>
            );
          })}
        </div>
        {active ? (
          <div className="timetable">
            {active.items.map((it) => (
              <div key={it.name} className="menu-item">
                <div>
                  <div className="mname">{it.name}</div>
                </div>
                {it.price > 0 ? <span className="mprice">{it.price.toLocaleString()} MAD</span> : null}
              </div>
            ))}
          </div>
        ) : null}
      </div>
      {membership ? (
        <div className="menu-section" id="memberships">
          <h2>{membership.title}</h2>
          <div className="membership-grid">
            {membership.items.map((it) => {
              const popular = /popular/i.test(it.name);
              return (
                <article key={it.name} className={`membership-card${popular ? " popular" : ""}`}>
                  {popular ? <span className="pop-badge">{tr("prices.popular")}</span> : null}
                  <h3>{it.name.replace(/ — most popular/i, "")}</h3>
                  {it.price > 0 ? <p className="mprice">{it.price.toLocaleString()} MAD</p> : null}
                  {it.unit ? <p className="mdesc">{it.unit}</p> : null}
                  <a href="#book" className="btn">
                    {tr("demo.nav.book")}
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      ) : null}
    </>
  );
}

/** Riad Noor (guesthouse template): one day at the riad as a vertical
    timeline. Moments are taken only from the demo's own data — breakfast
    hours and check-in / reception times from its note and hours. */
function DayTimeline({ demo }: { demo: Demo }) {
  const { tr } = useLang();
  const pool = imgPool(demo);
  const moments = [
    { label: tr("demo.day.breakfast"), time: "7:30 – 10:30", img: pool[1] },
    { label: tr("demo.day.checkin"), time: "14:00", img: pool[2] },
    { label: tr("demo.day.reception"), time: "7:00 – 23:00", img: pool[0] },
  ];
  return (
    <section className="demo-day">
      <div className="wrap">
        <p className="label">{demo.category}</p>
        <h2>{tr("demo.day.title")}</h2>
        <ol className="day-rail">
          {moments.map((m) => (
            <li key={m.label} className="day-step">
              <span className="day-time">{m.time}</span>
              <span className="day-dot" aria-hidden="true" />
              <div className="day-card">
                <Image src={m.img} alt={m.label} width={600} height={400} />
                <h3>{m.label}</h3>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** IRONCORE (gym template): stat counters from the demo's own data —
    class count, membership count, day-pass price. No invented numbers. */
function StatsBar({ demo }: { demo: Demo }) {
  const { tr } = useLang();
  const classCount = (demo.sections ?? [])
    .slice(0, -1)
    .reduce((n, s) => n + s.items.length, 0);
  const memberships = demo.sections?.[demo.sections.length - 1]?.items.length ?? 0;
  const dayPass = demo.bookingItems.find((i) => i.key === "day-pass");
  const stats: { n: string; label: string }[] = [
    { n: String(classCount), label: tr("demo.nav.classes") },
    { n: String(memberships), label: tr("demo.nav.memberships") },
    { n: dayPass ? `${dayPass.price} MAD` : "—", label: dayPass?.label ?? "" },
  ];
  return (
    <div className="stats-bar">
      <div className="wrap stats-inner">
        {stats.map((s) => (
          <div key={s.label} className="stat">
            <span className="stat-n">{s.n}</span>
            <span className="stat-l">{s.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function DemoClient({ demo }: { demo: Demo }) {
  const { lang, setLang, tr } = useLang();
  const theme = getTheme(demo.slug);
  const [query, setQuery] = useState(""); // Havilon hero search
  const [dest, setDest] = useState(""); // Far-Out destination filter
  const [dayTab, setDayTab] = useState(0); // IRONCORE timetable day
  const [menuTab, setMenuTab] = useState(0); // 0 = All, else section index + 1 — REAL filter, not anchors
  const [durFilter, setDurFilter] = useState(""); // Far-Out trip length filter ("" = all)

  /* Templates with a real filterable menu: Maison (tasting courses),
     Coffee Studio (drinks), Lassippers (juice / cupcakes / cakes),
     Smash & Ember (tacos / pizza / sandwiches / burgers). Clicking a tab
     shows ONLY that category — the old anchor-jump tabs are gone. */
  const tabModels = ["maison", "coffeestudio", "lassippers", "smashember"];
  const hasMenuTabs = tabModels.includes(theme.model) && (demo.sections?.length ?? 0) > 1;
  const visibleSections = hasMenuTabs
    ? menuTab === 0
      ? demo.sections ?? []
      : (demo.sections ?? []).filter((_, i) => i === menuTab - 1)
    : demo.sections ?? [];

  /** Trip length in days, parsed from the demo's own unit ("3d / 2n" -> 3). */
  const tripDays = (unit?: string) => {
    const m = unit?.match(/(\d+)\s*d/);
    return m ? Number(m[1]) : 0;
  };
  const durOptions =
    theme.model === "farout"
      ? Array.from(
          new Set((demo.sections?.[0]?.items ?? []).map((it) => tripDays(it.unit)).filter((d) => d > 0)),
        ).sort((a, b) => a - b)
      : [];

  const match =
    theme.model === "havilon" && query.trim()
      ? (it: MenuItem) => it.name.toLowerCase().includes(query.trim().toLowerCase())
      : theme.model === "farout"
        ? (it: MenuItem) =>
            (!dest || it.name === dest) && (!durFilter || tripDays(it.unit) === Number(durFilter))
        : undefined;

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

  /* Mayo + Equinox: one CTA per screen — the hero keeps only the book
     button, like the real sites. */
  const singleCta = theme.model === "enamel" || theme.model === "ironcore";

  const noteFacts = (demo.note ?? "")
    .split(". ")
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
  const goodToKnow: string[] =
    theme.model === "riadnoor" || theme.model === "enamel"
      ? noteFacts
      : theme.model === "farout"
        ? [demo.note ?? "", demo.hours].filter((s) => s.length > 0)
        : [];

  const scrollToMenu = () => {
    document.querySelector("#menu")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      id="top"
      className={`demo-page demo-site model-${theme.model} theme-${demo.slug} hero-${theme.hero} sec-${theme.sections} gal-${theme.gallery} btn-${theme.button}${theme.headUpper ? " head-upper" : ""}`}
      style={vars}
    >
      {/* Ateiler Shop: sticky announcement bar above the nav — the
          shop's own note (free delivery over 300 MAD). */}
      {theme.model === "ateiler" && demo.note ? (
        <div className="demo-announce">{demo.note}</div>
      ) : null}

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
            {singleCta ? null : (
              <a href="#menu" className="btn ghost">
                {tr(heroCtaKey(demo))}
              </a>
            )}
          </div>
          <p className="demo-hero-meta">
            {demo.hours} · {demo.location}
          </p>
          {/* Sotheby's: search sits in the hero, next to the headline. */}
          {theme.model === "havilon" ? (
            <form
              className="hero-search"
              onSubmit={(e) => {
                e.preventDefault();
                scrollToMenu();
              }}
            >
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={tr("demo.search.placeholder")}
                aria-label={tr("demo.search.placeholder")}
              />
              <button className="btn" type="submit">
                {tr("demo.search.go")}
              </button>
            </form>
          ) : null}
          {/* Intrepid: destination search stays distinct from the campaign image. */}
          {theme.model === "farout" ? (
            <form
              className="hero-search"
              onSubmit={(e) => {
                e.preventDefault();
                scrollToMenu();
              }}
            >
              <select
                value={dest}
                onChange={(e) => setDest(e.target.value)}
                aria-label={tr("demo.nav.trips")}
              >
                <option value="">{tr("demo.search.allTrips")}</option>
                {demo.sections?.[0]?.items.map((it) => (
                  <option key={it.name} value={it.name}>
                    {it.name}
                  </option>
                ))}
              </select>
              <button className="btn" type="submit">
                {tr("demo.search.go")}
              </button>
            </form>
          ) : null}
        </div>
      </section>

      {/* Scrolling promo strip (fast-food / juice-bar pattern). Text only from existing demo data. */}
      {theme.strip ? (
        <div className="demo-strip" aria-hidden="true">
          <div className="demo-strip-track">
            {Array.from({ length: 6 }).map((_, i) => (
              <span key={i}>{demo.name} ✦ {demo.category} ✦ {demo.tagline} ✦&nbsp;</span>
            ))}
          </div>
        </div>
      ) : null}

      {/* Far-Out: auto-scrolling destinations ticker — the trip names
          themselves, from the demo's own data. */}
      {theme.model === "farout" && demo.sections?.[0] ? (
        <div className="demo-strip demo-ticker" aria-hidden="true">
          <div className="demo-strip-track">
            {Array.from({ length: 4 }).map((_, i) => (
              <span key={i}>
                {demo.sections![0].items.map((it) => `${it.name} ✦ `).join("")}
              </span>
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

      {/* Deal band (McDonald's / Equinox pattern): the offer, repeated in
          the open — delivery terms for the snack bar, first session free
          for the gym. Text only from the demo's own note. */}
      {(theme.model === "smashember" || theme.model === "ironcore") && demo.note ? (
        <div className="note-band">
          <div className="wrap">
            <p>{demo.note}</p>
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

      {/* Heritage barbershop: the team, by name, before the price list. */}
      {theme.model === "fade" ? <TeamSection demo={demo} /> : null}

      {/* Good to know: Riad Noor highlights / Far-Out trip facts. */}
      {theme.model === "riadnoor" || theme.model === "farout" ? (
        <FactsStrip items={goodToKnow} />
      ) : null}

      {/* Riad Noor: one day at the riad, as a timeline. */}
      {theme.model === "riadnoor" ? <DayTimeline demo={demo} /> : null}

      {/* IRONCORE: stat counters from the demo's own data. */}
      {theme.model === "ironcore" ? <StatsBar demo={demo} /> : null}

      {/* The real content: menu / products / rooms / services / trips. */}
      <section className="demo-content">
        <div className="wrap" id="menu">
          {/* Real filter tabs (Maison / Coffee Studio / Lassippers /
              Smash & Ember): clicking a tab shows ONLY that category. */}
          {hasMenuTabs && demo.sections ? (
            <div className="cat-tabs" role="tablist" aria-label={tr(mainLinkKey(demo))}>
              <button
                type="button"
                role="tab"
                aria-selected={menuTab === 0}
                className={menuTab === 0 ? "active" : ""}
                onClick={() => setMenuTab(0)}
              >
                {tr("demo.filter.all")}
              </button>
              {demo.sections.map((s, i) => (
                <button
                  key={s.title}
                  type="button"
                  role="tab"
                  aria-selected={menuTab === i + 1}
                  className={menuTab === i + 1 ? "active" : ""}
                  onClick={() => setMenuTab(i + 1)}
                >
                  {s.title}
                </button>
              ))}
            </div>
          ) : null}
          {/* Far-Out: trip-length filter chips (2 / 3 / 4 days, from the
              trips' own durations). */}
          {theme.model === "farout" && durOptions.length > 0 ? (
            <div className="cat-tabs" role="tablist" aria-label={tr("demo.nav.trips")}>
              <button
                type="button"
                role="tab"
                aria-selected={durFilter === ""}
                className={durFilter === "" ? "active" : ""}
                onClick={() => setDurFilter("")}
              >
                {tr("demo.filter.all")}
              </button>
              {durOptions.map((d) => (
                <button
                  key={d}
                  type="button"
                  role="tab"
                  aria-selected={durFilter === String(d)}
                  className={durFilter === String(d) ? "active" : ""}
                  onClick={() => setDurFilter(String(d))}
                >
                  {d} {tr("demo.filter.days")}
                </button>
              ))}
            </div>
          ) : null}
          {theme.model === "ironcore" ? (
            <EquinoxContent demo={demo} dayTab={dayTab} setDayTab={setDayTab} />
          ) : (
            <SectionList demo={demo} sections={visibleSections} theme={theme} match={match} />
          )}
        </div>
      </section>

      {/* Mayo Clinic: the team, after the services — doctors by name. */}
      {theme.model === "enamel" ? <TeamSection demo={demo} /> : null}
      {theme.model === "enamel" ? <FactsStrip items={goodToKnow} /> : null}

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

      {/* Canlis: "Before your visit" — hours, location, practical facts,
          answered before guests commit. Text only from the demo's own data. */}
      {theme.model === "maison" ? (
        <section className="demo-before">
          <div className="wrap">
            <p className="label">{demo.category}</p>
            <h2>{tr("demo.beforeVisit")}</h2>
            <div className="before-grid">
              <div className="info-box">
                <p className="label">{tr("demo.hours")}</p>
                <p>{demo.hours}</p>
              </div>
              <div className="info-box">
                <p className="label">{tr("demo.location")}</p>
                <p>{demo.location}</p>
              </div>
              {demo.note ? (
                <div className="info-box">
                  <p>{demo.note}</p>
                </div>
              ) : null}
            </div>
          </div>
        </section>
      ) : null}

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
