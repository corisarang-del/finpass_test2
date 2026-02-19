"use client";

import { useState } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useNotifications } from "@/context/NotificationsContext";


export default function NotificationsPage() {
  const t = useTranslations("notifications");
  const { notifications, unreadCount, markRead, markAllRead } = useNotifications();
  const [filter, setFilter] = useState<"all" | "unread">("all");
  const displayed = filter === "unread" ? notifications.filter((n) => !n.read) : notifications;

  return (
    <div className="min-h-[calc(100vh-64px)] bg-[#f4f6fb]">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8">

        {/* 헤더 */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-extrabold text-[#0f1729]">{t("title")}</h1>
            {unreadCount > 0 && (
              <p className="text-sm text-[#6b7280] mt-0.5">
                {t("unread")} <span className="text-[#245feb] font-bold">{unreadCount}{t("count")}</span>
              </p>
            )}
          </div>
          <button
            onClick={markAllRead}
            className="text-sm font-semibold text-[#245feb] hover:underline"
          >
            {t("markAll")}
          </button>
        </div>

        {/* 필터 탭 */}
        <div className="flex gap-2 mb-5">
          {(["all", "unread"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                filter === f
                  ? "bg-[#245feb] text-white"
                  : "bg-white border border-[#e5e7eb] text-[#6b7280] hover:bg-[#f8fafc]"
              }`}
            >
              {f === "all" ? t("all") : t("unreadFilter")}
              {f === "unread" && unreadCount > 0 && (
                <span className="ml-1.5 bg-white/30 text-white text-xs px-1.5 py-0.5 rounded-full">
                  {unreadCount}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* 알림 목록 */}
        <div className="space-y-2">
          {displayed.length === 0 ? (
            <div className="text-center py-16 text-[#6b7280]">
              <div className="text-4xl mb-3">🔔</div>
              <p className="font-semibold">{t("empty")}</p>
            </div>
          ) : (
            displayed.map((n) => (
              <Link
                key={n.id}
                href={n.link}
                onClick={() => markRead(n.id)}
                className={`flex items-start gap-4 p-4 rounded-3xl transition-all hover:-translate-y-0.5 ${
                  !n.read
                    ? "bg-white shadow-[0_2px_16px_rgba(36,95,235,0.08)] hover:shadow-[0_4px_20px_rgba(36,95,235,0.14)]"
                    : "bg-white shadow-[0_1px_8px_rgba(0,0,0,0.04)] opacity-70"
                }`}
              >
                {/* 아이콘 */}
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                  style={{ background: n.iconBg }}
                >
                  {n.icon}
                </div>

                {/* 내용 */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-0.5">
                    <p className={`text-sm font-bold truncate ${!n.read ? "text-[#0f1729]" : "text-[#6b7280]"}`}>
                      {n.title}
                    </p>
                    <span className="text-xs text-[#6b7280] flex-shrink-0">{n.time}</span>
                  </div>
                  <span className="inline-block text-[10px] font-bold text-[#245feb] bg-[#e8f0ff] px-1.5 py-0.5 rounded-full mb-1">
                    {t(`types.${n.type}`)}
                  </span>
                  <p className="text-xs text-[#6b7280] leading-relaxed line-clamp-2">{n.body}</p>
                </div>

                {/* 읽지 않음 점 */}
                {!n.read && (
                  <div className="w-2 h-2 bg-[#245feb] rounded-full flex-shrink-0 mt-1.5" />
                )}
              </Link>
            ))
          )}
        </div>

        {/* 알림 설정 링크 */}
        <div className="mt-6 text-center">
          <Link
            href="/profile"
            className="text-sm font-semibold text-[#6b7280] hover:text-[#245feb] transition-colors"
          >
            {t("settingsLink")}
          </Link>
        </div>
      </div>
    </div>
  );
}
