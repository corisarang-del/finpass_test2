"use client";

import { useState } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useLang } from "@/context/LanguageContext";
import {
  Banknote,
  Sprout,
  Leaf,
  TreeDeciduous,
  Clock,
  TrendingUp,
  Lock,
  Download,
  Trash2,
  ChevronRight,
} from "lucide-react";

const NOTIF_ICONS: Record<string, React.ReactNode> = {
  payday: <Banknote className="w-4 h-4" />,
  milestone25: <Sprout className="w-4 h-4" />,
  milestone50: <Leaf className="w-4 h-4" />,
  milestone75: <TreeDeciduous className="w-4 h-4" />,
  inactive: <Clock className="w-4 h-4" />,
  market: <TrendingUp className="w-4 h-4" />,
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
    <div className="min-h-[calc(100vh-64px)] bg-bg">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
        <h1 className="text-lg font-semibold text-[#0f1729] mb-5">{p("title")}</h1>

        {/* 프로필 카드 */}
        <div className="bg-white rounded-2xl p-5 shadow-[0_2px_16px_rgba(0,0,0,0.06)] mb-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-orange-300 to-orange-500 flex items-center justify-center text-white text-xl font-semibold">
              U
            </div>
            <div>
              <p className="text-base font-semibold text-[#0f1729]">User</p>
              <p className="text-xs text-text-sub">user@finpass.app</p>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-[10px] bg-primary-light text-primary px-2 py-0.5 rounded-full font-medium">
                  🌳 나무 단계
                </span>
                <span className="text-[10px] text-text-muted">EFS 72점</span>
              </div>
            </div>
            <button className="ml-auto text-xs font-medium text-primary hover:underline">
              {p("edit")}
            </button>
          </div>
        </div>

        {/* Pacemaker 알림 설정 */}
        <div className="bg-white rounded-2xl p-5 shadow-[0_2px_16px_rgba(0,0,0,0.06)] mb-4">
          <h2 className="font-semibold text-[#0f1729] text-sm mb-1">{p("pacemakerNotifs")}</h2>
          <p className="text-[10px] text-text-sub mb-4">{p("pacemakerDesc")}</p>

          {/* 월급날 설정 */}
          <div className="flex items-center justify-between p-3 rounded-xl bg-bg-alt border border-border mb-4">
            <div>
              <label htmlFor="payday-input" className="text-xs font-medium text-[#0f1729]">💰 {p("payday")}</label>
              <p className="text-[10px] text-text-sub">{p("paydayDesc", { day: payday })}</p>
            </div>
            <div className="flex items-center gap-3">
              <input
                id="payday-input"
                type="number"
                min={1}
                max={31}
                value={payday}
                onChange={(e) => setPayday(Number(e.target.value))}
                className="w-12 text-center border border-border rounded-lg py-1 text-xs font-medium text-[#0f1729] focus:outline-none focus:border-primary"
              />
              <span className="text-xs text-text-sub">{p("paydayUnit")}</span>
            </div>
          </div>

          {/* 알림 토글 목록 */}
          <div className="space-y-1">
            {notifItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-3 py-3 border-b border-[#f0f0f0] last:border-0"
              >
                <span className="w-7 h-7 flex items-center justify-center text-text-sub">{NOTIF_ICONS[item.id]}</span>
                <div className="flex-1">
                  <p className="text-xs font-medium text-[#0f1729]">{item.label}</p>
                  <p className="text-[10px] text-text-sub">{item.desc}</p>
                </div>
                <button
                  onClick={() => toggleNotif(item.id)}
                  aria-label={item.label}
                  aria-pressed={notifs[item.id]}
                  className={`relative w-10 h-5 rounded-full transition-colors duration-200 flex-shrink-0 ${
                    notifs[item.id] ? "bg-primary" : "bg-[#d1d5db]"
                  }`}
                >
                  <span
                    className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform duration-200 ${
                      notifs[item.id] ? "translate-x-5" : "translate-x-0.5"
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* 조용한 시간 */}
        <div className="bg-white rounded-2xl p-5 shadow-[0_2px_16px_rgba(0,0,0,0.06)] mb-4">
          <h2 className="font-semibold text-[#0f1729] text-sm mb-1">{p("quietHours")}</h2>
          <p className="text-[10px] text-text-sub mb-3">{p("quietDesc")}</p>
          <div className="grid grid-cols-2 gap-2">
            {[p("quietOptions.off"), p("quietOptions.22to08"), p("quietOptions.21to09"), p("quietOptions.20to10")].map((h, i) => (
              <button
                key={i}
                onClick={() => setQuietHourIdx(i)}
                className={`py-2 px-3 rounded-lg border text-xs font-medium transition-colors ${
                  quietHourIdx === i
                    ? "bg-primary text-white border-primary"
                    : "bg-white text-text-sub border-border hover:bg-bg-alt"
                }`}
              >
                {h}
              </button>
            ))}
          </div>
        </div>

        {/* 언어 설정 */}
        <div className="bg-white rounded-2xl p-5 shadow-[0_2px_16px_rgba(0,0,0,0.06)] mb-4">
          <h2 className="font-semibold text-[#0f1729] text-sm mb-1">{p("language")}</h2>
          <p className="text-[10px] text-text-sub mb-3">{p("langDesc")}</p>
          <div className="flex gap-3">
            {(["KO", "EN"] as const).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`flex-1 py-2.5 rounded-lg border text-xs font-medium transition-colors ${
                  lang === l
                    ? "bg-primary text-white border-primary"
                    : "bg-white text-text-sub border-border hover:bg-bg-alt"
                }`}
              >
                {l === "KO" ? "🇰🇷 한국어" : "🇺🇸 English"}
              </button>
            ))}
          </div>
        </div>

        {/* 데이터 & 보안 */}
        <div className="bg-white rounded-2xl p-5 shadow-[0_2px_16px_rgba(0,0,0,0.06)] mb-4">
          <h2 className="font-semibold text-[#0f1729] text-sm mb-3">{p("security")}</h2>
          <div className="space-y-2">
            {[
              { icon: <Lock className="w-5 h-5" />, label: p("securityItems.password.label"), desc: p("securityItems.password.desc") },
              { icon: <Download className="w-5 h-5" />, label: p("securityItems.export.label"), desc: p("securityItems.export.desc") },
              { icon: <Trash2 className="w-5 h-5" />, label: p("securityItems.reset.label"), desc: p("securityItems.reset.desc"), danger: true },
            ].map((item) => (
              <button
                key={item.label}
                className="w-full flex items-center gap-3 py-2.5 border-b border-[#f0f0f0] last:border-0 text-left hover:bg-bg-alt px-1 rounded-lg transition-colors"
              >
                <span className="text-text-sub">{item.icon}</span>
                <div className="flex-1">
                  <p className={`text-xs font-medium ${item.danger ? "text-red-500" : "text-[#0f1729]"}`}>
                    {item.label}
                  </p>
                  <p className="text-[10px] text-text-sub">{item.desc}</p>
                </div>
                <svg width="12" height="12" viewBox="0 0 14 14" fill="none" className="text-text-muted">
                  <path d="M5 3L9 7L5 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            ))}
          </div>
        </div>

        {/* 저장 버튼 */}
        <button
          onClick={handleSave}
          className={`w-full py-3 rounded-xl font-medium text-sm transition-all ${
            saved
              ? "bg-[#10b981] text-white"
              : "bg-primary text-white hover:bg-primary-hover"
          }`}
        >
          {saved ? p("saved") : p("save")}
        </button>

        {/* 알림 페이지 링크 */}
        <div className="mt-4 text-center">
          <Link
            href="/notifications"
            className="text-xs font-medium text-text-sub hover:text-primary transition-colors"
          >
            {p("notifLink")}
          </Link>
        </div>
      </div>
    </div>
  );
}
