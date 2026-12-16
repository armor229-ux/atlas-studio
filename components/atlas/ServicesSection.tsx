"use client";

import { useLang } from "@/components/LanguageProvider";
import { tr, type Lang } from "./data";

export function AboutSection() {
  const { lang } = useLang();
  const l = (lang === "ar" || lang === "fr" ? lang : "en") as Lang;
  return (
    <section className="dk-about" id="about">
      <div className="reveal">
        <p className="dk-eyebrow">{tr(l, "about.eyebrow")}</p>
        <h2>{tr(l, "about.title")}</h2>
        <p className="dk-about-body">{tr(l, "about.body")}</p>
        <div className="dk-about-stats">
          <div>
            <strong>6</strong>
            <span>{tr(l, "about.s1")}</span>
          </div>
          <div>
            <strong>3</strong>
            <span>{tr(l, "about.s2")}</span>
          </div>
          <div>
            <strong>50%</strong>
            <span>{tr(l, "about.s3")}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServicesSection() {
  const { lang } = useLang();
  const l = (lang === "ar" || lang === "fr" ? lang : "en") as Lang;
  return (
      <section className="dk-sec" id="services">
        <div className="dk-sec-head reveal">
          <p className="dk-eyebrow">{tr(l, "svc.eyebrow")}</p>
          <h2>{tr(l, "svc.title")}</h2>
        </div>
        <div className="dk-grid4 reveal">
          {(
            [
              ["svc.1t", "svc.1d"],
              ["svc.2t", "svc.2d"],
              ["svc.3t", "svc.3d"],
              ["svc.4t", "svc.4d"],
            ] as const
          ).map(([t, d], i) => (
            <article key={t} className="dk-svc">
              <span className="dk-svc-num">0{i + 1}</span>
              <h3>{tr(l, t)}</h3>
              <p>{tr(l, d)}</p>
            </article>
          ))}
        </div>
      </section>
  );
}

export function ProcessSection() {
  const { lang } = useLang();
  const l = (lang === "ar" || lang === "fr" ? lang : "en") as Lang;
  return (
      <section className="dk-sec" id="process">
        <div className="dk-sec-head reveal">
          <p className="dk-eyebrow">{tr(l, "proc.eyebrow")}</p>
          <h2>{tr(l, "proc.title")}</h2>
        </div>
        <ol className="dk-steps reveal">
          {(
            [
              ["proc.1t", "proc.1d"],
              ["proc.2t", "proc.2d"],
              ["proc.3t", "proc.3d"],
              ["proc.4t", "proc.4d"],
            ] as const
          ).map(([t, d], i) => (
            <li key={t}>
              <span className="dk-step-num">{i + 1}</span>
              <h3>{tr(l, t)}</h3>
              <p>{tr(l, d)}</p>
            </li>
          ))}
        </ol>
      </section>
  );
}

export default ServicesSection;
