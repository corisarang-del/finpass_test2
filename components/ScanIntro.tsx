"use client";

import { useEffect, useState } from "react";

interface ScanIntroProps {
  onComplete: () => void;
}

export default function ScanIntro({ onComplete }: ScanIntroProps) {
  const [isFadingOut, setIsFadingOut] = useState(false);

  useEffect(() => {
    // 3초 후 페이드아웃 시작 (15% 더 빠르게)
    const fadeTimer = setTimeout(() => {
      setIsFadingOut(true);
    }, 2975);

    return () => clearTimeout(fadeTimer);
  }, []);

  const handleAnimationEnd = () => {
    if (isFadingOut) {
      onComplete();
    }
  };

  return (
    <div
      className={`fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#0f1729] overflow-hidden ${
        isFadingOut ? "animate-fade-out" : ""
      }`}
      onAnimationEnd={handleAnimationEnd}
    >
      {/* 스캔 효과 */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#245feb]/20 to-transparent h-[200%] -top-1/2 fp-intro-scan" />
      </div>

      {/* 로고 */}
      <div className="relative z-10 flex items-center gap-3 mb-6">
        <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/20">
          <svg width="28" height="28" viewBox="0 0 18 18" fill="none">
            <path
              d="M3 14L7 10L10 13L15 7"
              stroke="#245feb"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="3" cy="14" r="1.5" fill="#245feb" />
          </svg>
        </div>
        <span className="text-white font-extrabold text-3xl tracking-tight">FinPass</span>
      </div>

      {/* 타이틀 */}
      <h1 className="relative z-10 text-white/90 text-xl sm:text-2xl font-semibold tracking-wide mb-3">
        당신의 자산 페이스메이커
      </h1>

      {/* 로딩 프로그레스 */}
      <div className="relative z-10 w-48 h-1 bg-white/10 rounded-full overflow-hidden mt-4">
        <div className="h-full bg-[#245feb] rounded-full fp-intro-progress" />
      </div>
    </div>
  );
}
