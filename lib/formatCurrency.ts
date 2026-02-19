import type { Lang } from "./i18n";

export function formatCurrency(n: number, lang: Lang): string {
  if (lang === "EN") {
    if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(0)}M`;
    return `$${(n / 1_000).toFixed(0)}K`;
  }
  if (n >= 100_000_000) return `${(n / 100_000_000).toFixed(0)}억원`;
  return `${(n / 10_000).toFixed(0)}만원`;
}
