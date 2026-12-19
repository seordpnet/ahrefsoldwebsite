import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, CheckCircle2, AlertTriangle, Info } from "lucide-react";
import { Reveal } from "@/components/visuals/SectionMotion";
import { CHECKOUT_URLS } from "@/data/homeMarketing";

const PRESETS = [
  { label: "Light Blogger", site: 4, kw: 5, gap: 1, toolbar: 25 },
  { label: "Active Freelancer", site: 10, kw: 11, gap: 5, toolbar: 40 },
  { label: "Heavy Agency", site: 22, kw: 25, gap: 10, toolbar: 60 },
] as const;

const DAILY_LIMIT = 30;

/**
 * Interactive 30-credit/day usage simulator that honestly flags when Standard/Power fits vs.
 * when official Ahrefs Starter ($29/mo) or Lite ($129/mo) makes more sense.
 */
export function CreditUsageSimulator() {
  const [siteExplorer, setSiteExplorer] = useState(8);
  const [keywordsExplorer, setKeywordsExplorer] = useState(10);
  const [contentGap, setContentGap] = useState(4);
  const [toolbarScans, setToolbarScans] = useState(25);

  const result = useMemo(() => {
    const dailyUsed = siteExplorer + keywordsExplorer + contentGap;
    const monthlyProjected = dailyUsed * 30;
    const pct = Math.min(100, Math.round((dailyUsed / DAILY_LIMIT) * 100));

    if (dailyUsed === 0) {
      return {
        dailyUsed,
        monthlyProjected,
        pct: 4,
        tier: "extension" as const,
        badgeText: "Toolbar only",
        headline: "Ahrefs Extension ($5/mo) is enough for you",
        explanation:
          "Since your daily work is SERP DR/UR overlay scanning, there is no reason to pay $22/mo for dashboard credits.",
        barColor: "from-emerald-500 to-teal-500",
        ctaLabel: "Choose Extension ($5/mo)",
        ctaUrl: CHECKOUT_URLS.lite,
      };
    }

    if (dailyUsed <= 20) {
      return {
        dailyUsed,
        monthlyProjected,
        pct,
        tier: "comfortable" as const,
        badgeText: "Comfortable fit",
        headline: "Standard ($22/mo) or Power ($35/mo) fits easily",
        explanation: `You use ~${dailyUsed} of 30 daily credits (${DAILY_LIMIT - dailyUsed} buffer left for follow-up filters) — ~${monthlyProjected.toLocaleString()} lookups/mo across daily resets.`,
        barColor: "from-emerald-500 to-teal-500",
        ctaLabel: "Get Standard ($22/mo)",
        ctaUrl: CHECKOUT_URLS.standard,
      };
    }

    if (dailyUsed <= DAILY_LIMIT) {
      return {
        dailyUsed,
        monthlyProjected,
        pct,
        tier: "tight" as const,
        badgeText: "Near daily cap",
        headline: "Fits tightly inside 30 credits/day — batch your filters",
        explanation: `At ${dailyUsed}/30 daily credits, plan competitor lists before clicking Apply so extra filter refreshes do not drain your quota early.`,
        barColor: "from-amber-500 to-coral",
        ctaLabel: "Get Power Suite ($35/mo)",
        ctaUrl: CHECKOUT_URLS.power,
      };
    }

    return {
      dailyUsed,
      monthlyProjected,
      pct: 100,
      tier: "over" as const,
      badgeText: "Exceeds shared cap",
      headline: "Honest advice: buy Official Ahrefs Lite ($129/mo)",
      explanation: `Your workflow needs ~${dailyUsed} credits/day (${monthlyProjected.toLocaleString()}/mo), which exceeds our 30/day shared cap. Official Ahrefs Lite ($129/mo) or Standard ($249/mo) gives higher quotas, private projects, and API/MCP access.`,
      barColor: "from-primary to-red-600",
      ctaLabel: "Compare Official Starter vs. Lite",
      ctaUrl: "#comparison",
    };
  }, [siteExplorer, keywordsExplorer, contentGap]);

  return (
    <section id="credit-simulator" className="scroll-mt-20 soft-section-tint border-t border-border py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-9 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-bold tracking-wide text-primary">Radical Transparency Tool</p>
            <h2 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              Daily Credit Usage Simulator — Test Our 30/Day Limit Before Buying
            </h2>
            <p className="text-base text-slate-600">
              Drag the sliders to match your typical SEO workday. Toolbar SERP scans cost zero dashboard credits.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {PRESETS.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => {
                  setSiteExplorer(p.site);
                  setKeywordsExplorer(p.kw);
                  setContentGap(p.gap);
                  setToolbarScans(p.toolbar);
                }}
                className="rounded-xl border border-border bg-white px-3 py-1.5 text-xs font-bold text-navy transition-colors hover:border-primary hover:text-primary whitespace-nowrap"
              >
                {p.label}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="ecom-card grid grid-cols-1 gap-8 rounded-2xl p-6 sm:p-8 lg:grid-cols-12">
          {/* Sliders */}
          <div className="space-y-6 lg:col-span-6">
            <div>
              <div className="mb-2 flex items-center justify-between text-sm">
                <label htmlFor="sim-site" className="font-bold text-navy">
                  Site Explorer domain checks / day
                </label>
                <span className="font-mono text-sm font-bold text-primary tabular-lining">{siteExplorer} credits</span>
              </div>
              <input
                id="sim-site"
                type="range"
                min={0}
                max={25}
                value={siteExplorer}
                onChange={(e) => setSiteExplorer(Number(e.target.value))}
                className="h-2 w-full cursor-pointer appearance-none rounded-full bg-surface accent-[#d9482f]"
              />
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between text-sm">
                <label htmlFor="sim-kw" className="font-bold text-navy">
                  Keywords Explorer lookups / day
                </label>
                <span className="font-mono text-sm font-bold text-primary tabular-lining">{keywordsExplorer} credits</span>
              </div>
              <input
                id="sim-kw"
                type="range"
                min={0}
                max={25}
                value={keywordsExplorer}
                onChange={(e) => setKeywordsExplorer(Number(e.target.value))}
                className="h-2 w-full cursor-pointer appearance-none rounded-full bg-surface accent-[#d9482f]"
              />
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between text-sm">
                <label htmlFor="sim-gap" className="font-bold text-navy">
                  Content Gap &amp; Link Intersect reports / day
                </label>
                <span className="font-mono text-sm font-bold text-primary tabular-lining">{contentGap} credits</span>
              </div>
              <input
                id="sim-gap"
                type="range"
                min={0}
                max={15}
                value={contentGap}
                onChange={(e) => setContentGap(Number(e.target.value))}
                className="h-2 w-full cursor-pointer appearance-none rounded-full bg-surface accent-[#d9482f]"
              />
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between text-sm">
                <label htmlFor="sim-tb" className="font-bold text-navy">
                  Chrome Toolbar SERP checks / day
                </label>
                <span className="font-mono text-xs font-bold text-emerald-700 tabular-lining">
                  {toolbarScans} scans · 0 credits
                </span>
              </div>
              <input
                id="sim-tb"
                type="range"
                min={0}
                max={100}
                value={toolbarScans}
                onChange={(e) => setToolbarScans(Number(e.target.value))}
                className="h-2 w-full cursor-pointer appearance-none rounded-full bg-emerald-50 accent-[#0f766e]"
              />
            </div>
          </div>

          {/* Animated Meter + Verdict */}
          <div className="flex flex-col justify-between rounded-2xl border border-border bg-background p-6 lg:col-span-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-semibold text-slate-500">Projected daily dashboard usage</p>
                  <p className="mt-1 font-mono text-3xl font-extrabold text-navy tabular-lining">
                    {result.dailyUsed} <span className="text-base font-bold text-slate-400">/ {DAILY_LIMIT} credits</span>
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-navy">
                  {result.tier === "over" ? (
                    <AlertTriangle className="h-4 w-4 text-primary" aria-hidden />
                  ) : result.tier === "tight" ? (
                    <Info className="h-4 w-4 text-amber-600" aria-hidden />
                  ) : (
                    <CheckCircle2 className="h-4 w-4 text-emerald-700" aria-hidden />
                  )}
                  {result.badgeText}
                </span>
              </div>

              <div className="h-4 w-full overflow-hidden rounded-full bg-white shadow-inner">
                <motion.div
                  animate={{ scaleX: Math.max(0.02, result.pct / 100) }}
                  transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                  style={{ transformOrigin: "left" }}
                  className={`h-full w-full rounded-full bg-gradient-to-r ${result.barColor}`}
                />
              </div>

              <div className="flex items-center justify-between text-xs text-slate-500 tabular-lining">
                <span>0</span>
                <span>15 credits</span>
                <span className="font-bold text-navy">30/day cap</span>
              </div>

              <div className="grid grid-cols-2 gap-3 border-t border-border pt-4 text-xs tabular-lining">
                <div>
                  <p className="text-slate-500">Monthly equivalent</p>
                  <p className="mt-0.5 text-base font-extrabold text-navy">
                    ~{result.monthlyProjected.toLocaleString()} credits/mo
                  </p>
                </div>
                <div>
                  <p className="text-slate-500">Official Ahrefs Starter</p>
                  <p className="mt-0.5 text-base font-extrabold text-slate-600">200 credits/mo ($29)</p>
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-3 border-t border-border pt-5">
              <h3 className="text-base font-extrabold text-navy">{result.headline}</h3>
              <p className="text-sm leading-relaxed text-slate-600">{result.explanation}</p>
              <a
                href={result.ctaUrl}
                target={result.ctaUrl.startsWith("http") ? "_blank" : undefined}
                rel={result.ctaUrl.startsWith("http") ? "noopener noreferrer" : undefined}
                className={`inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-white whitespace-nowrap ${
                  result.tier === "over" ? "cta-navy-gradient" : "cta-gradient"
                }`}
              >
                {result.ctaLabel}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
