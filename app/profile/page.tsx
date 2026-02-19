"use client";

import { useState } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useLang } from "@/context/LanguageContext";

const NOTIF_ICONS: Record<string, string> = {
  payday: "💰", milestone25: "🌱", milestone50: "🌿",
  milestone75: "🌳", inactive: "⏰", market: "📈",
};

export default function ProfilePage() {
  const { lang, setLang } = useLang();
  const p = useTranslations("profile");
  const [payday, setPayday] = useState(25);
  const [notifs, setNotifs] = useState<Record<string, boolean>>({
    payday: true,
    milestone25: true,
    milestone50: true,
    milestone75: true,
    inactive: false,
    market: true,
  });
  const [quietHourIdx, setQuietHourIdx] = useState(1);
  const [saved, setSaved] = useState(false);

  const toggleNotif = (id: string) =>
    setNotifs((prev) => ({ ...prev, [id]: !prev[id] }));

  const notifItems = [
    { id: "payday", label: p("notifLabels.payday.label"), desc: p("notifLabels.payday.desc") },
    { id: "milestone25", label: p("notifLabels.milestone25.label"), desc: p("notifLabels.milestone25.desc") },
    { id: "milestone50", label: p("notifLabels.milestone50.label"), desc: p("notifLabels.milestone50.desc") },
    { id: "milestone75", label: p("notifLabels.milestone75.label"), desc: p("notifLabels.milestone75.desc") },
    { id: "inactive", label: p("notifLabels.inactive.label"), desc: p("notifLabels.inactive.desc") },
    { id: "market", label: p("notifLabels.market.label"), desc: p("notifLabels.market.desc") },
  ] as const;

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="min-h-[calc(100vh-64px)] bg-[#f4f6fb]">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
        <h1 className="text-2xl font-extrabold text-[#0f1729] mb-6">{p("title")}</h1>

        {/* 프로필 카드 */}
        <div className="bg-white rounded-3xl p-6 shadow-[0_2px_16px_rgba(0,0,0,0.06)] mb-5">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-orange-300 to-orange-500 flex items-center justify-center text-white text-2xl font-bold">
              U
            </div>
            <div>
              <p className="text-lg font-extrabold text-[#0f1729]">User</p>
              <p className="text-sm text-[#6b7280]">user@finpass.app</p>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-xs bg-[#e8f0ff] text-[#245feb] px-2 py-0.5 rounded-full font-semibold">
                  🌳 나무 단계
                </span>
                <span className="text-xs text-[#6b7280]">EFS 72점</span>
              </div>
            </div>
            <button className="ml-auto text-sm font-semibold text-[#245feb] hover:underline">
              {p("edit")}
            </button>
          </div>
        </div>

        {/* Pacemaker 알림 설정 */}
        <div className="bg-white rounded-3xl p-6 shadow-[0_2px_16px_rgba(0,0,0,0.06)] mb-5">
          <h2 className="font-bold text-[#0f1729] mb-1">{p("pacemakerNotifs")}</h2>
          <p className="text-xs text-[#6b7280] mb-5">{p("pacemakerDesc")}</p>

          {/* 월급날 설정 */}
          <div className="flex items-center justify-between p-3 rounded-xl bg-[#f8fafc] border border-[#e5e7eb] mb-4">
            <div>
              <label htmlFor="payday-input" className="text-sm font-semibold text-[#0f1729]">💰 {p("payday")}</label>
              <p className="text-xs text-[#6b7280]">{p("paydayDesc", { day: payday })}</p>
            </div>
            <div className="flex items-center gap-3">
              <input
                id="payday-input"
                type="number"
                min={1}
                max={31}
                value={payday}
                onChange={(e) => setPayday(Number(e.target.value))}
                className="w-14 text-center border border-[#e5e7eb] rounded-lg py-1.5 text-sm font-bold text-[#0f1729] focus:outline-none focus:border-[#245feb]"
              />
              <span className="text-sm text-[#6b7280]">{p("paydayUnit")}</span>
            </div>
          </div>

          {/* 알림 토글 목록 */}
          <div className="space-y-1">
            {notifItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-3 py-3 border-b border-[#f0f0f0] last:border-0"
              >
                <span className="text-xl w-8 text-center">{NOTIF_ICONS[item.id]}</span>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-[#0f1729]">{item.label}</p>
                  <p className="text-xs text-[#6b7280]">{item.desc}</p>
                </div>
                <button
                  onClick={() => toggleNotif(item.id)}
                  aria-label={item.label}
                  aria-pressed={notifs[item.id]}
                  className={`relative w-11 h-6 rounded-full transition-colors duration-200 flex-shrink-0 ${
                    notifs[item.id] ? "bg-[#245feb]" : "bg-[#d1d5db]"
                  }`}
                >
                  <span
                    className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform duration-200 ${
                      notifs[item.id] ? "translate-x-6" : "translate-x-1"
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* 조용한 시간 */}
        <div className="bg-white rounded-3xl p-6 shadow-[0_2px_16px_rgba(0,0,0,0.06)] mb-5">
          <h2 className="font-bold text-[#0f1729] mb-1">{p("quietHours")}</h2>
          <p className="text-xs text-[#6b7280] mb-4">{p("quietDesc")}</p>
          <div className="grid grid-cols-2 gap-2">
            {[p("quietOptions.off"), p("quietOptions.22to08"), p("quietOptions.21to09"), p("quietOptions.20to10")].map((h, i) => (
              <button
                key={i}
                onClick={() => setQuietHourIdx(i)}
                className={`py-2.5 px-3 rounded-xl border text-sm font-semibold transition-colors ${
                  quietHourIdx === i
                    ? "bg-[#245feb] text-white border-[#245feb]"
                    : "bg-white text-[#6b7280] border-[#e5e7eb] hover:bg-[#f8fafc]"
                }`}
              >
                {h}
              </button>
            ))}
          </div>
        </div>

        {/* 언어 설정 */}
        <div className="bg-white rounded-3xl p-6 shadow-[0_2px_16px_rgba(0,0,0,0.06)] mb-5">
          <h2 className="font-bold text-[#0f1729] mb-1">{p("language")}</h2>
          <p className="text-xs text-[#6b7280] mb-4">{p("langDesc")}</p>
          <div className="flex gap-3">
            {(["KO", "EN"] as const).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`flex-1 py-3 rounded-xl border text-sm font-bold transition-colors ${
                  lang === l
                    ? "bg-[#245feb] text-white border-[#245feb]"
                    : "bg-white text-[#6b7280] border-[#e5e7eb] hover:bg-[#f8fafc]"
                }`}
              >
                {l === "KO" ? "🇰🇷 한국어" : "🇺🇸 English"}
              </button>
            ))}
          </div>
        </div>

        {/* 데이터 & 보안 */}
        <div className="bg-white rounded-3xl p-6 shadow-[0_2px_16px_rgba(0,0,0,0.06)] mb-5">
          <h2 className="font-bold text-[#0f1729] mb-4">{p("security")}</h2>
          <div className="space-y-3">
            {[
              { icon: "🔒", label: p("securityItems.password.label"), desc: p("securityItems.password.desc") },
              { icon: "📥", label: p("securityItems.export.label"), desc: p("securityItems.export.desc") },
              { icon: "🗑️", label: p("securityItems.reset.label"), desc: p("securityItems.reset.desc"), danger: true },
            ].map((item) => (
              <button
                key={item.label}
                className="w-full flex items-center gap-3 py-3 border-b border-[#f0f0f0] last:border-0 text-left hover:bg-[#f8fafc] px-1 rounded-lg transition-colors"
              >
                <span className="text-xl">{item.icon}</span>
                <div className="flex-1">
                  <p className={`text-sm font-semibold ${item.danger ? "text-red-500" : "text-[#0f1729]"}`}>
                    {item.label}
                  </p>
                  <p className="text-xs text-[#6b7280]">{item.desc}</p>
                </div>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="text-[#6b7280]">
                  <path d="M5 3L9 7L5 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            ))}
          </div>
        </div>

        {/* 저장 버튼 */}
        <button
          onClick={handleSave}
          className={`w-full py-4 rounded-2xl font-bold text-base transition-all ${
            saved
              ? "bg-[#10b981] text-white"
              : "bg-[#245feb] text-white hover:bg-[#1a4fd4] shadow-lg shadow-blue-200"
          }`}
        >
          {saved ? p("saved") : p("save")}
        </button>

        {/* 알림 페이지 링크 */}
        <div className="mt-4 text-center">
          <Link
            href="/notifications"
            className="text-sm font-semibold text-[#6b7280] hover:text-[#245feb] transition-colors"
          >
            {p("notifLink")}
          </Link>
        </div>
      </div>
    </div>
  );
}
