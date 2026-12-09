"use client";

import { useLang } from "@/components/LanguageProvider";
import { PROJECTS, tr, type Lang } from "./data";

/** Selected Concepts — the six demo brands as restrained ivory wordmarks.
 *  These are concept websites designed by Atlas Studio, NOT clients or
 *  partners; no relationship is claimed. Clicking one opens its live demo. */
export default function PartnersSection() {
  const { lang } = useLang();
  const l = (lang === "ar" || lang === "fr" ? lang : "en") as Lang;
  const styleFor = (id: string) =>
    id === "maison-table" || id === "azur-hotel"
      ? "serif"
      : id === "bun-club"
        ? "black"
        : "";
  return (
    <section className="dk-partners" aria-label="Selected concepts">
      <div className="reveal">
      <p className="dk-eyebrow">{tr(l, "partners.kicker")}</p>
      <p className="dk-partners-note">
        {l === "fr"
          ? "Six sites concepts conçus et construits par Atlas Studio."
          : l === "ar"
            ? "ستة مواقع مفاهيمية صممها وبناها أطلس ستوديو."
            : "Six concept websites designed and built by Atlas Studio."}
      </p>
      <div className="dk-partners-row">
        {PROJECTS.map((p) => (
          <a key={p.id} href={p.url} target="_blank" rel="noreferrer" className={`dk-partner ${styleFor(p.id)}`}>
            {p.name}
          </a>
        ))}
      </div>
      <p className="dk-partners-note" style={{ marginTop: 18, fontSize: 12 }}>
        {tr(l, "work.view")} — {tr(l, "work.note")}
      </p>
      </div>
    </section>
  );
}
