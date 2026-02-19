"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { useLang } from "@/context/LanguageContext";
import { useNotifications } from "@/context/NotificationsContext";
import { formatUnreadBadge } from "@/lib/notifications";
import { getLocaleFromPathname, stripLocaleFromPathname, withLocale } from "@/lib/i18n";

export default function Header() {
  const pathname = usePathname();
  const locale = getLocaleFromPathname(pathname) ?? "ko";
  const barePath = stripLocaleFromPathname(pathname);
  const isOnboarding = barePath.startsWith("/onboarding");
  const { lang, setLang, mounted } = useLang();
  const navT = useTranslations("nav");
  const { unreadCount } = useNotifications();
  const unreadBadge = formatUnreadBadge(unreadCount, lang);

  const navLinks = [
    { href: "/dashboard", label: navT("dashboard") },
    { href: "/vision-board", label: navT("visionBoard") },
    { href: "/simulation", label: navT("simulator") },
    { href: "/goals", label: navT("goals") },
    { href: "/profile", label: navT("profile") },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-[#e5e7eb]/80 bg-white/92 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* 로고 */}
        <Link href={withLocale("/", locale)} className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#245feb] rounded-lg flex items-center justify-center">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M3 14L7 10L10 13L15 7" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              <circle cx="3" cy="14" r="1.5" fill="white" />
            </svg>
          </div>
          <span className="font-bold text-[17px] text-[#0f1729]">FinPass</span>
        </Link>

        {/* 네비게이션 */}
        <nav className="hidden md:flex items-center gap-7">
          {isOnboarding ? (
            <>
              <Link href={withLocale("/dashboard", locale)} className="text-sm font-semibold text-[#6b7280] hover:text-[#0f1729]">{navT("dashboard")}</Link>
              <span className="text-sm font-semibold text-[#245feb]">{navT("visionBoard")}</span>
              <Link href={withLocale("/goals", locale)} className="text-sm font-semibold text-[#6b7280] hover:text-[#0f1729]">{navT("goals")}</Link>
              <Link href={withLocale("/profile", locale)} className="text-sm font-semibold text-[#6b7280] hover:text-[#0f1729]">{navT("profile")}</Link>
            </>
          ) : (
            navLinks.map((link) => {
              const isActive = barePath === link.href || barePath.startsWith(link.href + "/");
              return (
                <Link
                  key={link.href}
                  href={withLocale(link.href, locale)}
                  className={`text-sm font-semibold transition-colors ${
                    isActive ? "text-[#245feb]" : "text-[#6b7280] hover:text-[#0f1729]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })
          )}
        </nav>

        {/* 우측 영역 */}
        <div className="flex items-center gap-2">
          {/* PACEMAKER MODE */}
          {!isOnboarding && (
            <Link
              href={withLocale("/simulation", locale)}
              className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#f0f4ff] text-[#245feb] text-xs font-bold hover:bg-[#e8f0ff] transition-colors"
            >
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M1 9L4.5 5.5L7 8L11 3" stroke="#245feb" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              {navT("pacemakerMode")}
            </Link>
          )}

          {/* 언어 토글 */}
          <button
            onClick={() => setLang(lang === "KO" ? "EN" : "KO")}
            aria-label={lang === "KO" ? "Switch to English" : "한국어로 변경"}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#e5e7eb] text-xs font-bold text-[#6b7280] hover:border-[#245feb] hover:text-[#245feb] transition-colors"
            suppressHydrationWarning
          >
            {mounted ? (lang === "KO" ? "EN" : "KO") : "KO"}
          </button>

          {/* 알림 벨 */}
          {!isOnboarding && (
            <Link href={withLocale("/notifications", locale)} aria-label="알림" className="relative p-2 rounded-xl hover:bg-[#f8fafc] transition-colors">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="text-[#6b7280]">
                <path d="M10 2a6 6 0 0 0-6 6v3l-1.5 2.5h15L16 11V8a6 6 0 0 0-6-6z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
                <path d="M8.5 16.5a1.5 1.5 0 0 0 3 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 min-w-4 h-4 px-1 bg-red-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                  {unreadBadge}
                </span>
              )}
            </Link>
          )}

          {/* 아바타 */}
          <Link href={withLocale("/profile", locale)} aria-label={navT("profile")}>
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-orange-300 to-orange-500 flex items-center justify-center text-white text-sm font-bold hover:ring-2 hover:ring-orange-300 transition-all">
              U
            </div>
          </Link>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-[#6b7280]">
            <path d="M4 6L8 10L12 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>

      {/* 모바일 하단 탭 */}
      <div className="md:hidden border-t border-[#e5e7eb] flex">
        {(isOnboarding
          ? [
              { href: "/dashboard", label: navT("dashboard") },
              { href: "/onboarding/values", label: navT("visionBoard") },
              { href: "/goals", label: navT("goals") },
              { href: "/profile", label: navT("profile") },
            ]
          : navLinks
        ).map((link) => {
          const isActive = barePath === link.href || barePath.startsWith(link.href + "/");
          return (
            <Link
              key={link.href}
              href={withLocale(link.href, locale)}
              className={`flex-1 text-center py-2 text-[10px] font-semibold transition-colors ${
                isActive ? "text-[#245feb] border-b-2 border-[#245feb]" : "text-[#6b7280]"
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </div>
    </header>
  );
}
