"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { t, type Lang } from "@/lib/i18n";

interface LangCtx {
  lang: Lang;
  setLang: (l: Lang) => void;
  tr: (key: string) => string;
}

const Ctx = createContext<LangCtx>({ lang: "en", setLang: () => {}, tr: (k) => t("en", k) });

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const saved = localStorage.getItem("atlas-lang");
    if (saved === "en" || saved === "fr" || saved === "ar") setLangState(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    localStorage.setItem("atlas-lang", lang);
  }, [lang]);

  return (
    <Ctx.Provider value={{ lang, setLang: setLangState, tr: (k: string) => t(lang, k) }}>
      {children}
    </Ctx.Provider>
  );
}

export function useLang() {
  return useContext(Ctx);
}
