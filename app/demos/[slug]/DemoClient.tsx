"use client";

import { useEffect, useState, type CSSProperties } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import Image from "next/image";
import type { Demo, MenuItem, MenuSection } from "@/lib/demos";
import { getTheme, type DemoTheme } from "@/lib/themes";
import { LANGS } from "@/lib/i18n";
import { useLang } from "@/components/LanguageProvider";
import BookingForm from "@/components/BookingForm";
import { ZINA_PRODUCTS } from "@/lib/zina3d";

/** 3D scenes load only in the browser, never on the server, and only
    render for Zina and Dar — the other 9 demos keep their 2D heroes. */
const ZinaHero3D = dynamic(() => import("@/components/three/ZinaHero3D"), { ssr: false });
const ZinaViewer3D = dynamic(() => import("@/components/three/ZinaViewer3D"), { ssr: false });
const DarHero3D = dynamic(() => import("@/components/three/DarHero3D"), { ssr: false });
const DarTable3D = dynamic(() => import("@/components/three/DarTable3D"), { ssr: false });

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

/** Furniro "Add to cart": pre-selects the product in the order form and
    scrolls to it — the card and the form are one basket flow. */
function addToOrder(demo: Demo, itemKey: string) {
  window.dispatchEvent(
    new CustomEvent("atlas:add-to-order", { detail: { slug: demo.slug, itemKey } }),
  );
  document.querySelector("#book")?.scrollIntoView({ behavior: "smooth" });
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

    /* Furniro (Zina): the template's own shop — "Our Products", a
       4-column grid of #f4f5f7 cards (name + price, Poppins), with a
       dark hover overlay and a working "Add to cart" that pre-selects
       the product in the order form below. No discount badges: Zina
       has no discounts in its data, so none are invented. */
    if (theme.model === "furniro") {
      return (
        <div key={key} id={id} className="menu-section fur-products">
          <h2>{tr("demo.furniro.products")}</h2>
          <div className="fur-grid">
            {items.map((it, i) => {
              const itemKey = demo.bookingItems[i]?.key ?? "";
              /* Flagship: each product shows its OWN real photo
                 (handbag, sunglasses, watch, sneakers, candle, perfume),
                 verified against the product, never a generic shop photo. */
              const realPhoto = ZINA_PRODUCTS.find((p) => p.id === itemKey)?.photo ?? pic(i);
              return (
                <article key={it.name} className="fur-card">
                  <div className="fur-media">
                    <Image src={realPhoto} alt={it.name} width={800} height={845} />
                    <div className="fur-overlay">
                      <button
                        type="button"
                        className="fur-add"
                        onClick={() => addToOrder(demo, itemKey)}
                      >
                        {tr("demo.furniro.addCart")}
                      </button>
                    </div>
                  </div>
                  <div className="fur-info">
                    <span className="mname">{it.name}</span>
                    {it.price > 0 ? <span className="mprice">{it.price.toLocaleString()} MAD</span> : null}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      );
    }

    /* Starbucks (cafe): alternating feature bands — photo one side, the
       category's items the other, band tint alternating. */
    if (theme.model === "kafe") {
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

    /* Hideaway (hotel): room cards — large photo, name, nightly rate,
       book link. Zero-radius, tracked uppercase labels. */
    if (theme.model === "hideaway") {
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

    /* Foodbar (juice & pastry): pale bright hero, two-column menu with
       dotted price leaders, gallery, testimonials, booking form. */
    if (theme.model === "foodbar") {
      return (
        <div key={key} id={id} className="menu-section foodbar-menu">
          <h2>{s.title}</h2>
          <div className="foodbar-grid">
            {items.map((it) => (
              <div key={it.name} className="menu-item menu-leader">
                <div>
                  <div className="mname">{it.name}</div>
                  {it.desc ? <div className="mdesc">{gite(it.desc)}</div> : null}
                  {it.unit ? <div className="mdesc">{it.unit}</div> : null}
                </div>
                {it.price > 0 ? <span className="leader" aria-hidden="true" /> : null}
                {it.price > 0 ? <span className="mprice">{it.price.toLocaleString()} MAD</span> : null}
              </div>
            ))}
          </div>
        </div>
      );
    }

    /* Arenanion (real estate): one full-width featured listing, then
       editorial cards with price + "View listing". */
    if (theme.model === "arenanion") {
      const filtering = !!match;
      const [first, ...rest] = items;
      const gridItems = filtering ? items : rest;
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
    if (theme.model === "medicare") {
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

    /* Woox (travel): trip cards — photo, highlights, duration + price
       from, one book action. Facts sit up top, like the trip page. */
    if (theme.model === "woox") {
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

    /* Bistrofeast (Dar Zellij): the template's own two-column dish rows —
       5rem square thumbnail, bold name, dotted leader, orange price.
       Dar has no per-dish photos, so every thumb uses the demo's one
       plated-dish photo (pool[1]) — cycling the pool would show a dining
       room or ribs next to a Moroccan dish. No descriptions or tags in
       Dar's data, so none are invented. */
    if (theme.model === "bistrofeast") {
      const foodPic = pool[1] ?? pool[0];
      return (
        <div key={key} id={id} className="menu-section tv-menu">
          <h2>{s.title}</h2>
          <div className="tv-dish-grid">
            {items.map((it) => (
              <article key={it.name} className="tv-dish">
                <Image className="tv-dish__img" src={foodPic} alt={it.name} width={160} height={160} />
                <div className="tv-dish__body">
                  <div className="tv-dish__line">
                    <h3>{it.name}</h3>
                    <span className="tv-dish__dots" aria-hidden="true" />
                    {it.price > 0 ? <strong>{it.price.toLocaleString()} MAD</strong> : null}
                  </div>
                  {it.desc ? <p>{gite(it.desc)}</p> : null}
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
                {theme.model === "medicare" ? (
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

/** Team grid (Beautilicious / Medicare pattern): the people who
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

/** Gym-Fitcare (gym): class timetable as day tabs + membership comparison.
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

/** Gym-Fitcare (gym template): stat counters from the demo's own data —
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

/** Numbers derived from the demo's own data — dishes, courses, days and
    hours open. Nothing invented: "Mon–Sun 12:00–23:00" is 7 days, 11 hours. */
function darCounts(demo: Demo) {
  const dishes = (demo.sections ?? []).reduce((n, s) => n + s.items.length, 0);
  const courses = (demo.sections ?? []).length;
  const hm = demo.hours.match(/(\d{1,2}):00[–-](\d{1,2}):00/);
  const hoursOpen = hm ? Number(hm[2]) - Number(hm[1]) : 0;
  const daysOpen = /Mon–Sun|Mon-Sun/.test(demo.hours) ? 7 : 0;
  return { dishes, courses, hoursOpen, daysOpen };
}

/** Dar dish -> procedural 3D model kind, from the dish name only.
    No new dishes are invented: every kind maps to a real Dar dish. */
function darDishKind(name: string): string {
  const n = name.toLowerCase();
  if (n.includes("harira")) return "soup";
  if (n.includes("zaalouk")) return "salad";
  if (n.includes("briouates")) return "pastry";
  if (n.includes("pastilla")) return "pie";
  if (n.includes("couscous")) return "couscous";
  if (n.includes("sea bass")) return "fish";
  if (n.includes("mint tea")) return "tea";
  if (n.includes("crème") || n.includes("creme")) return "cream";
  return "tagine";
}

/** Bistrofeast signature hero: full-bleed charcoal, split text / clipped
    dish photo, amber accent word, facts row, and the glass "Tonight's
    board" strip along the bottom. Content is Dar's own: name, tagline,
    hours, location, dishes and prices. */
function BistroHero({ demo, simple }: { demo: Demo; simple: boolean }) {
  const { tr } = useLang();
  const specials = (demo.sections ?? []).slice(0, 3).map((s) => s.items[0]).filter(Boolean);
  const city = demo.location.split(",").pop()?.trim() ?? "";
  const words = demo.name.split(" ");
  const last = words.pop() ?? "";
  const first = words.join(" ");
  const scrollToMenu = () => {
    document.querySelector("#menu")?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <section className="tv-sig" id="hero">
      <div className="wrap tv-sig__grid">
        <div className="tv-sig__copy">
          <p className="tv-sig__eyebrow">
            <span className="tv-sig__dot" aria-hidden="true" />
            {city} · {demo.hours}
          </p>
          <h1 className="tv-sig__title">
            {first} <span className="tv-sig__accent">{last}</span>
          </h1>
          <p className="tv-sig__lead">{demo.tagline}</p>
          <div className="tv-sig__actions">
            <a href="#book" className="btn">
              {tr("demo.nav.book")}
            </a>
            <button type="button" className="tv-sig__link" onClick={scrollToMenu}>
              {tr("demo.nav.viewMenu")} →
            </button>
          </div>
        </div>
        <figure className="tv-sig__art">
          {simple ? (
            <Image src={demo.image} alt={`${demo.name} — ${demo.category}`} width={900} height={1125} priority />
          ) : (
            <DarHero3D dragHint={tr("demo.3d.drag")} />
          )}
          <figcaption className="tv-sig__cap">{demo.location}</figcaption>
        </figure>
      </div>
      <div className="tv-sig__board">
        <div className="wrap tv-sig__board-in">
          <span className="tv-sig__tag">{tr("demo.tonight")}</span>
          <ul className="tv-sig__specials">
            {specials.map((it) => (
              <li key={it.name}>
                <span className="tv-sig__dish">{it.name}</span>
                <span className="tv-sig__dots" aria-hidden="true" />
                <span className="tv-sig__price">{it.price.toLocaleString()} MAD</span>
              </li>
            ))}
          </ul>
          <button type="button" className="tv-sig__board-link" onClick={scrollToMenu}>
            {tr("demo.nav.viewMenu")} →
          </button>
        </div>
      </div>
    </section>
  );
}

/** Bistrofeast "why" features: four icon-box cards, all from Dar's own
    facts — menu size, hours, location, booking. */
function BistroFeatures({ demo }: { demo: Demo }) {
  const { tr } = useLang();
  const { dishes, courses } = darCounts(demo);
  const cards = [
    { n: "01", title: tr("demo.nav.menu"), text: `${dishes} ${tr("demo.facts.dishes").toLowerCase()} · ${courses} ${tr("demo.facts.courses").toLowerCase()}` },
    { n: "02", title: tr("demo.hours"), text: demo.hours },
    { n: "03", title: tr("demo.location"), text: demo.location },
    { n: "04", title: tr("demo.nav.book"), text: tr("demo.bookDesc") },
  ];
  return (
    <section className="tv-features">
      <div className="wrap">
        <p className="tv-eyebrow">{demo.category}</p>
        <h2>{tr("demo.why")}</h2>
        <ul className="tv-feature-list">
          {cards.map((c) => (
            <li key={c.n}>
              <span className="tv-icon-box" aria-hidden="true">{c.n}</span>
              <div>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Bistrofeast about split: overlapping photos + copy with a checklist of
    Dar's own facts. No founding year in the data, so no years badge. */
function BistroAbout({ demo }: { demo: Demo }) {
  const { tr } = useLang();
  const { dishes, courses } = darCounts(demo);
  const pool = imgPool(demo);
  const checks = [
    demo.hours,
    demo.location,
    `${dishes} ${tr("demo.facts.dishes").toLowerCase()} · ${courses} ${tr("demo.facts.courses").toLowerCase()}`,
  ];
  const scrollToMenu = () => {
    document.querySelector("#menu")?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <section className="tv-about" id="about">
      <div className="wrap tv-about__grid">
        <div className="tv-about__media">
          <Image src={pool[0]} alt={demo.name} width={900} height={700} />
          <div className="tv-about__media-2">
            <Image src={pool[1]} alt={demo.name} width={500} height={500} />
          </div>
        </div>
        <div className="tv-about__copy">
          <p className="tv-eyebrow">{tr("demo.nav.ourStory")}</p>
          <h2>{demo.tagline}</h2>
          <p className="tv-lead">{demo.description}</p>
          <ul className="tv-list-check">
            {checks.map((c) => (
              <li key={c}>✓ {c}</li>
            ))}
          </ul>
          <div className="tv-about__actions">
            <a href="#book" className="btn">
              {tr("demo.nav.book")}
            </a>
            <button type="button" className="tv-sig__link tv-about__link" onClick={scrollToMenu}>
              {tr("demo.nav.viewMenu")} →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Bistrofeast stats band (dark): Dar's own numbers. */
function BistroStats({ demo }: { demo: Demo }) {
  const { tr } = useLang();
  const { dishes, courses, daysOpen, hoursOpen } = darCounts(demo);
  const stats = [
    { n: String(dishes), label: tr("demo.facts.dishes") },
    { n: String(courses), label: tr("demo.facts.courses") },
    { n: String(daysOpen), label: tr("demo.facts.days") },
    { n: String(hoursOpen), label: tr("demo.facts.hours") },
  ];
  return (
    <section className="tv-stats">
      <div className="wrap tv-stats__grid">
        {stats.map((s) => (
          <div key={s.label} className="tv-stats__item">
            <strong>{s.n}</strong>
            <span>{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

/** Bistrofeast "Join us" banner: photo panel with shade, Dar's tagline
    and hours, book + menu actions. No phone number in the data. */
function BistroCta({ demo }: { demo: Demo }) {
  const { tr } = useLang();
  const scrollToMenu = () => {
    document.querySelector("#menu")?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <section className="tv-cta">
      <div className="wrap">
        <div className="tv-cta__panel">
          <Image className="tv-cta__bg" src={demo.image} alt="" width={1600} height={900} aria-hidden="true" />
          <div className="tv-cta__shade" aria-hidden="true" />
          <div className="tv-cta__box">
            <p className="tv-eyebrow">{demo.category}</p>
            <h2>{tr("demo.join")}</h2>
            <p>
              {demo.tagline} {demo.hours} · {demo.location}
            </p>
            <div className="tv-cta__actions">
              <a href="#book" className="btn">
                {tr("demo.nav.book")}
              </a>
              <button type="button" className="tv-sig__link" onClick={scrollToMenu}>
                {tr("demo.nav.viewMenu")} →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Bistrofeast dark footer: brand, explore links, visit facts, and a
    newsletter box (local-only: it just confirms, it sends nothing). */
function BistroFooter({ demo, navLinks }: { demo: Demo; navLinks: { href: string; label: string }[] }) {
  const { tr } = useLang();
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  return (
    <footer className="tv-footer">
      <div className="wrap tv-footer__grid">
        <div>
          <p className="tv-footer__brand">
            <span className="tv-brand__mark" aria-hidden="true">{demo.name.charAt(0)}</span> {demo.name}
          </p>
          <p className="tv-footer__about">{demo.tagline}</p>
          <p>
            {demo.hours} · {demo.location}
          </p>
        </div>
        <div>
          <p className="tv-footer__title">{tr("demo.nav.home")}</p>
          <ul className="tv-footer__links">
            {navLinks.map((l) => (
              <li key={l.href + l.label}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
            <li>
              <a href="#book">{tr("demo.nav.book")}</a>
            </li>
          </ul>
        </div>
        <div>
          <p className="tv-footer__title">{tr("demo.visit.title")}</p>
          <ul className="tv-footer__contact">
            <li>{demo.hours}</li>
            <li>{demo.location}</li>
          </ul>
        </div>
        <div>
          <p className="tv-footer__title">{tr("demo.news")}</p>
          {done ? (
            <p>{tr("demo.subscribed")}</p>
          ) : (
            <form
              className="tv-footer__news"
              onSubmit={(e) => {
                e.preventDefault();
                if (email.trim()) setDone(true);
              }}
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={tr("demo.email")}
                aria-label={tr("demo.email")}
                required
              />
              <button className="btn" type="submit">
                {tr("demo.subscribe")}
              </button>
            </form>
          )}
        </div>
      </div>
      <div className="tv-footer__bottom">
        <div className="wrap tv-footer__bottom-inner">
          <p>
            © 2026 {demo.name} — {demo.tagline}
          </p>
          <p>
            <Link href="/#demos">{tr("demo.byAtlas")}</Link> · <Link href="/#demos">{tr("demo.allDemos")}</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}

/** Furniro hero: Zina's 3D hero — one floating handbag, auto-rotate, drag
    to turn — with the beige "New Arrival" card on top. Simple mode (or no
    WebGL) falls back to the original full-width photo hero. */
function FurniroHero({ demo, simple }: { demo: Demo; simple: boolean }) {
  const { tr } = useLang();
  return (
    <section className="fur-hero fur-hero-3d" id="hero">
      {simple ? (
        <div className="fur-hero-media">
          <Image src={demo.image} alt={`${demo.name} — ${demo.category}`} width={1600} height={900} priority />
        </div>
      ) : (
        <div className="fur-hero-3d-bg">
          <ZinaHero3D dragHint={tr("demo.3d.drag")} />
        </div>
      )}
      <div className="fur-hero-card">
        <p className="fur-eyebrow">{tr("demo.furniro.new")}</p>
        <h1>{demo.tagline}</h1>
        <p>{demo.description}</p>
        <a href="#menu" className="btn fur-btn">
          {tr("demo.nav.viewShop")}
        </a>
        <p className="fur-3d-hint">{tr("demo.3d.drag")}</p>
      </div>
    </section>
  );
}

/** Furniro "Browse The Range": three cards from Zina's own first three
    products, with the demo's own gallery photos. */
function FurniroRange({ demo }: { demo: Demo }) {
  const { tr } = useLang();
  const pool = imgPool(demo);
  const range = (demo.sections?.[0]?.items ?? []).slice(0, 3);
  return (
    <section className="fur-range">
      <div className="wrap">
        <h2>{tr("demo.furniro.range")}</h2>
        <p className="fur-sub">{tr("demo.furniro.rangeSub")}</p>
        <div className="fur-range-grid">
          {range.map((it, i) => (
            <a key={it.name} href="#menu" className="fur-range-card">
              <div className="fur-range-media">
                <Image src={pool[(i + 1) % pool.length]} alt={it.name} width={800} height={1000} />
              </div>
              <h3>{it.name}</h3>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Furniro inspiration panel: cream block with Zina's delivery note and
    an Explore link, beside two of the demo's own photos. */
function FurniroInspo({ demo }: { demo: Demo }) {
  const { tr } = useLang();
  const pool = imgPool(demo);
  return (
    <section className="fur-inspo">
      <div className="fur-inspo-text">
        <h2>{tr("demo.furniro.inspo")}</h2>
        <p>{demo.note}</p>
        <a href="#gallery" className="btn fur-btn">
          {tr("demo.furniro.explore")}
        </a>
      </div>
      <div className="fur-inspo-media">
        <Image src={pool[1]} alt={demo.name} width={800} height={1000} />
        <Image src={pool[2]} alt={demo.name} width={800} height={1000} />
      </div>
    </section>
  );
}

/** Furniro "Share your setup": the demo's own photos as a collage under
    the shop's hashtag. Replaces the generic gallery for Zina. */
function FurniroShare({ demo }: { demo: Demo }) {
  const { tr } = useLang();
  const pool = imgPool(demo);
  return (
    <section className="fur-share" id="gallery">
      <div className="wrap">
        <p className="fur-eyebrow">{tr("demo.furniro.share")}</p>
        <h2>#{demo.name}</h2>
        <div className="fur-share-grid">
          {pool.slice(0, 4).map((src, i) => (
            <Image key={i} src={src} alt={`${demo.name} photo ${i + 1}`} width={800} height={1000} />
          ))}
        </div>
      </div>
    </section>
  );
}

/** Furniro footer: brand + address, Links, Help, and a newsletter box
    (local-only: it just confirms, it sends nothing). */
function FurniroFooter({ demo, navLinks }: { demo: Demo; navLinks: { href: string; label: string }[] }) {
  const { tr } = useLang();
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  return (
    <footer className="fur-footer">
      <div className="wrap fur-footer-grid">
        <div>
          <p className="fur-footer-brand">{demo.name}.</p>
          <p>{demo.location}</p>
          <p>{demo.hours}</p>
        </div>
        <div>
          <p className="fur-footer-title">{tr("demo.furniro.links")}</p>
          <ul className="fur-footer-links">
            {navLinks.map((l) => (
              <li key={l.href + l.label}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
            <li>
              <a href="#book">{tr("demo.nav.book")}</a>
            </li>
          </ul>
        </div>
        <div>
          <p className="fur-footer-title">{tr("demo.furniro.help")}</p>
          <ul className="fur-footer-links">
            <li>{demo.note}</li>
            <li>{tr("demo.freeDelivery")}</li>
          </ul>
        </div>
        <div>
          <p className="fur-footer-title">{tr("demo.furniro.news")}</p>
          {done ? (
            <p>{tr("demo.subscribed")}</p>
          ) : (
            <form
              className="fur-news"
              onSubmit={(e) => {
                e.preventDefault();
                if (email.trim()) setDone(true);
              }}
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={tr("demo.email")}
                aria-label={tr("demo.email")}
                required
              />
              <button type="submit">{tr("demo.subscribe")}</button>
            </form>
          )}
        </div>
      </div>
      <div className="fur-footer-bottom">
        <div className="wrap fur-footer-bottom-inner">
          <p>© 2026 {demo.name} — {demo.tagline}</p>
          <p>
            <Link href="/#demos">{tr("demo.byAtlas")}</Link> · <Link href="/#demos">{tr("demo.allDemos")}</Link>
          </p>
        </div>
      </div>
    </footer>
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
  const [simple3d, setSimple3d] = useState(false); // Zina / Dar Simple mode: photos, no Canvas

  /* Templates with a real filterable menu: Bistrofeast (tasting courses),
     Kafe (drinks), Foodbar (juice / cupcakes / cakes),
     Burger (tacos / pizza / sandwiches / burgers). Clicking a tab
     shows ONLY that category — the old anchor-jump tabs are gone. */
  const tabModels = ["bistrofeast", "kafe", "foodbar", "burger"];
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
    theme.model === "woox"
      ? Array.from(
          new Set((demo.sections?.[0]?.items ?? []).map((it) => tripDays(it.unit)).filter((d) => d > 0)),
        ).sort((a, b) => a - b)
      : [];

  const match =
    theme.model === "arenanion" && query.trim()
      ? (it: MenuItem) => it.name.toLowerCase().includes(query.trim().toLowerCase())
      : theme.model === "woox"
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
      theme.model === "bistrofeast"
        ? "var(--font-grotesk), 'Space Grotesk', system-ui, sans-serif"
        : theme.model === "furniro"
          ? "var(--font-poppins), 'Poppins', system-ui, sans-serif"
          : theme.headFont === "serif"
          ? "var(--font-serif), 'Playfair Display', Georgia, serif"
          : "var(--font-body), 'Source Sans 3', system-ui, sans-serif",
  } as CSSProperties;

  /* Bistrofeast nav: transparent over the dark hero, white on scroll —
     the template's overlay header. */
  const [stuck, setStuck] = useState(false);
  useEffect(() => {
    if (theme.model !== "bistrofeast") return;
    const onScroll = () => setStuck(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [theme.model]);

  const navLinks: { href: string; label: string }[] = [
    { href: "#top", label: tr("demo.nav.home") },
    ...(theme.model === "bistrofeast" ? [{ href: "#about", label: tr("demo.nav.ourStory") }] : []),
    { href: "#menu", label: tr(mainLinkKey(demo)) },
    ...(demo.bookingKind === "join" ? [{ href: "#memberships", label: tr("demo.nav.memberships") }] : []),
    { href: "#gallery", label: tr("demo.nav.gallery") },
    { href: "#visit", label: tr("demo.nav.visit") },
  ];

  /* Medicare + Gym-Fitcare: one CTA per screen — the hero keeps only the book
     button, like the real sites. */
  const singleCta = theme.model === "medicare" || theme.model === "gymfitcare";

  const noteFacts = (demo.note ?? "")
    .split(". ")
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
  const goodToKnow: string[] =
    theme.model === "hideaway" || theme.model === "medicare"
      ? noteFacts
      : theme.model === "woox"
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
      {theme.model === "furniro" && demo.note ? (
        <div className="demo-announce">{demo.note}</div>
      ) : null}

      {/* The business's own navigation bar — like a real website. */}
      <header className={`demo-nav${theme.model === "bistrofeast" && stuck ? " is-stuck" : ""}`}>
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
            <Link className="studio-return" href="/#demos">← Atlas Studio</Link>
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

      {/* Bistrofeast signature hero (dark split + Tonight's board strip).
          Furniro hero (photo + beige New Arrival card). All other demos
          keep the full-bleed hero below. */}
      {theme.model === "bistrofeast" ? (
        <BistroHero demo={demo} simple={simple3d} />
      ) : theme.model === "furniro" ? (
        <FurniroHero demo={demo} simple={simple3d} />
      ) : (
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
          {/* Arenanion: search sits in the hero, next to the headline. */}
          {theme.model === "arenanion" ? (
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
          {/* Woox: destination search stays distinct from the campaign image. */}
          {theme.model === "woox" ? (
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
      )}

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

      {/* Woox: auto-scrolling destinations ticker — the trip names
          themselves, from the demo's own data. */}
      {theme.model === "woox" && demo.sections?.[0] ? (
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
      {(theme.model === "burger" || theme.model === "gymfitcare") && demo.note ? (
        <div className="note-band">
          <div className="wrap">
            <p>{demo.note}</p>
          </div>
        </div>
      ) : null}

      {/* Bistrofeast: features + about split + stats band, in the
          template's order. Furniro: Browse The Range instead of an About
          strip. All other demos keep the generic About strip. */}
      {theme.model === "bistrofeast" ? (
        <>
          <BistroFeatures demo={demo} />
          <BistroAbout demo={demo} />
          <BistroStats demo={demo} />
          {/* Dar 3D table — unique to Dar (a restaurant table you turn,
              not Zina's product viewer). Simple mode hides the Canvas;
              the 2D menu below still lists every dish. */}
          <section className="dar-table-sec">
            <div className="wrap">
              <div className="fur-viewer-head">
                <div>
                  <h2>{tr("demo.dar.tableTitle")}</h2>
                  <p className="fur-sub">{tr("demo.dar.tableSub")}</p>
                </div>
                <button type="button" className={`btn ghost${simple3d ? " active" : ""}`} onClick={() => setSimple3d((v) => !v)}>
                  {tr("demo.3d.simple")}
                </button>
              </div>
              {simple3d ? null : (
                <DarTable3D
                  dishes={(demo.sections ?? []).flatMap((sec) =>
                    sec.items.map((it) => ({ name: it.name, price: it.price, section: sec.title, kind: darDishKind(it.name) })),
                  )}
                  dragHint={tr("demo.3d.drag")}
                  tapHint={tr("demo.dar.tapDish")}
                  resetLabel={tr("demo.3d.reset")}
                  reserveLabel={tr("demo.dar.reserveTable")}
                  onReserve={() => document.querySelector("#book")?.scrollIntoView({ behavior: "smooth" })}
                />
              )}
            </div>
          </section>
        </>
      ) : theme.model === "furniro" ? (
        <FurniroRange demo={demo} />
      ) : (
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
      )}

      {/* Beautilicious: the team, by name, before the price list. */}
      {theme.model === "beautilicious" ? <TeamSection demo={demo} /> : null}

      {/* Good to know: Hideaway highlights / Woox trip facts. */}
      {theme.model === "hideaway" || theme.model === "woox" ? (
        <FactsStrip items={goodToKnow} />
      ) : null}

      {/* Gym-Fitcare: stat counters from the demo's own data. */}
      {theme.model === "gymfitcare" ? <StatsBar demo={demo} /> : null}

      {/* Zina 3D product viewer — unique to Zina (rotating products +
          colour swatches). Simple mode hides the Canvas; the 2D grid
          below still sells every product. */}
      {theme.model === "furniro" ? (
        <section className="fur-viewer-sec">
          <div className="wrap">
            <div className="fur-viewer-head">
              <div>
                <h2>{tr("demo.3d.viewer")}</h2>
                <p className="fur-sub">{tr("demo.furniro.rangeSub")}</p>
              </div>
              <button type="button" className={`btn ghost${simple3d ? " active" : ""}`} onClick={() => setSimple3d((s) => !s)}>
                {tr("demo.3d.simple")}
              </button>
            </div>
            {simple3d ? null : (
              <ZinaViewer3D
                products={demo.bookingItems.map((b) => ({ key: b.key, label: b.label, price: b.price }))}
                onAdd={(itemKey) => addToOrder(demo, itemKey)}
                dragHint={tr("demo.3d.drag")}
                resetLabel={tr("demo.3d.reset")}
                colourLabel={tr("demo.3d.colour")}
                addLabel={tr("demo.furniro.addCart")}
              />
            )}
          </div>
        </section>
      ) : null}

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
          {/* Woox: trip-length filter chips (2 / 3 / 4 days, from the
              trips' own durations). */}
          {theme.model === "woox" && durOptions.length > 0 ? (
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
          {theme.model === "gymfitcare" ? (
            <EquinoxContent demo={demo} dayTab={dayTab} setDayTab={setDayTab} />
          ) : (
            <SectionList demo={demo} sections={visibleSections} theme={theme} match={match} />
          )}
        </div>
      </section>

      {/* Medicare: the team, after the services — doctors by name. */}
      {theme.model === "medicare" ? <TeamSection demo={demo} /> : null}
      {theme.model === "medicare" ? <FactsStrip items={goodToKnow} /> : null}

      {/* Furniro: inspiration panel after the products. */}
      {theme.model === "furniro" ? <FurniroInspo demo={demo} /> : null}

      {/* Gallery — Furniro's Share-your-setup collage for Zina. */}
      {theme.model === "furniro" ? (
        <FurniroShare demo={demo} />
      ) : (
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
      )}

      {/* Bistrofeast "Join us" banner — before Visit + booking. */}
      {theme.model === "bistrofeast" ? <BistroCta demo={demo} /> : null}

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

      {/* The business's own footer — Bistrofeast's dark 4-column footer
          for Dar, Furniro's shop footer for Zina, the generic footer for
          everyone else. */}
      {theme.model === "bistrofeast" ? (
        <BistroFooter demo={demo} navLinks={navLinks} />
      ) : theme.model === "furniro" ? (
        <FurniroFooter demo={demo} navLinks={navLinks} />
      ) : (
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
      )}
    </div>
  );
}
