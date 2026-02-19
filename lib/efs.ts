export interface EfsInput {
  goals: { current: number; target: number }[];
  monthlySavingsRate: number; // 0~1 (달성률)
  streakDays: number;         // 연속 접속 일수
  completedGoals: number;     // 완수한 목표 수
}

/**
 * EFS (Emotional Financial Score) 계산
 * - 목표 달성률   40%
 * - 월 저축 꾸준함 30%
 * - 앱 접속 빈도  20%
 * - 목표 완수 개수 10%
 */
export function calcEfs({ goals, monthlySavingsRate, streakDays, completedGoals }: EfsInput): number {
  const avgAchievement =
    goals.length > 0
      ? goals.reduce((sum, g) => sum + Math.min(g.current / g.target, 1), 0) / goals.length
      : 0;

  const achievementScore = avgAchievement * 40;
  const savingsScore = Math.min(monthlySavingsRate, 1) * 30;
  const accessScore = Math.min(streakDays / 3, 1) * 20;
  const completedScore = Math.min(completedGoals, 1) * 10;

  return Math.round(achievementScore + savingsScore + accessScore + completedScore);
}

/** 현재 사용자 mock 데이터 기반 EFS */
export const CURRENT_EFS = calcEfs({
  goals: [
    { current: 50_000_000, target: 300_000_000 }, // 집 구매 17%
    { current: 7_500_000, target: 10_000_000 },   // 여행 펀드 75%
  ],
  monthlySavingsRate: 0.83,
  streakDays: 25,
  completedGoals: 0,
});

export function efsGrade(score: number): "seed" | "sprout" | "tree" | "fruit" {
  if (score <= 40) return "seed";
  if (score <= 60) return "sprout";
  if (score <= 80) return "tree";
  return "fruit";
}
