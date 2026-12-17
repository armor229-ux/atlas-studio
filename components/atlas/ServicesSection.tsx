"use client";
import { useEffect, useRef, useState } from "react";
import { useLang } from "@/components/LanguageProvider";
import { PROJECTS, tr, type Lang } from "./data";

export function AboutSection() {
  const { lang } = useLang();
  const l = (lang === "ar" || lang === "fr" ? lang : "en") as Lang;
  return (
    <section className="dk-about dk-manifesto" id="about">
      <div className="dk-manifesto-rings" aria-hidden="true" />
      <div className="reveal dk-manifesto-inner">
        <p className="dk-eyebrow"><span className="dk-eyebrow-dot" aria-hidden="true" />{tr(l, "about.eyebrow")}</p>
        <h2>{tr(l, "about.title")}</h2>
        <p className="dk-about-body dk-manifesto-text">
          {tr(l, "about.body").split(" ").map((w, i) => (
            <span key={i} style={{ transitionDelay: `${Math.min(i * 26, 1300)}ms` }}>{w} </span>
          ))}
        </p>
        <div className="dk-about-stats">
          <div><strong dir="ltr">6</strong><span>{tr(l, "about.s1")}</span></div>
          <div><strong dir="ltr">3</strong><span>{tr(l, "about.s2")}</span></div>
          <div><strong dir="ltr">50%</strong><span>{tr(l, "about.s3")}</span></div>
        </div>
      </div>
    </section>
  );
}

export default function ServicesSection() {
  const { lang } = useLang();
  const l = (lang === "ar" || lang === "fr" ? lang : "en") as Lang;
  const [stage, setStage] = useState(0);
  const stepRefs = useRef<(HTMLLIElement | null)[]>([]);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) setStage(Number((e.target as HTMLElement).dataset.i));
      }),
      { rootMargin: "-38% 0px -38% 0px" }
    );
    stepRefs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);
  const steps = [
    ["proc.1t", "proc.1d"], ["proc.2t", "proc.2d"],
    ["proc.3t", "proc.3d"], ["proc.4t", "proc.4d"],
  ] as const;
  return (
    <>
      <section className="dk-sec dk-services" id="services">
        <div className="dk-sec-head reveal">
          <p className="dk-eyebrow"><span className="dk-eyebrow-dot" aria-hidden="true" />{tr(l, "svc.eyebrow")}</p>
          <h2>{tr(l, "svc.title")}</h2>
        </div>
        <div className="dk-grid4 reveal">
          {([["svc.1t", "svc.1d"], ["svc.2t", "svc.2d"], ["svc.3t", "svc.3d"], ["svc.4t", "svc.4d"]] as const).map(([t, d], i) => (
            <article key={t} className={`dk-svc dk-svc-${i + 1}`}>
              <div className="dk-svc-art" aria-hidden="true"><span className="dk-svc-orb" /><span className="dk-svc-ring" /></div>
              <span className="dk-svc-num" dir="ltr">0{i + 1}</span>
              <h3>{tr(l, t)}</h3>
              <p>{tr(l, d)}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="dk-sec dk-process" id="process">
        <div className="dk-process-grid">
          <div className="dk-process-left">
            <div className="dk-sec-head reveal">
              <p className="dk-eyebrow"><span className="dk-eyebrow-dot" aria-hidden="true" />{tr(l, "proc.eyebrow")}</p>
              <h2>{tr(l, "proc.title")}</h2>
              <p className="dk-sec-sub">{tr(l, "story.sub")}</p>
            </div>
            <div className="dk-orbit reveal" aria-hidden="true">
              <span className="dk-orbit-ring r1" /><span className="dk-orbit-ring r2" /><span className="dk-orbit-ring r3" />
              <span className="dk-orbit-core">ATLAS</span>
              {steps.map((_, i) => (
                <span key={i} className={`dk-orbit-node n${i + 1}${stage === i ? " on" : ""}`}>0{i + 1}</span>
              ))}
              {PROJECTS.slice(0, 4).map((p, i) => (
                <span key={p.id} className={`dk-orbit-chip c${i + 1}`}>{p.name}</span>
              ))}
            </div>
            <p className="dk-orbit-caption" aria-live="polite">
              <span dir="ltr">0{stage + 1} / 04</span> — {tr(l, steps[stage][0])}
            </p>
          </div>
          <ol className="dk-steps">
            {steps.map(([t, d], i) => (
              <li
                key={t}
                data-i={i}
                ref={(el) => { stepRefs.current[i] = el; }}
                className={stage === i ? "on" : ""}
                onClick={() => setStage(i)}
              >
                <span className="dk-step-num" dir="ltr">0{i + 1}</span>
                <div><h3>{tr(l, t)}</h3><p>{tr(l, d)}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
