// Atlas Studio home — FLAGSHIP:
// minimalist, clean, organised, premium. One dark 3D hero (Atlas mark,
// drag to turn, Gold/Ivory/Midnight finishes) → facts → how it works →
// the Zina flagship shop in 3D with real product photos → all 11 demos
// as photo-led flagship cards → plans → footer → basket drawer + toast.
// The basket is wired to the REAL order system: "Place the order" posts
// one /api/bookings line per basket item (demo zina, server-computed
// prices, free delivery over 300 MAD). EN/FR/AR with RTL are kept
// throughout; the global Navbar/Footer stay hidden on this page.
"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import Image from "next/image";
import { DEMOS, PLANS, type Demo } from "@/lib/demos";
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

/** Lowest real price in a demo, from its own menu/rooms/listings data.
    Nothing invented: every demo has priced items in lib/demos.ts. */
function priceFrom(demo: Demo): number | null {
  const prices = (demo.sections ?? [])
    .flatMap((s) => s.items)
    .map((it) => it.price)
    .filter((p) => p > 0);
  return prices.length ? Math.min(...prices) : null;
}

const HOW_STEPS = [
  { t: "how.1t", d: "how.1d" },
  { t: "how.2t", d: "how.2d" },
  { t: "how.3t", d: "how.3d" },
  { t: "how.4t", d: "how.4d" },
] as const;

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

  /* Award-level motion: reveal sections as they enter the viewport.
     Respects prefers-reduced-motion via CSS. */
  useEffect(() => {
    const els = Array.from(document.querySelectorAll(".aw-reveal"));
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("in")),
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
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
    <div className="pv aw">
      {/* ======================= TOP BAR ======================= */}
      <header className="topbar">
        <span className="wordmark">
          ATLAS <b>STUDIO</b>
        </span>
        <span className="preview-badge">{tr("fs.hero.badge")}</span>
        <nav className="aw-nav" aria-label="Atlas Studio">
          <a href="#demos">{tr("nav.demos")}</a>
          <a href="#how">{tr("nav.how")}</a>
          <a href="#plans">{tr("nav.prices")}</a>
        </nav>
        <span className="spacer" />
        <div className="lang-switch" role="group" aria-label="Language">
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
          className="bar-btn"
          type="button"
          aria-pressed={simple}
          aria-label={tr("pv.simple.label")}
          onClick={() => {
            const next = !simple;
            setSimple(next);
            showToast(next ? tr("pv.simple.on") : tr("pv.simple.off"));
          }}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><rect x="3" y="4" width="18" height="14" rx="2" /><path d="M8 21h8M12 18v3" /></svg>
          <span className="bar-label">{tr("pv.simple.label")}</span>
        </button>
        <button className="bar-btn" type="button" aria-label={tr("pv.basket.title")} onClick={() => setDrawerOpen(true)}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 7h15l-1.5 9h-12z" /><path d="M6 7L5 3H2" /><circle cx="9" cy="20" r="1.6" /><circle cx="18" cy="20" r="1.6" /></svg>
          <span className="bar-label">{tr("pv.basket.title")}</span>{" "}
          <span className="cart-count" key={totalQty}>{totalQty}</span>
        </button>
      </header>

      {/* ======================= HERO ======================= */}
      <section className="hero" aria-label="Atlas Studio flagship hero">
        <div className={`hero-stage${useFallback ? " fb" : ""}`}>
          {!useFallback ? (
            <PreviewHero3D finish={finish} autoSpin={heroSpin} />
          ) : null}
          {useFallback ? (
            <div className="fallback show">
              <div className="orb">A</div>
              <p>{tr("pv.hero.fallback")}</p>
            </div>
          ) : null}
          <div className="hero-copy">
            <p className="kicker">{tr("fs.hero.kicker")}</p>
            <h1>
              {tr("aw.hero.l1")} <em>{tr("aw.hero.l2")}</em>
            </h1>
            <p>{tr("fs.hero.sub")}</p>
            <div className="hero-ctas">
              <a className="btn btn-gold" href="#demos">{tr("fs.hero.ctaDemos")}</a>
              <a className="btn btn-ghost" href="#plans">{tr("fs.hero.ctaPlans")}</a>
            </div>
          </div>
          {!useFallback ? (
            <>
              <div className="hero-controls">
                <span className="ctl-label">{tr("pv.hero.finish")}</span>
                <div className="swatch-row" role="group" aria-label={tr("pv.hero.finish")}>
                  {(["gold", "ivory", "midnight"] as const).map((f) => (
                    <button
                      key={f}
                      className="swatch"
                      type="button"
                      aria-pressed={finish === f}
                      aria-label={f}
                      style={{ background: f === "gold" ? "#c9a227" : f === "ivory" ? "#efe9db" : "#23283b" }}
                      onClick={() => setFinish(f)}
                    />
                  ))}
                </div>
                <button
                  className="mini-btn"
                  type="button"
                  aria-pressed={heroSpin}
                  onClick={() => setHeroSpin((s) => !s)}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M21 12a9 9 0 1 1-2.6-6.4" /><path d="M21 3v6h-6" /></svg>
                  {heroSpin ? tr("pv.hero.spinOn") : tr("pv.hero.spinOff")}
                </button>
              </div>
              <a className="aw-scroll" href="#manifesto">
                {tr("aw.hero.scroll")} <span aria-hidden="true">↓</span>
              </a>
              <div className="drag-hint">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 12H3m0 0 3-3M3 12l3 3M16 12h5m0 0-3-3m3 3-3 3" /></svg>
                {tr("pv.hero.drag")}
              </div>
            </>
          ) : null}
        </div>
      </section>

      {/* Marquee — the eleven trades, one line, endless. */}
      <div className="aw-marquee" aria-hidden="true">
        <div className="aw-marquee-track">
          <span>{tr("aw.marquee")} </span>
          <span>{tr("aw.marquee")} </span>
        </div>
      </div>

      {/* Manifesto — one statement, editorial scale. */}
      <section className="aw-manifesto" id="manifesto" aria-label={tr("aw.manifesto.eyebrow")}>
        <p className="aw-eyebrow aw-reveal">{tr("aw.manifesto.eyebrow")}</p>
        <h2 className="aw-reveal">
          {tr("aw.manifesto.l1")} <em>{tr("aw.manifesto.l2")}</em> {tr("aw.manifesto.l3")}
        </h2>
      </section>

      {/* ======================= FACTS ======================= */}
      <div className="facts aw-reveal" aria-label="Atlas Studio facts">
        <div className="fact"><span className="n">11</span><span className="t">{tr("pv.facts.1t")}</span></div>
        <div className="fact"><span className="n">3</span><span className="t">{tr("pv.facts.2t")}</span></div>
        <div className="fact"><span className="n">1,500 MAD</span><span className="t">{tr("pv.facts.3t")}</span></div>
        <div className="fact"><span className="n">360°</span><span className="t">{tr("pv.facts.4t")}</span></div>
      </div>

      {/* ======================= HOW IT WORKS ======================= */}
      <section className="section fs-how" id="how" aria-label={tr("fs.how.title")}>
        <div className="section-head aw-reveal">
          <p className="aw-eyebrow">{tr("aw.how.eyebrow")}</p>
          <h2>{tr("fs.how.title")}</h2>
        </div>
        <ol className="fs-steps">
          {HOW_STEPS.map((s, i) => (
            <li key={s.t} className="aw-reveal">
              <span className="fs-step-n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <h3>{tr(s.t).replace(/^\d — /, "")}</h3>
              <p>{tr(s.d)}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ======================= SHOP ======================= */}
      <section className="section" id="shop" aria-label="Zina 3D shop">
        <div className="section-head aw-reveal">
          <p className="aw-eyebrow">{tr("aw.shop.eyebrow")}</p>
          <h2>{tr("pv.shop.title")}</h2>
          <p>{tr("pv.shop.sub")}</p>
        </div>

        <div className="shop-grid">
          <div className="viewer-card" ref={viewerRef}>
            {!useFallback ? <ZinaShop3D productId={product.id} colourHex={colour.hex} /> : null}
            {useFallback ? (
              <div className="fallback show">
                <div className="orb" style={{ background: colour.css }}>
                  {tr(product.nameKey).charAt(0)}
                </div>
                <div className="fname">{tr(product.nameKey)}</div>
                <p>{tr("pv.shop.simpleNote")}</p>
              </div>
            ) : null}
            {!useFallback ? (
              <span className="viewer-hint">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 12H3m0 0 3-3M3 12l3 3M16 12h5m0 0-3-3m3 3-3 3" /></svg>
                {tr("pv.shop.drag")}
              </span>
            ) : null}
            <div className="viewer-price">
              <span className="pname">{tr(product.nameKey)} — {tr(colour.nameKey)}</span>
              <span className="pprice">{money(product.price)}</span>
            </div>
          </div>

          <div className="panel">
            <p className="field-label">{tr("pv.shop.choose")}</p>
            <div className="product-chips" role="group" aria-label={tr("pv.shop.choose")}>
              {ZINA_PRODUCTS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  className="chip"
                  aria-pressed={p.id === product.id}
                  onClick={() => selectProduct(p.id)}
                >
                  {tr(p.nameKey)}
                </button>
              ))}
            </div>

            <h3>{tr(product.nameKey)}</h3>
            <p className="pdesc">{tr(product.descKey)}</p>
            <div className="price-line">
              <span className="price-big">{money(product.price)}</span>
              <span className="price-note">{tr("pv.shop.cash")}</span>
            </div>

            <p className="field-label">{tr("pv.shop.colour")}</p>
            <div className="colour-row" role="group" aria-label={tr("pv.shop.colour")}>
              {product.colours.map((c, i) => (
                <button
                  key={c.key}
                  type="button"
                  className="swatch"
                  style={{
                    background: c.css,
                    borderColor: i === colourIdx ? "var(--gold)" : "var(--line)",
                    boxShadow: i === colourIdx ? "0 0 0 3px rgba(169,126,31,.4)" : undefined,
                  }}
                  aria-pressed={i === colourIdx}
                  aria-label={tr(c.nameKey)}
                  onClick={() => selectColour(i)}
                />
              ))}
            </div>
            <p className="colour-name">
              {tr("pv.shop.selected")} <span>{tr(colour.nameKey)}</span>
            </p>

            <div className="buy-row">
              <div className="qty" aria-label={tr("demo.qty")}>
                <button type="button" aria-label="One less" onClick={() => setQty((q) => Math.max(1, q - 1))}>−</button>
                <output>{qty}</output>
                <button type="button" aria-label="One more" onClick={() => setQty((q) => Math.min(9, q + 1))}>+</button>
              </div>
              <button className={`add-btn${added ? " added" : ""}`} type="button" onClick={addToBasket}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 7h15l-1.5 9h-12z" /><path d="M6 7L5 3H2" /><circle cx="9" cy="20" r="1.6" /><circle cx="18" cy="20" r="1.6" /></svg>
                <span>{added ? tr("pv.shop.added") : tr("pv.shop.add")}</span>
              </button>
            </div>

            <div className="ship">
              <p>{shipMsg}</p>
              <div className="ship-bar"><div className="ship-fill" style={{ width: `${shipPct}%` }} /></div>
              <small>{tr("pv.shop.address")}</small>
            </div>
          </div>
        </div>

        {/* Real photos of every Zina product — no icons, no generic shop
            photo. Each card opens that product in the 3D viewer above. */}
        <div className="fs-photo-grid" aria-label={tr("fs.shop.realPhotos")}>
          {ZINA_PRODUCTS.map((p) => (
            <button
              key={p.id}
              type="button"
              className="fs-photo-card"
              aria-pressed={p.id === product.id}
              onClick={() => {
                selectProduct(p.id);
                viewerRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
              }}
            >
              <span className="fs-photo-media">
                <Image src={p.photo} alt={tr(p.nameKey)} width={600} height={600} />
              </span>
              <span className="mn">{tr(p.nameKey)}</span>
              <span className="mp">{money(p.price)}</span>
            </button>
          ))}
        </div>
      </section>

      {/* ======================= ALL 11 DEMOS ======================= */}
      <section className="section" id="demos" aria-label={tr("fs.demos.title")} style={{ paddingTop: 0 }}>
        <div className="section-head aw-reveal">
          <p className="aw-eyebrow">{tr("aw.work.eyebrow")}</p>
          <h2>{tr("fs.demos.title")}</h2>
          <p>{tr("fs.demos.sub")}</p>
        </div>
        <div className="fs-demo-grid">
          {DEMOS.map((d, di) => {
            const from = priceFrom(d);
            return (
              <Link
                key={d.slug}
                href={`/demos/${d.slug}`}
                className="fs-demo-card aw-reveal"
                data-tilt
                onPointerMove={(e) => {
                  if (!window.matchMedia("(pointer: fine)").matches) return;
                  const card = e.currentTarget;
                  const r = card.getBoundingClientRect();
                  const rx = ((e.clientY - r.top) / r.height - 0.5) * -6;
                  const ry = ((e.clientX - r.left) / r.width - 0.5) * 8;
                  card.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
                }}
                onPointerLeave={(e) => {
                  e.currentTarget.style.transform = "rotateX(0) rotateY(0)";
                }}
              >
                <span className="fs-demo-media">
                  <Image src={d.image} alt={`${d.name} — ${d.category}`} width={800} height={520} />
                </span>
                <span className="fs-demo-body">
                  <span className="fs-demo-idx" aria-hidden="true">{String(di + 1).padStart(2, "0")}</span>
                  <span className="fs-demo-cat">{d.category}</span>
                  <span className="fs-demo-name">{d.name}</span>
                  <span className="fs-demo-tag">{d.tagline}</span>
                  <span className="fs-demo-foot">
                    {from !== null ? (
                      <span className="fs-demo-price">
                        {tr("fs.demos.from")} <b>{money(from)}</b>
                      </span>
                    ) : (
                      <span />
                    )}
                    <span className="fs-demo-open">
                      {tr("fs.demos.open")} →
                    </span>
                  </span>
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ======================= PLANS ======================= */}
      <section className="section" id="plans" aria-label={tr("fs.plans.title")} style={{ paddingTop: 0 }}>
        <div className="section-head aw-reveal">
          <p className="aw-eyebrow">{tr("aw.plans.eyebrow")}</p>
          <h2>{tr("fs.plans.title")}</h2>
          <p>{tr("fs.plans.sub")}</p>
        </div>
        <div className="fs-plan-grid">
          {PLANS.map((p) => (
            <article key={p.key} className={`fs-plan${p.popular ? " popular" : ""}`}>
              <h3>{p.popular ? <span className="pop">{tr("prices.popular").toUpperCase()}</span> : null}{p.name}</h3>
              <p className="fs-plan-price">{money(p.price)}</p>
              <p className="fs-plan-dep">{money(p.deposit)} {tr("prices.start")}</p>
              <ul>
                {p.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <a className="btn btn-gold" href="#shop">{tr("fs.plans.choose")}</a>
            </article>
          ))}
        </div>
      </section>

      <section className="aw-cta" aria-label={tr("aw.cta.title")}>
        <p className="aw-eyebrow aw-reveal">{tr("aw.manifesto.eyebrow")}</p>
        <h2 className="aw-reveal">{tr("aw.cta.title")}</h2>
        <p className="aw-reveal">{tr("aw.cta.sub")}</p>
        <a className="btn btn-gold aw-reveal" href="#demos">{tr("aw.cta.btn")} →</a>
      </section>

      <footer className="pv-footer aw-footer">
        <div className="aw-foot-word" aria-hidden="true">ATLAS STUDIO</div>
        <div className="aw-foot-cols">
          <div>
            <p className="aw-eyebrow">{tr("aw.manifesto.eyebrow")}</p>
            <p>{tr("aw.footer.tag")}</p>
          </div>
          <div>
            <p className="aw-eyebrow">{tr("nav.demos")}</p>
            <p><a href="#demos">{tr("fs.demos.title")}</a></p>
            <p><a href="#shop">{tr("pv.shop.title")}</a></p>
          </div>
          <div>
            <p className="aw-eyebrow">{tr("nav.prices")}</p>
            <p><a href="#plans">{tr("fs.plans.title")}</a></p>
            <p>{tr("contact.phone")} — {tr("contact.soon")}</p>
            <p>{tr("contact.email")} — {tr("contact.soon")}</p>
          </div>
        </div>
        <p className="aw-foot-note">{tr("footer.note")}</p>
      </footer>

      {/* ======================= BASKET DRAWER ======================= */}
      <div className={`scrim${drawerOpen ? " open" : ""}`} onClick={() => setDrawerOpen(false)} />
      <aside className={`drawer${drawerOpen ? " open" : ""}`} aria-label={tr("pv.basket.title")} aria-hidden={!drawerOpen}>
        <div className="drawer-head">
          <h3>{tr("pv.basket.title")}</h3>
          <button className="icon-btn" type="button" aria-label="Close basket" onClick={() => setDrawerOpen(false)}>✕</button>
        </div>
        <div className="drawer-items">
          {!cart.length && orderState !== "done" ? (
            <p className="cart-empty">{tr("pv.basket.empty")}</p>
          ) : null}
          {cart.map((line, idx) => {
            const p = ZINA_PRODUCTS.find((x) => x.id === line.pid) ?? ZINA_PRODUCTS[0];
            return (
              <div key={`${line.pid}-${line.colourHex}`} className="cart-item">
                <span className="dot" style={{ background: `#${line.colourHex.toString(16).padStart(6, "0")}` }} />
                <span>
                  <span className="cn">{tr(p.nameKey)}</span>
                  <br />
                  <span className="cc">{line.colourName} · {money(p.price)}</span>
                  <span className="cq">
                    <button type="button" aria-label="One less" onClick={() => setCart((prev) => prev.map((l, i) => (i === idx ? { ...l, qty: Math.max(1, l.qty - 1) } : l)))}>−</button>
                    <output>{line.qty}</output>
                    <button type="button" aria-label="One more" onClick={() => setCart((prev) => prev.map((l, i) => (i === idx ? { ...l, qty: Math.min(9, l.qty + 1) } : l)))}>+</button>
                  </span>
                </span>
                <span style={{ textAlign: "right" }}>
                  <span className="cp">{money(p.price * line.qty)}</span>
                  <br />
                  <button type="button" className="rm" onClick={() => setCart((prev) => prev.filter((_, i) => i !== idx))}>
                    {tr("pv.basket.remove")}
                  </button>
                </span>
              </div>
            );
          })}
          {orderState === "done" ? (
            <p className="cart-empty">{tr("pv.basket.placed")} — {money(orderTotal)}</p>
          ) : null}
        </div>
        <div className="drawer-foot">
          <div className="tot-row"><span>{tr("pv.basket.subtotal")}</span><span>{money(subtotal)}</span></div>
          <div className="tot-row">
            <span>{tr("pv.basket.delivery")}</span>
            <span>{subtotal === 0 ? "—" : free ? <span className="free">{tr("pv.basket.free")}</span> : tr("pv.basket.onOrder")}</span>
          </div>
          <div className="tot-row grand"><span>{tr("pv.basket.total")}</span><span>{money(subtotal)}</span></div>
          {cart.length > 0 ? (
            <>
              <div className="field" style={{ marginTop: 12 }}>
                <label htmlFor="pv-name">{tr("pv.basket.name")}</label>
                <input id="pv-name" value={buyerName} onChange={(e) => setBuyerName(e.target.value)} />
              </div>
              <div className="field" style={{ marginTop: 8 }}>
                <label htmlFor="pv-phone">{tr("pv.basket.phone")}</label>
                <input id="pv-phone" value={buyerPhone} onChange={(e) => setBuyerPhone(e.target.value)} />
              </div>
              {orderState === "error" ? <p className="error">{tr("pv.basket.error")}</p> : null}
            </>
          ) : null}
          <button
            className={`checkout-btn${orderState === "done" ? " done" : ""}`}
            type="button"
            disabled={orderState === "sending"}
            onClick={placeOrder}
          >
            {orderState === "done" ? tr("pv.basket.placed") : tr("pv.basket.place")}
          </button>
        </div>
      </aside>

      <div className={`toast${toast ? " show" : ""}`} role="status">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
        <span>{toast}</span>
      </div>
    </div>
  );
}
