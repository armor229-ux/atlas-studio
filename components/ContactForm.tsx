"use client";

import { useEffect, useState } from "react";
import styles from "./ContactForm.module.css";
import SectionHead from "./SectionHead";
import Headline from "./Headline";
import Reveal from "./Reveal";
import { useLocale } from "@/lib/i18n";

/**
 * Contact form — content and client behaviour verified from the original
 * Atlas site: eyebrow "Start a project", heading "{t.contactTitle}",
 * sub-copy, exact fields/placeholders/autoComplete attributes, plan select
 * (Starter/Business default/Premium), privacy note, "Send my request" with
 * disabled "Sending…" state, POST /api/orders, role=alert errors, role=status
 * success with the reference line. Listens for the audited "atlas-plan"
 * CustomEvent to pre-select a plan (no pricing buttons dispatch it in this
 * clone — reported; nothing dispatches it as built).
 */
const PLANS = [
  { key: "starter", name: "Starter", price: "1,500" },
  { key: "business", name: "Business", price: "2,900" },
  { key: "premium", name: "Premium", price: "4,900" },
];

type Done = {
  id: string;
  planKey: string;
  price: number;
  deposit: number;
};

export default function ContactForm() {
  const { t, locale } = useLocale();
  const [plan, setPlan] = useState("business");
  const [form, setForm] = useState({
    name: "",
    contact: "",
    businessType: "",
    message: "",
  });
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState<Done | null>(null);
  const [error, setError] = useState("");
  const [honeypot, setHoneypot] = useState("");

  /* audited plan pre-selection event */
  useEffect(() => {
    const onPlan = (e: Event) => setPlan((e as CustomEvent<string>).detail);
    window.addEventListener("atlas-plan", onPlan);
    return () => window.removeEventListener("atlas-plan", onPlan);
  }, []);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    setError("");
    setDone(null);
    let serverError: string | undefined;
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, plan, locale, website: honeypot }),
      });
      let data: {
        id?: string;
        plan?: string;
        price?: number;
        deposit?: number;
        error?: string;
      } | null = null;
      try {
        data = await res.json();
      } catch {
        /* non-JSON response */
      }
      if (
        !res.ok ||
        !data?.id ||
        typeof data?.price !== "number" ||
        typeof data?.deposit !== "number"
      ) {
        serverError =
          typeof data?.error === "string" ? data.error : undefined;
        throw new Error("failed");
      }
      setDone({
        id: data.id,
        planKey: data.plan ?? "business",
        price: data.price,
        deposit: data.deposit,
      });
    } catch {
      setError(serverError || t.formError);
    } finally {
      setSending(false);
    }
  };

  const set =
    (key: keyof typeof form) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >
    ) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  const planName = (key: string) =>
    PLANS.find((p) => p.key === key)?.name ?? "Business";

  return (
    <section className={styles.contact} id="contact">
      <div className={styles.inner}>
        <div className={styles.head}>
          <SectionHead label={t.contactLabel} color="#9b8fee">
            <Headline level="h2">
              <span className="line">
                <span className="lineInner">{t.contactTitle}</span>
              </span>
            </Headline>
          </SectionHead>
          <p className={`typo p ${styles.sub}`}>
{t.contactSub}
          </p>
        </div>

        <Reveal rise duration={0.7} className={styles.cardReveal}>
          <div className={styles.card}>
            {done ? (
              <div className={styles.ok} role="status">
                <strong className="typo h5">{t.okTitle}</strong>
                <p className="typo p">
                  {t.okText}
                </p>
                <p className={`typo pSmall ${styles.okDetail}`}>
{t.okDetail(planName(done.planKey), done.price.toLocaleString("en-US"), done.id)}
                </p>
              </div>
            ) : (
              <form className={styles.form} id="order-form" onSubmit={onSubmit}>
                <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true"
                  style={{ display: "none" }} value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)} />
                <label className={styles.field}>
                  <span className={styles.fieldLabel}>{t.fName}</span>
                  <input
                    required
                    name="name"
                    autoComplete="name"
                    placeholder={t.fName}
                    value={form.name}
                    onChange={set("name")}
                    className={styles.input}
                  />
                </label>
                <label className={styles.field}>
                  <span className={styles.fieldLabel}>{t.fContact}</span>
                  <input
                    required
                    dir="ltr"
                    name="contact"
                    autoComplete="email"
                    placeholder="+212 6… / name@email.com"
                    value={form.contact}
                    onChange={set("contact")}
                    className={styles.input}
                  />
                </label>
                <label className={styles.field}>
<span className={styles.fieldLabel}>{t.fBiz}</span>
                  <input
                    required
                    name="businessType"
                    autoComplete="organization"
                    placeholder={t.fBizPh}
                    value={form.businessType}
                    onChange={set("businessType")}
                    className={styles.input}
                  />
                </label>
                <label className={styles.field}>
                  <span className={styles.fieldLabel}>{t.fPlan}</span>
                  <select
                    name="plan"
                    value={plan}
                    onChange={(e) => setPlan(e.target.value)}
                    className={styles.input}
                  >
                    {PLANS.map((p) => (
                      <option key={p.key} value={p.key}>
                        {p.name}, {p.price} MAD
                      </option>
                    ))}
                  </select>
                </label>
                <label className={`${styles.field} ${styles.full}`}>
<span className={styles.fieldLabel}>{t.fMore}</span>
                  <textarea
                    name="message"
                    rows={3}
                    value={form.message}
                    onChange={set("message")}
                    className={styles.input}
                  />
                </label>
                {error ? (
                  <p className={`typo p ${styles.err} ${styles.full}`} role="alert">
                    {error}
                  </p>
                ) : null}
                <p className={`typo pSmall ${styles.note} ${styles.full}`}>
{t.privacy}
                </p>
                <button
                  type="submit"
                  className={`button default ${styles.submit} ${styles.full}`}
                  disabled={sending}
                >
                  <span>{sending ? t.sending : t.send}</span>
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
