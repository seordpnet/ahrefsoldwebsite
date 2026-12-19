import { useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link, Navigate, useParams } from "react-router-dom";
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronRight,
  Copy,
  ExternalLink,
  MessageCircle,
  ShieldCheck,
  X,
} from "lucide-react";
import { PriceDisplay } from "@/components/PriceDisplay";
import { ToolLogo } from "@/components/ToolLogo";
import { HeroBgPatternSvg, PaymentMarksRow } from "@/components/visuals/SeoGraphics";
import { Reveal } from "@/components/visuals/SectionMotion";
import { SITE_CONFIG } from "@/config/site";
import {
  CATALOG_TOOLS_BY_SLUG,
  COUPON_CODE,
  MARKETING_PLANS,
  formatUsdPrice,
  getToolPricingLabel,
  planDailyUsd,
  planDisplayUsd,
  planPriceSuffix,
  type BillingCycle,
} from "@/data/homeMarketing";
import { TOOL_PAGES_BY_SLUG, getRelatedTools } from "@/data/toolPages";
import { CURRENT_REVISION_DATE, formatArticleDate } from "@/lib/articleDates";
import {
  canonicalForSlug,
  canonicalHome,
  jsonLdFaqPage,
  jsonLdOrganization,
  jsonLdToolProductOffer,
  jsonLdWebsite,
} from "@/lib/seo";

export function ToolLandingPage() {
  const { slug } = useParams<{ slug: string }>();
  const tool = slug ? TOOL_PAGES_BY_SLUG[slug] : undefined;

  const [billingCycle, setBillingCycle] = useState<BillingCycle>("monthly");
  const [copiedCoupon, setCopiedCoupon] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const plan = useMemo(() => {
    if (!tool) return MARKETING_PLANS[2];
    return MARKETING_PLANS.find((p) => p.id === tool.planId) ?? MARKETING_PLANS[2];
  }, [tool]);

  const relatedTools = useMemo(() => {
    if (!tool) return [];
    return getRelatedTools(tool, 4);
  }, [tool]);

  if (!tool) {
    return <Navigate to="/#tools" replace />;
  }

  const catalogMeta = CATALOG_TOOLS_BY_SLUG[tool.slug];
  const singlePrice = catalogMeta?.singleMonthlyUsd;
  const officialPrice = catalogMeta?.officialMonthlyUsd;
  const hasSingleOffer = typeof singlePrice === "number" && plan.id !== "lite";
  const singlePriceFormatted = typeof singlePrice === "number" ? formatUsdPrice(singlePrice) : null;

  const displayTotal = planDisplayUsd(plan, billingCycle);
  const dailyRate = planDailyUsd(plan, billingCycle);
  const singleDisplayAmount = hasSingleOffer ? singlePrice : displayTotal;
  const whatsappSingleUrl = `${SITE_CONFIG.whatsappUrl}?text=${encodeURIComponent(
    `Hi, I want single-tool access for ${tool.name} (${singlePriceFormatted ?? `$${plan.monthlyUsd}`}/mo USD).`
  )}`;

  const pageUrl = canonicalForSlug(`tool/${tool.slug}`);
  const ldOrg = jsonLdOrganization();
  const ldSite = jsonLdWebsite();
  const ldFaq = jsonLdFaqPage(tool.faqs);
  const ldProduct = jsonLdToolProductOffer({
    name: tool.name,
    slug: tool.slug,
    description: tool.metaDescription,
    category: tool.category,
    priceUsd: hasSingleOffer && typeof singlePrice === "number" ? singlePrice : plan.monthlyUsd,
    isBundleOnly: !hasSingleOffer && plan.id === "power",
    offerUrl: hasSingleOffer ? whatsappSingleUrl : plan.buyUrl,
    logoPath: `/logos/${tool.slug}.png`,
  });
  const ldBreadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: canonicalHome() },
      { "@type": "ListItem", position: 2, name: "Tools", item: `${canonicalHome()}#tools` },
      { "@type": "ListItem", position: 3, name: tool.name, item: pageUrl },
    ],
  };

  const handleCopyCoupon = () => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(COUPON_CODE).catch(() => undefined);
    }
    setCopiedCoupon(true);
    window.setTimeout(() => setCopiedCoupon(false), 2000);
  };

  return (
    <div className="bg-background text-navy pb-20 md:pb-0">
      <Helmet>
        <title>{tool.metaTitle}</title>
        <meta name="description" content={tool.metaDescription} />
        <link rel="canonical" href={pageUrl} />
        <meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1" />
        <meta property="og:type" content="product" />
        <meta property="og:locale" content="en_US" />
        <meta property="og:site_name" content={SITE_CONFIG.name} />
        <meta property="og:title" content={tool.metaTitle} />
        <meta property="og:description" content={tool.metaDescription} />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:image" content={SITE_CONFIG.ogImage} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content={`${tool.name} Group Buy — ${SITE_CONFIG.name}`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={tool.metaTitle} />
        <meta name="twitter:description" content={tool.metaDescription} />
        <meta name="twitter:image" content={SITE_CONFIG.ogImage} />
        <meta name="twitter:image:alt" content={`${tool.name} Group Buy — ${SITE_CONFIG.name}`} />
        <script type="application/ld+json">{JSON.stringify(ldOrg)}</script>
        <script type="application/ld+json">{JSON.stringify(ldSite)}</script>
        <script type="application/ld+json">{JSON.stringify(ldBreadcrumbs)}</script>
        <script type="application/ld+json">{JSON.stringify(ldProduct)}</script>
        <script type="application/ld+json">{JSON.stringify(ldFaq)}</script>
      </Helmet>

      {/* Atmospheric Navy Gradient Hero */}
      <section className="hero-navy-mesh relative overflow-hidden pt-28 pb-12 text-white md:pt-32 md:pb-14">
        <HeroBgPatternSvg />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-blue-200/85">
            <Link to="/" className="hover:text-white hover:underline">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-blue-200/50" aria-hidden />
            <Link to="/#tools" className="hover:text-white hover:underline">
              Tools
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-blue-200/50" aria-hidden />
            <span className="text-white">{tool.name}</span>
          </nav>

          <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
            <div className="max-w-3xl space-y-4">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold text-coral-soft">
                <span>{tool.category}</span>
                <span aria-hidden="true" className="text-white/30">
                  ·
                </span>
                <span>{tool.offerType}</span>
                <span aria-hidden="true" className="text-white/30">
                  ·
                </span>
                <span className="text-blue-200/85">Updated {formatArticleDate(CURRENT_REVISION_DATE)}</span>
              </div>

              <h1 className="text-3xl font-extrabold leading-[1.12] tracking-[-0.03em] sm:text-4xl lg:text-[2.85rem]">
                {plan.id === "lite"
                  ? `${tool.name} Group Buy — $5/mo Shared Access & Limits`
                  : hasSingleOffer && singlePriceFormatted
                    ? `${tool.name} Group Buy — ${singlePriceFormatted}/mo Single Access`
                    : `${tool.name} Group Buy — Included in $${plan.monthlyUsd}/mo Suite (32 Tools)`}
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-blue-100/90 sm:text-lg">{tool.summary}</p>
            </div>

            <ToolLogo
              slug={tool.slug}
              name={tool.name}
              size="lg"
              className="hidden border-white/25 bg-white shadow-xl md:inline-flex"
            />
          </div>
        </div>
      </section>

      {/* Main 2-Column E-Commerce Buy-Box Layout */}
      <section className="py-12 md:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          {/* Left Content Column */}
          <div className="space-y-10 lg:col-span-8">
            <Reveal className="ecom-card rounded-2xl p-6 sm:p-8">
              <h2 className="text-2xl font-extrabold tracking-tight text-navy">
                What Is the {tool.name} Group Buy and How Does It Work?
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-700">{tool.summary}</p>
              <div className="mt-5 rounded-xl border border-border bg-surface p-5 text-sm text-slate-700">
                <p>
                  <strong className="text-navy">Official retail benchmark:</strong> {tool.officialRef}
                </p>
                <p className="mt-1.5">
                  <strong className="text-navy">Shared pricing:</strong>{" "}
                  {hasSingleOffer && singlePriceFormatted ? (
                    <>
                      <span className="font-bold text-primary tabular-lining">{singlePriceFormatted}/mo</span> single-tool
                      access via WhatsApp, or bundled inside <span className="font-bold text-navy">{plan.name}</span> ($
                      {plan.monthlyUsd}/mo or ${plan.yearlyUsdPerMonth}/mo billed annually).
                    </>
                  ) : (
                    <>
                      Included in <span className="font-bold text-navy">{plan.name}</span> (${plan.monthlyUsd}/mo or $
                      {plan.yearlyUsdPerMonth}/mo billed annually).
                    </>
                  )}
                </p>
              </div>
            </Reveal>

            <Reveal className="ecom-card rounded-2xl p-6 sm:p-8" delay={0.05}>
              <h2 className="text-2xl font-extrabold tracking-tight text-navy">
                Top {tool.name} Group Buy Workflows
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Real SEO and production tasks where shared {tool.name} access handles the workload cleanly:
              </p>
              <ol className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {tool.workflows.map((wf, idx) => (
                  <li key={wf} className="rounded-xl border border-border bg-background p-4">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-surface font-mono text-xs font-bold text-primary">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-700">{wf}</p>
                  </li>
                ))}
              </ol>
            </Reveal>

            {tool.flagshipLimits && (
              <div>
                <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
                  <h2 className="text-2xl font-extrabold tracking-tight text-navy">
                    Included vs. Not Included in {tool.name} Access
                  </h2>
                  <Link to="/limits" className="text-sm font-bold text-primary hover:underline">
                    Full limits policy →
                  </Link>
                </div>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="ecom-card rounded-2xl p-6">
                    <h3 className="mb-4 text-base font-extrabold text-emerald-900">Included</h3>
                    <ul className="space-y-3">
                      {tool.flagshipLimits.included.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
                            <Check className="h-3.5 w-3.5" aria-hidden />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="ecom-card rounded-2xl bg-surface p-6">
                    <h3 className="mb-4 text-base font-extrabold text-navy">Not included</h3>
                    <ul className="space-y-3">
                      {tool.flagshipLimits.notIncluded.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-600">
                            <X className="h-3.5 w-3.5" aria-hidden />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="ecom-card rounded-2xl p-6">
                <h2 className="text-lg font-extrabold text-navy">
                  Why Buy {tool.name} Group Buy From AhrefsGroupBuy?
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-700">{tool.bestFit}</p>
              </div>
              <div className="ecom-card rounded-2xl bg-surface p-6">
                <h2 className="text-lg font-extrabold text-navy">When to Skip Shared Access</h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-700">{tool.skipIf}</p>
              </div>
            </div>

            <div className="ecom-card rounded-2xl p-6 sm:p-8">
              <h2 className="text-2xl font-extrabold tracking-tight text-navy">
                How to Buy {tool.name} Group Buy Safely
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">
                <strong className="text-navy">Fair-use note:</strong> {tool.fairUseNote}
              </p>
              <ul className="mt-5 space-y-3 border-t border-border pt-5">
                {tool.preCheckoutChecks.map((check) => (
                  <li key={check} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
                    <span>{check}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-bold text-primary">
                <Link to="/how-it-works" className="hover:underline">
                  How shared access works →
                </Link>
                <Link to="/refund-policy" className="hover:underline">
                  24-hour refund policy →
                </Link>
              </div>
            </div>

            <div>
              <h2 className="mb-4 text-2xl font-extrabold tracking-tight text-navy">
                {tool.name} Group Buy — Common Questions
              </h2>
              <div className="ecom-card overflow-hidden divide-y divide-border rounded-2xl">
                {tool.faqs.map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={item.question}>
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left transition-colors hover:bg-surface/60"
                      >
                        <span className="text-sm font-bold text-navy sm:text-[15px]">{item.question}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-slate-500 transition-transform ${
                            isOpen ? "rotate-180 text-primary" : ""
                          }`}
                          aria-hidden
                        />
                      </button>
                      {isOpen && (
                        <div className="px-6 pb-5 text-sm leading-relaxed text-slate-700">{item.answer}</div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {relatedTools.length > 0 && (
              <div>
                <div className="mb-4 flex items-center justify-between gap-4">
                  <h2 className="text-xl font-extrabold tracking-tight text-navy">
                    Related {tool.category} Group Buy Tools
                  </h2>
                  <Link to="/#tools" className="text-sm font-bold text-primary hover:underline">
                    Browse all 32 tools →
                  </Link>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {relatedTools.map((rel) => {
                    const relMeta = getToolPricingLabel(rel.planId, rel.slug);
                    return (
                      <Link
                        key={rel.slug}
                        to={`/tool/${rel.slug}`}
                        className="ecom-card ecom-card-hover group flex flex-col rounded-2xl p-5"
                      >
                        <div className="flex items-center gap-3">
                          <ToolLogo slug={rel.slug} name={rel.name} size="sm" />
                          <div className="min-w-0 flex-1">
                            <span className="block truncate font-extrabold text-navy group-hover:text-primary">
                              {rel.name}
                            </span>
                            <span className={`text-xs ${relMeta.isBundle ? "font-semibold text-primary" : "font-bold text-slate-600 tabular-lining"}`}>
                              {relMeta.shortPrice} · {relMeta.perToolNote}
                            </span>
                          </div>
                        </div>
                        <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-slate-600">{rel.summary}</p>
                        <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-primary">
                          View details <ArrowRight className="h-3 w-3" aria-hidden />
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Right Sticky E-Commerce Buy-Box */}
          <aside className="lg:col-span-4">
            <div className="space-y-5 lg:sticky lg:top-24">
              <div className="ecom-card-featured rounded-2xl p-6 sm:p-7">
                <div className="mb-4 space-y-1">
                  <p className="text-xs font-bold text-primary">
                    {hasSingleOffer ? "Single-tool monthly access" : `Recommended plan · ${plan.tagline}`}
                  </p>
                  <h2 className="text-2xl font-extrabold tracking-tight text-navy">
                    {hasSingleOffer ? `${tool.name}` : plan.name}
                  </h2>
                  <p className="text-xs text-slate-600">
                    {hasSingleOffer
                      ? `Order ${tool.name} alone, or bundle inside ${plan.name} ($${plan.monthlyUsd}/mo${plan.id === "power" ? ", 32 tools" : " w/ toolbar"}).`
                      : `Includes ${tool.name}${plan.id === "power" ? " plus 31 other curated SEO, AI & design tools." : "."}`}
                  </p>
                </div>

                {/* Billing & Currency Toggles */}
                <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                  <div
                    className="inline-flex rounded-xl border border-border bg-white p-0.5 shadow-xs"
                    role="group"
                    aria-label="Billing cycle"
                  >
                    <button
                      type="button"
                      onClick={() => setBillingCycle("monthly")}
                      className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-colors whitespace-nowrap ${
                        billingCycle === "monthly" ? "bg-navy text-white" : "text-slate-600 hover:text-navy"
                      }`}
                    >
                      Monthly
                    </button>
                    <button
                      type="button"
                      onClick={() => setBillingCycle("annual")}
                      className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-colors whitespace-nowrap ${
                        billingCycle === "annual" ? "bg-navy text-white" : "text-slate-600 hover:text-navy"
                      }`}
                    >
                      Annual
                    </button>
                  </div>

                  <span className="text-[11px] font-bold text-slate-500">USD ($)</span>
                </div>

                {/* Superscript Display Price */}
                <div className="border-y border-border/80 py-5">
                  <div className="flex flex-wrap items-baseline gap-2.5">
                    <PriceDisplay
                      amount={hasSingleOffer ? singleDisplayAmount : displayTotal}
                      suffix={hasSingleOffer ? "/mo" : planPriceSuffix(billingCycle)}
                      size="lg"
                      tone="primary"
                      decimals={hasSingleOffer && !Number.isInteger(singlePrice)}
                    />
                    {hasSingleOffer && typeof officialPrice === "number" && (
                      <span className="text-sm font-semibold text-slate-400 line-through tabular-lining">
                        ${officialPrice}/mo
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-xs font-medium text-slate-600 tabular-lining">
                    {hasSingleOffer ? (
                      <>
                        Or get <strong className="text-navy">{plan.name}</strong> for{" "}
                        <strong className="text-navy">
                          ${Number.isInteger(displayTotal) ? displayTotal : displayTotal.toFixed(2)}
                          {planPriceSuffix(billingCycle)}
                        </strong>
                        {plan.id === "power" ? " (32 tools)" : " (w/ toolbar)"}
                      </>
                    ) : plan.id === "power" ? (
                      <>
                        All 32 tools included · ≈{" "}
                        <strong className="text-navy">
                          ${((billingCycle === "monthly" ? plan.monthlyUsd : plan.yearlyUsdPerMonth) / 32).toFixed(2)}
                        </strong>
                        /tool/mo
                      </>
                    ) : (
                      <>
                        ≈ ${dailyRate.toFixed(2)}/day ·{" "}
                        <span className="font-bold text-navy">{plan.dailyCreditsLabel}</span>
                      </>
                    )}
                  </p>
                </div>

                <ul className="my-5 space-y-2.5 text-sm text-slate-700">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
                        <Check className="h-3.5 w-3.5" aria-hidden />
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="space-y-2.5">
                  {hasSingleOffer && singlePriceFormatted ? (
                    <>
                      <a
                        href={whatsappSingleUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cta-gradient inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold text-white"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden />
                        Order Single Tool ({singlePriceFormatted}/mo)
                      </a>

                      <a
                        href={plan.buyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cta-navy-gradient inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold text-white"
                      >
                        Or get {plan.name} — ${plan.monthlyUsd}/mo
                        <ExternalLink className="h-4 w-4" aria-hidden />
                      </a>
                    </>
                  ) : (
                    <>
                      <a
                        href={plan.buyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cta-gradient inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold text-white"
                      >
                        Get {plan.name}
                        <ExternalLink className="h-4 w-4" aria-hidden />
                      </a>

                      <a
                        href={`${SITE_CONFIG.whatsappUrl}?text=${encodeURIComponent(
                          `Hi, I have a question about ${tool.name} on the ${plan.name} plan.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-white px-4 py-2.5 text-sm font-bold text-navy transition-colors hover:border-navy/40 hover:bg-surface"
                      >
                        <MessageCircle className="h-4 w-4 text-emerald-700" aria-hidden />
                        Ask on WhatsApp (24/7)
                      </a>
                    </>
                  )}
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 border-t border-border/80 pt-4">
                  <span className="text-xs font-medium text-slate-500">Promo code:</span>
                  <button
                    type="button"
                    onClick={handleCopyCoupon}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-white px-2.5 py-1 font-mono text-xs font-bold text-navy transition-colors hover:border-primary hover:text-primary"
                  >
                    {COUPON_CODE}
                    {copiedCoupon ? (
                      <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden />
                    ) : (
                      <Copy className="h-3.5 w-3.5" aria-hidden />
                    )}
                  </button>
                </div>

                <div className="mt-4 border-t border-border/80 pt-4">
                  <PaymentMarksRow />
                </div>

                <p className="mt-3 text-xs leading-relaxed text-slate-500">
                  First-time orders carry our{" "}
                  <Link to="/refund-policy" className="font-bold text-navy underline hover:text-primary">
                    24-hour full refund
                  </Link>
                  .
                </p>
              </div>

              <div className="ecom-card rounded-2xl p-5 text-xs leading-relaxed text-slate-700">
                <p className="font-extrabold text-navy">Compare all plans side by side</p>
                <p className="mt-1">Not sure whether Extension ($5), Standard ($22), or Power ($35) fits best?</p>
                <Link
                  to="/#pricing"
                  className="mt-2.5 inline-flex items-center gap-1 font-bold text-primary hover:underline"
                >
                  View full plan table <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Compact Mobile Sticky Buy Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-3 border-t border-border bg-white/95 px-4 py-2.5 shadow-[0_-8px_24px_-12px_rgba(26,40,77,0.16)] backdrop-blur-sm md:hidden">
        <div className="min-w-0">
          <div className="flex items-baseline gap-1.5">
            <PriceDisplay
              amount={hasSingleOffer ? singleDisplayAmount : displayTotal}
              suffix={hasSingleOffer ? "/mo" : planPriceSuffix(billingCycle)}
              size="sm"
              tone="navy"
              decimals={hasSingleOffer && !Number.isInteger(singlePrice)}
            />
          </div>
          <p className="truncate text-[11px] text-slate-500">
            {hasSingleOffer ? `Single · Or $${plan.monthlyUsd} bundle` : `${plan.name} · 24h refund`}
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <a
            href={hasSingleOffer ? whatsappSingleUrl : SITE_CONFIG.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp Support"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-white text-emerald-700"
          >
            <MessageCircle className="h-4 w-4" aria-hidden />
          </a>
          <a
            href={hasSingleOffer ? whatsappSingleUrl : plan.buyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="cta-gradient inline-flex h-10 items-center gap-1 rounded-xl px-4 text-xs font-bold text-white whitespace-nowrap"
          >
            {hasSingleOffer ? "Order Single" : "Get Plan"}
            {hasSingleOffer ? (
              <MessageCircle className="h-3 w-3" aria-hidden />
            ) : (
              <ExternalLink className="h-3 w-3" aria-hidden />
            )}
          </a>
        </div>
      </div>
    </div>
  );
}
