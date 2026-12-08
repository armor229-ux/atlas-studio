"use client";

import { useEffect, useState, type CSSProperties, type FormEvent } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import Image from "next/image";
import { DEMOS, PLANS } from "@/lib/demos";
import { getTheme } from "@/lib/themes";
import { useLang } from "@/components/LanguageProvider";

/** 3D hero loads only in the browser, never on the server. */
const AtlasHero3D = dynamic(() => import("@/components/three/AtlasHero3D"), { ssr: false });

export default function HomePage() {
  const { tr } = useLang();
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [businessType, setBusinessType] = useState("Restaurant");
  const [plan, setPlan] = useState("business");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState<{ price: number; deposit: number; planName: string } | null>(null);
  const [error, setError] = useState("");
  const [finish, setFinish] = useState("gold");
  const [simple, setSimple] = useState(false);

  /* 3D tilt on demo cards — desktop pointer only; touch screens keep the
     plain grid, fully usable with no hover. */
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const cards = Array.from(document.querySelectorAll<HTMLElement>(".demo-card"));
    const cleanups = cards.map((card) => {
      const move = (e: MouseEvent) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(900px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg) translateY(-4px)`;
      };
      const leave = () => { card.style.transform = ""; };
      card.addEventListener("mousemove", move);
      card.addEventListener("mouseleave", leave);
      return () => { card.removeEventListener("mousemove", move); card.removeEventListener("mouseleave", leave); };
    });
    return () => cleanups.forEach((fn) => fn());
  }, []);

  async function submitOrder(e: FormEvent) {
    e.preventDefault();
    setError("");
    const res = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, contact, businessType, plan, message }),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error ?? tr("order.error"));
      return;
    }
    setSent({ price: data.price, deposit: data.deposit, planName: data.planName });
  }

  const selectedPlan = PLANS.find((p) => p.key === plan);

  return (
    <>
      <section className="hero hero-3d">
        <div className="wrap hero-3d-inner">
          <div>
            <p className="label">{tr("hero.kicker")}</p>
            <h1>
              Websites with <span className="accent">presence.</span>
            </h1>
            <p className="lede">{tr("hero.sub")}</p>
            <div className="hero-actions">
              <a className="btn" href="#demos">{tr("hero.cta1")}</a>
              <a className="btn ghost" href="#order">{tr("hero.cta2")}</a>
            </div>
            <p className="mono">{tr("hero.count")}</p>
            <p className="mono">{tr("demo.3d.drag")}</p>
            <div className="finish-row" role="group" aria-label={tr("demo.3d.finish")}>
              <span>{tr("demo.3d.finish")}:</span>
              {(["gold", "ivory", "midnight"] as const).map((f) => (
                <button
                  key={f}
                  type="button"
                  className={finish === f ? "active" : ""}
                  onClick={() => setFinish(f)}
                >
                  {f === "gold" ? "Gold" : f === "ivory" ? "Ivory" : "Midnight"}
                </button>
              ))}
              <button type="button" className={simple ? "active" : ""} onClick={() => setSimple((s) => !s)}>
                {tr("demo.3d.simple")}
              </button>
            </div>
          </div>
          {simple ? null : <AtlasHero3D finish={finish} />}
        </div>
      </section>

      <section id="demos">
        <div className="wrap">
          <p className="label">01 — {tr("catalog.title")}</p>
          <h2>{tr("catalog.title")}</h2>
          <p>{tr("catalog.sub")}</p>
          <div className="demo-grid">
            {DEMOS.map((d, i) => (
              <Link
                key={d.slug}
                href={`/demos/${d.slug}`}
                className="demo-card"
                style={{ "--card-accent": getTheme(d.slug).accent } as CSSProperties}
              >
                <div className="thumb">
                  <Image src={d.image} alt={`${d.name} — ${d.category}`} width={800} height={600} />
                </div>
                <div className="thumb-accent" aria-hidden="true" />
                <p className="mono" style={{ marginTop: 12 }}>
                  {String(i + 1).padStart(2, "0")} — {d.category} · {d.style}
                </p>
                <h3>
                  {d.name} <span className="arrow">→</span>
                </h3>
                <p>{d.tagline}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <p className="label">02 — {tr("services.title")}</p>
          <h2>{tr("services.title")}</h2>
          <div className="cols-4">
            {([1, 2, 3, 4] as const).map((n) => (
              <div key={n}>
                <h3>{tr(`services.${n}t`)}</h3>
                <p>{tr(`services.${n}d`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="prices">
        <div className="wrap">
          <p className="label">03 — {tr("prices.title")}</p>
          <h2>{tr("prices.title")}</h2>
          <p>{tr("prices.sub")}</p>
          <div className="price-ledger">
            {PLANS.map((p, i) => (
              <div key={p.key} className={`price-row${p.popular ? " popular" : ""}`}>
                <span className="mono">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <span className="pname">{p.name}</span>{" "}
                  {p.popular ? <span className="badge">{tr("prices.popular")}</span> : null}
                  <div className="pfeatures">{p.features.join(" · ")}</div>
                </div>
                <span className="pprice">{p.price.toLocaleString()} MAD</span>
                <span className="mono">
                  {p.deposit.toLocaleString()} MAD {tr("prices.start")}
                </span>
              </div>
            ))}
          </div>
          <p className="price-note">50% to start, 50% on delivery.</p>
        </div>
      </section>

      <section id="how">
        <div className="wrap">
          <p className="label">04 — {tr("how.title")}</p>
          <h2>{tr("how.title")}</h2>
          <div className="cols-4">
            {([1, 2, 3, 4] as const).map((n) => (
              <div key={n}>
                <h3>{tr(`how.${n}t`)}</h3>
                <p>{tr(`how.${n}d`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="order">
        <div className="wrap">
          <p className="label">05 — {tr("order.title")}</p>
          <h2>{tr("order.title")}</h2>
          <p>{tr("order.sub")}</p>
          {sent ? (
            <div className="confirm">
              <h3>{tr("order.sent")}</h3>
              <p>
                {sent.planName} — {sent.price.toLocaleString()} MAD · {sent.deposit.toLocaleString()} MAD{" "}
                {tr("prices.start")}
              </p>
            </div>
          ) : (
            <form className="form" onSubmit={submitOrder}>
              <div className="form-row">
                <div className="field">
                  <label htmlFor="o-name">{tr("order.name")}</label>
                  <input id="o-name" required value={name} onChange={(e) => setName(e.target.value)} />
                </div>
                <div className="field">
                  <label htmlFor="o-contact">{tr("order.contact")}</label>
                  <input id="o-contact" required value={contact} onChange={(e) => setContact(e.target.value)} />
                </div>
              </div>
              <div className="form-row">
                <div className="field">
                  <label htmlFor="o-type">{tr("order.type")}</label>
                  <select id="o-type" value={businessType} onChange={(e) => setBusinessType(e.target.value)}>
                    {["Restaurant", "Shop", "Café", "Hotel / Riad", "Juice Bar & Pâtisserie", "Snack / Fast Food", "Salon / Barbershop", "Real Estate", "Clinic / Dentist", "Gym / Padel", "Travel Agency", "Other"].map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="o-plan">{tr("order.plan")}</label>
                  <select id="o-plan" value={plan} onChange={(e) => setPlan(e.target.value)}>
                    {PLANS.map((p) => (
                      <option key={p.key} value={p.key}>
                        {p.name} — {p.price.toLocaleString()} MAD
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="field">
                <label htmlFor="o-msg">{tr("order.message")}</label>
                <textarea id="o-msg" rows={4} value={message} onChange={(e) => setMessage(e.target.value)} />
              </div>
              {selectedPlan ? (
                <p className="mono">
                  {selectedPlan.name}: {selectedPlan.price.toLocaleString()} MAD ·{" "}
                  {selectedPlan.deposit.toLocaleString()} MAD {tr("prices.start")}
                </p>
              ) : null}
              <button className="btn" type="submit">{tr("order.submit")}</button>
              {error ? <p className="error">{error}</p> : null}
            </form>
          )}
        </div>
      </section>

      <section id="contact">
        <div className="wrap">
          <p className="label">06 — {tr("contact.title")}</p>
          <h2>{tr("contact.title")}</h2>
          <p>
            {tr("contact.phone")} — {tr("contact.soon")}
          </p>
          <p>
            {tr("contact.email")} — {tr("contact.soon")}
          </p>
        </div>
      </section>
    </>
  );
}
