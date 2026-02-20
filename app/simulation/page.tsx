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
import {
  Banknote,
  TrendingUp,
  Briefcase,
  Flame,
  RotateCcw,
  ArrowRight,
} from "lucide-react";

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
    if (yieldRate >= 12 || simSaving > 4000000) return { text: s("fireReady"), sub: s("fireSub"), icon: <Flame className="w-6 h-6 text-[#f97316]" /> };
    if (isPositive) return { text: s("greatProgress"), sub: s("greatSub"), icon: <TrendingUp className="w-6 h-6 text-primary" /> };
    return { text: s("onTrack"), sub: s("onTrackSub"), icon: <TrendingUp className="w-6 h-6 text-primary" /> };
  };
  const badge = getBadge();

  return (
    <div className="fp-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-col lg:flex-row gap-6">

          {/* 좌측 입력 패널 */}
          <div className="lg:w-[380px] flex-shrink-0">
            <h1 className="text-xl font-semibold text-[#0f1729] leading-tight mb-2">
              {s("headline1")}<br />
              {s("headline2").replace("2029", "")}<span className="text-primary">2029</span>
            </h1>
            <p className="text-text-sub text-xs mb-6">{s("subtitle")}</p>

            {/* Reduce Spending 슬라이더 */}
            <div className="fp-card p-4 mb-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-primary-light flex items-center justify-center text-primary">
                    <Banknote className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#0f1729] text-sm">{s("reduceSpending")}</p>
                    <p className="text-[10px] text-text-sub">{s("spendingDesc")}</p>
                  </div>
                </div>
                <span className="text-sm font-semibold text-primary bg-primary-light px-2.5 py-0.5 rounded-lg">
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
                className="w-full accent-primary h-2"
              />
              <div className="flex justify-between text-[10px] text-text-sub mt-1">
                <span>0%</span>
                <span>Max 50%</span>
              </div>
            </div>

            {/* Target Yield 슬라이더 */}
            <div className="fp-card p-4 mb-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#fff7ed] flex items-center justify-center text-[#f97316]">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#0f1729] text-sm">{s("targetYield")}</p>
                    <p className="text-[10px] text-text-sub">{s("yieldDesc")}</p>
                  </div>
                </div>
                <span className="text-sm font-semibold text-[#f97316] bg-[#fff7ed] px-2.5 py-0.5 rounded-lg">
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
              <div className="flex justify-between text-[10px] text-text-sub mt-1">
                <span>{s("conservative")}</span>
                <span>{s("aggressive")}</span>
              </div>
            </div>

            {/* Add Side Hustle 토글 */}
            <div className="fp-card p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#f3e8ff] flex items-center justify-center text-[#a855f7]">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#0f1729] text-sm">{s("sideHustle")}</p>
                    <p className="text-[10px] text-text-sub">{s("sideDesc")}</p>
                  </div>
                </div>
                <button
                  onClick={() => setSideHustle((v) => !v)}
                  className={`relative w-11 h-5 rounded-full transition-colors duration-200 motion-reduce:duration-0 ${
                    sideHustle ? "bg-primary" : "bg-[#d1d5db]"
                  }`}
                >
                  <span
                    className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform duration-200 motion-reduce:duration-0 ${
                      sideHustle ? "translate-x-6" : "translate-x-0.5"
                    }`}
                  />
                </button>
              </div>
              {sideHustle && (
                <p className="text-[10px] text-primary mt-2 font-medium">{s("sideActive")}</p>
              )}
            </div>
          </div>

          {/* 우측 결과 패널 */}
          <div className="flex-1 fp-card p-5">
            {/* 예측 자산 */}
            <div className="flex items-start justify-between mb-5">
              <div>
                <p className="text-[10px] font-semibold text-text-sub uppercase tracking-wide mb-1">
                  {s("predicted")}
                </p>
                <p className="text-2xl sm:text-3xl font-semibold text-[#0f1729] leading-none">
                  {formatCurrency(finalSim, lang)}
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <span
                    className={`flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                      isPositive
                        ? "bg-[#d1fae5] text-[#059669]"
                        : "bg-[#fee2e2] text-[#dc2626]"
                    }`}
                  >
                    {isPositive ? "↗" : "↘"} {formatDiff(diff)}
                  </span>
                  <span className="text-[10px] text-text-sub">{s("vsCurrentPath")}</span>
                </div>
              </div>
              <div className="text-right">
                <div className="flex justify-end mb-1">{badge.icon}</div>
                <p className="font-semibold text-[#0f1729] text-xs">{badge.text}</p>
                <p className="text-[10px] text-text-sub">{badge.sub}</p>
              </div>
            </div>

            {/* 범례 */}
            <div className="flex items-center gap-6 text-[10px] font-medium text-text-sub mb-4">
              <span className="flex items-center gap-2">
                <span className="w-6 h-0.5 bg-[#d1d5db] inline-block rounded" />
                {s("currentPath")}
              </span>
              <span className="flex items-center gap-2">
                <span className="w-6 h-0.5 bg-primary inline-block rounded" />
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
                  contentStyle={{ borderRadius: "12px", border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.1)", fontSize: "11px", padding: "8px 12px" }}
                />
                <Line type="monotone" dataKey="current" stroke="#d1d5db" strokeWidth={2} dot={false} />
                <Line
                  type="monotone"
                  dataKey="simulated"
                  stroke="var(--color-primary)"
                  strokeWidth={2}
                  dot={false}
                />
                <ReferenceDot
                  x="2029"
                  y={chartData[4].simulated}
                  r={5}
                  fill="var(--color-primary)"
                  stroke="white"
                  strokeWidth={2}
                  label={{
                    value: formatCurrency(chartData[4].simulated * 1_000_000, lang),
                    position: "top",
                    fontSize: 10,
                    fontWeight: 600,
                    fill: "#0f1729",
                    dy: -4,
                  }}
                />
              </LineChart>
            </ResponsiveContainer>

            {/* 하단 버튼 */}
            <div className="flex items-center justify-between mt-5 pt-4 border-t border-border">
              <button
                onClick={() => { setSpending(20); setYieldRate(8); setSideHustle(true); }}
                className="flex items-center gap-2 text-text-sub text-xs font-medium hover:text-[#0f1729] transition-colors motion-reduce:transition-none"
              >
                <RotateCcw className="w-3 h-3" />
                {s("reset")}
              </button>
              <Link
                href="/goals"
                className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-white font-medium text-sm hover:bg-primary-hover active:scale-[0.98] transition-all motion-reduce:transition-none motion-reduce:active:scale-100"
              >
                {s("lock")}
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>
        </div>

        {/* 하단 저작권 */}
        <p className="text-center text-[10px] text-text-muted mt-8">
          {s("footer")}
        </p>
      </div>
    </div>
  );
}
