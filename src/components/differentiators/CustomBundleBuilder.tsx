import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, Check, MessageCircle, RotateCcw, Sparkles } from "lucide-react";
import { PriceDisplay } from "@/components/PriceDisplay";
import { ToolLogo } from "@/components/ToolLogo";
import { Reveal } from "@/components/visuals/SectionMotion";
import { SITE_CONFIG } from "@/config/site";
import {
  CATALOG_TOOLS,
  CHECKOUT_URLS,
  formatUsdPrice,
  getToolPricingLabel,
  type ToolCategory,
} from "@/data/homeMarketing";

const CATEGORIES: ToolCategory[] = ["All", "SEO", "Content & AI", "Design & Assets"];

const PRESET_STACKS = [
  {
    id: "blogger",
    label: "Blogger Trio",
    slugs: ["ahrefs-keywords-explorer-group-buy", "canva-pro-group-buy", "grammarly-group-buy"],
  },
  {
    id: "freelancer",
    label: "SEO Freelancer",
    slugs: ["ahrefs-site-explorer-group-buy", "semrush-group-buy", "moz-pro-group-buy", "keywordtool-io-group-buy"],
  },
  {
    id: "content",
    label: "AI + Design Pack",
    slugs: ["chatgpt-plus-group-buy", "jasper-ai-group-buy", "canva-pro-group-buy", "envato-elements-group-buy"],
  },
] as const;

/**
 * Interactive Custom Bundle Builder comparing selected individual tools vs. $22 Standard / $35 Power Suite
 * with honest break-even recommendations (USD only).
 */
export function CustomBundleBuilder() {
  const [selectedSlugs, setSelectedSlugs] = useState<string[]>([
    "ahrefs-site-explorer-group-buy",
    "semrush-group-buy",
    "chatgpt-plus-group-buy",
  ]);
  const [category, setCategory] = useState<ToolCategory>("All");

  const visibleTools = useMemo(
    () =>
      category === "All" ? CATALOG_TOOLS : CATALOG_TOOLS.filter((tool) => tool.category === category),
    [category]
  );

  const toggleTool = (slug: string) => {
    setSelectedSlugs((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug]
    );
  };

  const summary = useMemo(() => {
    const selectedTools = CATALOG_TOOLS.filter((t) => selectedSlugs.includes(t.slug));
    const hasBundleOnly = selectedTools.some((t) => typeof t.singleMonthlyUsd !== "number");
    const onlyLite = selectedTools.length === 1 && selectedTools[0].includedIn === "lite";
    const onlyAhrefsFamily =
      selectedTools.length > 0 && selectedTools.every((t) => t.includedIn === "lite" || t.includedIn === "standard");

    // Deduplicate Ahrefs core seat when multiple Ahrefs dashboard tools are selected
    let ahrefsCoreCounted = false;
    let singleTotal = 0;
    let officialTotal = 0;
    let ahrefsOfficialCounted = false;

    for (const tool of selectedTools) {
      const isAhrefsDashboard = tool.includedIn === "standard";
      if (isAhrefsDashboard) {
        if (!ahrefsCoreCounted) {
          singleTotal += tool.singleMonthlyUsd ?? 18;
          ahrefsCoreCounted = true;
        }
        if (!ahrefsOfficialCounted) {
          officialTotal += tool.officialMonthlyUsd ?? 129;
          ahrefsOfficialCounted = true;
        }
      } else {
        if (typeof tool.singleMonthlyUsd === "number") {
          singleTotal += tool.singleMonthlyUsd;
        }
        if (typeof tool.officialMonthlyUsd === "number") {
          officialTotal += tool.officialMonthlyUsd;
        }
      }
    }

    let recommendedType: "empty" | "single" | "lite" | "standard" | "power" = "empty";
    let recommendedPrice = 0;
    let recommendedLabel = "";
    let checkoutUrl: string | null = null;
    let note = "";

    if (selectedTools.length === 0) {
      recommendedType = "empty";
    } else if (onlyLite) {
      recommendedType = "lite";
      recommendedPrice = 5;
      recommendedLabel = "Ahrefs Extension Plan";
      checkoutUrl = CHECKOUT_URLS.lite;
      note = "Toolbar SERP overlay only — lowest-cost option if you do not need dashboard reports.";
    } else if (onlyAhrefsFamily && singleTotal >= 22) {
      recommendedType = "standard";
      recommendedPrice = 22;
      recommendedLabel = "Ahrefs + Extension (Standard)";
      checkoutUrl = CHECKOUT_URLS.standard;
      note = "Includes Site Explorer, Keywords Explorer, Content Gap, and the Chrome Toolbar together.";
    } else if (hasBundleOnly || singleTotal >= 35) {
      recommendedType = "power";
      recommendedPrice = 35;
      recommendedLabel = "Power Suite (All 32 Tools)";
      checkoutUrl = CHECKOUT_URLS.power;
      note = hasBundleOnly
        ? "At least one tool in your stack is bundle-only, so Power unlocks all 32 tools for $35/mo."
        : `Your picked tools cost ${formatUsdPrice(singleTotal)}/mo individually—Power saves ${formatUsdPrice(
            singleTotal - 35
          )}/mo and unlocks ${32 - selectedTools.length} extra tools.`;
    } else {
      recommendedType = "single";
      recommendedPrice = singleTotal;
      recommendedLabel = "Individual Single-Tool Access";
      checkoutUrl = null;
      note = `Cheaper than bundling! Buying these individually saves ${formatUsdPrice(
        35 - singleTotal
      )}/mo vs. Power Suite ($35/mo for all 32 tools).`;
    }

    const savingsVsOfficial = officialTotal > 0 ? Math.max(0, officialTotal - recommendedPrice) : 0;
    const whatsappText = encodeURIComponent(
      `Hi, I built a custom tool stack on AhrefsGroupBuy:\n${selectedTools
        .map((t) => {
          const p = getToolPricingLabel(t.includedIn, t.slug);
          return `- ${t.name} (${p.shortPrice})`;
        })
        .join("\n")}\n\nRecommended option: ${recommendedLabel} (${formatUsdPrice(recommendedPrice)}/mo USD).`
    );

    return {
      selectedTools,
      hasBundleOnly,
      singleTotal,
      officialTotal,
      recommendedType,
      recommendedPrice,
      recommendedLabel,
      checkoutUrl,
      note,
      savingsVsOfficial,
      whatsappUrl: `${SITE_CONFIG.whatsappUrl}?text=${whatsappText}`,
    };
  }, [selectedSlugs]);

  return (
    <section id="bundle-builder" className="scroll-mt-20 border-t border-border bg-white py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-9 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-bold tracking-wide text-primary">Interactive Stack Calculator</p>
            <h2 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              Custom Bundle Builder — Never Overpay for Tools You Don&apos;t Use
            </h2>
            <p className="text-base text-slate-600">
              Pick the exact tools you open each week. We automatically compare individual USD rates against our $22 and
              $35 bundles and recommend the cheapest honest option.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {PRESET_STACKS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => setSelectedSlugs([...preset.slugs])}
                className="rounded-xl border border-border bg-surface px-3 py-1.5 text-xs font-bold text-navy transition-colors hover:border-primary hover:text-primary whitespace-nowrap"
              >
                {preset.label}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Selector Grid */}
          <div className="space-y-4 lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="ecom-card inline-flex flex-wrap gap-1 rounded-xl p-1" role="tablist" aria-label="Filter bundle tools">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={category === cat}
                    onClick={() => setCategory(cat)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                      category === cat ? "bg-navy text-white shadow-xs" : "text-slate-600 hover:text-navy"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              {selectedSlugs.length > 0 && (
                <button
                  type="button"
                  onClick={() => setSelectedSlugs([])}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 transition-colors hover:text-primary"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden />
                  Clear ({selectedSlugs.length})
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
              {visibleTools.map((tool) => {
                const active = selectedSlugs.includes(tool.slug);
                const priceMeta = getToolPricingLabel(tool.includedIn, tool.slug);
                return (
                  <button
                    key={tool.slug}
                    type="button"
                    onClick={() => toggleTool(tool.slug)}
                    aria-pressed={active}
                    className={`flex items-center gap-3 rounded-xl border p-3 text-left transition-all duration-150 ${
                      active
                        ? "border-primary bg-surface shadow-[0_8px_20px_-10px_rgba(217,72,47,0.28)] ring-1 ring-primary"
                        : "border-border bg-background/60 hover:border-navy/30 hover:bg-white"
                    }`}
                  >
                    <ToolLogo slug={tool.slug} name={tool.name} size="sm" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-extrabold text-navy">{tool.name}</p>
                      <p
                        className={`truncate text-[11px] font-bold tabular-lining ${
                          priceMeta.isBundle ? "text-primary" : "text-slate-600"
                        }`}
                      >
                        {priceMeta.shortPrice}
                      </p>
                    </div>
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                        active
                          ? "border-primary bg-primary text-white"
                          : "border-slate-300 bg-white text-transparent"
                      }`}
                    >
                      <Check className="h-3 w-3" aria-hidden />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Sticky Break-Even Summary */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24">
            <div className="ecom-card-featured rounded-2xl p-6">
              <div className="flex items-center justify-between gap-2 border-b border-border/80 pb-4">
                <div>
                  <p className="text-xs font-bold text-primary">Your Custom Stack</p>
                  <h3 className="text-lg font-extrabold text-navy">
                    {summary.selectedTools.length} tool{summary.selectedTools.length === 1 ? "" : "s"} selected
                  </h3>
                </div>
                <Sparkles className="h-5 w-5 text-primary" aria-hidden />
              </div>

              {summary.recommendedType === "empty" ? (
                <div className="py-10 text-center">
                  <p className="text-sm font-bold text-navy">Select at least 1 tool to start</p>
                  <p className="mt-1.5 text-xs text-slate-600">
                    Or click a preset above (Blogger Trio, SEO Freelancer, or AI + Design Pack).
                  </p>
                </div>
              ) : (
                <motion.div
                  key={`${summary.recommendedType}-${summary.recommendedPrice}`}
                  initial={{ opacity: 0.7, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22 }}
                  className="space-y-4 pt-4"
                >
                  {/* Selected list preview */}
                  <div className="max-h-40 space-y-2 overflow-y-auto pr-1">
                    {summary.selectedTools.map((tool) => {
                      const p = getToolPricingLabel(tool.includedIn, tool.slug);
                      return (
                        <div key={tool.slug} className="flex items-center justify-between gap-2 text-xs">
                          <span className="flex min-w-0 items-center gap-2">
                            <ToolLogo slug={tool.slug} name={tool.name} size="xs" />
                            <span className="truncate font-semibold text-navy">{tool.name}</span>
                          </span>
                          <span className="shrink-0 font-bold text-slate-600 tabular-lining">{p.shortPrice}</span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Cost breakdown */}
                  <div className="space-y-2 border-y border-border/80 py-4 text-xs tabular-lining">
                    {summary.officialTotal > 0 && (
                      <div className="flex items-center justify-between">
                        <span className="text-slate-500">Official retail benchmark</span>
                        <span className="font-bold text-slate-400 line-through">
                          {formatUsdPrice(summary.officialTotal)}/mo
                        </span>
                      </div>
                    )}
                    <div className="flex items-center justify-between">
                      <span className="text-slate-600">Individual shared sum</span>
                      <span className="font-bold text-navy">
                        {summary.hasBundleOnly
                          ? `${formatUsdPrice(summary.singleTotal)}+ / bundle-only`
                          : `${formatUsdPrice(summary.singleTotal)}/mo`}
                      </span>
                    </div>
                  </div>

                  {/* Lowest-Cost Verdict */}
                  <div className="space-y-2">
                    <p className="text-[11px] font-bold tracking-wide text-primary">Lowest-cost match</p>
                    <p className="text-sm font-extrabold text-navy">{summary.recommendedLabel}</p>
                    <div className="flex flex-wrap items-baseline gap-2.5">
                      <PriceDisplay
                        amount={summary.recommendedPrice}
                        currency="usd"
                        suffix="/mo"
                        size="lg"
                        tone="primary"
                        decimals={!Number.isInteger(summary.recommendedPrice)}
                      />
                      {summary.savingsVsOfficial > 0 && (
                        <span className="text-xs font-extrabold text-emerald-700 tabular-lining">
                          Save {formatUsdPrice(summary.savingsVsOfficial)}/mo
                        </span>
                      )}
                    </div>
                    <p className="text-xs leading-relaxed text-slate-600">{summary.note}</p>
                  </div>

                  {/* CTAs */}
                  <div className="space-y-2.5 pt-2">
                    {summary.checkoutUrl ? (
                      <a
                        href={summary.checkoutUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cta-gradient inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-white"
                      >
                        Get {summary.recommendedType === "power" ? "Power Suite ($35)" : summary.recommendedType === "standard" ? "Standard ($22)" : "Extension ($5)"}
                        <ArrowRight className="h-4 w-4" aria-hidden />
                      </a>
                    ) : (
                      <a
                        href={summary.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cta-gradient inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-white"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden />
                        Order Custom Stack ({formatUsdPrice(summary.recommendedPrice)}/mo)
                      </a>
                    )}

                    {summary.checkoutUrl && (
                      <a
                        href={summary.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-white px-4 py-2.5 text-xs font-bold text-navy transition-colors hover:border-primary hover:text-primary"
                      >
                        <MessageCircle className="h-3.5 w-3.5 text-emerald-700" aria-hidden />
                        Send Stack Summary on WhatsApp
                      </a>
                    )}
                  </div>
                </motion.div>
              )}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
