"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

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
  color: "#245feb",
  nextGradeScore: 81,
};

export default function VisionBoardPage() {
  const vb = useTranslations("visionBoard");
  const [currentImage, setCurrentImage] = useState(0);
  const [msgIndex, setMsgIndex] = useState(0);
  const [saved, setSaved] = useState(false);

  const messages = [vb("messages.message1"), vb("messages.message2"), vb("messages.message3"), vb("messages.message4")];
  const tips = [
    { icon: "💰", text: vb("tips.tip1.text"), impact: vb("tips.tip1.impact") },
    { icon: "📅", text: vb("tips.tip2.text"), impact: vb("tips.tip2.impact") },
    { icon: "🎯", text: vb("tips.tip3.text"), impact: vb("tips.tip3.impact") },
  ];

  const selectedValues = [
    { id: "financial-freedom", label: vb("valueFinancialFreedom"), icon: "🌿" },
    { id: "home-ownership", label: vb("valueHomeOwnership"), icon: "🏠" },
    { id: "early-retirement", label: vb("valueEarlyRetirement"), icon: "📈" },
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
            <h1 className="text-2xl font-extrabold text-[#0f1729] mb-2">{vb("title")}</h1>
            <div className="flex flex-wrap gap-2">
              {selectedValues.map((v) => (
                <span
                  key={v.id}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#e8f0ff] text-[#245feb] text-sm font-semibold"
                >
                  {v.icon} {v.label}
                </span>
              ))}
              <button className="px-3 py-1.5 rounded-full border border-dashed border-[#245feb]/40 text-[#245feb] text-sm font-semibold hover:bg-[#e8f0ff] transition-colors">
                {vb("editValues")}
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 mb-6">
          <div className="lg:col-span-3">
            <div className="bg-white rounded-3xl shadow-[0_2px_16px_rgba(0,0,0,0.06)] overflow-hidden">
              <div className="relative h-72 sm:h-96">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-all duration-700"
                  style={{ backgroundImage: `url(${VISION_IMAGES[currentImage].url})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                <div className="absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/40 backdrop-blur-sm text-white text-xs font-bold">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M6 1l1 2.5L9.5 4 7.5 6l.5 2.5L6 7.2 3.5 8.5 4 6 2 4l2.5-.5z" fill="white"/>
                  </svg>
                  {vb("aiVision")}
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <p className="text-white/70 text-xs font-semibold mb-1">{vb("dreamLife")}</p>
                  <p className="text-white text-xl font-extrabold">
                    {selectedValues[currentImage % selectedValues.length]?.label ?? ""}
                  </p>
                </div>
              </div>

              <div className="p-4 flex items-center justify-between">
                <div className="flex gap-2">
                  <button
                    onClick={regenerate}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#245feb] text-white text-sm font-semibold hover:bg-[#1a4fd4] transition-colors"
                  >
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path d="M1 7a6 6 0 1 0 6-6 6 6 0 0 0-4.5 2M1 1v4h4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    {vb("newVision")}
                  </button>
                  <button
                    onClick={() => setSaved(true)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border transition-colors ${
                      saved
                        ? "bg-[#d1fae5] text-[#059669] border-[#059669]/20"
                        : "bg-white text-[#0f1729] border-[#e5e7eb] hover:bg-[#f8fafc]"
                    }`}
                  >
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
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
                      className={`w-2 h-2 rounded-full transition-colors ${i === currentImage ? "bg-[#245feb]" : "bg-[#d1d5db]"}`}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-4 bg-white rounded-2xl border border-[#e5e7eb] p-5 shadow-sm">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-[#245feb] flex items-center justify-center flex-shrink-0 text-white text-lg">
                  🤖
                </div>
                <div>
                  <p className="text-xs font-bold text-[#245feb] mb-1">{vb("pacemaker")}</p>
                  <p className="text-[#0f1729] font-semibold text-sm leading-relaxed">
                    {messages[msgIndex]}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 flex flex-col gap-4">
            <div className="bg-white rounded-3xl shadow-[0_2px_16px_rgba(0,0,0,0.06)] p-5">
              <p className="text-xs font-bold text-[#6b7280] uppercase tracking-wide mb-4">
                {vb("efsTitle")}
              </p>

              <div className="flex items-center gap-4 mb-4">
                <div className="relative w-24 h-24 flex-shrink-0">
                  <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                    <circle cx="50" cy="50" r="40" fill="none" stroke="#e5e7eb" strokeWidth="10" />
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      fill="none"
                      stroke={EFS_LEVEL.color}
                      strokeWidth="10"
                      strokeLinecap="round"
                      strokeDasharray={`${(EFS_LEVEL.score / 100) * 251} 251`}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-2xl font-extrabold text-[#0f1729]">{EFS_LEVEL.score}</span>
                    <span className="text-xs text-[#6b7280]">/ 100</span>
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-2xl">🌳</span>
                    <span className="text-lg font-extrabold text-[#0f1729]">{vb("grades.tree")}</span>
                  </div>
                  <span className="text-xs bg-[#e8f0ff] text-[#245feb] px-2 py-0.5 rounded-full font-semibold">
                    {vb("nextGrade")}: {vb("grades.fruit")} ({EFS_LEVEL.nextGradeScore}+)
                  </span>
                </div>
              </div>

              <div className="mb-3">
                <p className="text-xs text-[#6b7280] font-semibold mb-2">{vb("weeklyChange")}</p>
                <div className="flex items-end justify-between gap-1">
                  {weeklyEfs.map((d) => (
                    <div key={d.day} className="flex flex-col items-center gap-1 flex-1">
                      <div
                        className="w-full rounded-t-sm bg-[#245feb] transition-all"
                        style={{ height: `${((d.score - 60) / 20) * 40}px`, minHeight: "4px" }}
                      />
                      <span className="text-[9px] text-[#6b7280]">{d.day}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-1">
                {[
                  { key: "seed" as const, range: "0–40", color: "#f97316" },
                  { key: "sprout" as const, range: "41–60", color: "#84cc16" },
                  { key: "tree" as const, range: "61–80", color: "#245feb", active: true },
                  { key: "fruit" as const, range: "81–100", color: "#f59e0b" },
                ].map((grade) => (
                  <div key={grade.key} className={`flex items-center gap-2 px-2 py-1 rounded-lg ${grade.active ? "bg-[#e8f0ff]" : ""}`}>
                    <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: grade.color }} />
                    <span className={`text-xs font-semibold ${grade.active ? "text-[#245feb]" : "text-[#6b7280]"}`}>
                      {vb(`grades.${grade.key}`)}
                    </span>
                    <span className="text-xs text-[#6b7280] ml-auto">{grade.range}</span>
                    {grade.active && <span className="text-[#245feb]">←</span>}
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-3xl shadow-[0_2px_16px_rgba(0,0,0,0.06)] p-5">
              <p className="text-xs font-bold text-[#6b7280] uppercase tracking-wide mb-3">
                {vb("tipsTitle")}
              </p>
              <div className="space-y-3">
                {tips.map((tip) => (
                  <div key={`${tip.text}-${tip.impact}`} className="flex items-start gap-3">
                    <span className="text-xl flex-shrink-0">{tip.icon}</span>
                    <div className="flex-1">
                      <p className="text-sm text-[#0f1729] leading-snug">{tip.text}</p>
                    </div>
                    <span className="text-xs font-bold text-[#10b981] bg-[#d1fae5] px-2 py-0.5 rounded-full flex-shrink-0">
                      {tip.impact}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-4 pt-4 border-t border-[#e5e7eb]">
                <p className="text-xs text-[#6b7280]">
                  💡 {vb("efsTip")}
                </p>
              </div>
            </div>

            <div className="bg-white rounded-3xl shadow-[0_2px_16px_rgba(0,0,0,0.06)] p-5">
              <p className="text-xs font-bold text-[#6b7280] uppercase tracking-wide mb-3">
                {vb("goalProgress")}
              </p>
              {[
                { icon: "🏠", label: vb("goalBuyHouse"), pct: 17 },
                { icon: "✈️", label: vb("goalTravelFund"), pct: 75 },
              ].map((goal) => (
                <div key={goal.label} className="mb-3 last:mb-0">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-semibold text-[#0f1729] flex items-center gap-1.5">
                      {goal.icon} {goal.label}
                    </span>
                    <span className="text-sm font-bold text-[#245feb]">{goal.pct}%</span>
                  </div>
                  <div className="h-2 bg-[#e5e7eb] rounded-full">
                    <div
                      className="h-full bg-[#245feb] rounded-full transition-all duration-700"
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
