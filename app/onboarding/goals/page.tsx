"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { useTranslations } from "next-intl";
import { getLocaleFromPathname, withLocale } from "@/lib/i18n";

const GOAL_PRESETS = [
  { id: "home" as const, icon: "🏠", defaultAmount: 300000000, defaultMonths: 60 },
  { id: "retire" as const, icon: "🌴", defaultAmount: 1000000000, defaultMonths: 120 },
  { id: "travel" as const, icon: "✈️", defaultAmount: 10000000, defaultMonths: 24 },
  { id: "emergency" as const, icon: "🛡️", defaultAmount: 30000000, defaultMonths: 18 },
];

function GoalsContent() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const values = (searchParams.get("values")?.split(",") || []).filter((value) =>
    ["financial-freedom", "home-ownership", "travel", "early-retirement", "generational-wealth", "debt-free"].includes(value)
  );
  const o = useTranslations("onboarding");
  const locale = getLocaleFromPathname(pathname) ?? "ko";

  const getPresetLabel = (id: "home" | "retire" | "travel" | "emergency") => {
    const map = {
      home: o("presetHome"),
      retire: o("presetRetire"),
      travel: o("presetTravel"),
      emergency: o("presetEmergency"),
    };
    return map[id];
  };

  const [goals, setGoals] = useState<{ id: number; name: string; amount: number; months: number; icon: string }[]>([
    { id: 1, name: o("presetHome"), amount: 300000000, months: 60, icon: "🏠" },
  ]);

  const addGoal = () => {
    setGoals((prev) => [
      ...prev,
      { id: Date.now(), name: "", amount: 100000000, months: 36, icon: "🎯" },
    ]);
  };

  const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

  const sanitizeGoalName = (value: string) =>
    value.replace(/[<>]/g, "").slice(0, 40);

  const updateGoal = (id: number, field: string, value: string | number) => {
    setGoals((prev) =>
      prev.map((g) => {
        if (g.id !== id) return g;
        if (field === "name" && typeof value === "string") {
          return { ...g, name: sanitizeGoalName(value) };
        }
        if (field === "amount" && typeof value === "number") {
          return { ...g, amount: clamp(value, 10000000, 2000000000) };
        }
        if (field === "months" && typeof value === "number") {
          return { ...g, months: clamp(value, 6, 240) };
        }
        return g;
      })
    );
  };

  const removeGoal = (id: number) => {
    setGoals((prev) => prev.filter((g) => g.id !== id));
  };

  const formatKRW = (n: number) =>
    n >= 100000000
      ? `${(n / 100000000).toFixed(0)}억원`
      : `${(n / 10000).toFixed(0)}만원`;

  const formatDuration = (months: number) =>
    months >= 12
      ? `${o("yearPrefix")}${Math.floor(months / 12)}${o("yearSuffix")}`
      : `${months}${o("monthSuffix")}`;

  return (
    <div className="min-h-[calc(100vh-64px)] bg-[#f4f6fb]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex gap-8">
          <div className="flex-1 min-w-0 max-w-2xl">
            {/* 진행바 */}
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold tracking-widest text-[#6b7280] uppercase">
                {o("step2of4")}
              </span>
              <span className="text-xs font-semibold text-[#6b7280]">
                {o("complete50")}
              </span>
            </div>
            <div className="w-full h-1.5 bg-[#e5e7eb] rounded-full mb-8">
              <div className="h-full bg-[#245feb] rounded-full" style={{ width: "50%" }} />
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0f1729] mb-3">
              {o("goalsTitle")}
            </h1>
            <p className="text-[#6b7280] text-base mb-8">
              {o("goalsSubtitle")}
            </p>

            {/* 목표 카드들 */}
            <div className="space-y-4 mb-6">
              {goals.map((goal) => (
                <div
                  key={goal.id}
                  className="bg-white rounded-3xl p-5 shadow-[0_2px_16px_rgba(0,0,0,0.06)]"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{goal.icon}</span>
                      <input
                        type="text"
                        value={goal.name}
                        onChange={(e) => updateGoal(goal.id, "name", e.target.value)}
                        placeholder={o("goalNamePlaceholder")}
                        className="font-bold text-[#0f1729] text-lg bg-transparent border-none outline-none placeholder:text-[#d1d5db]"
                      />
                    </div>
                    {goals.length > 1 && (
                      <button
                        onClick={() => removeGoal(goal.id)}
                        className="text-[#6b7280] hover:text-red-500 transition-colors"
                      >
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                          <path d="M2 4h12M5 4V2h6v2M6 7v5M10 7v5M3 4l1 9h8l1-9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-[#6b7280] uppercase tracking-wide">
                        {o("targetAmountLabel")}
                      </label>
                      <div className="mt-1 flex items-center gap-2">
                        <input
                          type="range"
                          min="10000000"
                          max="2000000000"
                          step="10000000"
                          value={goal.amount}
                          onChange={(e) => updateGoal(goal.id, "amount", Number(e.target.value))}
                          className="flex-1 accent-[#245feb]"
                        />
                        <span className="text-sm font-bold text-[#245feb] min-w-[60px] text-right">
                          {formatKRW(goal.amount)}
                        </span>
                      </div>
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-[#6b7280] uppercase tracking-wide">
                        {o("timeFrameLabel")}
                      </label>
                      <div className="mt-1 flex items-center gap-2">
                        <input
                          type="range"
                          min="6"
                          max="240"
                          step="6"
                          value={goal.months}
                          onChange={(e) => updateGoal(goal.id, "months", Number(e.target.value))}
                          className="flex-1 accent-[#245feb]"
                        />
                        <span className="text-sm font-bold text-[#245feb] min-w-[50px] text-right">
                          {formatDuration(goal.months)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* 목표 추가 버튼 */}
            <button
              onClick={addGoal}
              className="w-full py-4 rounded-2xl border-2 border-dashed border-[#245feb]/30 text-[#245feb] font-semibold text-sm hover:bg-[#e8f0ff] transition-colors mb-8"
            >
              {o("addAnotherGoal")}
            </button>

            {/* 하단 버튼 */}
            <div className="flex items-center gap-6">
              <Link
                href={withLocale(`/onboarding/profile?values=${values.join(",")}`, locale)}
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#245feb] text-white font-bold text-base hover:bg-[#1a4fd4] transition-all shadow-lg shadow-blue-200"
              >
                {o("nextFinances")}
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8H13M9 4L13 8L9 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
              <Link href={withLocale("/onboarding/values", locale)} className="text-[#6b7280] text-sm font-medium hover:text-[#0f1729]">
                {o("back")}
              </Link>
            </div>
          </div>

          {/* 우측 사이드바 */}
          <aside className="hidden lg:block w-72 flex-shrink-0">
            <div className="bg-white rounded-3xl p-6 shadow-[0_2px_16px_rgba(0,0,0,0.06)]">
              <h3 className="font-bold text-[#0f1729] text-base mb-4">{o("quickAddGoals")}</h3>
              <div className="space-y-2">
                {GOAL_PRESETS.map((preset) => {
                  const label = getPresetLabel(preset.id);
                  return (
                    <button
                      key={preset.id}
                      onClick={() =>
                        setGoals((prev) => [
                          ...prev,
                          { id: Date.now(), name: label, amount: preset.defaultAmount, months: preset.defaultMonths, icon: preset.icon },
                        ])
                      }
                      className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-[#f8fafc] border border-[#e5e7eb] transition-colors text-left"
                    >
                      <span className="text-xl">{preset.icon}</span>
                      <div>
                        <p className="text-sm font-semibold text-[#0f1729]">{label}</p>
                        <p className="text-xs text-[#6b7280]">{formatKRW(preset.defaultAmount)} · {formatDuration(preset.defaultMonths)}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

export default function GoalsPage() {
  return (
    <Suspense>
      <GoalsContent />
    </Suspense>
  );
}
