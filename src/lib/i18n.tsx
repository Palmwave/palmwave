"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import en from "@/locales/en.json";
import pt from "@/locales/pt.json";
import de from "@/locales/de.json";
import fr from "@/locales/fr.json";
import es from "@/locales/es.json";
import it from "@/locales/it.json";
import nl from "@/locales/nl.json";

export const LANGS = ["en", "pt", "de", "fr", "es", "it", "nl"] as const;
export type Lang = (typeof LANGS)[number];
export type Dict = typeof en;

const dicts: Record<Lang, Dict> = { en, pt, de, fr, es, it, nl } as Record<Lang, Dict>;

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: Dict };
const I18nContext = createContext<Ctx>({ lang: "en", setLang: () => {}, t: en });

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const saved = localStorage.getItem("lang") as Lang | null;
    if (saved && LANGS.includes(saved)) setLangState(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (l: Lang) => {
    setLangState(l);
    localStorage.setItem("lang", l);
  };

  return (
    <I18nContext.Provider value={{ lang, setLang, t: dicts[lang] }}>
      {children}
    </I18nContext.Provider>
  );
}

export const useI18n = () => useContext(I18nContext);
