// Atlas Studio home — ATLAS / MONOLITH, built from zero (2026-12-09).
// The old flagship (.pv) and "Ink & Brass" (.aw) designs are deleted.
// Full-screen hero with the 3D monolith → marquee → selected work
// (editorial index, large desktop + mobile previews, live demo links)
// → studio intro → services → process → Zina live shop → plans ledger
// → CTA → footer. Basket wired to the REAL order system: "Place the
// order" posts one /api/bookings line per basket item (demo zina,
// server-computed prices, free delivery over 300 MAD). EN/FR/AR kept.
"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { PLANS } from "@/lib/demos";
import { LANGS } from "@/lib/i18n";
import { useLang } from "@/components/LanguageProvider";
import { FREE_OVER, ZINA_PRODUCTS, type ZinaProduct } from "@/lib/zina3d";
import { hasWebGL } from "@/components/three/webgl";

const PreviewHero3D = dynamic(() => import("@/components/three/PreviewHero3D"), { ssr: false });
const ZinaShop3D = dynamic(() => import("@/components/three/ZinaShop3D"), { ssr: false });

type Finish = "gold" | "ivory" | "midnight";
interface CartLine {
  pid: string;
  colourHex: number;
  colourName: string;
  qty: number;
}

const money = (n: number) => `${n.toLocaleString("en-US")} MAD`;

/** The six NEW demos — originals extracted verbatim from Mohamed's file
 *  atlas_studio_site_6_dpsx.html, live as static pages under
 *  /ATLAS-STUDIO-DEMO-WEBSITES/. Photos are real Unsplash photos matching
 *  each demo (the extracted demo pages themselves are gradient hero pages
 *  with no photos, so the preview uses a real photo of the same trade). */
const NEW_DEMOS = [
  {
    name: "Amara Café",
    category: "Café · Coffee house",
    tagline: "A little pause.",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=1200&auto=format&fit=crop",
    href: "/ATLAS-STUDIO-DEMO-WEBSITES/amara-cafe/index.html",
  },
  {
    name: "Maison Table",
    category: "Restaurant · Fine dining",
    tagline: "Food worth gathering for.",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1200&auto=format&fit=crop",
    href: "/ATLAS-STUDIO-DEMO-WEBSITES/maison-table/index.html",
  },
  {
    name: "Azur Hotel",
    category: "Hotel · Hospitality",
    tagline: "Find your own horizon.",
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=1200&auto=format&fit=crop",
    href: "/ATLAS-STUDIO-DEMO-WEBSITES/azur-hotel/index.html",
  },
  {
    name: "Forma Estates",
    category: "Real estate · Property",
    tagline: "A place to call yours.",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1200&auto=format&fit=crop",
    href: "/ATLAS-STUDIO-DEMO-WEBSITES/forma-estates/index.html",
  },
  {
    name: "Fresh Press",
    category: "Juice bar · Smoothie shop",
    tagline: "Goodness in every drop.",
    image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?q=80&w=1200&auto=format&fit=crop",
    href: "/ATLAS-STUDIO-DEMO-WEBSITES/fresh-press/index.html",
  },
  {
    name: "Bun Club",
    category: "Fast food · Burger shop",
    tagline: "GOOD FOOD. GOOD MOOD.",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1200&auto=format&fit=crop",
    href: "/ATLAS-STUDIO-DEMO-WEBSITES/bun-club/index.html",
  },
] as const;

const HOW_STEPS = [
  { t: "how.1t", d: "how.1d" },
  { t: "how.2t", d: "how.2d" },
  { t: "how.3t", d: "how.3d" },
  { t: "how.4t", d: "how.4d" },
] as const;

const SERVICES = [
  { t: "services.1t", d: "services.1d" },
  { t: "services.2t", d: "services.2d" },
  { t: "services.3t", d: "services.3d" },
  { t: "services.4t", d: "services.4d" },
  { t: "nx.svc.5t", d: "nx.svc.5d" },
  { t: "nx.svc.6t", d: "nx.svc.6d" },
] as const;

function Wordmark() {
  return (
    <span className="nx-mark" aria-hidden="true">
      <svg width="34" height="34" viewBox="0 0 40 40" fill="none">
        <path d="M3 34 L13 10 L19 24 L25 6 L37 34 H30.5 L25 18 L19 34 H16.5 L13 22 L9.5 34 Z" fill="currentColor" />
        <circle cx="25" cy="5" r="2.6" fill="#e4572e" />
      </svg>
    </span>
  );
}

export default function HomePage() {
  const { lang, setLang, tr } = useLang();
  const [finish, setFinish] = useState<Finish>("gold");
  const [heroSpin, setHeroSpin] = useState(true);
  const [simple, setSimple] = useState(false);
  const [webgl, setWebgl] = useState(false);
  const [productId, setProductId] = useState("bag");
  const [colourIdx, setColourIdx] = useState(0);
  const [qty, setQty] = useState(1);
  const [cart, setCart] = useState<CartLine[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toast, setToast] = useState("");
  const [added, setAdded] = useState(false);
  const [buyerName, setBuyerName] = useState("");
  const [buyerPhone, setBuyerPhone] = useState("");
  const [orderState, setOrderState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [orderTotal, setOrderTotal] = useState(0);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const viewerRef = useRef<HTMLDivElement>(null);

  useEffect(() => setWebgl(hasWebGL()), []);

  useEffect(() => {
    const els = Array.from(document.querySelectorAll(".nx-reveal"));
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("in")),
      { threshold: 0.1, rootMargin: "0px 0px -6% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const product: ZinaProduct = ZINA_PRODUCTS.find((p) => p.id === productId) ?? ZINA_PRODUCTS[0];
  const colour = product.colours[colourIdx] ?? product.colours[0];
  const useFallback = simple || !webgl;

  const showToast = (msg: string) => {
    setToast(msg);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 2400);
  };

  const subtotal = cart.reduce((s, line) => {
    const p = ZINA_PRODUCTS.find((x) => x.id === line.pid);
    return s + (p ? p.price * line.qty : 0);
  }, 0);
  const totalQty = cart.reduce((s, line) => s + line.qty, 0);
  const free = subtotal >= FREE_OVER;

  const selectProduct = (id: string) => {
    setProductId(id);
    setColourIdx(0);
  };
  const selectColour = (i: number) => setColourIdx(i);

  const addToBasket = () => {
    setCart((prev) => {
      const found = prev.find((l) => l.pid === product.id && l.colourHex === colour.hex);
      if (found) {
        return prev.map((l) =>
          l === found ? { ...l, qty: Math.min(9, l.qty + qty) } : l
        );
      }
      return [...prev, { pid: product.id, colourHex: colour.hex, colourName: tr(colour.nameKey), qty }];
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
    showToast(`${tr(product.nameKey)} (${tr(colour.nameKey)}) × ${qty} — ${tr("pv.shop.added")}`);
  };

  const placeOrder = async () => {
    if (!cart.length) {
      showToast(tr("pv.basket.emptyToast"));
      return;
    }
    if (buyerName.trim().length < 2 || buyerPhone.trim().length < 5) {
      setOrderState("error");
      return;
    }
    setOrderState("sending");
    try {
      for (const line of cart) {
        const res = await fetch("/api/bookings", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            demo: "zina",
            itemKey: line.pid,
            qty: line.qty,
            name: buyerName.trim(),
            phone: buyerPhone.trim(),
            note: line.colourName,
          }),
        });
        if (!res.ok) throw new Error("booking failed");
      }
      setOrderTotal(subtotal);
      setCart([]);
      setOrderState("done");
      showToast(`${tr("pv.basket.placed")}: ${money(subtotal)}`);
    } catch {
      setOrderState("error");
    }
  };

  const shipPct = Math.min(100, Math.round((subtotal / FREE_OVER) * 100));
  const shipMsg =
    subtotal === 0
      ? tr("pv.shop.freeOver")
      : free
        ? tr("pv.shop.unlocked")
        : `Add ${money(FREE_OVER - subtotal)} ${tr("pv.shop.more")}`;

  return (
    <div className="nx">
      {/* ======================= TOP BAR ======================= */}
      <header className="nx-top">
        <a className="nx-wordmark" href="#top" aria-label="Atlas Studio — home">
          <Wordmark />
          <span className="nx-name">
            <b>ATLAS<i>.</i></b>
            <span>STUDIO</span>
          </span>
        </a>
        <nav className="nx-nav" aria-label="Atlas Studio">
          <a href="#work">{tr("nav.demos")}</a>
          <a href="#studio">{tr("nx.studio.eyebrow")}</a>
          <a href="#services">{tr("nx.services.eyebrow")}</a>
          <a href="#plans">{tr("nav.prices")}</a>
        </nav>
        <span className="nx-spacer" />
        <div className="nx-lang" role="group" aria-label="Language">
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
        <button
          className="nx-topbtn"
          type="button"
          aria-pressed={simple}
          aria-label={tr("nx.simple.label")}
          onClick={() => {
            const next = !simple;
            setSimple(next);
            showToast(next ? tr("nx.simple.on") : tr("nx.simple.off"));
          }}
        >
          <span className="nx-topbtn-label">{tr("nx.simple.label")}</span>
        </button>
        <button className="nx-topbtn" type="button" aria-label={tr("pv.basket.title")} onClick={() => setDrawerOpen(true)}>
          <span className="nx-topbtn-label">{tr("pv.basket.title")}</span>{" "}
          <span className="nx-count" key={totalQty}>{totalQty}</span>
        </button>
        <a className="nx-topbtn solid" href="#plans">{tr("nx.hero.ctaStart")}</a>
      </header>

      {/* ======================= HERO ======================= */}
      <section className="nx-hero" id="top" aria-label="Atlas Studio">
        <div className="nx-hero-copy">
          <p className="nx-eyebrow">{tr("nx.hero.eyebrow")}</p>
          <h1>
            <span className="nx-line"><span>{tr("nx.hero.l1")}</span></span>
            <span className="nx-line"><span><em>{tr("nx.hero.l2")}</em></span></span>
            <span className="nx-line"><span>{tr("nx.hero.l3")}</span></span>
          </h1>
          <p className="nx-lede">{tr("nx.hero.sub")}</p>
          <div className="nx-hero-ctas">
            <a className="nx-btn" href="#work">
              {tr("nx.hero.ctaWork")} <span className="nx-arrow" aria-hidden="true">→</span>
            </a>
            <a className="nx-btn ghost" href="#plans">{tr("nx.hero.ctaStart")}</a>
          </div>
          <div className="nx-hero-meta">
            <span>{tr("nx.hero.facts")}</span>
            <span>{tr("nx.hero.scroll")} ↓</span>
          </div>
        </div>
        <div className="nx-stage">
          {!useFallback ? (
            <div className="nx-canvas">
              <PreviewHero3D finish={finish} autoSpin={heroSpin} />
            </div>
          ) : (
            <div className="nx-fallback">
              <div className="nx-orb">A</div>
              <p>{tr("pv.hero.fallback")}</p>
            </div>
          )}
          <span className="nx-stage-tag">3D — <b>{tr("nx.hero.drag")}</b></span>
          {!useFallback ? (
            <>
              <div className="nx-stage-ctl">
                <span className="nx-ctl-label">{tr("nx.hero.finish")}</span>
                <div className="nx-swatches" role="group" aria-label={tr("nx.hero.finish")}>
                  {(["gold", "ivory", "midnight"] as const).map((f) => (
                    <button
                      key={f}
                      className="nx-swatch"
                      type="button"
                      aria-pressed={finish === f}
                      aria-label={f}
                      style={{ background: f === "gold" ? "#c9a227" : f === "ivory" ? "#efe9db" : "#23283b" }}
                      onClick={() => setFinish(f)}
                    />
                  ))}
                </div>
                <button
                  className="nx-mini"
                  type="button"
                  aria-pressed={heroSpin}
                  onClick={() => setHeroSpin((s) => !s)}
                >
                  {heroSpin ? tr("pv.hero.spinOn") : tr("pv.hero.spinOff")}
                </button>
              </div>
              <div className="nx-drag">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 12H3m0 0 3-3M3 12l3 3M16 12h5m0 0-3-3m3 3-3 3" /></svg>
                {tr("pv.hero.drag")}
              </div>
            </>
          ) : null}
        </div>
      </section>

      {/* Marquee — the eleven trades, one line, endless. */}
      <div className="nx-marquee" aria-hidden="true">
        <div className="nx-marquee-track">
          <span>{tr("nx.marquee")} <b>◆</b> </span>
          <span>{tr("nx.marquee")} <b>◆</b> </span>
        </div>
      </div>

      {/* ======================= SELECTED WORK ======================= */}
      <section className="nx-sec" id="work" aria-label={tr("nx.work.eyebrow")}>
        <div className="nx-wrap">
          <div className="nx-sec-head nx-reveal">
            <p className="nx-eyebrow">{tr("nx.work.eyebrow")} — 01–06</p>
            <h2>{tr("nx.work.title")}</h2>
            <p>{tr("nx.work.sub")}</p>
          </div>
          <div>
            {NEW_DEMOS.map((d, di) => (
              <a key={d.name} href={d.href} className="nx-work-row nx-reveal">
                <span className="nx-work-head">
                  <span className="nx-work-idx">{String(di + 1).padStart(2, "0")}</span>
                  <span className="nx-work-name">{d.name}</span>
                  <span className="nx-work-cat">{d.category}</span>
                  <span className="nx-spacer" style={{ flex: 1 }} />
                  <span className="nx-work-arrow" aria-hidden="true">↗</span>
                </span>
                <span className="nx-work-tag">{d.tagline}</span>
                <span className="nx-work-media">
                  <span className="nx-work-main">
                    <Image src={d.image} alt={`${d.name} — ${d.category}`} width={1200} height={600} />
                  </span>
                  <span className="nx-work-phone" aria-hidden="true">
                    <Image src={d.image} alt="" width={300} height={533} />
                  </span>
                </span>
                <span className="nx-work-cap">
                  <span>{tr("nx.work.desktop")}</span>
                  <span>{tr("nx.work.mobile")}</span>
                  <span>{tr("nx.work.open")} →</span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ======================= STUDIO ======================= */}
      <section className="nx-sec" id="studio" aria-label={tr("nx.studio.eyebrow")}>
        <div className="nx-wrap">
          <div className="nx-studio-grid">
            <div className="nx-studio-sticky nx-reveal">
              <p className="nx-eyebrow">{tr("nx.studio.eyebrow")}</p>
              <h2 className="nx-display" style={{ fontSize: "clamp(2.2rem, 4.6vw, 3.4rem)" }}>{tr("nx.studio.title")}</h2>
            </div>
            <div className="nx-studio-copy nx-reveal">
              <p><b>{tr("nx.studio.p1")}</b></p>
              <p>{tr("nx.studio.p2")}</p>
              <div className="nx-studio-stats">
                <div className="nx-studio-stat"><span className="n">6</span><span className="t">{tr("pv.facts.1t")}</span></div>
                <div className="nx-studio-stat"><span className="n">3</span><span className="t">{tr("pv.facts.2t")}</span></div>
                <div className="nx-studio-stat"><span className="n">50%</span><span className="t">{tr("prices.start")}</span></div>
              </div>
            </div>
          </div>
          <figure className="nx-studio-fig nx-reveal">
            <span className="nx-media">
              <Image
                src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=1600&auto=format&fit=crop"
                alt="Atlas Studio — Fès, Morocco"
                width={1600}
                height={700}
              />
            </span>
            <figcaption>
              <span>Atlas Studio — Fès, Morocco</span>
              <span>Design · Build · Launch</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ======================= SERVICES ======================= */}
      <section className="nx-sec" id="services" aria-label={tr("nx.services.eyebrow")}>
        <div className="nx-wrap">
          <div className="nx-sec-head nx-reveal">
            <p className="nx-eyebrow">{tr("nx.services.eyebrow")}</p>
            <h2>{tr("nx.services.title")}</h2>
            <p>{tr("nx.services.sub")}</p>
          </div>
          <div className="nx-rows nx-reveal">
            {SERVICES.map((s, i) => (
              <div key={s.t} className="nx-row">
                <span className="nx-row-n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <span className="nx-row-title">{tr(s.t).replace(/^\d — /, "")}</span>
                <span className="nx-row-desc">{tr(s.d)}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ======================= PROCESS ======================= */}
      <section className="nx-sec" id="how" aria-label={tr("how.title")}>
        <div className="nx-wrap">
          <div className="nx-sec-head nx-reveal">
            <p className="nx-eyebrow">{tr("nx.process.eyebrow")}</p>
            <h2>{tr("how.title")}</h2>
          </div>
          <div className="nx-rows nx-reveal">
            {HOW_STEPS.map((s, i) => (
              <div key={s.t} className="nx-row">
                <span className="nx-row-n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <span className="nx-row-title">{tr(s.t).replace(/^\d — /, "")}</span>
                <span className="nx-row-desc">{tr(s.d)}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ======================= FEATURED SHOP — ZINA ======================= */}
      <section className="nx-sec" id="shop" aria-label={tr("nx.shop.title")}>
        <div className="nx-wrap">
          <div className="nx-sec-head nx-reveal">
            <p className="nx-eyebrow">{tr("nx.shop.eyebrow")}</p>
            <h2>{tr("nx.shop.title")}</h2>
            <p>{tr("nx.shop.sub")}</p>
          </div>

          <div className="nx-shop-grid">
            <div className="nx-viewer" ref={viewerRef}>
              {!useFallback ? (
                <div className="nx-canvas">
                  <ZinaShop3D productId={product.id} colourHex={colour.hex} />
                </div>
              ) : (
                <div className="nx-fallback">
                  <div className="nx-orb" style={{ background: colour.css }}>
                    {tr(product.nameKey).charAt(0)}
                  </div>
                  <p>{tr("pv.shop.simpleNote")}</p>
                </div>
              )}
              {!useFallback ? (
                <span className="nx-viewer-hint">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="14" height="14"><path d="M8 12H3m0 0 3-3M3 12l3 3M16 12h5m0 0-3-3m3 3-3 3" /></svg>
                  {tr("pv.shop.drag")}
                </span>
              ) : null}
              <div className="nx-viewer-price">
                <span className="nx-pname">{tr(product.nameKey)} — {tr(colour.nameKey)}</span>
                <span className="nx-pprice">{money(product.price)}</span>
              </div>
            </div>

            <div className="nx-panel">
              <p className="nx-field-label">{tr("pv.shop.choose")}</p>
              <div className="nx-chips" role="group" aria-label={tr("pv.shop.choose")}>
                {ZINA_PRODUCTS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    className="nx-chip"
                    aria-pressed={p.id === product.id}
                    onClick={() => selectProduct(p.id)}
                  >
                    {tr(p.nameKey)}
                  </button>
                ))}
              </div>

              <h3>{tr(product.nameKey)}</h3>
              <p className="nx-pdesc">{tr(product.descKey)}</p>
              <div className="nx-price-line">
                <span className="nx-price-big">{money(product.price)}</span>
                <span className="nx-price-note">{tr("pv.shop.cash")}</span>
              </div>

              <p className="nx-field-label">{tr("pv.shop.colour")}</p>
              <div className="nx-swatch-row" role="group" aria-label={tr("pv.shop.colour")}>
                {product.colours.map((c, i) => (
                  <button
                    key={c.key}
                    type="button"
                    className="nx-swatch"
                    style={{
                      background: c.css,
                      borderColor: i === colourIdx ? "var(--nx-brass)" : "var(--nx-line)",
                      boxShadow: i === colourIdx ? "0 0 0 3px rgba(169,126,31,.4)" : undefined,
                    }}
                    aria-pressed={i === colourIdx}
                    aria-label={tr(c.nameKey)}
                    onClick={() => selectColour(i)}
                  />
                ))}
              </div>
              <p className="nx-colour-name">
                {tr("pv.shop.selected")} <span>{tr(colour.nameKey)}</span>
              </p>

              <div className="nx-buy-row">
                <div className="nx-qty" aria-label={tr("demo.qty")}>
                  <button type="button" aria-label="One less" onClick={() => setQty((q) => Math.max(1, q - 1))}>−</button>
                  <output>{qty}</output>
                  <button type="button" aria-label="One more" onClick={() => setQty((q) => Math.min(9, q + 1))}>+</button>
                </div>
                <button className={`nx-add${added ? " added" : ""}`} type="button" onClick={addToBasket}>
                  <span>{added ? tr("pv.shop.added") : tr("pv.shop.add")}</span>
                </button>
              </div>

              <div className="nx-ship">
                <p>{shipMsg}</p>
                <div className="nx-ship-bar"><div className="nx-ship-fill" style={{ width: `${shipPct}%` }} /></div>
                <small>{tr("pv.shop.address")}</small>
              </div>
            </div>
          </div>

          <div className="nx-photo-grid" aria-label={tr("pv.shop.title")}>
            {ZINA_PRODUCTS.map((p) => (
              <button
                key={p.id}
                type="button"
                className="nx-photo-card"
                aria-pressed={p.id === product.id}
                onClick={() => {
                  selectProduct(p.id);
                  viewerRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
                }}
              >
                <span className="nx-photo-media">
                  <Image src={p.photo} alt={tr(p.nameKey)} width={600} height={600} />
                </span>
                <span className="nx-mn">{tr(p.nameKey)}</span>
                <span className="nx-mp">{money(p.price)}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ======================= PLANS ======================= */}
      <section className="nx-sec" id="plans" aria-label={tr("nx.plans.title")}>
        <div className="nx-wrap">
          <div className="nx-sec-head nx-reveal">
            <p className="nx-eyebrow">{tr("nx.plans.eyebrow")}</p>
            <h2>{tr("nx.plans.title")}</h2>
            <p>{tr("nx.plans.sub")}</p>
          </div>
          <div className="nx-plans nx-reveal">
            {PLANS.map((p) => (
              <div key={p.key} className={`nx-plan-row${p.popular ? " popular" : ""}`}>
                <div>
                  <div className="nx-plan-name">
                    {p.popular ? <span className="nx-pop">{tr("prices.popular").toUpperCase()}</span> : null}
                    {p.name}
                  </div>
                  <p className="nx-plan-feats">{p.features.join(" · ")}</p>
                </div>
                <div className="nx-plan-price">{money(p.price)}</div>
                <div className="nx-plan-dep">
                  <b>{money(p.deposit)}</b> {tr("prices.start")}
                </div>
                <a className="nx-btn brass" href="#shop">{tr("nx.plans.choose")}</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ======================= CTA ======================= */}
      <section className="nx-cta" aria-label={tr("nx.cta.title")}>
        <div className="nx-wrap">
          <p className="nx-eyebrow nx-reveal" style={{ color: "var(--nx-brass2)" }}>{tr("nx.studio.eyebrow")}</p>
          <h2 className="nx-reveal">{tr("nx.cta.title")}</h2>
          <p className="nx-reveal">{tr("nx.cta.sub")}</p>
          <a className="nx-btn brass nx-reveal" href="#work">
            {tr("nx.cta.btn")} <span className="nx-arrow" aria-hidden="true">→</span>
          </a>
        </div>
      </section>

      {/* ======================= FOOTER ======================= */}
      <footer className="nx-foot">
        <div className="nx-wrap">
          <div className="nx-foot-cols">
            <div>
              <p className="nx-eyebrow">{tr("nx.studio.eyebrow")}</p>
              <p>{tr("nx.footer.tag")}</p>
            </div>
            <div>
              <p className="nx-eyebrow">{tr("nx.footer.work")}</p>
              <p><a href="#work">{tr("nx.work.title")}</a></p>
              <p><a href="#shop">{tr("nx.shop.title")}</a></p>
            </div>
            <div>
              <p className="nx-eyebrow">{tr("nx.footer.studio")}</p>
              <p><a href="#studio">{tr("nx.studio.title")}</a></p>
              <p><a href="#plans">{tr("nx.plans.title")}</a></p>
            </div>
            <div>
              <p className="nx-eyebrow">{tr("nx.footer.contact")}</p>
              <p>{tr("contact.phone")} — {tr("contact.soon")}</p>
              <p>{tr("contact.email")} — {tr("contact.soon")}</p>
            </div>
          </div>
          <div className="nx-foot-word" aria-hidden="true">ATLAS<i>.</i>STUDIO</div>
          <div className="nx-foot-note">
            <span>© 2026 Atlas Studio — Fès, Morocco</span>
            <span>EN · FR · AR</span>
          </div>
        </div>
      </footer>

      {/* ======================= BASKET DRAWER ======================= */}
      <div className={`nx-scrim${drawerOpen ? " open" : ""}`} onClick={() => setDrawerOpen(false)} />
      <aside className={`nx-drawer${drawerOpen ? " open" : ""}`} aria-label={tr("pv.basket.title")} aria-hidden={!drawerOpen}>
        <div className="nx-drawer-head">
          <h3>{tr("pv.basket.title")}</h3>
          <button type="button" aria-label="Close basket" onClick={() => setDrawerOpen(false)}>✕</button>
        </div>
        <div className="nx-drawer-items">
          {!cart.length && orderState !== "done" ? (
            <p>{tr("pv.basket.empty")}</p>
          ) : null}
          {cart.map((line, idx) => {
            const p = ZINA_PRODUCTS.find((x) => x.id === line.pid) ?? ZINA_PRODUCTS[0];
            return (
              <div key={`${line.pid}-${line.colourHex}`} className="nx-cart-item">
                <span className="nx-dot" style={{ background: `#${line.colourHex.toString(16).padStart(6, "0")}` }} />
                <span style={{ flex: 1 }}>
                  <span className="nx-cn">{tr(p.nameKey)}</span>
                  <br />
                  <span className="nx-cc">{line.colourName} · {money(p.price)}</span>
                  <span className="nx-cq">
                    <button type="button" aria-label="One less" onClick={() => setCart((prev) => prev.map((l, i) => (i === idx ? { ...l, qty: Math.max(1, l.qty - 1) } : l)))}>−</button>
                    <output>{line.qty}</output>
                    <button type="button" aria-label="One more" onClick={() => setCart((prev) => prev.map((l, i) => (i === idx ? { ...l, qty: Math.min(9, l.qty + 1) } : l)))}>+</button>
                  </span>
                </span>
                <span style={{ textAlign: "right" }}>
                  <span className="nx-cp">{money(p.price * line.qty)}</span>
                  <br />
                  <button type="button" className="nx-rm" onClick={() => setCart((prev) => prev.filter((_, i) => i !== idx))}>
                    {tr("pv.basket.remove")}
                  </button>
                </span>
              </div>
            );
          })}
          {orderState === "done" ? (
            <p>{tr("pv.basket.placed")} — {money(orderTotal)}</p>
          ) : null}
        </div>
        <div className="nx-drawer-foot">
          <div className="nx-tot-row"><span>{tr("pv.basket.subtotal")}</span><span>{money(subtotal)}</span></div>
          <div className="nx-tot-row">
            <span>{tr("pv.basket.delivery")}</span>
            <span>{subtotal === 0 ? "—" : free ? tr("pv.basket.free") : tr("pv.basket.onOrder")}</span>
          </div>
          <div className="nx-tot-row grand"><span>{tr("pv.basket.total")}</span><span>{money(subtotal)}</span></div>
          {cart.length > 0 ? (
            <>
              <div className="nx-field">
                <label htmlFor="nx-name">{tr("pv.basket.name")}</label>
                <input id="nx-name" value={buyerName} onChange={(e) => setBuyerName(e.target.value)} />
              </div>
              <div className="nx-field">
                <label htmlFor="nx-phone">{tr("pv.basket.phone")}</label>
                <input id="nx-phone" value={buyerPhone} onChange={(e) => setBuyerPhone(e.target.value)} />
              </div>
              {orderState === "error" ? <p className="nx-error">{tr("pv.basket.error")}</p> : null}
            </>
          ) : null}
          <button
            className={`nx-checkout${orderState === "done" ? " done" : ""}`}
            type="button"
            disabled={orderState === "sending"}
            onClick={placeOrder}
          >
            {orderState === "done" ? tr("pv.basket.placed") : tr("pv.basket.place")}
          </button>
        </div>
      </aside>

      <div className={`nx-toast${toast ? " show" : ""}`} role="status">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
        <span>{toast}</span>
      </div>
    </div>
  );
}
