"use client";

import { useState } from "react";
import { useLang } from "@/components/LanguageProvider";
import { PLANS, tr, type Lang } from "./data";
import { CONTACT_CONFIG, whatsappHref } from "./contactConfig";

/** Pricing + contact banner + order form, in one component so the chosen
 *  plan flows straight into the form. Prices are server-computed by
 *  /api/orders; the client never decides the price. */
export default function ContactSection() {
  const { lang } = useLang();
  const l = (lang === "ar" || lang === "fr" ? lang : "en") as Lang;
  const [plan, setPlan] = useState("business");
  const [form, setForm] = useState({ name: "", contact: "", businessType: "", message: "" });
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState<null | { id: string; planKey: string; price: number; deposit: number }>(null);
  const [formErr, setFormErr] = useState("");

  const choosePlan = (key: string) => {
    setPlan(key);
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const submitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setFormErr("");
    setResult(null);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, plan }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "failed");
      setResult({ id: data.id, planKey: data.plan, price: data.price, deposit: data.deposit });
    } catch {
      setFormErr(tr(l, "contact.err"));
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <section className="dk-sec" id="pricing">
        <div className="dk-sec-head reveal">
          <p className="dk-eyebrow">{tr(l, "price.eyebrow")}</p>
          <h2>{tr(l, "price.title")}</h2>
          <p className="dk-sec-sub">{tr(l, "price.sub")}</p>
        </div>
        <div className="dk-plans reveal">
          {PLANS.map((p) => (
            <article key={p.key} className={`dk-plan ${p.popular ? "pop" : ""}`}>
              {p.popular && <span className="dk-pop">{tr(l, "price.popular")}</span>}
              <h3>{tr(l, p.name)}</h3>
              <p className="dk-price">
                {/* bdi isolates "1,500 MAD" as one LTR run inside the RTL card: amount
                    always before MAD, while the line stays right-aligned like the rest
                    of the Arabic card. No-op in EN/FR (LTR content in LTR context). */}
                <bdi dir="ltr">{p.price} <span>MAD</span></bdi>
              </p>
              <ul>
                {p.features.map((f) => (
                  <li key={f}>{tr(l, f)}</li>
                ))}
              </ul>
              <button type="button" className="dk-btn dk-btn-gold dk-plan-btn" onClick={() => choosePlan(p.key)}>
                {tr(l, "price.choose")}
              </button>
            </article>
          ))}
        </div>
      </section>

      <section className="dk-contact" id="contact">
        <div className="dk-banner reveal">
          <div className="dk-banner-arc" aria-hidden="true" />
          <div className="dk-banner-arc2" aria-hidden="true" />
          <div className="dk-banner-glow" aria-hidden="true" />
          <div>
            <h2>{tr(l, "banner.title")}</h2>
            <p>{tr(l, "banner.sub")}</p>
          </div>
          <button
            type="button"
            className="dk-btn dk-btn-gold"
            onClick={() => document.getElementById("order-form")?.scrollIntoView({ behavior: "smooth" })}
          >
            {tr(l, "banner.cta")} {l === "ar" ? "←" : "→"}
          </button>
        </div>
        <div className="dk-form-wrap reveal" id="order-form">
          <div className="dk-form-head">
            <p className="dk-eyebrow">{tr(l, "contact.eyebrow")}</p>
            <h2>{tr(l, "contact.title")}</h2>
            <p className="dk-sec-sub">{tr(l, "contact.sub")}</p>
          </div>
          {result ? (
            <div className="dk-ok" role="status">
              <strong>{tr(l, "contact.ok")}</strong>
              <p>{tr(l, "contact.okDetail")}</p>
              <p className="dk-ok-detail">
                {tr(l, PLANS.find((p) => p.key === result.planKey)?.name ?? "price.business")} — {result.price.toLocaleString()} MAD · {tr(l, "price.sub")} · Ref {result.id}
              </p>
            </div>
          ) : (
            <form className="dk-form" onSubmit={submitOrder}>
              <label>
                {tr(l, "contact.name")}
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder={tr(l, "contact.namePh")}
                  name="name"
                  autoComplete="name"
                />
              </label>
              <label>
                {tr(l, "contact.contact")}
                <input
                  required
                  dir="ltr"
                  value={form.contact}
                  onChange={(e) => setForm({ ...form, contact: e.target.value })}
                  placeholder="+212 6… / name@email.com"
                  name="contact"
                  autoComplete="email"
                />
              </label>
              <label>
                {tr(l, "contact.business")}
                <input
                  required
                  value={form.businessType}
                  onChange={(e) => setForm({ ...form, businessType: e.target.value })}
                  placeholder={tr(l, "contact.businessPh")}
                  name="businessType"
                  autoComplete="organization"
                />
              </label>
              <label>
                {tr(l, "contact.plan")}
                <select name="plan" value={plan} onChange={(e) => setPlan(e.target.value)}>
                  {PLANS.map((p) => (
                    <option key={p.key} value={p.key}>
                      {tr(l, p.name)} — {p.price} MAD
                    </option>
                  ))}
                </select>
              </label>
              <label className="dk-full">
                {tr(l, "contact.message")}
                <textarea name="message" rows={3} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
              </label>
              {formErr && (
                <p className="dk-err" role="alert">
                  {formErr}
                </p>
              )}
              <p className="dk-form-note dk-full">{tr(l, "contact.privacy")}</p>
              <button type="submit" className="dk-btn dk-btn-gold dk-full" disabled={sending}>
                {sending ? tr(l, "contact.sending") : tr(l, "contact.send")}
              </button>
            </form>
          )}
          {(CONTACT_CONFIG.whatsappNumber || CONTACT_CONFIG.email) && (
            <div className="dk-direct-contact">
              {CONTACT_CONFIG.whatsappNumber && (
                <a className="dk-btn dk-btn-ghost" href={whatsappHref("Hello Atlas Studio, I would like a website.")} target="_blank" rel="noreferrer">
                  WhatsApp
                </a>
              )}
              {CONTACT_CONFIG.email && (
                <a className="dk-btn dk-btn-ghost" href={`mailto:${CONTACT_CONFIG.email}`}>
                  {CONTACT_CONFIG.email}
                </a>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
