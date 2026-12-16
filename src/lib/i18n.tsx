"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import en from "@/locales/en.json";

export const LANGS = ["en", "pt", "de", "fr", "es", "it", "nl"] as const;
export type Lang = (typeof LANGS)[number];
export type Dict = typeof en;

const loaders: Record<Exclude<Lang, "en">, () => Promise<{ default: Dict }>> = {
  pt: () => import("@/locales/pt.json") as Promise<{ default: Dict }>,
  de: () => import("@/locales/de.json") as Promise<{ default: Dict }>,
  fr: () => import("@/locales/fr.json") as Promise<{ default: Dict }>,
  es: () => import("@/locales/es.json") as Promise<{ default: Dict }>,
  it: () => import("@/locales/it.json") as Promise<{ default: Dict }>,
  nl: () => import("@/locales/nl.json") as Promise<{ default: Dict }>,
};

const cache: Partial<Record<Lang, Dict>> = { en };

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: Dict };
const I18nContext = createContext<Ctx>({
  lang: "en",
  setLang: () => {},
  t: en,
});

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  const [dict, setDict] = useState<Dict>(en);

  const loadLang = async (target: Lang) => {
    if (cache[target]) {
      setDict(cache[target]!);
      setLangState(target);
      return;
    }
    if (target !== "en") {
      const mod = await loaders[target]();
      cache[target] = mod.default;
      setDict(mod.default);
      setLangState(target);
    }
  };

  useEffect(() => {
    const saved = localStorage.getItem("lang") as Lang | null;
    if (saved && LANGS.includes(saved) && saved !== "en") {
      void loadLang(saved);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (l: Lang) => {
    localStorage.setItem("lang", l);
    void loadLang(l);
  };

  return (
    <I18nContext.Provider value={{ lang, setLang, t: dict }}>
      {children}
    </I18nContext.Provider>
  );
}

export const useI18n = () => useContext(I18nContext);
