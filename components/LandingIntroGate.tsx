"use client";

import { useEffect, useState } from "react";
import CinematicIntro from "./CinematicIntro";

const INTRO_SEEN_KEY = "finpass-intro-seen";

export default function LandingIntroGate() {
  const [showIntro, setShowIntro] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // 클라이언트에서만 실행
    setMounted(true);

    // 이미 인트로를 본 적 있는지 확인
    const hasSeenIntro = localStorage.getItem(INTRO_SEEN_KEY);

    if (!hasSeenIntro) {
      setShowIntro(true);
    }
  }, []);

  const handleIntroComplete = () => {
    // 인트로 완료 표시 저장 (30일간 유지)
    localStorage.setItem(INTRO_SEEN_KEY, Date.now().toString());
    setShowIntro(false);
  };

  // 마운트 전에는 아무것도 렌더링하지 않음 (hydration 방지)
  if (!mounted) return null;

  // 인트로를 이미 봤거나 완료된 경우
  if (!showIntro) return null;

  return <CinematicIntro onComplete={handleIntroComplete} />;
}
