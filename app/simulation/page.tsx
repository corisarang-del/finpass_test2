"use client";

import { useState, useMemo } from "react";
import { useLang } from "@/context/LanguageContext";
import { useTranslations } from "next-intl";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  ReferenceDot,
} from "recharts";
import Link from "next/link";
import { formatCurrency } from "@/lib/formatCurrency";

const BASE_ASSET = 57000000;
const MONTHLY_INCOME = 5000000;
const MONTHLY_EXPENSE = 2500000;
const BASE_SAVING = MONTHLY_INCOME - MONTHLY_EXPENSE;
const BASE_YIELD = 0.05;

function calcGrowth(
  initial: number,
  monthlySaving: number,
  annualYield: number,
  years: number
): number[] {
  const result = [initial];
  let val = initial;
  const monthlyYield = annualYield / 12;
  for (let y = 1; y <= years; y++) {
    for (let m = 0; m < 12; m++) {
      val = val * (1 + monthlyYield) + monthlySaving;
    }
    result.push(Math.round(val));
  }
  return result;
}

const YEARS = [2025, 2026, 2027, 2028, 2029];

export default function SimulationPage() {
  const { lang } = useLang();
  const s = useTranslations("simulation");
  const [spending, setSpending] = useState(20);
  const [yieldRate, setYieldRate] = useState(8);
  const [sideHustle, setSideHustle] = useState(true);

  const sideIncome = sideHustle ? 500000 : 0;

  const simSaving = useMemo(() => {
    const reducedExpense = MONTHLY_EXPENSE * (1 - spending / 100);
    return MONTHLY_INCOME - reducedExpense + sideIncome;
  }, [spending, sideIncome]);

  const currentPath = useMemo(
    () => calcGrowth(BASE_ASSET, BASE_SAVING, BASE_YIELD, 4),
    []
  );

  const simPath = useMemo(
    () => calcGrowth(BASE_ASSET, simSaving, yieldRate / 100, 4),
    [simSaving, yieldRate]
  );

  const chartData = useMemo(
    () => YEARS.map((year, i) => ({
      year: String(year),
      current: Math.round(currentPath[i] / 1000000),
      simulated: Math.round(simPath[i] / 1000000),
    })),
    [currentPath, simPath]
  );

  const finalSim = simPath[4];
  const finalCurrent = currentPath[4];
  const diff = finalSim - finalCurrent;
  const isPositive = diff > 0;

  const formatDiff = (n: number) => `${n >= 0 ? "+" : "-"}${formatCurrency(Math.abs(n), lang)}`;

  const getBadge = () => {
    if (yieldRate >= 12 || simSaving > 4000000) return { text: s("fireReady"), sub: s("fireSub"), icon: "🔥" };
    if (isPositive) return { text: s("greatProgress"), sub: s("greatSub"), icon: "💪" };
    return { text: s("onTrack"), sub: s("onTrackSub"), icon: "📈" };
  };
  const badge = getBadge();

  return (
    <div className="fp-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-col lg:flex-row gap-6">

          {/* 좌측 입력 패널 */}
          <div className="lg:w-[380px] flex-shrink-0">
            <h1 className="text-3xl font-extrabold text-[#0f1729] leading-tight mb-2">
              {s("headline1")}<br />
              {s("headline2").replace("2029", "")}<span className="text-[#245feb]">2029</span>
            </h1>
            <p className="text-[#6b7280] text-sm mb-7">{s("subtitle")}</p>

            {/* Reduce Spending 슬라이더 */}
            <div className="fp-card p-5 mb-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#e8f0ff] flex items-center justify-center text-lg">
                    💰
                  </div>
                  <div>
                    <p className="font-bold text-[#0f1729] text-sm">{s("reduceSpending")}</p>
                    <p className="text-xs text-[#6b7280]">{s("spendingDesc")}</p>
                  </div>
                </div>
                <span className="text-base font-extrabold text-[#245feb] bg-[#e8f0ff] px-3 py-1 rounded-lg">
                  {spending}%
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={50}
                step={1}
                value={spending}
                onChange={(e) => setSpending(Number(e.target.value))}
                className="w-full accent-[#245feb] h-2"
              />
              <div className="flex justify-between text-xs text-[#6b7280] mt-1">
                <span>0%</span>
                <span>Max 50%</span>
              </div>
            </div>

            {/* Target Yield 슬라이더 */}
            <div className="fp-card p-5 mb-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#fff7ed] flex items-center justify-center text-lg">
                    📈
                  </div>
                  <div>
                    <p className="font-bold text-[#0f1729] text-sm">{s("targetYield")}</p>
                    <p className="text-xs text-[#6b7280]">{s("yieldDesc")}</p>
                  </div>
                </div>
                <span className="text-base font-extrabold text-[#f97316] bg-[#fff7ed] px-3 py-1 rounded-lg">
                  {yieldRate}.0%
                </span>
              </div>
              <input
                type="range"
                min={2}
                max={15}
                step={0.5}
                value={yieldRate}
                onChange={(e) => setYieldRate(Number(e.target.value))}
                className="w-full accent-[#f97316] h-2"
              />
              <div className="flex justify-between text-xs text-[#6b7280] mt-1">
                <span>{s("conservative")}</span>
                <span>{s("aggressive")}</span>
              </div>
            </div>

            {/* Add Side Hustle 토글 */}
            <div className="fp-card p-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#f3e8ff] flex items-center justify-center text-lg">
                    💼
                  </div>
                  <div>
                    <p className="font-bold text-[#0f1729] text-sm">{s("sideHustle")}</p>
                    <p className="text-xs text-[#6b7280]">{s("sideDesc")}</p>
                  </div>
                </div>
                <button
                  onClick={() => setSideHustle((v) => !v)}
                  className={`relative w-12 h-6 rounded-full transition-colors duration-200 ${
                    sideHustle ? "bg-[#245feb]" : "bg-[#d1d5db]"
                  }`}
                >
                  <span
                    className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform duration-200 ${
                      sideHustle ? "translate-x-7" : "translate-x-1"
                    }`}
                  />
                </button>
              </div>
              {sideHustle && (
                <p className="text-xs text-[#245feb] mt-2 font-medium">{s("sideActive")}</p>
              )}
            </div>
          </div>

          {/* 우측 결과 패널 */}
          <div className="flex-1 fp-card p-6">
            {/* 예측 자산 */}
            <div className="flex items-start justify-between mb-6">
              <div>
                <p className="text-xs font-bold text-[#6b7280] uppercase tracking-widest mb-2">
                  {s("predicted")}
                </p>
                <p className="text-4xl sm:text-5xl font-extrabold text-[#0f1729] leading-none">
                  {formatCurrency(finalSim, lang)}
                </p>
                <div className="flex items-center gap-2 mt-3">
                  <span
                    className={`flex items-center gap-1 text-sm font-bold px-3 py-1 rounded-full ${
                      isPositive
                        ? "bg-[#d1fae5] text-[#059669]"
                        : "bg-[#fee2e2] text-[#dc2626]"
                    }`}
                  >
                    {isPositive ? "↗" : "↘"} {formatDiff(diff)}
                  </span>
                  <span className="text-xs text-[#6b7280]">{s("vsCurrentPath")}</span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-3xl mb-1">{badge.icon}</div>
                <p className="font-bold text-[#0f1729] text-sm">{badge.text}</p>
                <p className="text-xs text-[#6b7280]">{badge.sub}</p>
              </div>
            </div>

            {/* 범례 */}
            <div className="flex items-center gap-6 text-xs font-semibold text-[#6b7280] mb-4">
              <span className="flex items-center gap-2">
                <span className="w-8 h-0.5 bg-[#d1d5db] inline-block rounded" />
                {s("currentPath")}
              </span>
              <span className="flex items-center gap-2">
                <span className="w-8 h-0.5 bg-[#245feb] inline-block rounded" />
                {s("simulated")}
              </span>
            </div>

            {/* 라인 차트 */}
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={chartData} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
                <XAxis
                  dataKey="year"
                  tick={{ fontSize: 12, fill: "#6b7280" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fontSize: 11, fill: "#6b7280" }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `₩${v}M`}
                />
                <Tooltip
                  formatter={(value, name) => [
                    formatCurrency(Number(value) * 1_000_000, lang),
                    name === "current" ? s("currentPath") : s("simulated"),
                  ]}
                  contentStyle={{ borderRadius: "14px", border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.1)", fontSize: "12px", padding: "8px 12px" }}
                />
                <Line type="monotone" dataKey="current" stroke="#d1d5db" strokeWidth={2} dot={false} />
                <Line
                  type="monotone"
                  dataKey="simulated"
                  stroke="#245feb"
                  strokeWidth={2.5}
                  dot={false}
                />
                <ReferenceDot
                  x="2029"
                  y={chartData[4].simulated}
                  r={6}
                  fill="#245feb"
                  stroke="white"
                  strokeWidth={2}
                  label={{
                    value: formatCurrency(chartData[4].simulated * 1_000_000, lang),
                    position: "top",
                    fontSize: 11,
                    fontWeight: 700,
                    fill: "#0f1729",
                    dy: -4,
                  }}
                />
              </LineChart>
            </ResponsiveContainer>

            {/* 하단 버튼 */}
            <div className="flex items-center justify-between mt-6 pt-5 border-t border-[#e5e7eb]">
              <button
                onClick={() => { setSpending(20); setYieldRate(8); setSideHustle(true); }}
                className="flex items-center gap-2 text-[#6b7280] text-sm font-semibold hover:text-[#0f1729] transition-colors"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M1 7a6 6 0 1 0 6-6 6 6 0 0 0-4.5 2M1 1v4h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                {s("reset")}
              </button>
              <Link
                href="/goals"
                className="flex items-center gap-2 px-6 py-3 rounded-full bg-[#245feb] text-white font-bold text-sm hover:bg-[#1a4fd4] active:scale-[0.97] transition-all shadow-lg shadow-blue-200/60"
              >
                {s("lock")}
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M2 7H12M8 3L12 7L8 11" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
            </div>
          </div>
        </div>

        {/* 하단 저작권 */}
        <p className="text-center text-xs text-[#6b7280] mt-10">
          {s("footer")}
        </p>
      </div>
    </div>
  );
}
