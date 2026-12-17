"use client";

import { useLang } from "@/components/LanguageProvider";
import { LOGO_IMG, tr, type Lang } from "./data";

export default function Footer() {
  const { lang } = useLang();
  const l = (lang === "ar" || lang === "fr" ? lang : "en") as Lang;
  return (
    <footer className="dk-footer">
      <p className="dk-footer-word" aria-hidden="true">ATLAS STUDIO</p>
      <div className="dk-footer-row">
        <a href="#top" className="dk-brand" aria-label="Atlas Studio — home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="dk-brand-img" src={LOGO_IMG} alt="Atlas Studio" height={30} />
        </a>
        <nav className="dk-footer-nav" aria-label="Footer">
          <a href="#top">{tr(l, "nav.home")}</a>
          <a href="#work">{tr(l, "nav.work")}</a>
          <a href="#about">{tr(l, "nav.about")}</a>
          <a href="#contact">{tr(l, "nav.contact")}</a>
        </nav>
        <div className="dk-social">
          <a href="https://github.com/armor229-ux" target="_blank" rel="noreferrer" aria-label="GitHub">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 .5A11.5 11.5 0 0 0 .5 12a11.5 11.5 0 0 0 7.86 10.93c.58.11.79-.25.79-.55v-2.15c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.75 2.69 1.25 3.34.95.1-.74.4-1.25.72-1.53-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.7 5.38-5.26 5.66.41.36.78 1.05.78 2.13v3.16c0 .3.2.67.8.55A11.5 11.5 0 0 0 23.5 12 11.5 11.5 0 0 0 12 .5Z" />
            </svg>
          </a>
        </div>
      </div>
      <p className="dk-footer-tag">{tr(l, "footer.tag")}</p>
      <p className="dk-rights">{tr(l, "footer.rights")}</p>
    </footer>
  );
}
