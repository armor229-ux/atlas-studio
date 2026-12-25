"use client";

import { useEffect, useState } from "react";
import styles from "./CookieConsent.module.css";
import { useLocale } from "@/lib/i18n";

/**
 * Replica of voyc.ai's fixed footer cookie notice (cookieNotice module).
 * On the real site the expanded categories are driven by the Cookiebot
 * consent platform (third-party, cannot be embedded); here the choices
 * persist in localStorage.
 */
const STORAGE_KEY = "atlas-studio-consent";

const CATEGORIES = [
  { key: "necessary", locked: true, on: true },
  { key: "preferences", locked: false, on: false },
  { key: "statistics", locked: false, on: false },
  { key: "marketing", locked: false, on: false },
];

export default function CookieConsent() {
  const { t } = useLocale();
  const [show, setShow] = useState(false);
  const [entered, setEntered] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [prefs, setPrefs] = useState(CATEGORIES);

  useEffect(() => {
    try {
      if (!localStorage.getItem(STORAGE_KEY)) setShow(true);
    } catch {
      setShow(true);
    }
  }, []);

  // panel slides up after mount (reference: .entered + .6s transition)
  useEffect(() => {
    if (!show) return;
    const t = requestAnimationFrame(() => requestAnimationFrame(() => setEntered(true)));
    return () => cancelAnimationFrame(t);
  }, [show]);

  if (!show) return null;

  const store = (value: string) => {
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch {
      /* ignore */
    }
    setShow(false);
  };

  return (
    <div className={styles.root} role="dialog" aria-modal="false" aria-label={t.cookieLabel}>
      <div className={`${styles.box} ${entered ? styles.entered : ""}`}>
        <p className={`typo pSmall ${styles.text}`}>
          {t.cookieText}{" "}
          <a className={styles.details} href="https://atlas-studio-topaz.vercel.app/" target="_blank" rel="noreferrer">
            {t.cookieDetails}
          </a>
        </p>

        {expanded ? (
          <>
            <ul className={styles.categories}>
              {prefs.map((c, ci) => (
                <li key={c.key} className={styles.row}>
                  <span>{t.cookieCats[ci]}</span>
                  {c.locked ? (
                    <span className={styles.always}>{t.cookieAlways}</span>
                  ) : (
                    <input
                      type="checkbox"
                      role="switch"
                      aria-checked={c.on}
                      aria-label={t.cookieCats[ci]}
                      checked={c.on}
                      className={styles.switch}
                      onChange={() =>
                        setPrefs((p) => p.map((x) => (x.key === c.key ? { ...x, on: !x.on } : x)))
                      }
                    />
                  )}
                </li>
              ))}
            </ul>
            <div className={styles.actions}>
              <button type="button" className={styles.linkBtn} onClick={() => setExpanded(false)}>
                {t.cookieBack}
              </button>
              <button
                type="button"
                className={`${styles.solid} ${styles.small}`}
                onClick={() => store(prefs.every((p) => p.on) ? "all" : "necessary")}
              >
                <span>{t.cookieConfirm}</span>
              </button>
            </div>
          </>
        ) : (
          <div className={styles.actions}>
            <button type="button" className={styles.linkBtn} onClick={() => setExpanded(true)}>
              {t.cookieCustomise}
            </button>
            <button type="button" className={`${styles.solid} ${styles.small}`} onClick={() => store("all")}>
              <span>{t.cookieAccept}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
