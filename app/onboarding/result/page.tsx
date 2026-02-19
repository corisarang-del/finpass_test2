"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";

export default function ResultPage() {
  const o = useTranslations("onboarding");
  const loadingSteps = [o("loadingSteps.step1"), o("loadingSteps.step2"), o("loadingSteps.step3"), o("loadingSteps.step4")];
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setStep((prev) => {
        if (prev >= loadingSteps.length - 1) {
          clearInterval(interval);
          setTimeout(() => setDone(true), 600);
          return prev;
        }
        return prev + 1;
      });
    }, 800);
    return () => clearInterval(interval);
  }, [loadingSteps.length]);

  return (
    <div className="min-h-[calc(100vh-64px)] bg-[#f4f6fb] flex items-center justify-center px-4">
      <div className="max-w-lg w-full text-center">
        {!done ? (
          <>
            {/* 로딩 애니메이션 */}
            <div className="w-24 h-24 mx-auto mb-8 rounded-full bg-[#e8f0ff] flex items-center justify-center">
              <div className="w-16 h-16 rounded-full border-4 border-[#245feb] border-t-transparent animate-spin" />
            </div>
            <h2 className="text-2xl font-extrabold text-[#0f1729] mb-6">
              {o("buildingPlan")}
            </h2>
            <div className="space-y-3">
              {loadingSteps.map((s, i) => (
                <div
                  key={i}
                  className={`flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-300 ${
                    i <= step
                      ? "bg-[#e8f0ff] shadow-[0_1px_8px_rgba(36,95,235,0.1)]"
                      : "bg-white shadow-[0_1px_4px_rgba(0,0,0,0.04)] opacity-50"
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${
                      i < step
                        ? "bg-[#10b981]"
                        : i === step
                        ? "bg-[#245feb] animate-pulse"
                        : "bg-[#e5e7eb]"
                    }`}
                  >
                    {i < step && (
                      <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                        <path d="M1.5 5L4 7.5L8.5 2.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    )}
                  </div>
                  <span className={`text-sm font-medium ${i <= step ? "text-[#0f1729]" : "text-[#6b7280]"}`}>
                    {s}
                  </span>
                </div>
              ))}
            </div>
          </>
        ) : (
          <>
            {/* 완료 화면 */}
            <div className="w-24 h-24 mx-auto mb-8 rounded-full bg-[#e8f0ff] flex items-center justify-center">
              <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                <circle cx="24" cy="24" r="22" stroke="#245feb" strokeWidth="2.5"/>
                <path d="M14 24L21 31L34 17" stroke="#245feb" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>

            <h2 className="text-3xl font-extrabold text-[#0f1729] mb-3">
              {o("pacemakerReady")}
            </h2>
            <p className="text-[#6b7280] mb-8">
              {o("personalizedRoadmap")}
            </p>

            {/* 요약 카드들 */}
            <div className="grid grid-cols-3 gap-4 mb-8 text-left">
              <div className="bg-white rounded-3xl p-4 shadow-[0_2px_16px_rgba(0,0,0,0.06)]">
                <p className="text-xs text-[#6b7280] font-semibold mb-1">{o("efsScoreLabel")}</p>
                <p className="text-2xl font-extrabold text-[#245feb]">72</p>
                <p className="text-xs text-[#10b981] font-semibold mt-1">{o("growing")}</p>
              </div>
              <div className="bg-white rounded-3xl p-4 shadow-[0_2px_16px_rgba(0,0,0,0.06)]">
                <p className="text-xs text-[#6b7280] font-semibold mb-1">{o("fiveYearTarget")}</p>
                <p className="text-2xl font-extrabold text-[#0f1729]">3억</p>
                <p className="text-xs text-[#6b7280] mt-1">{o("projectedLabel")}</p>
              </div>
              <div className="bg-white rounded-3xl p-4 shadow-[0_2px_16px_rgba(0,0,0,0.06)]">
                <p className="text-xs text-[#6b7280] font-semibold mb-1">{o("monthlySaveLabel")}</p>
                <p className="text-2xl font-extrabold text-[#0f1729]">250만</p>
                <p className="text-xs text-[#6b7280] mt-1">{o("recommendedLabel")}</p>
              </div>
            </div>

            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 px-10 py-4 rounded-full bg-[#245feb] text-white font-bold text-base hover:bg-[#1a4fd4] transition-all shadow-lg shadow-blue-200"
            >
              {o("goToDashboard")}
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8H13M9 4L13 8L9 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
