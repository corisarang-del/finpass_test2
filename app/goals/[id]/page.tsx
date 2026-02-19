"use client";

import { use } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
  ReferenceLine,
} from "recharts";
import { useTranslations } from "next-intl";
import { useLang } from "@/context/LanguageContext";
import { formatCurrency } from "@/lib/formatCurrency";

interface GoalDef {
  id: number;
  icon: string;
  labelKey: "goalBuyingHouse" | "goalTravelFund";
  descKey: "goalBuyingDesc" | "goalTravelDesc";
  current: number;
  target: number;
  deadlineYears: number;
  monthlySaving: number;
  color: string;
}

const GOALS: GoalDef[] = [
  {
    id: 1,
    icon: "🏠",
    labelKey: "goalBuyingHouse",
    descKey: "goalBuyingDesc",
    current: 50_000_000,
    target: 300_000_000,
    deadlineYears: 5,
    monthlySaving: 2_500_000,
    color: "#245feb",
  },
  {
    id: 2,
    icon: "✈️",
    labelKey: "goalTravelFund",
    descKey: "goalTravelDesc",
    current: 7_500_000,
    target: 10_000_000,
    deadlineYears: 2,
    monthlySaving: 2_500_000,
    color: "#10b981",
  },
];

function buildYearlyData(goal: GoalDef) {
  const rows = [];
  let acc = goal.current;
  const years = Math.max(goal.deadlineYears, 2);
  for (let y = 1; y <= years; y++) {
    acc = Math.min(acc + goal.monthlySaving * 12, goal.target);
    rows.push({ year: y, value: Math.round(acc / 1_000_000) });
  }
  return rows;
}

export default function GoalDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { lang } = useLang();
  const g = useTranslations("goals");
  const gd = useTranslations("goalDetail");
  const { id: rawId } = use(params);

  const id = Number(rawId);
  const goal = GOALS.find((g) => g.id === id);
  if (!goal) notFound();

  const pct = Math.round((goal.current / goal.target) * 100);
  const remaining = goal.target - goal.current;
  const yearlyData = buildYearlyData(goal);

  const basecampAmounts = [0.25, 0.5, 0.75, 1.0].map((f) => ({
    pct: Math.round(f * 100),
    amount: goal.target * f,
    reached: goal.current >= goal.target * f,
  }));

  return (
    <div className="min-h-[calc(100vh-64px)] bg-[#f4f6fb]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">

        {/* 헤더 */}
        <div className="flex items-center gap-3 mb-6">
          <Link href="/goals" className="text-sm font-semibold text-[#245feb] hover:underline">
            {gd("back")}
          </Link>
        </div>

        {/* 목표 요약 카드 */}
        <div className="bg-white rounded-3xl p-6 shadow-[0_2px_16px_rgba(0,0,0,0.06)] mb-5">
          <div className="flex items-center gap-4 mb-5">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0"
              style={{ background: `${goal.color}15` }}
            >
              {goal.icon}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-[#d1fae5] text-[#059669]">
                  {gd("onTrack")}
                </span>
                <span className="text-xs text-[#9ca3af]">
                  {gd("deadline")}: {goal.deadlineYears}{lang === "KO" ? "년" : "yr"}
                </span>
              </div>
              <h1 className="text-xl font-extrabold text-[#0f1729]">
                {g(goal.labelKey)}
              </h1>
              <p className="text-sm text-[#6b7280] mt-0.5">{g(goal.descKey)}</p>
            </div>
            <div className="text-right flex-shrink-0">
              <p className="text-3xl font-extrabold" style={{ color: goal.color }}>{pct}%</p>
              <p className="text-xs text-[#9ca3af] mt-0.5">{gd("progressLabel")}</p>
            </div>
          </div>

          {/* 진행 바 */}
          <div className="h-2.5 bg-[#f0f0f0] rounded-full overflow-hidden mb-3">
            <div
              className="h-full rounded-full transition-all duration-700"
              style={{ width: `${pct}%`, background: `linear-gradient(90deg, ${goal.color}, ${goal.color}99)` }}
            />
          </div>
          <div className="flex justify-between text-xs text-[#9ca3af] font-semibold">
            <span>{formatCurrency(goal.current, lang)}</span>
            <span>{gd("remaining")}: {formatCurrency(remaining, lang)}</span>
            <span>{gd("target")}: {formatCurrency(goal.target, lang)}</span>
          </div>
        </div>

        {/* 베이스캠프 경로 */}
        <div className="bg-white rounded-3xl p-6 shadow-[0_2px_16px_rgba(0,0,0,0.06)] mb-5">
          <p className="text-[10px] font-bold text-[#9ca3af] uppercase tracking-widest mb-5">
            {gd("basecampsTitle")}
          </p>
          <div className="relative">
            {/* 연결선 */}
            <div className="absolute top-6 left-6 right-6 h-0.5 bg-[#e5e7eb]" />
            <div
              className="absolute top-6 left-6 h-0.5 transition-all duration-700"
              style={{ width: `calc(${pct}% - 1.5rem)`, background: goal.color }}
            />
            <div className="relative flex justify-between">
              {basecampAmounts.map((bc, i) => (
                <div key={i} className="flex flex-col items-center gap-2 flex-1">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold border-4 z-10 relative transition-all"
                    style={{
                      background: bc.reached ? goal.color : "white",
                      borderColor: bc.reached ? goal.color : "#e5e7eb",
                      color: bc.reached ? "white" : "#9ca3af",
                    }}
                  >
                    {bc.reached ? "✓" : i + 1}
                  </div>
                  <p className="text-[10px] font-bold text-center" style={{ color: bc.reached ? goal.color : "#9ca3af" }}>
                    {gd(`basecamps.${i + 1}`)}
                  </p>
                  <p className="text-[10px] text-[#9ca3af] text-center">
                    {formatCurrency(bc.amount, lang)}
                  </p>
                  <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full ${bc.reached ? "bg-[#d1fae5] text-[#059669]" : "bg-[#f0f0f0] text-[#9ca3af]"}`}>
                    {gd(`basecampPcts.${i + 1}`)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 연도별 예상 자산 차트 */}
        <div className="bg-white rounded-3xl p-6 shadow-[0_2px_16px_rgba(0,0,0,0.06)] mb-5">
          <div className="flex items-center justify-between mb-5">
            <div>
              <p className="text-[10px] font-bold text-[#9ca3af] uppercase tracking-widest mb-1">
                {gd("projectionTitle")}
              </p>
              <p className="text-2xl font-extrabold text-[#0f1729]">
                {formatCurrency(goal.target, lang)}
                <span className="text-sm font-semibold text-[#9ca3af] ml-2">{gd("target")}</span>
              </p>
            </div>
            <div className="text-right text-xs text-[#9ca3af]">
              <p>{gd("monthlyLabel")}</p>
              <p className="font-extrabold text-[#245feb] text-sm">{formatCurrency(goal.monthlySaving, lang)}</p>
            </div>
          </div>

          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={yearlyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <XAxis
                dataKey="year"
                tick={{ fontSize: 12, fill: "#6b7280" }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => lang === "KO" ? `${v}년` : `Y${v}`}
              />
              <YAxis
                tick={{ fontSize: 11, fill: "#6b7280" }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `${v}M`}
              />
              <Tooltip
                formatter={(value) => [`${value}M`, gd("projectionTitle")]}
                contentStyle={{ borderRadius: "14px", border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.1)", fontSize: "12px", padding: "8px 12px" }}
              />
              <ReferenceLine
                y={Math.round(goal.target / 1_000_000)}
                stroke={goal.color}
                strokeDasharray="4 4"
                label={{ value: gd("target"), position: "right", fontSize: 10, fill: goal.color }}
              />
              <Bar dataKey="value" radius={[8, 8, 0, 0]} maxBarSize={60}>
                {yearlyData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={entry.value * 1_000_000 >= goal.target ? goal.color : `${goal.color}${(50 + index * 30).toString(16)}`}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* 하단 버튼 */}
        <Link
          href="/simulation"
          className="w-full flex items-center justify-center gap-2 py-4 rounded-3xl bg-[#245feb] text-white font-bold text-sm hover:bg-[#1a4fd4] active:scale-[0.97] transition-all shadow-lg shadow-blue-200/60"
        >
          {gd("runSimulation")}
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M2 7H12M8 3L12 7L8 11" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </Link>

      </div>
    </div>
  );
}
