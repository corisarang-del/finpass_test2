"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { getLocaleFromPathname, withLocale } from "@/lib/i18n";

const VALUES = [
  {
    id: "financial-freedom",
    icon: "🌿",
    img: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&q=80",
    fallback: "linear-gradient(135deg, #2f855a 0%, #68d391 100%)",
  },
  {
    id: "home-ownership",
    icon: "🏠",
    img: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=400&q=80",
    fallback: "linear-gradient(135deg, #2b6cb0 0%, #63b3ed 100%)",
  },
  {
    id: "travel",
    icon: "✈️",
    img: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=400&q=80",
    fallback: "linear-gradient(135deg, #0f766e 0%, #2dd4bf 100%)",
  },
  {
    id: "early-retirement",
    icon: "📈",
    img: "https://images.unsplash.com/photo-1466781783364-36c955e42a7f?w=400&q=80",
    fallback: "linear-gradient(135deg, #7c3aed 0%, #a78bfa 100%)",
  },
  {
    id: "generational-wealth",
    icon: "👨‍👩‍👧‍👦",
    img: "https://images.unsplash.com/photo-1511895426328-dc8714191011?w=400&q=80",
    fallback: "linear-gradient(135deg, #b45309 0%, #f59e0b 100%)",
  },
  {
    id: "debt-free",
    icon: "💳",
    img: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=400&q=80",
    fallback: "linear-gradient(135deg, #334155 0%, #64748b 100%)",
  },
] as const;

export default function ValuesPage() {
  const o = useTranslations("onboarding");
  const pathname = usePathname();
  const locale = getLocaleFromPathname(pathname) ?? "ko";
  const [selected, setSelected] = useState<string[]>(["financial-freedom"]);

  const valueKeyMap: Record<string, string> = {
    "financial-freedom": "financialFreedom",
    "home-ownership": "homeOwnership",
    travel: "travel",
    "early-retirement": "earlyRetirement",
    "generational-wealth": "generationalWealth",
    "debt-free": "debtFree",
  };

  const toggle = (id: string) => {
    setSelected((prev) => {
      if (prev.includes(id)) return prev.filter((v) => v !== id);
      if (prev.length >= 3) return prev;
      return [...prev, id];
    });
  };

  return (
    <div className="min-h-[calc(100vh-64px)] bg-[#f4f6fb]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex gap-8">
          {/* 메인 콘텐츠 */}
          <div className="flex-1 min-w-0">
            {/* 진행바 */}
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold tracking-widest text-[#6b7280] uppercase">
                {o("step1of4")}
              </span>
              <span className="text-xs font-semibold text-[#6b7280]">
                {o("complete25")}
              </span>
            </div>
            <div className="w-full h-1.5 bg-[#e5e7eb] rounded-full mb-8">
              <div
                className="h-full bg-[#245feb] rounded-full"
                style={{ width: "25%" }}
              />
            </div>

            {/* 헤드라인 */}
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0f1729] leading-tight mb-4">
              {o("step1Title")}
            </h1>
            <p className="text-[#6b7280] text-base mb-8 max-w-xl">
              {o("step1Desc")}
            </p>

            {/* 가치 카드 그리드 */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-10">
              {VALUES.map((v) => {
                const isSelected = selected.includes(v.id);
                return (
                  <button
                    key={v.id}
                    onClick={() => toggle(v.id)}
                    aria-pressed={isSelected}
                    aria-label={o(`values.${valueKeyMap[v.id]}.label`)}
                    className={`relative h-[180px] sm:h-[210px] rounded-2xl overflow-hidden text-left transition-all duration-200 ${
                      isSelected
                        ? "ring-3 ring-[#245feb] ring-offset-2 scale-[1.02]"
                        : "hover:scale-[1.01] hover:ring-2 hover:ring-white/40"
                    }`}
                  >
                    {/* 배경 폴백 */}
                    <div
                      className="absolute inset-0"
                      style={{ background: v.fallback }}
                    />
                    {/* 배경 이미지 */}
                    <img
                      src={v.img}
                      alt=""
                      loading="lazy"
                      aria-hidden="true"
                      className="absolute inset-0 h-full w-full object-cover"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                    {/* 어두운 오버레이 */}
                    <div className="absolute inset-0 bg-black/40" />

                    {/* 선택 체크 */}
                    {isSelected && (
                      <div className="absolute top-3 right-3 w-7 h-7 rounded-full bg-[#245feb] flex items-center justify-center">
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 14 14"
                          fill="none"
                        >
                          <path
                            d="M2.5 7L5.5 10L11.5 4"
                            stroke="white"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                    )}

                    {/* 텍스트 */}
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <p className="text-white text-base font-bold leading-tight">
                        {o(`values.${valueKeyMap[v.id]}.label`)}
                      </p>
                      {isSelected && (
                        <p className="text-white/80 text-xs mt-1">{o(`values.${valueKeyMap[v.id]}.desc`)}</p>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* 하단 버튼 */}
            <div className="flex items-center gap-6">
              <Link
                href={
                  selected.length > 0
                    ? withLocale(`/onboarding/goals?values=${encodeURIComponent(selected.join(","))}`, locale)
                    : "#"
                }
                className={`inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-white font-bold text-base transition-all ${
                  selected.length > 0
                    ? "bg-[#245feb] hover:bg-[#1a4fd4] shadow-lg shadow-blue-200"
                    : "bg-gray-300 cursor-not-allowed pointer-events-none"
                }`}
              >
                {o("next")}
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M3 8H13M9 4L13 8L9 12"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
              <Link
                href={withLocale("/onboarding/goals", locale)}
                className="text-[#6b7280] text-sm font-medium hover:text-[#0f1729] transition-colors"
              >
                {o("skip")}
              </Link>
            </div>
          </div>

          {/* 우측 사이드바 */}
          <aside className="hidden lg:block w-72 flex-shrink-0">
            <div className="bg-white rounded-3xl p-6 shadow-[0_2px_16px_rgba(0,0,0,0.06)]">
              {/* 헤더 */}
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-[#e8f0ff] flex items-center justify-center">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <circle
                      cx="10"
                      cy="10"
                      r="8"
                      stroke="#245feb"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M10 6v4l2.5 2.5"
                      stroke="#245feb"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
                <h3 className="font-bold text-[#0f1729] text-base">
                  {o("whyValues")}
                </h3>
              </div>

              <p className="text-[#6b7280] text-sm leading-relaxed mb-5">
                {o("sidebarDesc")}
              </p>

              {/* 항목들 */}
              <div className="space-y-3">
                <div className="flex gap-3 p-3 rounded-xl bg-[#f8fafc] border border-[#e5e7eb]">
                  <div className="w-6 h-6 rounded-full bg-[#e8f0ff] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <path
                        d="M2 6L5 9L10 3"
                        stroke="#245feb"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#0f1729]">
                      {o("psychSafety")}
                    </p>
                    <p className="text-xs text-[#6b7280] mt-0.5">
                      {o("psychSafetyDesc")}
                    </p>
                  </div>
                </div>

                <div className="flex gap-3 p-3 rounded-xl bg-[#f8fafc] border border-[#e5e7eb]">
                  <div className="w-6 h-6 rounded-full bg-[#fce7f3] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <path
                        d="M6 1l1.3 2.7L10 4.2l-2 2 .5 2.8L6 7.7l-2.5 1.3.5-2.8-2-2 2.7-.5z"
                        fill="#ec4899"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#0f1729]">
                      {o("positiveFeedback")}
                    </p>
                    <p className="text-xs text-[#6b7280] mt-0.5">
                      {o("positiveFeedbackDesc")}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-[#e5e7eb]">
                <button className="flex items-center gap-1.5 text-[#245feb] text-sm font-semibold hover:underline">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <circle
                      cx="7"
                      cy="7"
                      r="6"
                      stroke="#245feb"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M7 5v2M7 9h.01"
                      stroke="#245feb"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                  {o("howPacemaker")}
                </button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
