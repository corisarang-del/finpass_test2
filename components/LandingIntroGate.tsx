"use client";

import { useEffect, useState } from "react";
import CinematicIntro from "./CinematicIntro";
import ScanIntro from "./ScanIntro";

const INTRO_SEEN_KEY = "finpass-intro-seen";

type IntroPhase = "loading" | "cinematic" | "scan" | "done";

export default function LandingIntroGate() {
  const [introPhase, setIntroPhase] = useState<IntroPhase>("loading");

  useEffect(() => {
    // 이미 인트로를 본 적 있는지 확인
    const seen = localStorage.getItem(INTRO_SEEN_KEY);

    if (seen) {
      setIntroPhase("done");
    } else {
      // loading 상태에서 바로 cinematic으로 전환
      setIntroPhase("cinematic");
    }
  }, []);

  const handleCinematicComplete = () => {
    setIntroPhase("scan");
  };

  const handleScanComplete = () => {
    // 인트로 완료 표시 저장 (30일간 유지)
    localStorage.setItem(INTRO_SEEN_KEY, Date.now().toString());
    setIntroPhase("done");
  };

  // 인트로 완료됨 - 랜딩페이지 표시
  if (introPhase === "done") return null;

  // 로딩 중 - 검은 화면으로 랜딩페이지 가림 (hydration 및 인트로 시작 전까지)
  // z-index를 매우 높게 설정하여 무조건 랜딩페이지 위에 표시
  return (
    <div className="fixed inset-0 z-[9999] bg-[#0f1729]">
      {introPhase === "cinematic" && (
        <CinematicIntro onComplete={handleCinematicComplete} />
      )}
      {introPhase === "scan" && (
        <ScanIntro onComplete={handleScanComplete} />
      )}
    </div>
  );
}
