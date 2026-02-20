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
        stroke="var(--color-primary)"
        strokeWidth="10"
        strokeLinecap="round"
        strokeDasharray={`${filled} ${circ}`}
        strokeDashoffset={circ * 0.25}
        style={{ transition: "stroke-dasharray 1s ease" }}
      />
      <text x="64" y="68" textAnchor="middle" fontSize="26" fontWeight="600" fill="#0f1729">{score}</text>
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
            <span className="inline-block text-xs font-semibold text-primary bg-primary-light px-3 py-1.5 rounded-full mb-4 tracking-wide uppercase">
              {l("badge")}
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#0f1729] leading-tight mb-5 whitespace-pre-line">
              {l("heroTitle")}
            </h1>
            <p className="text-text-sub text-base max-w-lg mx-auto lg:mx-0 mb-7 leading-relaxed">
              {l("heroSub")}
            </p>
            <div className="flex flex-col sm:flex-row items-center lg:items-start gap-3">
              <Link
                href={withLocale("/onboarding/values", locale)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-white font-medium text-sm hover:bg-primary-hover active:scale-[0.98] transition-all"
              >
                {l("cta")}
                <Icon name="arrow-right" className="w-4 h-4" />
              </Link>
              <p className="text-xs text-[#9ca3af] font-medium">{l("ctaSub")}</p>
            </div>
          </div>

          <div className="flex-1 max-w-sm w-full">
            <div className="fp-card p-6">
              <p className="text-[10px] font-semibold text-text-muted uppercase tracking-wide mb-3">{vb("efsTitle")}</p>
              <div className="flex items-center gap-5 mb-5">
                <EfsRingLarge score={CURRENT_EFS} />
                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-primary"><Icon name={gradeIcon} className="w-5 h-5" /></span>
                    <span className="text-base font-semibold text-[#0f1729]">{gradeLabel}</span>
                  </div>
                  <span className="text-xs bg-primary-light text-primary px-2.5 py-1 rounded-full font-medium">
                    {l("efsBadge")}
                  </span>
                </div>
              </div>
              <div className="space-y-2">
                {[
                  { icon: "home" as IconName, label: d("goalBuyHouse"), pct: 17, color: "var(--color-primary)" },
                  { icon: "plane" as IconName, label: d("goalTravelFund"), pct: 75, color: "#10b981" },
                ].map((goal) => (
                  <div key={goal.label}>
                    <div className="flex justify-between text-xs font-medium mb-1">
                      <span className="text-text-main inline-flex items-center gap-1.5">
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
              <p className="text-xl sm:text-2xl font-semibold text-primary mb-1">{s.value}</p>
              <p className="text-xs text-text-muted font-medium">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-12">
        <div className="text-center mb-8">
          <h2 className="text-xl sm:text-2xl font-semibold text-[#0f1729] mb-2">{l("featuresTitle")}</h2>
          <p className="text-text-sub text-sm">{l("featuresSub")}</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((f, i) => (
            <div
              key={i}
              className="fp-card p-5 hover:shadow-[0_8px_24px_rgba(15,23,41,0.08)] hover:-translate-y-0.5 transition-all duration-200"
            >
              <div className="w-10 h-10 rounded-xl bg-primary-light text-primary flex items-center justify-center mb-3">
                <Icon name={f.icon} className="w-5 h-5" />
              </div>
              <h3 className="font-semibold text-[#0f1729] text-sm mb-1.5">{f.title}</h3>
              <p className="text-xs text-text-sub leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
        <div className="fp-card p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row items-center gap-8">
            <div className="flex-shrink-0">
              <EfsRingLarge score={CURRENT_EFS} />
            </div>
            <div className="text-center sm:text-left">
              <p className="text-[10px] font-semibold text-text-muted uppercase tracking-wide mb-2">{l("efsTitle")}</p>
              <p className="text-text-main text-sm leading-relaxed mb-4">{l("efsDesc")}</p>
              <div className="flex flex-wrap justify-center sm:justify-start gap-2">
                {(["seed", "sprout", "tree", "fruit"] as const).map((key) => {
                  const icon = { seed: "seed", sprout: "sprout", tree: "tree", fruit: "fruit" }[key] as IconName;
                  return (
                    <span key={key} className={`text-xs font-medium px-3 py-1 rounded-lg inline-flex items-center gap-1.5 ${key === grade ? "bg-primary text-white" : "bg-[#f0f0f0] text-text-sub"}`}>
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

      <section className="bg-[#0f1729] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl sm:text-3xl font-semibold text-white mb-3 leading-tight">
            {l("heroTitle").split("\n")[0]}
          </h2>
          <p className="text-white/60 mb-6 text-sm">{l("heroSub")}</p>
          <Link
            href={withLocale("/onboarding/values", locale)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-white font-medium text-sm hover:bg-primary-hover active:scale-[0.98] transition-all"
          >
            {l("cta")}
            <Icon name="arrow-right" className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
