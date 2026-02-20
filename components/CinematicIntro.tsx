"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";

const SLIDE_DURATION = 2450; // 각 슬라이드 2.45초 (15% 더 빠르게)
const FADE_DURATION = 490; // 페이드 전환 0.49초 (15% 더 빠르게)

const slides = [
  {
    id: 1,
    image: "/images/hero-data.webp",
    subtitleKey: "dataIntelligence",
    titleKey: "title1",
  },
  {
    id: 2,
    image: "/images/hero-path.webp",
    subtitleKey: "strategicRoadmap",
    titleKey: "title2",
  },
  {
    id: 3,
    image: "/images/hero-future.webp",
    subtitleKey: "futureReality",
    titleKey: "title3",
  },
] as const;

interface CinematicIntroProps {
  onComplete: () => void;
}

export default function CinematicIntro({ onComplete }: CinematicIntroProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const t = useTranslations("cinematic");

  const currentSlide = slides[currentIndex];
  const nextSlide = slides[(currentIndex + 1) % slides.length];

  // 다음 슬라이드로 이동
  const goToNext = useCallback(() => {
    if (isTransitioning || isExiting) return;

    setIsTransitioning(true);

    setTimeout(() => {
      setCurrentIndex((prev) => {
        const next = prev + 1;
        if (next >= slides.length) {
          // 마지막 슬라이드 후 전체 fade-out 시작
          setIsTransitioning(false); // 텍스트 유지
          setIsExiting(true); // onAnimationEnd에서 onComplete 호출
          return prev;
        }
        setIsTransitioning(false);
        return next;
      });
    }, FADE_DURATION);
  }, [isTransitioning, isExiting]);

  // 자동 슬라이드
  useEffect(() => {
    if (isExiting) return;

    const timer = setTimeout(goToNext, SLIDE_DURATION);
    return () => clearTimeout(timer);
  }, [currentIndex, goToNext, isExiting]);

  // 클릭/키보드로 스킵
  const handleSkip = useCallback(() => {
    if (isExiting) return;
    setIsExiting(true); // onAnimationEnd에서 onComplete 호출
  }, [isExiting]);

  // 키보드 이벤트
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " " || e.key === "Escape") {
        e.preventDefault();
        handleSkip();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleSkip]);

  const handleAnimationEnd = () => {
    if (isExiting) {
      onComplete();
    }
  };

  return (
    <div
      className={`fixed inset-0 z-[200] bg-black cursor-pointer ${isExiting ? "animate-fade-out" : ""}`}
      onClick={handleSkip}
      onAnimationEnd={handleAnimationEnd}
      role="button"
      tabIndex={0}
      aria-label="클릭하여 건너뛰기"
    >
      {/* 현재 슬라이드 */}
      <div
        className={`absolute inset-0 transition-opacity duration-[680ms] ${
          isTransitioning ? "opacity-0" : "opacity-100"
        }`}
      >
        <Image
          src={currentSlide.image}
          alt=""
          fill
          priority
          aria-hidden="true"
          className="object-cover scale-110 animate-zoom-slow"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/50" />
      </div>

      {/* 다음 슬라이드 (프리로드) - 항상 렌더링하여 실제 프리로드 보장 */}
      <div className="absolute inset-0 opacity-0 pointer-events-none" aria-hidden="true">
        <Image
          src={nextSlide.image}
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
        />
      </div>

      {/* 텍스트 오버레이 */}
      <div
        className={`absolute inset-0 flex flex-col items-center justify-center text-center px-6 transition-all duration-[680ms] ${
          isTransitioning ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"
        }`}
      >
        <span className="text-[10px] sm:text-[11px] font-medium tracking-[0.2em] text-white/50 uppercase mb-3">
          {t(currentSlide.subtitleKey)}
        </span>
        <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold text-white leading-relaxed max-w-2xl tracking-tight whitespace-pre-line">
          {t(currentSlide.titleKey)}
        </h1>
      </div>

      {/* 진행 표시기 */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-3">
        {slides.map((slide, i) => (
          <button
            key={slide.id}
            className={`w-12 h-1 rounded-full transition-all duration-300 ${
              i === currentIndex
                ? "bg-white"
                : i < currentIndex
                ? "bg-white/60"
                : "bg-white/30"
            }`}
            onClick={(e) => {
              e.stopPropagation();
              if (!isTransitioning && !isExiting) {
                setIsTransitioning(true);
                setTimeout(() => {
                  setCurrentIndex(i);
                  setIsTransitioning(false);
                }, FADE_DURATION);
              }
            }}
            aria-label={`슬라이드 ${i + 1}`}
          />
        ))}
      </div>

      {/* 건너뛰기 버튼 */}
      <button
        className="absolute bottom-12 right-8 text-white/50 hover:text-white text-sm font-medium transition-colors flex items-center gap-2"
        onClick={(e) => {
          e.stopPropagation();
          handleSkip();
        }}
      >
        <span>{t("skip")}</span>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path
            d="M3 8H13M9 4L13 8L9 12"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {/* 로고 */}
      <div className="absolute top-8 left-8 flex items-center gap-2.5">
        <div className="w-9 h-9 bg-white rounded-xl flex items-center justify-center">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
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
        <span className="text-white font-bold text-lg">FinPass</span>
      </div>
    </div>
  );
}
