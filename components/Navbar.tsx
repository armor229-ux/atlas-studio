"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LANGS } from "@/lib/i18n";
import { useLang } from "./LanguageProvider";

export function Logo({ size = 34 }: { size?: number }) {
  /* ATLAS / MONOLITH mark — twin peaks of the Atlas mountains, one
     vermilion apex. New from zero; the old A-with-bar mark is gone. */
  return (
    <span className="logo" aria-hidden="true">
      <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
        <path d="M3 34 L13 10 L19 24 L25 6 L37 34 H30.5 L25 18 L19 34 H16.5 L13 22 L9.5 34 Z" fill="currentColor" />
        <circle cx="25" cy="5" r="2.6" fill="#e4572e" />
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
          <a href="/#work">{tr("nav.demos")}</a>
          <a href="/#pricing">{tr("nav.prices")}</a>
          <a href="/#process">{tr("nav.how")}</a>
          <a href="/#contact" className="nav-cta">{tr("nav.order")}</a>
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
