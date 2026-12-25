"use client";

import { useMemo, useState } from "react";
import styles from "./Calculator.module.css";
import Reveal from "./Reveal";
import { useLocale } from "@/lib/i18n";

/**
 * Estimate calculator — logic verified from the original Atlas site bundle:
 * base [1500, 2900, 4900] by page tier (default tier 1), add-ons
 * 600/600/300/400/800, total = base + selected add-ons, deposit = 50%,
 * closest package <=1900 Starter / <=3900 Business / else Premium,
 * en-US number formatting, aria-live polite result, "Send this estimate"
 * links to the in-page #contact anchor, "Copy summary" writes the exact
 * audited summary format to the clipboard with a 2s "Copied" state.
 */
const BASE = [1500, 2900, 4900];
const PAGE_TIER_KEYS = ["p1", "p2", "p3"];
const ADDONS = [
  { key: "fOrder", price: 600 }, { key: "fBook", price: 600 },
  { key: "fGallery", price: 300 }, { key: "fLang", price: 400 },
  { key: "fMotion", price: 800 },
];
const PLAN_NAMES = {
  starter: "Starter",
  business: "Business",
  premium: "Premium",
} as const;

export default function Calculator() {
  const { t, locale } = useLocale();
  const [tier, setTier] = useState(1);
  const [addons, setAddons] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  const total = useMemo(
    () =>
      BASE[tier] +
      ADDONS.filter((a) => addons.includes(a.key)).reduce(
        (sum, a) => sum + a.price,
        0
      ),
    [tier, addons]
  );
  const closest =
    total <= 1900 ? "starter" : total <= 3900 ? "business" : "premium";
  const fmt = (n: number) => n.toLocaleString(locale === "fr" ? "fr-FR" : "en-US");
  const addonLabel = (key: string) => t.addons[ADDONS.findIndex((a) => a.key === key)];

  /* exact audited summary format */
  const summary = [
    t.summaryHead(fmt(total)),
    t.summaryPages(t.tiers[tier]),
    ...ADDONS.filter((a) => addons.includes(a.key)).map((a) => `+ ${addonLabel(a.key)}`),
    t.summaryClosest(PLAN_NAMES[closest]),
  ].join("\n");

  return (
    <Reveal rise duration={0.7} className={styles.calcReveal}>
      <div className={styles.calc}>
        <div className={styles.opts}>
          <h3 className={`typo h5 ${styles.groupTitle}`}>{t.calcPages}</h3>
          <div className={styles.tierRow} role="radiogroup" aria-label={t.calcPages}>
            {PAGE_TIER_KEYS.map((key, i) => (
              <button
                key={key}
                type="button"
                role="radio"
                aria-checked={tier === i}
                className={`${styles.tierBtn} ${tier === i ? styles.on : ""}`}
                onClick={() => setTier(i)}
              >
                <span className={styles.tierLabel}>{t.tiers[i]}</span>
                <span className={styles.tierPrice}>{fmt(BASE[i])} MAD</span>
              </button>
            ))}
          </div>

          <h3 className={`typo h5 ${styles.groupTitle} ${styles.featuresTitle}`}>
            {t.calcFeatures}
          </h3>
          <div className={styles.feats}>
            {ADDONS.map((a) => (
              <button
                key={a.key}
                type="button"
                aria-pressed={addons.includes(a.key)}
                className={`${styles.featBtn} ${
                  addons.includes(a.key) ? styles.on : ""
                }`}
                onClick={() =>
                  setAddons((list) =>
                    list.includes(a.key)
                      ? list.filter((k) => k !== a.key)
                      : [...list, a.key]
                  )
                }
              >
                <span className={styles.featLabel}>{addonLabel(a.key)}</span>
                <span className={styles.featPrice}>+{fmt(a.price)} MAD</span>
              </button>
            ))}
          </div>
        </div>

        <aside className={styles.result} aria-live="polite">
          <p className={`typo label ${styles.resultLabel}`}>{t.estTotal}</p>
          <p className={`typo h2 ${styles.total}`}>
            <bdi>{fmt(total)} MAD</bdi>
          </p>
          <p className={`typo p ${styles.deposit}`}>
            <bdi>{fmt(total / 2)} MAD</bdi> {t.toStart}
          </p>
          <p className={`typo p ${styles.plan}`}>
            {t.closest} <strong>{PLAN_NAMES[closest]}</strong>
          </p>
          <a
            href="#contact"
            className={`button default ${styles.send}`}
            data-text={t.sendEstimate}
          >
            <span>{t.sendEstimate}</span>
          </a>
          <button
            type="button"
            className={`button ${styles.copyBtn}`}
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(summary);
                setCopied(true);
                setTimeout(() => setCopied(false), 2000);
              } catch {
                /* clipboard unavailable — leave state unchanged */
              }
            }}
          >
            <span>{copied ? t.copied : t.copy}</span>
          </button>
        </aside>
      </div>
    </Reveal>
  );
}
