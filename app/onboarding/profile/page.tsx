"use client";

import { useState } from "react";
import Link from "next/link";
import { Suspense } from "react";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { getLocaleFromPathname, withLocale } from "@/lib/i18n";

function ProfileContent() {
  const o = useTranslations("onboarding");
  const pathname = usePathname();
  const locale = getLocaleFromPathname(pathname) ?? "ko";

  const [income, setIncome] = useState(5000000);
  const [assets, setAssets] = useState(50000000);
  const [expenses, setExpenses] = useState(2500000);
  const [debt, setDebt] = useState(0);

  const savings = Math.max(0, income - expenses);

  const formatKRW = (n: number) =>
    n >= 100000000
      ? `${(n / 100000000).toFixed(1)}억`
      : `${(n / 10000).toFixed(0)}만`;

  const fields = [
    { label: o("monthlyIncome"), value: income, setter: setIncome, min: 1000000, max: 50000000, step: 500000, emoji: "💰" },
    { label: o("totalCurrentAssets"), value: assets, setter: setAssets, min: 0, max: 2000000000, step: 5000000, emoji: "🏦" },
    { label: o("monthlyExpenses"), value: expenses, setter: setExpenses, min: 0, max: 10000000, step: 100000, emoji: "💸" },
    { label: o("totalDebt"), value: debt, setter: setDebt, min: 0, max: 500000000, step: 1000000, emoji: "📋" },
  ];

  return (
    <div className="min-h-[calc(100vh-64px)] bg-[#f4f6fb]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex gap-8">
          <div className="flex-1 min-w-0 max-w-2xl">
            {/* 진행바 */}
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold tracking-widest text-[#6b7280] uppercase">
                {o("step3of4")}
              </span>
              <span className="text-xs font-semibold text-[#6b7280]">{o("complete75")}</span>
            </div>
            <div className="w-full h-1.5 bg-[#e5e7eb] rounded-full mb-8">
              <div className="h-full bg-[#245feb] rounded-full" style={{ width: "75%" }} />
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0f1729] mb-3">
              {o("profileTitle")}
            </h1>
            <p className="text-[#6b7280] text-base mb-8">
              {o("profileSubtitle")}
            </p>

            {/* 입력 폼 */}
            <div className="space-y-5 mb-8">
              {fields.map(({ label, value, setter, min, max, step, emoji }) => (
                <div key={label} className="bg-white rounded-3xl p-5 shadow-[0_2px_16px_rgba(0,0,0,0.06)]">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{emoji}</span>
                      <span className="text-sm font-semibold text-[#0f1729]">{label}</span>
                    </div>
                    <span className="text-base font-bold text-[#245feb]">
                    {formatKRW(value)}원
                    </span>
                  </div>
                  <input
                    type="range"
                    min={min}
                    max={max}
                    step={step}
                    value={value}
                    onChange={(e) => setter(Number(e.target.value))}
                    className="w-full accent-[#245feb]"
                  />
                  <div className="flex justify-between text-xs text-[#6b7280] mt-1">
                    <span>{formatKRW(min)}</span>
                    <span>{formatKRW(max)}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* 월 저축 가능액 계산 */}
            <div className="bg-[#e8f0ff] rounded-3xl p-5 mb-8">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-[#245feb] uppercase tracking-wide mb-1">
                    {o("estimatedSavings")}
                  </p>
                  <p className="text-2xl font-extrabold text-[#245feb]">
                    {formatKRW(savings)}원
                  </p>
                  <p className="text-xs text-[#245feb]/70 mt-1">{o("incomeMinusExpenses")}</p>
                </div>
                <div className="w-14 h-14 rounded-full bg-[#245feb] flex items-center justify-center">
                  <span className="text-2xl">🚀</span>
                </div>
              </div>
            </div>

            {/* 하단 버튼 */}
            <div className="flex items-center gap-6">
              <Link
                href={withLocale("/onboarding/result", locale)}
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#245feb] text-white font-bold text-base hover:bg-[#1a4fd4] transition-all shadow-lg shadow-blue-200"
              >
                {o("generateRoadmap")}
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8H13M9 4L13 8L9 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
              <Link href={withLocale("/onboarding/goals", locale)} className="text-[#6b7280] text-sm font-medium hover:text-[#0f1729]">
                {o("back")}
              </Link>
            </div>
          </div>

          {/* 우측 사이드바 */}
          <aside className="hidden lg:block w-72 flex-shrink-0">
            <div className="bg-white rounded-3xl p-6 shadow-[0_2px_16px_rgba(0,0,0,0.06)]">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xl">🔒</span>
                <h3 className="font-bold text-[#0f1729] text-base">{o("dataSafeTitle")}</h3>
              </div>
              <p className="text-[#6b7280] text-sm leading-relaxed mb-4">
                {o("dataSafeDesc")}
              </p>
              <div className="space-y-3">
                {[o("safetyItems.item1"), o("safetyItems.item2"), o("safetyItems.item3")].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-sm text-[#0f1729]">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path d="M2 7L5.5 10.5L12 3.5" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

export default function ProfilePage() {
  return (
    <Suspense>
      <ProfileContent />
    </Suspense>
  );
}
