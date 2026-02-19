"use client";

import { useEffect, useState } from "react";

export default function LandingIntroGate() {
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowIntro(false), 4000);
    return () => clearTimeout(timer);
  }, []);

  if (!showIntro) return null;

  return (
    <section className="fixed inset-0 z-[90] overflow-hidden bg-[#081126] text-white">
      <div
        className="absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(circle at 20% 20%, #2a4fca 0%, transparent 35%), radial-gradient(circle at 80% 80%, #0ea5e9 0%, transparent 35%)",
        }}
      />
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_0%,rgba(255,255,255,0.06)_48%,transparent_52%,transparent_100%)] fp-intro-scan" />
      <div className="relative z-10 mx-auto flex min-h-screen max-w-5xl flex-col items-center justify-center px-6 text-center">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold tracking-[0.18em]">
          <span className="h-2 w-2 rounded-full bg-[#22d3ee] animate-pulse" />
          FINPASS INTRO
        </div>
        <h1 className="mb-4 text-4xl font-black tracking-tight sm:text-6xl">당신의 자산 페이스메이커</h1>
        <p className="mb-10 max-w-2xl text-sm text-white/75 sm:text-base">
          지금 흐름을 분석하고, 목표까지의 경로를 선명하게 설계해드려요.
        </p>
        <div className="w-full max-w-lg rounded-2xl border border-white/20 bg-white/10 p-4">
          <div className="mb-2 flex items-center justify-between text-xs text-white/70">
            <span>LOADING EXPERIENCE</span>
            <span>AUTOPLAY 04.0s</span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-white/20">
            <div className="h-full w-full bg-gradient-to-r from-[#60a5fa] to-[#22d3ee] fp-intro-progress" />
          </div>
        </div>
        <button
          onClick={() => setShowIntro(false)}
          className="mt-6 rounded-full border border-white/30 px-5 py-2 text-sm font-semibold text-white/90 transition hover:bg-white/10"
        >
          건너뛰기
        </button>
      </div>
    </section>
  );
}
