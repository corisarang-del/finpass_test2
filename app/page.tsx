import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";
import LandingIntroGate from "@/components/LandingIntroGate";
import Icon, { type IconName } from "@/components/Icon";
import { CURRENT_EFS, efsGrade } from "@/lib/efs";
import { withLocale } from "@/lib/i18n";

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
    { id: "s1", value: l("stats.s1.value"), label: l("stats.s1.label") },
    { id: "s2", value: l("stats.s2.value"), label: l("stats.s2.label") },
    { id: "s3", value: l("stats.s3.value"), label: l("stats.s3.label") },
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
                <Icon name="arrow-right" className="w-4 h-4" />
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
                    <span className="text-[#245feb]"><Icon name={gradeIcon} className="w-6 h-6" /></span>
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
                        <span style={{ color: goal.color }}><Icon name={goal.icon} className="w-3.5 h-3.5" /></span>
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
            <div key={s.id} className="fp-card p-5 text-center">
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
                <Icon name={f.icon} className="w-6 h-6" />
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
                      <Icon name={icon} className="w-3.5 h-3.5" />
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
            <Icon name="arrow-right" className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
