"use client";

import { useState, type FormEvent } from "react";
import { PLANS, type PlanKey } from "@/lib/demos";
import { useLang } from "@/components/LanguageProvider";

export default function WebsiteOrderForm({ plan, onPlanChange }: { plan: PlanKey; onPlanChange: (plan: PlanKey) => void }) {
  const { tr } = useLang();
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    try {
      const response = await fetch("/api/orders", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: data.get("name"), contact: data.get("contact"), businessType: data.get("businessType"), plan, message: data.get("message") }) });
      if (!response.ok) throw new Error("Order failed");
      form.reset();
      setStatus("done");
    } catch { setStatus("error"); }
  }
  return <section className="section studio-order" id="order" aria-labelledby="order-title">
    <div className="section-head"><p className="studio-eyebrow">ATLAS STUDIO / FÈS</p><h2 id="order-title">{tr("order.title")}</h2><p>{tr("order.sub")}</p></div>
    <form onSubmit={submit} className="studio-order-form">
      <label>{tr("order.name")}<input name="name" required minLength={2} maxLength={100} autoComplete="name" /></label>
      <label>{tr("order.contact")}<input name="contact" required minLength={5} maxLength={120} /></label>
      <label>{tr("order.type")}<input name="businessType" required minLength={2} maxLength={80} /></label>
      <label>{tr("order.plan")}<select name="plan" value={plan} onChange={(e) => onPlanChange(e.target.value as PlanKey)}>{PLANS.map(p => <option key={p.key} value={p.key}>{p.name} — {p.price.toLocaleString()} MAD</option>)}</select></label>
      <label className="order-message">{tr("order.message")}<textarea name="message" maxLength={2000} rows={4} /></label>
      <button className="btn btn-gold" disabled={status === "sending"} type="submit">{tr("order.submit")} ↗</button>
      <p role="status" aria-live="polite">{status === "done" ? tr("order.sent") : status === "error" ? tr("order.error") : ""}</p>
    </form>
  </section>;
}
