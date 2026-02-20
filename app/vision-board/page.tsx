"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import {
  Sprout,
  Home,
  TrendingUp,
  TreeDeciduous,
  Apple,
  Target,
  RefreshCw,
  Star,
  Bot,
  Leaf,
  Sparkles,
  Banknote,
  Calendar,
  Plane,
} from "lucide-react";

const VISION_IMAGES = [
  {
    keyword: "financial-freedom",
    url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
  },
  {
    keyword: "home-ownership",
    url: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&q=80",
  },
  {
    keyword: "early-retirement",
    url: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&q=80",
  },
  {
    keyword: "coast",
    url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80",
  },
];

const WEEKLY_EFS_DATA = [65, 68, 67, 71, 72, 74, 72];

const EFS_LEVEL = {
  score: 72,
  color: "var(--color-primary)",
  nextGradeScore: 81,
};

export default function VisionBoardPage() {
  const vb = useTranslations("visionBoard");
  const [currentImage, setCurrentImage] = useState(0);
  const [msgIndex, setMsgIndex] = useState(0);
  const [saved, setSaved] = useState(false);

  const messages = [vb("messages.message1"), vb("messages.message2"), vb("messages.message3"), vb("messages.message4")];
  const tips = [
    { icon: <Banknote className="w-5 h-5" />, text: vb("tips.tip1.text"), impact: vb("tips.tip1.impact") },
    { icon: <Calendar className="w-5 h-5" />, text: vb("tips.tip2.text"), impact: vb("tips.tip2.impact") },
    { icon: <Target className="w-5 h-5" />, text: vb("tips.tip3.text"), impact: vb("tips.tip3.impact") },
  ];

  const selectedValues = [
    { id: "financial-freedom", label: vb("valueFinancialFreedom"), icon: <Sprout className="w-4 h-4" /> },
    { id: "home-ownership", label: vb("valueHomeOwnership"), icon: <Home className="w-4 h-4" /> },
    { id: "early-retirement", label: vb("valueEarlyRetirement"), icon: <TrendingUp className="w-4 h-4" /> },
  ];

  const weekDays = [vb("weekDays.mon"), vb("weekDays.tue"), vb("weekDays.wed"), vb("weekDays.thu"), vb("weekDays.fri"), vb("weekDays.sat"), vb("weekDays.sun")];
  const weeklyEfs = WEEKLY_EFS_DATA.map((score, i) => ({ day: weekDays[i], score }));

  const regenerate = () => {
    setCurrentImage((prev) => (prev + 1) % VISION_IMAGES.length);
    setMsgIndex((prev) => (prev + 1) % messages.length);
    setSaved(false);
  };

  return (
    <div className="min-h-[calc(100vh-64px)] bg-[#f4f6fb]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-lg font-semibold text-[#0f1729] mb-2">{vb("title")}</h1>
            <div className="flex flex-wrap gap-2">
              {selectedValues.map((v) => (
                <span
                  key={v.id}
                  className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-primary-light text-primary text-xs font-medium"
                >
                  <span className="flex-shrink-0">{v.icon}</span>
                  {v.label}
                </span>
              ))}
              <button className="px-3 py-1 rounded-lg border border-dashed border-primary/40 text-primary text-xs font-medium hover:bg-primary-light transition-colors">
                {vb("editValues")}
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 mb-6">
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl shadow-[0_2px_16px_rgba(0,0,0,0.06)] overflow-hidden">
              <div className="relative h-72 sm:h-96">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-all duration-700 motion-reduce:duration-0"
                  style={{ backgroundImage: `url(${VISION_IMAGES[currentImage].url})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                <div className="absolute top-4 left-4 flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-black/40 backdrop-blur-sm text-white text-[10px] font-semibold">
                  <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                    <path d="M6 1l1 2.5L9.5 4 7.5 6l.5 2.5L6 7.2 3.5 8.5 4 6 2 4l2.5-.5z" fill="white"/>
                  </svg>
                  {vb("aiVision")}
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <p className="text-white/70 text-[10px] font-medium mb-1">{vb("dreamLife")}</p>
                  <p className="text-white text-lg font-semibold">
                    {selectedValues[currentImage % selectedValues.length]?.label ?? ""}
                  </p>
                </div>
              </div>

              <div className="p-4 flex items-center justify-between">
                <div className="flex gap-2">
                  <button
                    onClick={regenerate}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg bg-primary text-white text-xs font-medium hover:bg-primary-hover transition-colors"
                  >
                    <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
                      <path d="M1 7a6 6 0 1 0 6-6 6 6 0 0 0-4.5 2M1 1v4h4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    {vb("newVision")}
                  </button>
                  <button
                    onClick={() => setSaved(true)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium border transition-colors ${
                      saved
                        ? "bg-[#d1fae5] text-[#059669] border-[#059669]/20"
                        : "bg-white text-[#0f1729] border-border hover:bg-bg-alt"
                    }`}
                  >
                    <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
                      <path d="M7 1l1.6 3.3L12 5.2l-2.5 2.4.6 3.4L7 9.3l-3.1 1.7.6-3.4L2 5.2l3.4-.9z" stroke="currentColor" strokeWidth="1.5" fill={saved ? "currentColor" : "none"}/>
                    </svg>
                    {saved ? vb("saved") : vb("save")}
                  </button>
                </div>

                <div className="flex gap-1.5">
                  {VISION_IMAGES.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => { setCurrentImage(i); setSaved(false); }}
                      className={`w-2 h-2 rounded-full transition-colors ${i === currentImage ? "bg-primary" : "bg-[#d1d5db]"}`}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-4 bg-white rounded-xl border border-border p-4 shadow-sm">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center flex-shrink-0 text-white">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] font-semibold text-primary mb-1">{vb("pacemaker")}</p>
                  <p className="text-[#0f1729] font-medium text-sm leading-relaxed">
                    {messages[msgIndex]}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 flex flex-col gap-4">
            <div className="bg-white rounded-2xl shadow-[0_2px_16px_rgba(0,0,0,0.06)] p-4">
              <p className="text-[10px] font-semibold text-text-sub uppercase tracking-wide mb-3">
                {vb("efsTitle")}
              </p>

              <div className="flex items-center gap-4 mb-4">
                <div className="relative w-20 h-20 flex-shrink-0">
                  <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                    <circle cx="50" cy="50" r="40" fill="none" stroke="#e5e7eb" strokeWidth="10" />
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      fill="none"
                      stroke="var(--color-primary)"
                      strokeWidth="10"
                      strokeLinecap="round"
                      strokeDasharray={`${(EFS_LEVEL.score / 100) * 251} 251`}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-xl font-semibold text-[#0f1729]">{EFS_LEVEL.score}</span>
                    <span className="text-[10px] text-text-muted">/ 100</span>
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <TreeDeciduous className="w-5 h-5 text-primary" />
                    <span className="text-base font-semibold text-[#0f1729]">{vb("grades.tree")}</span>
                  </div>
                  <span className="text-[10px] bg-primary-light text-primary px-2 py-0.5 rounded-full font-medium">
                    {vb("nextGrade")}: {vb("grades.fruit")} ({EFS_LEVEL.nextGradeScore}+)
                  </span>
                </div>
              </div>

              <div className="mb-3">
                <p className="text-[10px] text-text-sub font-medium mb-2">{vb("weeklyChange")}</p>
                <div className="flex items-end justify-between gap-1">
                  {weeklyEfs.map((d, idx) => (
                    <div key={`efs-${idx}-${d.day}`} className="flex flex-col items-center gap-1 flex-1">
                      <div
                        className="w-full rounded-t-sm bg-primary transition-all"
                        style={{ height: `${((d.score - 60) / 20) * 40}px`, minHeight: "4px" }}
                      />
                      <span className="text-[8px] text-text-muted">{d.day}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-1">
                {[
                  { key: "seed" as const, range: "0–40", color: "#f97316" },
                  { key: "sprout" as const, range: "41–60", color: "#84cc16" },
                  { key: "tree" as const, range: "61–80", color: "var(--color-primary)", active: true },
                  { key: "fruit" as const, range: "81–100", color: "#f59e0b" },
                ].map((grade) => (
                  <div key={grade.key} className={`flex items-center gap-2 px-2 py-1 rounded-lg ${grade.active ? "bg-primary-light" : ""}`}>
                    <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: grade.color }} />
                    <span className={`text-[10px] font-medium ${grade.active ? "text-primary" : "text-text-sub"}`}>
                      {vb(`grades.${grade.key}`)}
                    </span>
                    <span className="text-[10px] text-text-muted ml-auto">{grade.range}</span>
                    {grade.active && <span className="text-primary">←</span>}
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-[0_2px_16px_rgba(0,0,0,0.06)] p-4">
              <p className="text-[10px] font-semibold text-text-sub uppercase tracking-wide mb-3">
                {vb("tipsTitle")}
              </p>
              <div className="space-y-3">
                {tips.map((tip) => (
                  <div key={`${tip.text}-${tip.impact}`} className="flex items-start gap-3">
                    <span className="flex-shrink-0 text-text-sub">{tip.icon}</span>
                    <div className="flex-1">
                      <p className="text-xs text-[#0f1729] leading-snug">{tip.text}</p>
                    </div>
                    <span className="text-[10px] font-semibold text-[#10b981] bg-[#d1fae5] px-2 py-0.5 rounded-full flex-shrink-0">
                      {tip.impact}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-4 pt-4 border-t border-border">
                <p className="text-[10px] text-text-sub">
                  <Sparkles className="w-3 h-3 inline-block mr-1" />
                  {vb("efsTip")}
                </p>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-[0_2px_16px_rgba(0,0,0,0.06)] p-4">
              <p className="text-[10px] font-semibold text-text-sub uppercase tracking-wide mb-3">
                {vb("goalProgress")}
              </p>
              {[
                { icon: <Home className="w-4 h-4" />, label: vb("goalBuyHouse"), pct: 17 },
                { icon: <Plane className="w-4 h-4" />, label: vb("goalTravelFund"), pct: 75 },
              ].map((goal) => (
                <div key={goal.label} className="mb-3 last:mb-0">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-medium text-[#0f1729] flex items-center gap-1.5">
                      <span className="text-text-sub">{goal.icon}</span> {goal.label}
                    </span>
                    <span className="text-xs font-semibold text-primary">{goal.pct}%</span>
                  </div>
                  <div className="h-1.5 bg-[#e5e7eb] rounded-full">
                    <div
                      className="h-full bg-primary rounded-full transition-all duration-700"
                      style={{ width: `${goal.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
