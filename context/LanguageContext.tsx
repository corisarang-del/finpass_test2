"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  type Lang,
  getLocaleFromPathname,
  langToLocale,
  localeToLang,
  stripLocaleFromPathname,
  withLocale,
} from "@/lib/i18n";

interface LangCtx {
  lang: Lang;
  setLang: (l: Lang) => void;
  mounted: boolean;
}

const LanguageContext = createContext<LangCtx>({
  lang: "KO",
  setLang: () => {},
  mounted: false,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [lang, setLangState] = useState<Lang>("KO");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const locale = getLocaleFromPathname(pathname);
    if (locale) {
      setLangState(localeToLang(locale));
      setMounted(true);
      return;
    }

    const saved = localStorage.getItem("finpass-lang") as Lang | null;
    if (saved === "KO" || saved === "EN") {
      setLangState(saved);
    }
    setMounted(true);
  }, [pathname]);

  const setLang = (l: Lang) => {
    setLangState(l);
    localStorage.setItem("finpass-lang", l);
    const secure = window.location.protocol === "https:" ? "; secure" : "";
    document.cookie = `finpass-lang=${encodeURIComponent(l)}; path=/; max-age=31536000; samesite=lax${secure}`;

    const nextLocale = langToLocale(l);
    const barePath = stripLocaleFromPathname(pathname);
    const nextPath = withLocale(barePath, nextLocale);
    router.push(nextPath);
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, mounted }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLang = () => useContext(LanguageContext);
