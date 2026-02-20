"use client";

import { useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Cell,
  Tooltip,
  ResponsiveContainer,
  LabelList,
} from "recharts";
import Link from "next/link";
import { useTranslations } from "next-intl";
import MilestoneModal from "@/components/MilestoneModal";
import { useLang } from "@/context/LanguageContext";
import { formatCurrency } from "@/lib/formatCurrency";

const BAR_RAW = [
  { value: 85, labelKey: "" as const, reached: false },
  { value: 130, labelKey: "" as const, reached: false },
  { value: 175, labelKey: "seedMoneySaved" as const, reached: false },
  { value: 230, labelKey: "" as const, reached: false },
  { value: 300, labelKey: "goalReached" as const, reached: true },
];

const TABS = ["1Y", "5Y", "10Y"] as const;

export default function GoalsPage() {
  const { lang } = useLang();
  const g = useTranslations("goals");
  const milestoneData = {
    icon: "✈️",
    title: g("travelMilestoneTitle"),
    desc: g("travelMilestoneDesc"),
    efsGain: 5,
    pct: 75,
    savedAmount: 7_500_000,
  };

  const GOALS = [
    {
      id: 1,
      icon: "🏠",
      label: g("goalBuyingHouse"),
      status: g("onTrack"),
      deadline: `${g("yearPrefix")}5${g("yearSuffix")}`,
      progress: 100,
      desc: g("goalBuyingDesc"),
    },
    {
      id: 2,
      icon: "✈️",
      label: g("goalTravelFund"),
      status: g("onTrack"),
      deadline: `${g("yearPrefix")}2${g("yearSuffix")}`,
      progress: 75,
      desc: g("goalTravelDesc"),
    },
  ];

  const barData = BAR_RAW.map((d, i) => ({
    ...d,
    year: `${g("yearPrefix")}${i + 1}${g("yearSuffix")}`,
    label: d.labelKey ? g(d.labelKey) : "",
  }));

  const [activeTab, setActiveTab] = useState<typeof TABS[number]>("5Y");
  const [showMilestone, setShowMilestone] = useState(false);

  return (
    <div className="fp-page">
      {showMilestone && (
        <MilestoneModal
          milestone={milestoneData}
          onClose={() => setShowMilestone(false)}
        />
      )}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">

        {/* 헤더 */}
        <div className="flex items-start justify-between mb-6">
          <div>
            <h1 className="text-xl font-semibold text-[#0f1729]">{g("title")}</h1>
            <p className="text-text-sub text-sm mt-1">
              {g("subtitle")}
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setShowMilestone(true)}
              className="flex items-center gap-2 px-3 py-2 rounded-lg border border-primary/30 bg-primary-light text-xs font-medium text-primary hover:bg-primary/10 transition-colors"
            >
              {g("milestone")}
            </button>
            <button className="flex items-center gap-2 px-3 py-2 rounded-lg border border-border bg-white text-xs font-medium text-text-main hover:bg-bg-alt transition-colors shadow-sm">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M7 1v8M4 6l3 3 3-3M1 10v1a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              {g("share")}
            </button>
          </div>
        </div>

        {/* 메인 그리드 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">

          {/* 성장 차트 카드 (2/3) */}
          <div className="lg:col-span-2 fp-card p-5">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-[10px] font-semibold text-text-sub uppercase tracking-wide mb-1">
                  {g("projectedGrowth")}
                </p>
                <div className="flex items-center gap-3">
                  <p className="text-2xl font-semibold text-[#0f1729]">{formatCurrency(300_000_000, lang)}</p>
                  <span className="text-xs font-semibold text-[#10b981] bg-[#d1fae5] px-2 py-0.5 rounded-full">
                    +426%
                  </span>
                </div>
              </div>
              <div className="flex gap-1">
                {TABS.map((tab, i) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                      activeTab === tab
                        ? "bg-primary text-white"
                        : "bg-bg-alt text-text-sub hover:bg-primary-light"
                    }`}
                  >
                    {i === 0 ? g("tab1") : i === 1 ? g("tab5") : g("tab10")}
                  </button>
                ))}
              </div>
            </div>

            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={barData} margin={{ top: 40, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="year" tick={{ fontSize: 12, fill: "#6b7280" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#6b7280" }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v}M`} />
                <Tooltip
                  formatter={(value) => [formatCurrency(Number(value) * 1_000_000, lang), g("projected")]}
                  contentStyle={{ borderRadius: "12px", border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.1)", fontSize: "11px", padding: "8px 12px" }}
                />
                <Bar dataKey="value" radius={[6, 6, 0, 0]} maxBarSize={60}>
                  {barData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={
                        entry.reached
                          ? "url(#greenGrad)"
                          : `rgba(74, 158, 255, ${0.35 + index * 0.1})`
                      }
                    />
                  ))}
                  <LabelList
                    dataKey="label"
                    position="top"
                    content={({ x, y, value, index }) => {
                      if (!value) return null;
                      const isGoal = barData[index as number]?.reached;
                      return (
                        <g>
                          <rect
                            x={Number(x) - 40}
                            y={Number(y) - 30}
                            width={80}
                            height={20}
                            rx={10}
                            fill={isGoal ? "var(--color-primary)" : "#0f1729"}
                          />
                          <text
                            x={Number(x)}
                            y={Number(y) - 16}
                            textAnchor="middle"
                            fontSize={9}
                            fontWeight="600"
                            fill="white"
                          >
                            {String(value)}
                          </text>
                        </g>
                      );
                    }}
                  />
                </Bar>
                <defs>
                  <linearGradient id="greenGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" />
                    <stop offset="100%" stopColor="#059669" />
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* 우측 카드들 (1/3) */}
          <div className="flex flex-col gap-4">
            {/* Current Pace */}
            <div className="fp-card p-4 flex-1">
              <div className="flex items-center justify-between mb-2">
                <p className="text-[10px] font-semibold text-text-sub uppercase tracking-wide">{g("currentPace")}</p>
                <div className="w-7 h-7 rounded-lg bg-primary-light flex items-center justify-center">
                  <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
                    <path d="M7 1l1.6 3.3L12 5.2l-2.5 2.4.6 3.4L7 9.3l-3.1 1.7.6-3.4L2 5.2l3.4-.9z" fill="var(--color-primary)"/>
                  </svg>
                </div>
              </div>
              <p className="text-lg font-semibold text-[#0f1729] mb-1">{g("aggressive")}</p>
              <p className="text-xs text-text-sub">
                {g("paceDesc")}{" "}
                <span className="text-[#10b981] font-semibold">+12%</span> {g("moreSaving")}
              </p>
            </div>

            {/* Risk Level */}
            <div className="fp-card p-4 flex-1">
              <div className="flex items-center justify-between mb-2">
                <p className="text-[10px] font-semibold text-text-sub uppercase tracking-wide">{g("riskLevel")}</p>
                <div className="w-7 h-7 rounded-lg bg-[#fff7ed] flex items-center justify-center">
                  <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
                    <path d="M7 2L2 11h10L7 2z" stroke="#f97316" strokeWidth="1.5" strokeLinejoin="round"/>
                    <path d="M7 6v2.5M7 10h.01" stroke="#f97316" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                </div>
              </div>
              <p className="text-lg font-semibold text-[#0f1729] mb-1">{g("medium")}</p>
              <p className="text-xs text-text-sub">
                {g("riskDesc")}
              </p>
            </div>

            {/* 시뮬레이션 바로가기 */}
            <Link
              href="/simulation"
              className="bg-primary-light rounded-2xl p-4 flex items-center gap-3 hover:bg-primary/10 hover:-translate-y-0.5 transition-all duration-200"
            >
              <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center text-white text-base">
                ⚡
              </div>
              <div>
                <p className="font-semibold text-primary text-sm">{g("runWhatIf")}</p>
                <p className="text-xs text-primary/70">{g("adjustPlan")}</p>
              </div>
            </Link>
          </div>
        </div>

        {/* 목표 상태 카드들 */}
        <div className="space-y-4">
          {GOALS.map((goal) => (
            <div
              key={goal.id}
              className="rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center gap-4 shadow-[0_2px_16px_rgba(0,0,0,0.06)]"
              style={{
                background: goal.progress === 100
                  ? "linear-gradient(135deg, #0f1729 0%, #1e2a4a 100%)"
                  : "white",
                border: goal.progress === 100 ? "none" : "1px solid #e5e7eb",
              }}
            >
              <div className="flex items-center gap-4 flex-1">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                  style={{ background: goal.progress === 100 ? "rgba(74,158,255,0.3)" : "var(--color-primary-light)" }}
                >
                  {goal.icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span
                      className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                        goal.progress === 100
                          ? "bg-[#10b981] text-white"
                          : "bg-[#d1fae5] text-[#059669]"
                      }`}
                    >
                      {goal.status}
                    </span>
                    <span className={`text-[10px] ${goal.progress === 100 ? "text-white/50" : "text-text-sub"}`}>
                      {g("target")}: {goal.deadline}
                    </span>
                  </div>
                  <p className={`text-base font-semibold mb-1 ${goal.progress === 100 ? "text-white" : "text-[#0f1729]"}`}>
                    {g("finalGoalStatus")}: {goal.label}
                  </p>
                  <p className={`text-xs ${goal.progress === 100 ? "text-white/70" : "text-text-sub"}`}>
                    {goal.desc}
                  </p>
                  <div className="mt-3">
                    <div className="flex justify-between mb-1">
                      <span className={`text-[10px] font-medium ${goal.progress === 100 ? "text-white/60" : "text-text-sub"}`}>{g("progress")}</span>
                      <span className={`text-[10px] font-semibold ${goal.progress === 100 ? "text-white" : "text-[#0f1729]"}`}>{goal.progress}%</span>
                    </div>
                    <div className={`h-1.5 rounded-full ${goal.progress === 100 ? "bg-white/20" : "bg-[#e5e7eb]"}`}>
                      <div
                        className="h-full rounded-full transition-all duration-700"
                        style={{
                          width: `${goal.progress}%`,
                          background: "var(--color-primary)",
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <Link
                href={`/goals/${goal.id}`}
                className="flex-shrink-0 flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-white font-medium text-xs hover:bg-primary-hover transition-colors"
              >
                {g("viewDetail")}
                <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
                  <path d="M2 7H12M8 3L12 7L8 11" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
