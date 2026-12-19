import { useEffect, useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import {
  ArrowRight,
  Calculator,
  Check,
  Clock,
  Copy,
  CreditCard,
  Layers,
  MessageCircle,
  Scale,
  Search,
  ShieldCheck,
  X,
} from "lucide-react";
import { FAQ, FAQ_ITEMS } from "@/components/FAQ";
import { PriceDisplay } from "@/components/PriceDisplay";
import { ToolLogo } from "@/components/ToolLogo";
import { CreditUsageSimulator } from "@/components/differentiators/CreditUsageSimulator";
import { CustomBundleBuilder } from "@/components/differentiators/CustomBundleBuilder";
import { ProviderTeardown } from "@/components/differentiators/ProviderTeardown";
import { ToolComparePicker } from "@/components/differentiators/ToolComparePicker";
import { HeroOrbitVisual } from "@/components/visuals/HeroOrbitVisual";
import { LogoMarquee } from "@/components/visuals/LogoMarquee";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/visuals/SectionMotion";
import {
  DashboardPreviewVisual,
  HeroBgPatternSvg,
  PaymentMarksRow,
  RefundShieldSvg,
  RoleLogoStack,
  ToolSavingsChart,
} from "@/components/visuals/SeoGraphics";
import { SITE_CONFIG } from "@/config/site";
import {
  ACCESS_OPTIONS_COMPARISON,
  CATALOG_TOOLS,
  COMPARISON_TABLE,
  COUPON_CODE,
  GLOSSARY_ITEMS,
  HOW_IT_WORKS_STEPS,
  INCLUDED_ITEMS,
  MARKETING_PLANS,
  NOT_INCLUDED_ITEMS,
  OFFICIAL_AHREFS_PLANS,
  PROVIDER_EVAL_CHECKLIST,
  ROLE_SOLUTIONS,
  TOOL_BY_TOOL_PRICES,
  getToolPricingLabel,
  hero,
  planDailyUsd,
  planDisplayUsd,
  planPriceSuffix,
  type BillingCycle,
  type ToolCategory,
} from "@/data/homeMarketing";
import {
  canonicalHome,
  jsonLdFaqPage,
  jsonLdOrganization,
  jsonLdPlanOfferCatalog,
  jsonLdWebsite,
} from "@/lib/seo";

const DEFAULT_COMPARE_SLUGS = [
  "ahrefs-site-explorer-group-buy",
  "semrush-group-buy",
  "moz-pro-group-buy",
];
const COMPARE_STORAGE_KEY = "agb_compare_tools_v1";

const QUICK_FILTER_TERMS = ["Ahrefs", "Semrush", "ChatGPT", "Canva", "Moz"] as const;
const TOOL_CATEGORIES: ToolCategory[] = ["All", "SEO", "Content & AI", "Design & Assets"];

const HERO_LOGO_STACK = [
  "semrush-group-buy",
  "ahrefs-site-explorer-group-buy",
  "moz-pro-group-buy",
  "chatgpt-plus-group-buy",
  "keywordtool-io-group-buy",
  "canva-pro-group-buy",
];

const ROLE_LOGO_SLUGS: Record<string, string[]> = {
  "Freelance SEOs": ["ahrefs-site-explorer-group-buy", "semrush-group-buy", "seoptimer-group-buy"],
  "Bloggers & Affiliate Sites": ["ahrefs-keywords-explorer-group-buy", "answerthepublic-group-buy", "canva-pro-group-buy"],
  "Beginners Learning SEO": ["ahrefs-seo-toolbar-group-buy", "ubersuggest-group-buy", "woorank-group-buy"],
  "Content Writers & Editors": ["chatgpt-plus-group-buy", "grammarly-group-buy", "quillbot-group-buy"],
  "Designers & Site Builders": ["envato-elements-group-buy", "freepik-group-buy", "flaticon-group-buy"],
  "Client Agencies & NDAs": ["ahrefs-site-explorer-group-buy", "moz-pro-group-buy", "majestic-group-buy"],
};

const TRUST_HIGHLIGHTS = [
  {
    title: "30 Daily Ahrefs Credits",
    desc: "Published daily cap resetting every 24 hours on Standard and Power plans—never vague 'unlimited' claims.",
    Icon: Layers,
  },
  {
    title: "24-Hour Refund Policy",
    desc: "First-time orders are covered by a 24-hour full refund guarantee if shared access does not fit your workflow.",
    Icon: ShieldCheck,
  },
  {
    title: "Card, PayPal & Crypto",
    desc: "Transparent USD-only checkout with Card, PayPal, and Crypto—no surprise currency conversion markups.",
    Icon: CreditCard,
  },
  {
    title: "24/7 WhatsApp Support",
    desc: "Direct human responses for pre-sale plan fit questions, session checks, or refund requests.",
    Icon: Clock,
  },
] as const;

export function ReferenceStyleHome() {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>("monthly");
  const [copiedCoupon, setCopiedCoupon] = useState(false);

  // Cost Savings Calculator state
  const [officialPlanId, setOfficialPlanId] = useState<"starter" | "lite" | "standard" | "advanced">("lite");
  const [sharedPlanId, setSharedPlanId] = useState<"lite" | "standard" | "power">("standard");

  // Curated catalog filter state
  const [catalogCategory, setCatalogCategory] = useState<ToolCategory>("All");
  const [catalogSearch, setCatalogSearch] = useState("");

  // Interactive Tool Comparison state (persisted in localStorage)
  const [compareSlugs, setCompareSlugs] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(COMPARE_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed.slice(0, 3);
        }
      }
    } catch {
      // Ignore storage access errors
    }
    return DEFAULT_COMPARE_SLUGS;
  });

  useEffect(() => {
    try {
      localStorage.setItem(COMPARE_STORAGE_KEY, JSON.stringify(compareSlugs));
    } catch {
      // Ignore storage access errors
    }
  }, [compareSlugs]);

  const handleToggleCompare = (slug: string) => {
    setCompareSlugs((prev) => {
      if (prev.includes(slug)) {
        return prev.length > 1 ? prev.filter((item) => item !== slug) : prev;
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), slug];
      }
      return [...prev, slug];
    });
  };

  const handleChangeCompareSlot = (slotIndex: number, nextSlug: string) => {
    setCompareSlugs((prev) => {
      const copy = [...prev];
      if (!nextSlug) {
        copy.splice(slotIndex, 1);
        return copy;
      }
      if (copy.includes(nextSlug)) {
        return copy;
      }
      copy[slotIndex] = nextSlug;
      return copy.filter(Boolean).slice(0, 3);
    });
  };

  const handleRemoveCompareSlug = (slug: string) => {
    setCompareSlugs((prev) => (prev.length > 1 ? prev.filter((item) => item !== slug) : prev));
  };

  const selectedOfficial = useMemo(
    () => OFFICIAL_AHREFS_PLANS.find((p) => p.id === officialPlanId) ?? OFFICIAL_AHREFS_PLANS[1],
    [officialPlanId]
  );
  const selectedShared = useMemo(
    () => MARKETING_PLANS.find((p) => p.id === sharedPlanId) ?? MARKETING_PLANS[1],
    [sharedPlanId]
  );

  const officialMonthlyRate = billingCycle === "monthly" ? selectedOfficial.monthlyUsd : selectedOfficial.annualMonthlyUsd;
  const sharedMonthlyRate = billingCycle === "monthly" ? selectedShared.monthlyUsd : selectedShared.yearlyUsdPerMonth;
  const monthlySavingsUsd = Math.max(0, officialMonthlyRate - sharedMonthlyRate);
  const annualSavingsUsd = monthlySavingsUsd * 12;

  const filteredTools = useMemo(() => {
    const q = catalogSearch.trim().toLowerCase();
    return CATALOG_TOOLS.filter((tool) => {
      const catMatch = catalogCategory === "All" || tool.category === catalogCategory;
      const textMatch =
        !q ||
        tool.name.toLowerCase().includes(q) ||
        tool.useCase.toLowerCase().includes(q) ||
        tool.category.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [catalogCategory, catalogSearch]);

  const handleCopyCoupon = () => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(COUPON_CODE).catch(() => undefined);
    }
    setCopiedCoupon(true);
    window.setTimeout(() => setCopiedCoupon(false), 2000);
  };

  const homeUrl = canonicalHome();
  const ldOrg = jsonLdOrganization();
  const ldSite = jsonLdWebsite();
  const ldFaq = jsonLdFaqPage(FAQ_ITEMS);
  const ldOffers = jsonLdPlanOfferCatalog(MARKETING_PLANS);
  const metaTitle = "Group Buy SEO Tools | SEMrush & Ahrefs Group Buy";
  const metaDescription =
    "USD-only shared access to Ahrefs ($18/mo), SEMrush ($3.50/mo), Moz Pro, ChatGPT Plus & 32 curated SEO tools in one $35/mo suite with 30 daily credits.";

  return (
    <div className="bg-background text-navy pb-20 md:pb-0">
      <Helmet>
        <title>{metaTitle}</title>
        <meta name="description" content={metaDescription} />
        <link rel="canonical" href={homeUrl} />
        <meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1" />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="en_US" />
        <meta property="og:site_name" content={SITE_CONFIG.name} />
        <meta property="og:title" content={metaTitle} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:url" content={homeUrl} />
        <meta property="og:image" content={SITE_CONFIG.ogImage} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content={SITE_CONFIG.ogImageAlt} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={metaTitle} />
        <meta name="twitter:description" content={metaDescription} />
        <meta name="twitter:image" content={SITE_CONFIG.ogImage} />
        <meta name="twitter:image:alt" content={SITE_CONFIG.ogImageAlt} />
        <script type="application/ld+json">{JSON.stringify(ldOrg)}</script>
        <script type="application/ld+json">{JSON.stringify(ldSite)}</script>
        <script type="application/ld+json">{JSON.stringify(ldOffers)}</script>
        <script type="application/ld+json">{JSON.stringify(ldFaq)}</script>
      </Helmet>

      {/* 1. Animated Navy Hero + Flowing SVG Tool Hub Showcase */}
      <section className="hero-navy-mesh relative overflow-hidden pt-28 pb-16 text-white md:pt-32 md:pb-20">
        <HeroBgPatternSvg />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy Column */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-center space-y-6 lg:col-span-7"
            >
              <p className="text-xs font-bold tracking-wide text-coral-soft">{hero.eyebrow}</p>

              <h1 className="max-w-2xl text-3xl font-extrabold leading-[1.1] tracking-[-0.03em] sm:text-4xl lg:text-[3.1rem]">
                Group Buy SEO Tools — SEMrush, Ahrefs &amp;{" "}
                <span className="bg-gradient-to-r from-coral-soft via-coral to-amber-300 bg-clip-text text-transparent">
                  32 Curated Tools
                </span>{" "}
                in USD
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-blue-100/90 sm:text-[17px]">{hero.subhead}</p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <a
                  href="#pricing"
                  className="cta-gradient group inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold text-white whitespace-nowrap shrink-0"
                >
                  View Plans &amp; Pricing
                  <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden />
                </a>
                <a
                  href="#tools"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3.5 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:bg-white/15 whitespace-nowrap shrink-0"
                >
                  Explore All Tools
                </a>
              </div>

              {/* Overlapping Real Brand Logos Row */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <RoleLogoStack slugs={HERO_LOGO_STACK} size="sm" />
                <div className="text-xs leading-snug text-blue-100/85">
                  <p className="font-bold text-white">Real brand dashboard access</p>
                  <p className="text-blue-200/75">SEMrush · Ahrefs · Moz · ChatGPT · Canva</p>
                </div>
              </div>

              {/* Crisp SVG Payment Marks */}
              <div className="pt-1">
                <PaymentMarksRow inverted />
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-blue-100/80">
                {hero.trustPoints.map((pt, idx) => (
                  <span key={pt} className="inline-flex items-center gap-2">
                    {idx > 0 && (
                      <span aria-hidden="true" className="text-white/30">
                        ·
                      </span>
                    )}
                    <span>{pt}</span>
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Right Animated Hub-and-Spoke Visual Centerpiece */}
            <div className="lg:col-span-5">
              <HeroOrbitVisual />
            </div>
          </div>
        </div>
      </section>

      {/* 1B. Infinite Dual-Row Real Brand Logo Marquee (32 Tools) */}
      <LogoMarquee />

      {/* 2. Quick Answer (TL;DR) + Animated Dashboard Preview Graphic */}
      <section className="border-b border-border bg-white py-14 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <Reveal className="space-y-4 lg:col-span-6">
              <p className="text-xs font-bold tracking-wide text-primary">Quick Summary</p>
              <h2 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
                Quick Answer (TL;DR): What Is Ahrefs Group Buy?
              </h2>
              <p className="text-[15px] leading-relaxed text-slate-700">
                <strong className="text-navy">AhrefsGroupBuy</strong> splits official subscription costs across members
                so solo SEOs, bloggers, and learners can run keyword and backlink lookups for{" "}
                <strong className="text-navy tabular-lining">$5–$35/mo</strong> instead of $129/mo for Ahrefs Lite.
                Standard ($22/mo) and Power ($35/mo) reset <strong className="text-navy">30 Ahrefs credits daily</strong>,
                while Power adds 31 extra SEO, AI, and design tools. If you manage confidential client Rank Tracker
                projects or need API/MCP connectors, buy an official Ahrefs seat directly.
              </p>
              <div className="flex flex-wrap gap-6 border-t border-border pt-4 text-xs">
                <div>
                  <span className="block text-xl font-extrabold text-navy tabular-lining">32</span>
                  <span className="text-slate-500">Curated tools with guides</span>
                </div>
                <div>
                  <span className="block text-xl font-extrabold text-primary tabular-lining">30/day</span>
                  <span className="text-slate-500">Daily Ahrefs credit reset</span>
                </div>
                <div>
                  <span className="block text-xl font-extrabold text-navy tabular-lining">24h</span>
                  <span className="text-slate-500">Written refund window</span>
                </div>
              </div>
            </Reveal>

            <div className="lg:col-span-6">
              <DashboardPreviewVisual />
            </div>
          </div>
        </div>
      </section>

      {/* 3. How It Works (4 Steps Connected by Animated SVG Line) */}
      <section id="how-it-works" className="scroll-mt-20 soft-section-tint py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl space-y-2">
              <h2 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
                What Are Group Buy SEO Tools &amp; How Does Shared Access Work?
              </h2>
              <p className="text-base text-slate-600">
                From plan selection to daily browser lookups in four clear steps—no surprise contracts or hidden traps.
              </p>
            </div>
            <Link to="/how-it-works" className="text-sm font-bold text-primary hover:underline whitespace-nowrap">
              Full walkthrough →
            </Link>
          </Reveal>

          <div className="relative">
            {/* Desktop animated SVG connector line behind step cards */}
            <svg
              viewBox="0 0 1000 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="pointer-events-none absolute top-11 left-0 hidden h-6 w-full lg:block"
            >
              <line
                x1="120"
                y1="12"
                x2="880"
                y2="12"
                stroke="#D9482F"
                strokeOpacity="0.45"
                strokeWidth="2.5"
                strokeDasharray="6 10"
                className="animate-dash-flow"
              />
            </svg>

            <StaggerGrid className="relative z-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4" stagger={0.07}>
              {HOW_IT_WORKS_STEPS.map((item) => (
                <StaggerItem key={item.step}>
                  <div className="ecom-card ecom-card-hover h-full rounded-2xl p-6">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-navy to-[#253a6e] font-mono text-sm font-bold text-white shadow-sm">
                      {item.step}
                    </span>
                    <h3 className="mt-4 text-base font-extrabold text-navy">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </div>
      </section>

      {/* 4. Why Choose Us (Shield SVG Visual + 4 Honest Trust Pillars) */}
      <section className="border-y border-border bg-white py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 grid grid-cols-1 items-center gap-6 md:grid-cols-12">
            <Reveal className="md:col-span-9 space-y-2">
              <h2 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
                Why Choose AhrefsGroupBuy Over Unverified Providers?
              </h2>
              <p className="max-w-2xl text-base text-slate-600">
                Clear rules, verifiable payment methods, and written refund protection—without inflated uptime slogans.
              </p>
            </Reveal>
            <Reveal className="hidden justify-end md:col-span-3 md:flex" delay={0.1}>
              <RefundShieldSvg className="h-28 w-28" />
            </Reveal>
          </div>

          <StaggerGrid className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4" stagger={0.06}>
            {TRUST_HIGHLIGHTS.map(({ title, desc, Icon }) => (
              <StaggerItem key={title}>
                <div className="ecom-card ecom-card-hover h-full rounded-2xl p-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-navy to-[#273d74] text-white shadow-sm">
                    <Icon className="h-5 w-5" aria-hidden />
                  </div>
                  <h3 className="mt-4 text-base font-extrabold text-navy">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 4B. Honest Provider vs. Competitor Teardown */}
      <ProviderTeardown />

      {/* 5. Pricing Plans (USD-Only Storefront Cards + Superscript $) */}
      <section id="pricing" className="scroll-mt-20 soft-section-tint py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl space-y-2">
              <h2 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
                Ahrefs Group Buy Pricing — Simple, Transparent Plans
              </h2>
              <p className="text-base text-slate-600">
                Choose only what matches your daily lookup volume. Backed by our{" "}
                <Link to="/refund-policy" className="font-bold text-primary hover:underline">
                  24-hour full refund guarantee
                </Link>
                .
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Billing toggle */}
              <div
                className="ecom-card inline-flex rounded-xl p-1"
                role="group"
                aria-label="Billing cycle"
              >
                <button
                  type="button"
                  onClick={() => setBillingCycle("monthly")}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                    billingCycle === "monthly" ? "bg-navy text-white shadow-xs" : "text-slate-600 hover:text-navy"
                  }`}
                >
                  Monthly
                </button>
                <button
                  type="button"
                  onClick={() => setBillingCycle("annual")}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                    billingCycle === "annual" ? "bg-navy text-white shadow-xs" : "text-slate-600 hover:text-navy"
                  }`}
                >
                  Annual (save ~17%)
                </button>
              </div>
              <span className="text-xs font-bold text-slate-500">All prices in USD ($)</span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-stretch">
            {MARKETING_PLANS.map((plan) => {
              const displayTotal = planDisplayUsd(plan, billingCycle);
              const dailyRate = planDailyUsd(plan, billingCycle);
              const officialAnchor = plan.id === "lite" ? null : 129;

              return (
                <article
                  key={plan.id}
                  className={`relative flex flex-col rounded-2xl p-6 sm:p-8 ${
                    plan.popular
                      ? "ecom-card-featured ecom-card-featured-hover"
                      : "ecom-card ecom-card-hover"
                  }`}
                >
                  <div className="mb-5 space-y-1.5">
                    <p className="text-xs font-bold text-primary">
                      {plan.tagline}
                      {plan.popular ? " · Best value bundle" : ""}
                    </p>
                    <h3 className="text-2xl font-extrabold tracking-tight text-navy">{plan.name}</h3>
                    <p className="text-sm leading-relaxed text-slate-600">{plan.description}</p>
                  </div>

                  <div className="border-y border-border/80 py-5">
                    <div className="flex flex-wrap items-baseline gap-3">
                      <PriceDisplay
                        amount={displayTotal}
                        suffix={planPriceSuffix(billingCycle)}
                        size="lg"
                        tone={plan.popular ? "primary" : "navy"}
                      />
                      {officialAnchor && billingCycle === "monthly" && (
                        <span className="text-sm font-semibold text-slate-400 line-through tabular-lining">
                          ${officialAnchor}/mo official
                        </span>
                      )}
                    </div>
                    <p className="mt-2 text-xs font-medium text-slate-500 tabular-lining">
                      ≈ ${dailyRate.toFixed(2)}/day ·{" "}
                      <span className="font-semibold text-navy">{plan.dailyCreditsLabel}</span>
                    </p>
                  </div>

                  <ul className="my-6 flex-1 space-y-3 text-sm text-slate-700">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
                          <Check className="h-3.5 w-3.5" aria-hidden />
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mb-6 space-y-1.5 border-t border-border/80 pt-4 text-xs text-slate-600">
                    <p>
                      <strong className="text-navy">Best fit:</strong> {plan.bestFor}
                    </p>
                    <p>
                      <strong className="text-navy">Skip if:</strong> {plan.skipIf}
                    </p>
                  </div>

                  <a
                    href={plan.buyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold text-white whitespace-nowrap ${
                      plan.popular ? "cta-gradient" : "cta-navy-gradient"
                    }`}
                  >
                    Choose {plan.name}
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </a>
                </article>
              );
            })}
          </div>

          <div className="ecom-card mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl px-6 py-4 text-sm text-slate-700">
            <PaymentMarksRow />
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-slate-500">Promo code:</span>
              <button
                type="button"
                onClick={handleCopyCoupon}
                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-1.5 font-mono text-xs font-bold text-navy transition-colors hover:border-primary hover:text-primary"
              >
                {COUPON_CODE}
                {copiedCoupon ? (
                  <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden />
                ) : (
                  <Copy className="h-3.5 w-3.5" aria-hidden />
                )}
              </button>
              {copiedCoupon && <span className="text-xs font-bold text-emerald-700">Copied</span>}
            </div>
          </div>
        </div>
      </section>

      {/* 5B. Interactive Custom Bundle Builder (Break-Even Math) */}
      <CustomBundleBuilder />

      {/* 6. Interactive 2026 Cost & Savings Calculator */}
      <section id="calculator" className="scroll-mt-20 border-y border-border bg-white py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl space-y-2">
            <h2 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              2026 Ahrefs Group Buy Cost &amp; Savings Calculator
            </h2>
            <p className="text-base text-slate-600">
              Compare verified official Ahrefs 2026 pricing directly against our shared plans—including credit caps and
              when paying official makes more sense.
            </p>
          </div>

          <div className="ecom-card grid grid-cols-1 gap-8 rounded-2xl p-6 sm:p-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-6">
              <div>
                <p className="mb-3 text-sm font-bold text-navy">1. Official Ahrefs plan to compare</p>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {OFFICIAL_AHREFS_PLANS.map((plan) => (
                    <button
                      key={plan.id}
                      type="button"
                      onClick={() => setOfficialPlanId(plan.id)}
                      className={`rounded-xl border px-3.5 py-3 text-left transition-all ${
                        officialPlanId === plan.id
                          ? "border-primary bg-surface text-navy shadow-xs ring-1 ring-primary"
                          : "border-border bg-background text-slate-700 hover:border-navy/30 hover:bg-white"
                      }`}
                    >
                      <span className="block text-xs font-bold">{plan.name}</span>
                      <span className="mt-0.5 block text-sm font-extrabold text-navy tabular-lining">
                        ${billingCycle === "monthly" ? plan.monthlyUsd : plan.annualMonthlyUsd}
                        <span className="text-[11px] font-medium text-slate-500">/mo</span>
                      </span>
                    </button>
                  ))}
                </div>
                <p className="mt-3 text-xs text-slate-600">
                  Official {selectedOfficial.name}: <strong>{selectedOfficial.credits}</strong> ·{" "}
                  {selectedOfficial.unverifiedProjects} · {selectedOfficial.history} history ·{" "}
                  {selectedOfficial.trackedKeywords} tracked
                </p>
              </div>

              <div>
                <p className="mb-3 text-sm font-bold text-navy">2. AhrefsGroupBuy plan</p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {MARKETING_PLANS.map((plan) => (
                    <button
                      key={plan.id}
                      type="button"
                      onClick={() => setSharedPlanId(plan.id)}
                      className={`rounded-xl border px-3.5 py-3 text-left transition-all ${
                        sharedPlanId === plan.id
                          ? "border-primary bg-surface text-navy shadow-xs ring-1 ring-primary"
                          : "border-border bg-background text-slate-700 hover:border-navy/30 hover:bg-white"
                      }`}
                    >
                      <span className="block text-xs font-bold">{plan.name}</span>
                      <span className="mt-0.5 block text-sm font-extrabold text-navy tabular-lining">
                        ${billingCycle === "monthly" ? plan.monthlyUsd : plan.yearlyUsdPerMonth}
                        <span className="text-[11px] font-medium text-slate-500">/mo</span>
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-border bg-background p-6 lg:col-span-6">
              <div className="grid grid-cols-2 gap-6 border-b border-border pb-6">
                <div>
                  <p className="text-xs font-semibold text-slate-500">Estimated monthly difference</p>
                  <div className="mt-2">
                    <PriceDisplay
                      amount={monthlySavingsUsd}
                      suffix="/mo"
                      size="md"
                      tone="navy"
                    />
                  </div>
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500">Estimated 12-month savings</p>
                  <div className="mt-2">
                    <PriceDisplay
                      amount={annualSavingsUsd}
                      suffix="/yr"
                      size="md"
                      tone="primary"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-1.5 py-5 text-sm leading-relaxed text-slate-700">
                {sharedMonthlyRate >= officialMonthlyRate ? (
                  <p>
                    <strong>Honest note:</strong> At this combination, official Ahrefs Starter ($29/mo) is cheaper and
                    includes a private account with 1 unverified project. Pick Starter if you only need Ahrefs; pick
                    Power ($35/mo) only if you also use the {CATALOG_TOOLS.length - 4}+ bundled SEO, AI, and design
                    tools.
                  </p>
                ) : (
                  <p>
                    <strong>Key trade-off:</strong> You save{" "}
                    <span className="font-bold text-navy tabular-lining">${monthlySavingsUsd}/mo</span> vs. official{" "}
                    {selectedOfficial.name}, while giving up private projects,{" "}
                    {selectedOfficial.apiMcp ? "API/MCP integrations, " : ""}and direct official account ownership.
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <a
                  href={selectedShared.buyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-gradient inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-white whitespace-nowrap"
                >
                  <Calculator className="h-4 w-4" aria-hidden />
                  Get {selectedShared.name}
                </a>
                <Link
                  to="/group-buy-vs-ahrefs-starter"
                  className="text-sm font-bold text-navy hover:text-primary hover:underline"
                >
                  Read Starter vs. Group Buy guide
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6B. Interactive 30-Credit Daily Usage Simulator */}
      <CreditUsageSimulator />

      {/* 7. Included vs. Not Included */}
      <section id="limitations" className="scroll-mt-20 soft-section-tint py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl space-y-2">
              <h2 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
                What Is Included vs. Not Included in Shared Ahrefs Access
              </h2>
              <p className="text-base text-slate-600">
                Most providers hide restrictions until after payment. Review exact daily limits and exclusions before
                buying.
              </p>
            </div>
            <Link to="/limits" className="text-sm font-bold text-primary hover:underline whitespace-nowrap">
              View full usage &amp; limits policy →
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="ecom-card rounded-2xl p-6 sm:p-8">
              <h3 className="mb-5 text-lg font-extrabold text-emerald-900">Included in shared access</h3>
              <ul className="space-y-4">
                {INCLUDED_ITEMS.map((item) => (
                  <li key={item.title} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
                      <Check className="h-3.5 w-3.5" aria-hidden />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-navy">{item.title}</p>
                      <p className="mt-0.5 text-sm leading-relaxed text-slate-600">{item.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="ecom-card rounded-2xl bg-surface p-6 sm:p-8">
              <h3 className="mb-5 text-lg font-extrabold text-navy">Not included (buy official if needed)</h3>
              <ul className="space-y-4">
                {NOT_INCLUDED_ITEMS.map((item) => (
                  <li key={item.title} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-600">
                      <X className="h-3.5 w-3.5" aria-hidden />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-navy">{item.title}</p>
                      <p className="mt-0.5 text-sm leading-relaxed text-slate-600">{item.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Tool-by-Tool Price Comparison */}
      <section className="border-y border-border bg-white py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-9 max-w-2xl space-y-2">
            <h2 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              Group Buy Price vs. Official Retail Price — Tool by Tool
            </h2>
            <p className="text-base text-slate-600">
              Visual cost gap plus direct links to every tool&apos;s workflows, limits, FAQs, and buy-box.
            </p>
          </Reveal>

          <ToolSavingsChart />

          <div className="ecom-card overflow-x-auto rounded-2xl">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-navy text-white">
                <tr>
                  <th className="px-6 py-4 font-bold">Tool</th>
                  <th className="px-6 py-4 font-bold">Official Monthly Rate</th>
                  <th className="px-6 py-4 font-bold">AhrefsGroupBuy Plan</th>
                  <th className="px-6 py-4 font-bold">Key Note</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {TOOL_BY_TOOL_PRICES.map((row) => (
                  <tr key={row.slug} className="transition-colors hover:bg-surface/60">
                    <td className="px-6 py-4 font-bold">
                      <Link to={`/tool/${row.slug}`} className="inline-flex items-center gap-3 text-navy hover:text-primary hover:underline">
                        <ToolLogo slug={row.slug} name={row.name} size="xs" />
                        <span>{row.name}</span>
                      </Link>
                    </td>
                    <td className="px-6 py-4 font-bold text-slate-700 tabular-lining">{row.officialMonthly}</td>
                    <td className="px-6 py-4 font-bold text-primary">{row.sharedAccess}</td>
                    <td className="px-6 py-4 text-slate-600">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 9. Official Starter vs Lite 2026 Comparison Table */}
      <section id="comparison" className="scroll-mt-20 soft-section-tint py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl space-y-2">
            <h2 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              Ahrefs Group Buy vs. Official Starter vs. Lite (2026 Comparison)
            </h2>
            <p className="text-base text-slate-600">
              Verified side-by-side limits so you can pick the right tier without guesswork.
            </p>
          </div>

          <div className="ecom-card overflow-x-auto rounded-2xl">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="bg-navy text-white">
                <tr>
                  <th className="px-6 py-4 font-bold">Feature / Limit</th>
                  <th className="px-6 py-4 font-bold">AhrefsGroupBuy</th>
                  <th className="px-6 py-4 font-bold">Official Starter ($29/mo)</th>
                  <th className="px-6 py-4 font-bold">Official Lite ($129/mo)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border bg-white">
                {COMPARISON_TABLE.map((row) => (
                  <tr key={row.feature} className="transition-colors hover:bg-surface/40">
                    <td className="px-6 py-4 font-bold text-navy">{row.feature}</td>
                    <td className="px-6 py-4 font-bold text-primary tabular-lining">{row.groupBuy}</td>
                    <td className="px-6 py-4 text-slate-700 tabular-lining">{row.starter}</td>
                    <td className="px-6 py-4 text-slate-700 tabular-lining">{row.lite}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 10. Which Group Buy SEO Tool Fits Your Job? */}
      <section className="border-t border-border bg-white py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl space-y-2">
            <h2 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              Which Group Buy SEO Tool Fits Your Job?
            </h2>
            <p className="text-base text-slate-600">
              Match the tools you actually open every week to the lowest-risk option for your workflow.
            </p>
          </div>

          <StaggerGrid className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3" stagger={0.05}>
            {ROLE_SOLUTIONS.map((item) => (
              <StaggerItem key={item.role}>
                <div className="ecom-card ecom-card-hover flex h-full flex-col rounded-2xl p-6">
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <RoleLogoStack slugs={ROLE_LOGO_SLUGS[item.role] ?? []} size="sm" />
                  </div>
                  <h3 className="text-lg font-extrabold text-navy">{item.role}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{item.summary}</p>
                  <div className="mt-5 border-t border-border pt-4 text-xs">
                    <p className="font-bold text-primary">Recommended: {item.recommended}</p>
                    <p className="mt-1 text-slate-500">{item.tools.join(" · ")}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 11. Group Buy vs Official vs Cracked Tools + 6-Point Checklist */}
      <section className="border-y border-border soft-section-tint py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl space-y-2">
            <h2 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              Group Buy vs. Official Subscription vs. Cracked Tools
            </h2>
            <p className="text-base text-slate-600">
              Know the real risk spectrum before paying any third-party site or installing unknown scripts.
            </p>
          </div>

          <div className="ecom-card overflow-x-auto rounded-2xl">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-navy text-white">
                <tr>
                  <th className="px-6 py-4 font-bold">Access Option</th>
                  <th className="px-6 py-4 font-bold">Risk Profile</th>
                  <th className="px-6 py-4 font-bold">What Actually Happens</th>
                  <th className="px-6 py-4 font-bold">Verdict</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border bg-white">
                {ACCESS_OPTIONS_COMPARISON.map((row) => (
                  <tr key={row.option} className="hover:bg-surface/40">
                    <td className="px-6 py-4 font-bold text-navy">{row.option}</td>
                    <td className="px-6 py-4 text-slate-700">{row.risk}</td>
                    <td className="px-6 py-4 text-slate-600">{row.reality}</td>
                    <td className="px-6 py-4 font-bold text-primary">{row.verdict}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-16">
            <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl space-y-2">
                <h2 className="text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">
                  How to Choose a Reliable Group Buy SEO Tools Provider
                </h2>
                <p className="text-sm text-slate-600">
                  Run these six checks on us or any competitor before entering payment details.
                </p>
              </div>
              <div className="flex flex-wrap gap-4 text-sm font-bold text-primary">
                <Link to="/trusted-ahrefs-group-buy-sites" className="hover:underline">
                  Trusted sites guide →
                </Link>
                <Link to="/best-ahrefs-group-buy-provider" className="hover:underline">
                  Provider checklist →
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {PROVIDER_EVAL_CHECKLIST.map((check, idx) => (
                <div key={check.title} className="ecom-card rounded-2xl p-6">
                  <span className="font-mono text-xs font-bold text-primary">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2 text-base font-extrabold text-navy">{check.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{check.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 12. Curated 32-Tool Storefront Directory */}
      <section id="tools" className="scroll-mt-20 bg-white py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-9 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl space-y-2">
              <h2 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
                All {CATALOG_TOOLS.length} Curated Group Buy SEO, AI &amp; Design Tools
              </h2>
              <p className="text-base text-slate-600">
                Click any tool card below for its full workflows, limits, FAQs, and direct plan mapping.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div
                className="ecom-card inline-flex flex-wrap gap-1 rounded-xl p-1"
                role="tablist"
                aria-label="Filter tools by category"
              >
                {TOOL_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={catalogCategory === cat}
                    onClick={() => setCatalogCategory(cat)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                      catalogCategory === cat ? "bg-navy text-white shadow-xs" : "text-slate-600 hover:text-navy"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden />
                <input
                  type="search"
                  value={catalogSearch}
                  onChange={(e) => setCatalogSearch(e.target.value)}
                  placeholder="Filter tools..."
                  aria-label="Filter tool catalog"
                  className="w-full rounded-xl border border-border bg-background py-2 pl-9 pr-3 text-sm text-navy focus:border-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 sm:w-52"
                />
              </div>
            </div>
          </div>

          <div className="mb-6 flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-slate-500">Quick search:</span>
            {QUICK_FILTER_TERMS.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => {
                  setCatalogCategory("All");
                  setCatalogSearch(term);
                }}
                className="rounded-lg border border-border bg-surface px-2.5 py-1 text-xs font-bold text-navy transition-colors hover:border-primary hover:text-primary"
              >
                {term}
              </button>
            ))}
          </div>

          {filteredTools.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {filteredTools.map((tool) => {
                const priceMeta = getToolPricingLabel(tool.includedIn, tool.slug);
                const isPinned = compareSlugs.includes(tool.slug);
                return (
                  <div
                    key={tool.slug}
                    className="ecom-card ecom-card-hover group flex flex-col rounded-2xl p-5"
                  >
                    <Link to={`/tool/${tool.slug}`} className="flex flex-1 flex-col">
                      <div className="mb-3 flex items-center gap-3">
                        <ToolLogo slug={tool.slug} name={tool.name} size="md" />
                        <div className="min-w-0 flex-1">
                          <h3 className="truncate text-sm font-extrabold text-navy group-hover:text-primary">
                            {tool.name}
                          </h3>
                          <p className="truncate text-xs font-medium text-slate-500">{tool.category}</p>
                        </div>
                      </div>
                      <div className="mb-2.5 flex items-baseline gap-2">
                        <span
                          className={
                            priceMeta.isBundle
                              ? "text-sm font-extrabold text-primary tabular-lining"
                              : "text-lg font-extrabold tracking-tight text-navy tabular-lining"
                          }
                        >
                          {priceMeta.shortPrice}
                        </span>
                        {typeof priceMeta.officialMonthlyUsd === "number" && (
                          <span className="text-xs font-medium text-slate-400 line-through tabular-lining">
                            ${priceMeta.officialMonthlyUsd}
                          </span>
                        )}
                      </div>
                      <p className="flex-1 text-xs leading-relaxed text-slate-600">{tool.useCase}</p>
                    </Link>

                    <div className="mt-4 flex items-center justify-between gap-2 border-t border-border/70 pt-3">
                      <button
                        type="button"
                        onClick={() => handleToggleCompare(tool.slug)}
                        aria-pressed={isPinned}
                        className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-bold transition-colors whitespace-nowrap ${
                          isPinned
                            ? "bg-navy text-white"
                            : "bg-surface text-navy hover:bg-primary/10 hover:text-primary"
                        }`}
                      >
                        {isPinned ? <Check className="h-3 w-3" aria-hidden /> : <Scale className="h-3 w-3" aria-hidden />}
                        {isPinned ? "Comparing" : "Compare"}
                      </button>
                      <Link
                        to={`/tool/${tool.slug}`}
                        className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-primary hover:underline whitespace-nowrap"
                      >
                        Details <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="ecom-card rounded-2xl p-10 text-center">
              <p className="text-sm text-slate-600">No tools matched &ldquo;{catalogSearch}&rdquo; in {catalogCategory}.</p>
              <button
                type="button"
                onClick={() => {
                  setCatalogCategory("All");
                  setCatalogSearch("");
                }}
                className="mt-3 text-sm font-bold text-primary hover:underline"
              >
                Reset catalog filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 12B. Interactive 2-3 Tool Side-by-Side Comparison Picker */}
      <ToolComparePicker
        compareSlugs={compareSlugs}
        onChangeSlot={handleChangeCompareSlot}
        onRemoveSlug={handleRemoveCompareSlug}
        onResetDefaults={() => setCompareSlugs(DEFAULT_COMPARE_SLUGS)}
      />

      {/* 13. Plain-Language Glossary */}
      <section className="border-t border-border soft-section-tint py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-9 max-w-2xl space-y-2">
            <h2 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              Group Buy Terms Explained in Plain Language
            </h2>
            <p className="text-base text-slate-600">
              Quick definitions for the quota and workspace terms you will see across every tool page.
            </p>
          </div>
          <dl className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {GLOSSARY_ITEMS.map((item) => (
              <div key={item.term} className="ecom-card rounded-2xl p-6">
                <dt className="text-sm font-extrabold text-navy">{item.term}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-slate-600">{item.def}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 14. Pillar Guides & Research Hub */}
      <section className="border-t border-border bg-white py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl space-y-2">
              <h2 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
                Ahrefs Group Buy Guides &amp; SEO Research Hub
              </h2>
              <p className="text-base text-slate-600">
                Start from any topic hub below or open the full searchable blog covering all 30 guides.
              </p>
            </div>
            <Link to="/blog" className="text-sm font-bold text-primary hover:underline whitespace-nowrap">
              Open full blog (30 guides) →
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {SITE_CONFIG.clusters.map((cluster) => (
              <div key={cluster.pillar} className="ecom-card ecom-card-hover flex flex-col rounded-2xl p-5">
                <p className="text-xs font-bold text-primary">{cluster.name} Hub</p>
                <Link
                  to={`/${cluster.pillar}`}
                  className="mt-2 text-base font-extrabold leading-snug text-navy hover:text-primary hover:underline"
                >
                  {cluster.pillar
                    .split("-")
                    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
                    .join(" ")}
                </Link>
                <ul className="mt-4 space-y-2 text-xs text-slate-600">
                  {cluster.supporting.slice(0, 3).map((slug) => (
                    <li key={slug}>
                      <Link to={`/${slug}`} className="hover:text-navy hover:underline">
                        {slug
                          .split("-")
                          .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
                          .join(" ")}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 15. FAQ (word-for-word synced with FAQPage JSON-LD) */}
      <div id="faq" className="scroll-mt-20 border-t border-border">
        <FAQ />
      </div>

      {/* 16. Compact Mobile Sticky Buy Bar (<= 15% viewport height) */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-3 border-t border-border bg-white/95 px-4 py-2.5 shadow-[0_-8px_24px_-12px_rgba(26,40,77,0.16)] backdrop-blur-sm md:hidden">
        <div className="min-w-0">
          <div className="flex items-baseline gap-1.5">
            <span className="text-[11px] font-semibold text-slate-500">From</span>
            <PriceDisplay amount={5} suffix="/mo" size="sm" tone="navy" />
          </div>
          <p className="truncate text-[11px] text-slate-500">USD · Card, PayPal &amp; Crypto</p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <a
            href="#compare-tools"
            aria-label="Compare pinned tools"
            className="inline-flex h-10 items-center gap-1 rounded-xl border border-border bg-white px-2.5 text-xs font-bold text-navy"
          >
            <Scale className="h-3.5 w-3.5 text-primary" aria-hidden />
            {compareSlugs.length}
          </a>
          <a
            href="#pricing"
            className="cta-gradient inline-flex h-10 items-center rounded-xl px-4 text-xs font-bold text-white whitespace-nowrap"
          >
            View Plans
          </a>
        </div>
      </div>

      {/* Desktop Floating Compare Shortcut Pill */}
      {compareSlugs.length > 0 && (
        <a
          href="#compare-tools"
          className="fixed right-6 bottom-6 z-40 hidden items-center gap-2.5 rounded-2xl border border-border bg-navy px-4 py-2.5 text-xs font-bold text-white shadow-[0_14px_30px_-8px_rgba(26,40,77,0.45)] transition-transform hover:-translate-y-0.5 hover:bg-primary md:inline-flex"
        >
          <Scale className="h-4 w-4 text-coral-soft" aria-hidden />
          <span>Compare ({compareSlugs.length}/3)</span>
        </a>
      )}
    </div>
  );
}
