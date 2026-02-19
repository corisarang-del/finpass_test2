"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useLang } from "@/context/LanguageContext";
import { formatCurrency } from "@/lib/formatCurrency";

interface MilestoneModalProps {
  milestone: {
    icon: string;
    title: string;
    desc: string;
    efsGain: number;
    pct: number;
    savedAmount?: number;
  };
  onClose: () => void;
}

export default function MilestoneModal({ milestone, onClose }: MilestoneModalProps) {
  const { lang } = useLang();
  const mm = useTranslations("milestoneModal");

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(15,23,41,0.7)", backdropFilter: "blur(4px)" }}
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl shadow-2xl w-full max-w-sm p-8 text-center relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* 닫기 버튼 */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#f8fafc] flex items-center justify-center text-[#6b7280] hover:bg-[#e5e7eb] transition-colors"
        >
          ✕
        </button>

        {/* 베이스캠프 애니메이션 */}
        <div className="relative w-24 h-24 mx-auto mb-5">
          {/* 외곽 링 애니메이션 */}
          <div className="absolute inset-0 rounded-full bg-[#e8f0ff] animate-ping opacity-40" />
          <div className="absolute inset-2 rounded-full bg-[#e8f0ff] animate-ping opacity-30" style={{ animationDelay: "0.3s" }} />
          <div className="relative w-24 h-24 rounded-full bg-[#245feb] flex items-center justify-center text-4xl shadow-lg shadow-blue-300">
            {milestone.icon}
          </div>
        </div>

        {/* 뱃지 */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#d1fae5] text-[#059669] text-xs font-bold mb-3">
          ✓ {mm("badge")}
        </div>

        <h2 className="text-2xl font-extrabold text-[#0f1729] mb-2">
          {milestone.title}
        </h2>
        <p className="text-[#6b7280] text-sm leading-relaxed mb-5">
          {milestone.desc}
        </p>

        {/* 달성률 + EFS 증가 */}
        <div className={`grid gap-3 mb-6 ${milestone.savedAmount !== undefined ? "grid-cols-3" : "grid-cols-2"}`}>
          <div className="bg-[#f8fafc] rounded-2xl p-3">
            <p className="text-2xl font-extrabold text-[#245feb]">{milestone.pct}%</p>
            <p className="text-xs text-[#6b7280] mt-0.5">{mm("achievementRate")}</p>
          </div>
          <div className="bg-[#f8fafc] rounded-2xl p-3">
            <p className="text-2xl font-extrabold text-[#10b981]">+{milestone.efsGain}</p>
            <p className="text-xs text-[#6b7280] mt-0.5">{mm("efsGained")}</p>
          </div>
          {milestone.savedAmount !== undefined && (
            <div className="bg-[#f8fafc] rounded-2xl p-3">
              <p className="text-lg font-extrabold text-[#0f1729]">{formatCurrency(milestone.savedAmount, lang)}</p>
              <p className="text-xs text-[#6b7280] mt-0.5">{mm("savedAmount")}</p>
            </div>
          )}
        </div>

        {/* 진행 바 */}
        <div className="mb-6">
          <div className="h-3 bg-[#e5e7eb] rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#245feb] to-[#60a5fa] rounded-full transition-all duration-1000"
              style={{ width: `${milestone.pct}%` }}
            />
          </div>
        </div>

        {/* 버튼 */}
        <div className="flex flex-col gap-2">
          <Link
            href="/goals"
            onClick={onClose}
            className="w-full py-3.5 rounded-2xl bg-[#245feb] text-white font-bold text-sm hover:bg-[#1a4fd4] transition-colors"
          >
            {mm("viewRoadmap")}
          </Link>
          <button
            onClick={onClose}
            className="w-full py-3 rounded-2xl bg-[#f8fafc] text-[#6b7280] font-semibold text-sm hover:bg-[#e5e7eb] transition-colors"
          >
            {mm("close")}
          </button>
        </div>
      </div>
    </div>
  );
}
