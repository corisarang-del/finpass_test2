import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";
import LandingIntroGate from "@/components/LandingIntroGate";
import { CURRENT_EFS, efsGrade } from "@/lib/efs";
import { withLocale } from "@/lib/i18n";

type IconName =
  | "leaf"
  | "spark"
  | "palette"
  | "heart"
  | "bell"
  | "home"
  | "plane"
  | "seed"
  | "sprout"
  | "tree"
  | "fruit";

function IconGlyph({ name, className = "w-5 h-5" }: { name: IconName; className?: string }) {
  const c = "currentColor";
  if (name === "leaf") return <svg viewBox="0 0 24 24" className={className} fill="none"><path d="M5 14c0-6 6-9 14-9-1 9-4 14-10 14-3 0-4-2-4-5z" stroke={c} strokeWidth="1.8"/><path d="M8 16c2-2 4-4 8-7" stroke={c} strokeWidth="1.8" strokeLinecap="round"/></svg>;
  if (name === "spark") return <svg viewBox="0 0 24 24" className={className} fill="none"><path d="M13 2L5 13h6l-1 9 9-12h-6l0-8z" stroke={c} strokeWidth="1.8" strokeLinejoin="round"/></svg>;
  if (name === "palette") return <svg viewBox="0 0 24 24" className={className} fill="none"><path d="M12 3a9 9 0 100 18h1a3 3 0 003-3 2 2 0 012-2h.5A3.5 3.5 0 0022 12 9 9 0 0012 3z" stroke={c} strokeWidth="1.8"/><circle cx="7.5" cy="10" r="1" fill={c}/><circle cx="10.5" cy="7.5" r="1" fill={c}/><circle cx="14.5" cy="7.5" r="1" fill={c}/></svg>;
  if (name === "heart") return <svg viewBox="0 0 24 24" className={className} fill="none"><path d="M12 20s-7-4.5-9-8.5A5.5 5.5 0 0112 6a5.5 5.5 0 019 5.5C19 15.5 12 20 12 20z" stroke={c} strokeWidth="1.8"/></svg>;
  if (name === "bell") return <svg viewBox="0 0 24 24" className={className} fill="none"><path d="M6 10a6 6 0 1112 0v4l2 3H4l2-3v-4z" stroke={c} strokeWidth="1.8"/><path d="M10 19a2 2 0 004 0" stroke={c} strokeWidth="1.8" strokeLinecap="round"/></svg>;
  if (name === "home") return <svg viewBox="0 0 24 24" className={className} fill="none"><path d="M3 10.5L12 4l9 6.5V20H3v-9.5z" stroke={c} strokeWidth="1.8"/><path d="M9 20v-6h6v6" stroke={c} strokeWidth="1.8"/></svg>;
  if (name === "plane") return <svg viewBox="0 0 24 24" className={className} fill="none"><path d="M3 12l18-8-4 16-5-5-6 2 2-6-5-5z" stroke={c} strokeWidth="1.8" strokeLinejoin="round"/></svg>;
  if (name === "seed") return <svg viewBox="0 0 24 24" className={className} fill="none"><path d="M12 4c4 2 6 6 6 10a6 6 0 01-12 0c0-4 2-8 6-10z" stroke={c} strokeWidth="1.8"/></svg>;
  if (name === "sprout") return <svg viewBox="0 0 24 24" className={className} fill="none"><path d="M12 20v-8" stroke={c} strokeWidth="1.8" strokeLinecap="round"/><path d="M12 12c-4 0-6-2-6-6 4 0 6 2 6 6zM12 12c4 0 6-2 6-6-4 0-6 2-6 6z" stroke={c} strokeWidth="1.8"/></svg>;
  if (name === "tree") return <svg viewBox="0 0 24 24" className={className} fill="none"><path d="M12 20v-5" stroke={c} strokeWidth="1.8" strokeLinecap="round"/><path d="M6 15h12l-3-4h2l-5-7-5 7h2l-3 4z" stroke={c} strokeWidth="1.8" strokeLinejoin="round"/></svg>;
  return <svg viewBox="0 0 24 24" className={className} fill="none"><circle cx="12" cy="12" r="7" stroke={c} strokeWidth="1.8"/><path d="M12 8v8M8 12h8" stroke={c} strokeWidth="1.8" strokeLinecap="round"/></svg>;
}

function EfsRingLarge({ score }: { score: number }) {
  const r = 54;
  const circ = 2 * Math.PI * r;
  const filled = (score / 100) * circ;
  return (
    <svg width="128" height="128" viewBox="0 0 128 128">
      <circle cx="64" cy="64" r={r} fill="none" stroke="#e5e7eb" strokeWidth="10" />
      <circle
        cx="64"
        cy="64"
        r={r}
        fill="none"
        stroke="#245feb"
        strokeWidth="10"
        strokeLinecap="round"
        strokeDasharray={`${filled} ${circ}`}
        strokeDashoffset={circ * 0.25}
        style={{ transition: "stroke-dasharray 1s ease" }}
      />
      <text x="64" y="68" textAnchor="middle" fontSize="28" fontWeight="800" fill="#0f1729">{score}</text>
      <text x="64" y="82" textAnchor="middle" fontSize="11" fontWeight="600" fill="#9ca3af" letterSpacing="1">EFS</text>
    </svg>
  );
}

export default async function LandingPage() {
  const locale = (await getLocale()) === "en" ? "en" : "ko";
  const l = await getTranslations("landing");
  const vb = await getTranslations("visionBoard");
  const d = await getTranslations("dashboard");

  const grade = efsGrade(CURRENT_EFS);
  const gradeIcon = { seed: "seed", sprout: "sprout", tree: "tree", fruit: "fruit" }[grade] as IconName;
  const gradeLabel = vb(`grades.${grade}`);

  const features: Array<{ icon: IconName; title: string; desc: string }> = [
    { icon: "leaf", title: l("features.f1.title"), desc: l("features.f1.desc") },
    { icon: "spark", title: l("features.f2.title"), desc: l("features.f2.desc") },
    { icon: "palette", title: l("features.f3.title"), desc: l("features.f3.desc") },
    { icon: "heart", title: l("features.f4.title"), desc: l("features.f4.desc") },
    { icon: "bell", title: l("features.f5.title"), desc: l("features.f5.desc") },
  ];

  const stats = [
    { value: l("stats.s1.value"), label: l("stats.s1.label") },
    { value: l("stats.s2.value"), label: l("stats.s2.label") },
    { value: l("stats.s3.value"), label: l("stats.s3.label") },
  ];

  return (
    <div className="fp-page">
      <LandingIntroGate />
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-12">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1 text-center lg:text-left">
            <span className="inline-block text-xs font-bold text-[#245feb] bg-[#e8f0ff] px-3 py-1.5 rounded-full mb-5 tracking-widest uppercase">
              {l("badge")}
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#0f1729] leading-tight mb-6 whitespace-pre-line">
              {l("heroTitle")}
            </h1>
            <p className="text-[#6b7280] text-lg max-w-lg mx-auto lg:mx-0 mb-8 leading-relaxed">
              {l("heroSub")}
            </p>
            <div className="flex flex-col sm:flex-row items-center lg:items-start gap-3">
              <Link
                href={withLocale("/onboarding/values", locale)}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#245feb] text-white font-bold text-base hover:bg-[#1a4fd4] active:scale-[0.97] transition-all shadow-lg shadow-blue-200/60"
              >
                {l("cta")}
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8H13M9 4L13 8L9 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
              <p className="text-xs text-[#9ca3af] font-medium">{l("ctaSub")}</p>
            </div>
          </div>

          <div className="flex-1 max-w-sm w-full">
            <div className="fp-card p-6">
              <p className="text-[10px] font-bold text-[#9ca3af] uppercase tracking-widest mb-3">{vb("efsTitle")}</p>
              <div className="flex items-center gap-5 mb-5">
                <EfsRingLarge score={CURRENT_EFS} />
                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-[#245feb]"><IconGlyph name={gradeIcon} className="w-6 h-6" /></span>
                    <span className="text-lg font-extrabold text-[#0f1729]">{gradeLabel}</span>
                  </div>
                  <span className="text-xs bg-[#e8f0ff] text-[#245feb] px-2.5 py-1 rounded-full font-semibold">
                    {l("efsBadge")}
                  </span>
                </div>
              </div>
              <div className="space-y-2">
                {[
                  { icon: "home" as IconName, label: d("goalBuyHouse"), pct: 17, color: "#245feb" },
                  { icon: "plane" as IconName, label: d("goalTravelFund"), pct: 75, color: "#10b981" },
                ].map((goal) => (
                  <div key={goal.label}>
                    <div className="flex justify-between text-xs font-semibold mb-1">
                      <span className="text-[#0f1729] inline-flex items-center gap-1.5">
                        <span style={{ color: goal.color }}><IconGlyph name={goal.icon} className="w-3.5 h-3.5" /></span>
                        {goal.label}
                      </span>
                      <span style={{ color: goal.color }}>{goal.pct}%</span>
                    </div>
                    <div className="h-1.5 bg-[#f0f0f0] rounded-full overflow-hidden">
                      <div className="h-full rounded-full" style={{ width: `${goal.pct}%`, background: goal.color }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-12">
        <div className="grid grid-cols-3 gap-4">
          {stats.map((s) => (
            <div key={s.value} className="fp-card p-5 text-center">
              <p className="text-2xl sm:text-3xl font-extrabold text-[#245feb] mb-1">{s.value}</p>
              <p className="text-xs text-[#9ca3af] font-semibold">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-12">
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0f1729] mb-3">{l("featuresTitle")}</h2>
          <p className="text-[#6b7280]">{l("featuresSub")}</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((f, i) => (
            <div
              key={i}
              className="fp-card p-6 hover:shadow-[0_8px_24px_rgba(15,23,41,0.08)] hover:-translate-y-0.5 transition-all duration-200"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#e8f0ff] text-[#245feb] flex items-center justify-center mb-4">
                <IconGlyph name={f.icon} className="w-6 h-6" />
              </div>
              <h3 className="font-extrabold text-[#0f1729] text-base mb-2">{f.title}</h3>
              <p className="text-sm text-[#6b7280] leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
        <div className="fp-card p-8 sm:p-10">
          <div className="flex flex-col sm:flex-row items-center gap-8">
            <div className="flex-shrink-0">
              <EfsRingLarge score={CURRENT_EFS} />
            </div>
            <div className="text-center sm:text-left">
              <p className="text-[10px] font-bold text-[#9ca3af] uppercase tracking-widest mb-2">{l("efsTitle")}</p>
              <p className="text-[#0f1729] text-base leading-relaxed mb-4">{l("efsDesc")}</p>
              <div className="flex flex-wrap justify-center sm:justify-start gap-2">
                {(["seed", "sprout", "tree", "fruit"] as const).map((key) => {
                  const icon = { seed: "seed", sprout: "sprout", tree: "tree", fruit: "fruit" }[key] as IconName;
                  return (
                    <span key={key} className={`text-xs font-semibold px-3 py-1 rounded-full inline-flex items-center gap-1.5 ${key === grade ? "bg-[#245feb] text-white" : "bg-[#f0f0f0] text-[#6b7280]"}`}>
                      <IconGlyph name={icon} className="w-3.5 h-3.5" />
                      {vb(`grades.${key}`)}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#0f1729] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4 leading-tight">
            {l("heroTitle").split("\n")[0]}
          </h2>
          <p className="text-white/60 mb-8 text-base">{l("heroSub")}</p>
          <Link
            href={withLocale("/onboarding/values", locale)}
            className="inline-flex items-center gap-2 px-10 py-4 rounded-full bg-[#245feb] text-white font-bold text-base hover:bg-[#1a4fd4] active:scale-[0.97] transition-all shadow-lg shadow-blue-400/30"
          >
            {l("cta")}
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8H13M9 4L13 8L9 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
        </div>
      </section>
    </div>
  );
}
