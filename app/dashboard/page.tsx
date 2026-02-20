"use client";

import Link from "next/link";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useTranslations } from "next-intl";
import { useLang } from "@/context/LanguageContext";
import { formatCurrency } from "@/lib/formatCurrency";

const growthData = [
  { year: "2025", current: 50, projected: 50 },
  { year: "2026", current: 72, projected: 85 },
  { year: "2027", current: 96, projected: 130 },
  { year: "2028", current: 122, projected: 185 },
  { year: "2029", current: 150, projected: 255 },
];

function EfsRing({ score }: { score: number }) {
  const r = 36;
  const circ = 2 * Math.PI * r;
  const filled = (score / 100) * circ;
  return (
    <svg width="88" height="88" viewBox="0 0 88 88">
      <circle cx="44" cy="44" r={r} fill="none" stroke="#e5e7eb" strokeWidth="7" />
      <circle
        cx="44" cy="44" r={r}
        fill="none"
        stroke="var(--color-primary)"
        strokeWidth="7"
        strokeLinecap="round"
        strokeDasharray={`${filled} ${circ}`}
        strokeDashoffset={circ * 0.25}
        style={{ transition: "stroke-dasharray 1s ease" }}
      />
      <text x="44" y="47" textAnchor="middle" fontSize="16" fontWeight="600" fill="#0f1729">{score}</text>
      <text x="44" y="59" textAnchor="middle" fontSize="8" fontWeight="600" fill="#9ca3af" letterSpacing="0.5">EFS</text>
    </svg>
  );
}

export default function DashboardPage() {
  const { lang } = useLang();
  const d = useTranslations("dashboard");
  const currentAssets = 57_000_000;
  const projectedAssets = 255_000_000;
  const monthSaved = 2_500_000;

  const goals = [
    { id: 1, icon: "🏠", label: d("goalBuyHouse"), target: 300000000, current: 50000000, deadline: "2029", color: "var(--color-primary)" },
    { id: 2, icon: "✈️", label: d("goalTravelFund"), target: 10000000, current: 7500000, deadline: "2026", color: "#10b981" },
  ];

  return (
    <div className="min-h-[calc(100vh-64px)] bg-[#f4f6fb]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">

        {/* ── 헤더 ── */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-text-muted uppercase tracking-wide mb-1">
              FinPass
            </p>
            <h1 className="text-lg font-semibold text-[#0f1729] leading-tight">
              {d("greeting")}
            </h1>
            <p className="text-xs text-text-sub mt-0.5">{d("subtitle")}</p>
          </div>
          <Link
            href="/simulation"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-white text-xs font-medium hover:bg-primary-hover active:scale-[0.98] transition-all"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M1 10L5 6L8 9L13 3" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            {d("runSim")}
          </Link>
        </div>

        {/* ── 요약 카드 3개 ── */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

          {/* EFS 카드 */}
          <Link
            href="/vision-board"
            className="group bg-white rounded-2xl p-4 shadow-[0_2px_16px_rgba(0,0,0,0.06)] hover:shadow-[0_4px_24px_rgba(36,95,235,0.12)] hover:-translate-y-0.5 transition-all duration-200 flex items-center gap-4"
          >
            <EfsRing score={72} />
            <div className="flex-1 min-w-0">
              <p className="text-[10px] font-semibold text-text-muted uppercase tracking-wide mb-1">{d("efsScore")}</p>
              <p className="text-xl font-semibold text-primary leading-none">72</p>
              <span className="inline-block mt-1.5 text-[10px] font-medium text-[#10b981] bg-[#ecfdf5] px-2 py-0.5 rounded-full">
                {d("efsGrade")}
              </span>
              <p className="text-[10px] text-text-muted mt-1 group-hover:text-primary transition-colors truncate">
                {d("efsLink")}
              </p>
            </div>
          </Link>

          {/* 총 자산 카드 */}
          <div className="bg-white rounded-2xl p-4 shadow-[0_2px_16px_rgba(0,0,0,0.06)]">
            <p className="text-[10px] font-semibold text-text-muted uppercase tracking-wide mb-2">{d("totalAssets")}</p>
            <p className="text-xl font-semibold text-[#0f1729] leading-none">{formatCurrency(currentAssets, lang)}</p>
            <span className="inline-block mt-2 text-[10px] font-medium text-[#10b981] bg-[#ecfdf5] px-2 py-0.5 rounded-full">
              +14% {d("vsLastYear")}
            </span>
            <div className="mt-3">
              <div className="flex justify-between items-center mb-1.5">
                <span className="text-[10px] text-text-muted">19% {d("ofGoal")}</span>
              </div>
              <div className="h-1.5 bg-[#f0f0f0] rounded-full overflow-hidden">
                <div className="h-full bg-primary rounded-full" style={{ width: "19%" }} />
              </div>
            </div>
          </div>

          {/* 이번 달 저축 카드 */}
          <div className="bg-white rounded-2xl p-4 shadow-[0_2px_16px_rgba(0,0,0,0.06)]">
            <p className="text-[10px] font-semibold text-text-muted uppercase tracking-wide mb-2">{d("thisMonth")}</p>
            <p className="text-xl font-semibold text-[#0f1729] leading-none">{formatCurrency(monthSaved, lang)}</p>
            <p className="text-[10px] text-text-muted mt-2">{d("savedSoFar")}</p>
            <div className="mt-3">
              <div className="flex justify-between items-center mb-1.5">
                <span className="text-[10px] text-text-muted">83% {d("ofTarget")}</span>
                <span className="text-[10px] font-semibold text-[#10b981]">83%</span>
              </div>
              <div className="h-1.5 bg-[#f0f0f0] rounded-full overflow-hidden">
                <div className="h-full bg-[#10b981] rounded-full" style={{ width: "83%" }} />
              </div>
            </div>
          </div>
        </div>

        {/* ── 성장 차트 ── */}
        <div className="bg-white rounded-2xl p-5 shadow-[0_2px_16px_rgba(0,0,0,0.06)]">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-[10px] font-semibold text-text-muted uppercase tracking-wide mb-1">{d("projectedGrowth")}</p>
              <div className="flex items-baseline gap-3">
                <p className="text-xl font-semibold text-[#0f1729]">
                  {formatCurrency(projectedAssets, lang)}
                </p>
                <span className="text-[10px] font-semibold text-[#10b981] bg-[#ecfdf5] px-2 py-0.5 rounded-full">
                  +410%
                </span>
              </div>
            </div>
            <div className="flex items-center gap-4 mt-1">
              <span className="flex items-center gap-1.5 text-[10px] font-medium text-text-muted">
                <span className="w-3 h-[2px] bg-[#d1d5db] inline-block rounded-full" />
                {d("currentPath")}
              </span>
              <span className="flex items-center gap-1.5 text-[10px] font-medium text-text-sub">
                <span className="w-3 h-[2px] bg-primary inline-block rounded-full" />
                {d("pacemaker")}
              </span>
            </div>
          </div>

          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={growthData} margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
              <defs>
                <linearGradient id="gCurrent" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#d1d5db" stopOpacity={0.25} />
                  <stop offset="100%" stopColor="#d1d5db" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gProjected" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--color-primary)" stopOpacity={0.15} />
                  <stop offset="100%" stopColor="var(--color-primary)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="year" tick={{ fontSize: 10, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: "#9ca3af" }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v}M`} />
              <Tooltip
                formatter={(value, name) => [`${value}M`, name === "current" ? d("currentPath") : d("pacemaker")]}
                contentStyle={{ borderRadius: "12px", border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.1)", fontSize: "11px", padding: "8px 12px" }}
                cursor={{ stroke: "#e5e7eb", strokeWidth: 1 }}
              />
              <Area type="monotone" dataKey="current" stroke="#d1d5db" strokeWidth={1.5} fill="url(#gCurrent)" dot={false} />
              <Area type="monotone" dataKey="projected" stroke="var(--color-primary)" strokeWidth={2} fill="url(#gProjected)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* ── 목표 ── */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-[#0f1729]">{d("yourGoals")}</h2>
            <Link href="/goals" className="text-[11px] font-medium text-primary hover:underline">
              {d("viewAll")}
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {goals.map((goal) => {
              const pct = Math.round((goal.current / goal.target) * 100);
              return (
                <div
                  key={goal.id}
                  className="bg-white rounded-2xl p-4 shadow-[0_2px_16px_rgba(0,0,0,0.06)] hover:shadow-[0_4px_24px_rgba(0,0,0,0.09)] hover:-translate-y-0.5 transition-all duration-200"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
                      style={{ background: goal.color === "var(--color-primary)" ? "var(--color-primary-light)" : `${goal.color}15` }}
                    >
                      {goal.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-[#0f1729] text-sm truncate">{goal.label}</p>
                      <p className="text-[10px] text-text-muted mt-0.5">{d("target")}: {goal.deadline}</p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="text-base font-semibold" style={{ color: goal.color === "var(--color-primary)" ? "var(--color-primary)" : goal.color }}>{pct}%</p>
                      <p className="text-[10px] text-text-muted">{formatCurrency(goal.current, lang)} / {formatCurrency(goal.target, lang)}</p>
                    </div>
                  </div>

                  <div className="h-1.5 bg-[#f0f0f0] rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{
                        width: `${pct}%`,
                        background: goal.color === "var(--color-primary)" ? "var(--color-primary)" : goal.color,
                      }}
                    />
                  </div>
                  <p className="text-[10px] text-text-muted mt-2">
                    {formatCurrency(goal.target - goal.current, lang)} {d("remaining")}
                  </p>
                  <Link
                    href={`/goals/${goal.id}`}
                    className="inline-flex mt-2 text-[10px] font-medium text-primary hover:underline"
                  >
                    {d("viewDetail")}
                  </Link>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
