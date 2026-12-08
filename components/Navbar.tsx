"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LANGS } from "@/lib/i18n";
import { useLang } from "./LanguageProvider";

export function Logo({ size = 34 }: { size?: number }) {
  return (
    <span className="logo" aria-hidden="true">
      <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
        <path d="M20 4 L34 34 H27.5 L20 17 L12.5 34 H6 Z" fill="#111111" />
        <rect x="13" y="24" width="14" height="3.4" fill="#ff5a3c" />
      </svg>
    </span>
  );
}

export default function Navbar() {
  const { lang, setLang, tr } = useLang();
  const pathname = usePathname();
  // Demo pages are real websites of their own: they carry their own
  // navigation, so the Atlas agency bar stays out of the way there.
  // The home page is the 3D preview layout and carries its own top bar.
  if (pathname?.startsWith("/demos/") || pathname === "/") return null;
  return (
    <header className="topbar">
      <div className="wrap topbar-inner">
        <Link href="/" className="brand">
          <Logo />
          <span className="brand-name">Atlas Studio</span>
        </Link>
        <nav className="topnav">
          <a href="/#demos">{tr("nav.demos")}</a>
          <a href="/#prices">{tr("nav.prices")}</a>
          <a href="/#how">{tr("nav.how")}</a>
          <a href="/#order" className="nav-cta">{tr("nav.order")}</a>
        </nav>
        <div className="lang-switch" role="group" aria-label="Language">
          {LANGS.map((l) => (
            <button
              key={l.code}
              type="button"
              className={lang === l.code ? "active" : ""}
              onClick={() => setLang(l.code)}
            >
              {l.label}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
