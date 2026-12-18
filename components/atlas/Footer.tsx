"use client";
import { useLang } from "@/components/LanguageProvider";
import { tr, type Lang } from "./data";

const COL = {
  main: { en: "Main", fr: "Principal", ar: "الرئيسية" },
  company: { en: "Studio", fr: "Studio", ar: "الاستوديو" },
  social: { en: "Elsewhere", fr: "Ailleurs", ar: "في مكان آخر" },
  estimate: { en: "Estimate", fr: "Estimation", ar: "التقدير" },
  top: { en: "Back to top", fr: "Haut de page", ar: "العودة للأعلى" },
} as const;

export default function Footer() {
  const { lang } = useLang();
  const l = (lang === "ar" || lang === "fr" ? lang : "en") as Lang;
  return (
    <footer className="dk-footer">
      <span className="dk-footer-chrome" aria-hidden="true" />
      <span className="dk-footer-dust" aria-hidden="true" />
      <div className="dk-footer-main">
        <div className="dk-footer-brand">
          <p className="dk-footer-word">ATLAS<br />STUDIO</p>
          <p className="dk-footer-tag">{tr(l, "footer.tag")}</p>
        </div>
        <nav className="dk-footer-cols" aria-label="Footer">
          <div>
            <h3>{COL.main[l]}</h3>
            <a href="#top">{tr(l, "nav.home")}</a>
            <a href="#work">{tr(l, "nav.work")}</a>
            <a href="#services">{tr(l, "nav.services")}</a>
            <a href="#pricing">{tr(l, "nav.pricing")}</a>
          </div>
          <div>
            <h3>{COL.company[l]}</h3>
            <a href="#about">{tr(l, "nav.about")}</a>
            <a href="#process">{tr(l, "nav.process")}</a>
            <a href="#estimate">{COL.estimate[l]}</a>
            <a href="#contact">{tr(l, "nav.contact")}</a>
          </div>
          <div>
            <h3>{COL.social[l]}</h3>
            <a href="https://github.com/armor229-ux" target="_blank" rel="noreferrer">GitHub ↗</a>
            <a href="#top">{COL.top[l]}</a>
          </div>
        </nav>
      </div>
      <div className="dk-footer-bottom">
        <p className="dk-rights">{tr(l, "footer.rights")}</p>
        <p className="dk-footer-mono" dir="ltr">FÈS, MOROCCO · EN / FR / AR</p>
      </div>
    </footer>
  );
}
