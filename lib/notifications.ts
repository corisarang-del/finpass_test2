import type { Lang } from "./i18n";

export type NotifType = "payday" | "milestone" | "inactive" | "market" | "tip";

export interface NotificationItem {
  id: number;
  type: NotifType;
  title: string;
  body: string;
  time: string;
  read: boolean;
  link: string;
  icon: string;
  iconBg: string;
}

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 1,
    type: "payday",
    title: "월급날 알림",
    body: "이번 달 저축 목표 250만원! 지금 바로 이체하고 EFS 점수를 올려보세요.",
    time: "오늘 오전 9:00",
    read: false,
    link: "/simulation",
    icon: "💰",
    iconBg: "#e8f0ff",
  },
  {
    id: 2,
    type: "milestone",
    title: "Travel Fund 75% 달성!",
    body: "여행 펀드 목표의 75%에 도달했어요. 이 페이스면 2026년 3월 달성 예정!",
    time: "어제 오후 3:22",
    read: false,
    link: "/goals",
    icon: "🎉",
    iconBg: "#d1fae5",
  },
  {
    id: 3,
    type: "tip",
    title: "Pacemaker 추천",
    body: "지출을 5%만 줄이면 5년 후 자산이 +1,200만원 늘어나요. What-If로 확인해보세요!",
    time: "2일 전",
    read: false,
    link: "/simulation",
    icon: "🤖",
    iconBg: "#f3e8ff",
  },
  {
    id: 4,
    type: "milestone",
    title: "Home Ownership 25% 달성",
    body: "내 집 마련 목표의 첫 번째 베이스캠프를 통과했어요. 벌써 1/4 왔어요!",
    time: "3일 전",
    read: true,
    link: "/goals",
    icon: "🏠",
    iconBg: "#fef3c7",
  },
  {
    id: 5,
    type: "market",
    title: "수익률 변화 감지",
    body: "이번 달 ETF 평균 수익률이 +2.3% 상승했어요. 시뮬레이션을 업데이트해보세요.",
    time: "4일 전",
    read: true,
    link: "/simulation",
    icon: "📈",
    iconBg: "#ecfdf5",
  },
  {
    id: 6,
    type: "inactive",
    title: "3일째 접속 안 했어요",
    body: "자산이 어떻게 성장하고 있는지 확인해볼까요? EFS 점수가 살짝 떨어질 수 있어요!",
    time: "5일 전",
    read: true,
    link: "/dashboard",
    icon: "⏰",
    iconBg: "#fee2e2",
  },
];

export const NOTIF_STORAGE_KEY = "finpass-notifications";

export function parseNotifications(raw: string | null): NotificationItem[] | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as NotificationItem[];
    if (!Array.isArray(parsed)) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function formatUnreadBadge(count: number, lang: Lang): string {
  if (count <= 0) return "";
  if (count > 99) return lang === "KO" ? "99+" : "99+";
  return String(count);
}
