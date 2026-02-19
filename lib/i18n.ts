export type Lang = "KO" | "EN";

export const SUPPORTED_LOCALES = ["ko", "en"] as const;
export type Locale = (typeof SUPPORTED_LOCALES)[number];

export function langToLocale(lang: Lang): Locale {
  return lang === "KO" ? "ko" : "en";
}

export function localeToLang(locale: Locale): Lang {
  return locale === "ko" ? "KO" : "EN";
}

export function getLocaleFromPathname(pathname: string): Locale | null {
  const first = pathname.split("/").filter(Boolean)[0];
  if (first === "ko" || first === "en") return first;
  return null;
}

export function stripLocaleFromPathname(pathname: string): string {
  const locale = getLocaleFromPathname(pathname);
  if (!locale) return pathname;
  const stripped = pathname.replace(`/${locale}`, "");
  return stripped === "" ? "/" : stripped;
}

export function withLocale(path: string, locale: Locale): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (normalized === "/") return `/${locale}`;
  return `/${locale}${normalized}`;
}
