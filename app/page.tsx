// Atlas Studio home — rebuilt identically to the 3D preview:
// sticky top bar → dark 3D hero → facts strip → Zina 3D shop → tilt
// demo cards → plans → footer → basket drawer + toast.
// The preview's basket is wired here to the REAL order system:
// "Place the order" posts one /api/bookings line per basket item
// (demo zina, server-computed prices, free delivery over 300 MAD),
// never the preview's fake checkout. EN/FR/AR with RTL are kept
// throughout; the global Navbar/Footer stay hidden on this page.
"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { DEMOS, PLANS } from "@/lib/demos";
import { LANGS } from "@/lib/i18n";
import { useLang } from "@/components/LanguageProvider";
import { FREE_OVER, ZINA_GLYPHS, ZINA_PRODUCTS, type ZinaProduct } from "@/lib/zina3d";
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

const TILT_CARDS = [
  { slug: "dar-zellij", cat: "RESTAURANT — DARK LUXURY", name: "Dar Zellij", descKey: "pv.tilt.dar", letter: "D" },
  { slug: "cafe-ambre", cat: "CAFÉ — WARM MODERN", name: "Café Ambre", descKey: "pv.tilt.cafe", letter: "C" },
  { slug: "riad-jasmin", cat: "HOTEL / RIAD — ELEGANT MOROCCAN", name: "Riad Jasmin", descKey: "pv.tilt.riad", letter: "R" },
  { slug: "pulse-club", cat: "GYM / PADEL — HIGH ENERGY", name: "Pulse Club", descKey: "pv.tilt.pulse", letter: "P" },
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
    <div className="pv">
      {/* ======================= TOP BAR ======================= */}
      <header className="topbar">
        <span className="wordmark">
          ATLAS <b>STUDIO</b>
        </span>
        <span className="preview-badge">3D PREVIEW</span>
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
      <section className="hero" aria-label="Atlas Studio 3D hero">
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
            <p className="kicker">{tr("pv.hero.kicker")}</p>
            <h1>{tr("pv.hero.title")}</h1>
            <p>{tr("pv.hero.sub")}</p>
            <div className="hero-ctas">
              <a className="btn btn-gold" href="#shop">{tr("pv.hero.ctaShop")}</a>
              <a className="btn btn-ghost" href="#plans">{tr("pv.hero.ctaPlans")}</a>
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
              <div className="drag-hint">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 12H3m0 0 3-3M3 12l3 3M16 12h5m0 0-3-3m3 3-3 3" /></svg>
                {tr("pv.hero.drag")}
              </div>
            </>
          ) : null}
        </div>
      </section>

      {/* ======================= FACTS ======================= */}
      <div className="facts" aria-label="Atlas Studio facts">
        <div className="fact"><span className="n">11</span><span className="t">{tr("pv.facts.1t")}</span></div>
        <div className="fact"><span className="n">3</span><span className="t">{tr("pv.facts.2t")}</span></div>
        <div className="fact"><span className="n">1,500 MAD</span><span className="t">{tr("pv.facts.3t")}</span></div>
        <div className="fact"><span className="n">360°</span><span className="t">{tr("pv.facts.4t")}</span></div>
      </div>

      {/* ======================= SHOP ======================= */}
      <section className="section" id="shop" aria-label="Zina 3D shop">
        <div className="section-head">
          <span className="demo-tag">{tr("pv.shop.tag")}</span>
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

        <div className="mini-grid" aria-label="All Zina products">
          {ZINA_PRODUCTS.map((p) => (
            <button
              key={p.id}
              type="button"
              className="mini-card"
              aria-pressed={p.id === product.id}
              onClick={() => {
                selectProduct(p.id);
                viewerRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
              }}
            >
              <span className="glyph">{ZINA_GLYPHS[p.glyph]}</span>
              <span className="mn">{tr(p.nameKey)}</span>
              <span className="mp">{money(p.price)}</span>
            </button>
          ))}
        </div>
      </section>

      {/* ======================= OTHER DEMOS ======================= */}
      <section className="section" aria-label="More demos in 3D" style={{ paddingTop: 0 }}>
        <div className="section-head">
          <h2>{tr("pv.tilt.title")}</h2>
          <p>{tr("pv.tilt.sub")}</p>
        </div>
        <div className="tilt-grid">
          {TILT_CARDS.map((d) => {
            const demo = DEMOS.find((x) => x.slug === d.slug);
            return (
              <Link
                key={d.slug}
                href={`/demos/${d.slug}`}
                className="tilt-card"
                data-tilt
                onPointerMove={(e) => {
                  if (!window.matchMedia("(pointer: fine)").matches) return;
                  const card = e.currentTarget;
                  const r = card.getBoundingClientRect();
                  const rx = ((e.clientY - r.top) / r.height - 0.5) * -11;
                  const ry = ((e.clientX - r.left) / r.width - 0.5) * 13;
                  card.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
                }}
                onPointerLeave={(e) => {
                  e.currentTarget.style.transform = "rotateX(0) rotateY(0)";
                }}
              >
                <span className="cat">{d.cat}</span>
                <h3>{d.name}</h3>
                <p>{tr(d.descKey)}</p>
                <span className="go">
                  {tr("pv.tilt.open")}{" "}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </span>
                <span className="big-letter">{d.letter}</span>
                {demo ? <span style={{ display: "none" }}>{demo.tagline}</span> : null}
              </Link>
            );
          })}
        </div>
        <p className="tilt-note">{tr("pv.tilt.note")}</p>
      </section>

      {/* ======================= PLANS ======================= */}
      <section className="section" id="plans" aria-label="Atlas Studio plans" style={{ paddingTop: 0 }}>
        <div className="section-head">
          <h2>{tr("pv.plans.title")}</h2>
          <p>{tr("pv.plans.sub")}</p>
        </div>
        <div className="plan-rows">
          {PLANS.map((p) => (
            <div key={p.key} className="plan-row">
              <h3>
                {p.name} {p.popular ? <span className="pop">{tr("prices.popular").toUpperCase()}</span> : null}
              </h3>
              <span className="pprice">{money(p.price)}</span>
              <span className="feats">{p.features.join(" · ")}</span>
              <span className="pdep">{money(p.deposit)} {tr("prices.start")}</span>
            </div>
          ))}
        </div>
      </section>

      <footer className="pv-footer">
        <span className="fw">ATLAS STUDIO</span>
        <span>{tr("footer.note")}</span>
        <span>{tr("contact.phone")} — {tr("contact.soon")}</span>
        <span>{tr("contact.email")} — {tr("contact.soon")}</span>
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
