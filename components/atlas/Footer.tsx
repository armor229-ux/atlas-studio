"use client";

import { useLang } from "@/components/LanguageProvider";
import { tr, type Lang } from "./data";

export default function Footer() {
  const { lang } = useLang();
  const l = (lang === "ar" || lang === "fr" ? lang : "en") as Lang;
  return (
    <footer className="dk-footer">
      <div className="dk-footer-row">
        <a href="#top" className="dk-brand" aria-label="Atlas Studio — home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <span className="dk-logo" role="img" aria-label="Atlas Studio"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 4 L36 36 H29.5 L20 16.5 L10.5 36 H4 Z" fill="#d8b98a"/><path d="M13.5 27.5 H26.5 L24.6 23.2 H15.4 Z" fill="#050505"/></svg><span className="dk-logo-word">ATLAS<em>STUDIO</em></span></span>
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
          <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="X">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.41l-5.8-7.58-6.64 7.58H.47l8.6-9.83L0 1.15h7.59l5.24 6.93 6.07-6.93Zm-1.29 19.5h2.04L6.49 3.24H4.3l13.31 17.41Z" />
            </svg>
          </a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
              <circle cx="12" cy="12" r="4.2" />
              <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" />
            </svg>
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.55V9h3.57v11.45Z" />
            </svg>
          </a>
        </div>
      </div>
      <p className="dk-footer-tag">{tr(l, "footer.tag")}</p>
      <p className="dk-rights">{tr(l, "footer.rights")}</p>
    </footer>
  );
}
