import { useRef } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { ChevronRight, ShieldCheck } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { PAGES, SITE_CONFIG, TRUST_PAGES } from "@/config/site";
import { formatArticleDate, getArticleDatesForSlug } from "@/lib/articleDates";
import { getContentAuthorForSlug } from "@/lib/contentAuthorPick";
import {
  canonicalForSlug,
  jsonLdBreadcrumbs,
  jsonLdFaqPage,
  jsonLdOrganization,
  jsonLdWebPage,
  jsonLdWebsite,
} from "@/lib/seo";
import { AhrefsGroupBuyGuideArticle } from "@/content/AhrefsGroupBuyGuideArticle";
import { AhrefsGroupBuyRisksArticle } from "@/content/AhrefsGroupBuyRisksArticle";
import { WhatIsAhrefsGroupBuyArticle } from "@/content/WhatIsAhrefsGroupBuyArticle";
import { IsAhrefsGroupBuyWorthItArticle } from "@/content/IsAhrefsGroupBuyWorthItArticle";
import { AhrefsGroupBuyReviewArticle } from "@/content/AhrefsGroupBuyReviewArticle";
import { ProsAndConsOfAhrefsGroupBuyArticle } from "@/content/ProsAndConsOfAhrefsGroupBuyArticle";
import { WhySearchForAhrefsGroupBuyArticle } from "@/content/WhySearchForAhrefsGroupBuyArticle";
import { BestAhrefsGroupBuyProviderArticle } from "@/content/BestAhrefsGroupBuyProviderArticle";
import { TrustedAhrefsGroupBuySitesArticle, TRUSTED_SITES_FAQS } from "@/content/TrustedAhrefsGroupBuySitesArticle";
import { ProviderReviewGuideArticle, PROVIDER_REVIEW_GUIDE_FAQS } from "@/content/ProviderReviewGuideArticle";
import { AhrefsGroupBuyScamOrLegitArticle, SCAM_OR_LEGIT_FAQS } from "@/content/AhrefsGroupBuyScamOrLegitArticle";
import { HowToChooseAhrefsProviderArticle, HOW_TO_CHOOSE_FAQS } from "@/content/HowToChooseAhrefsProviderArticle";
import { UptimeGuaranteeComparisonArticle } from "@/content/UptimeGuaranteeComparisonArticle";
import { AhrefsGroupBuyRedditReviewsArticle } from "@/content/AhrefsGroupBuyRedditReviewsArticle";
import { AhrefsGroupBuyPricingArticle, PRICING_PILLAR_FAQS } from "@/content/AhrefsGroupBuyPricingArticle";
import { CheapAhrefsAccessGuideArticle } from "@/content/CheapAhrefsAccessGuideArticle";
import { AhrefsCostComparisonArticle } from "@/content/AhrefsCostComparisonArticle";
import { LowCostSeoToolsArticle } from "@/content/LowCostSeoToolsArticle";
import { AhrefsMonthlyPriceBreakdownArticle } from "@/content/AhrefsMonthlyPriceBreakdownArticle";
import { AhrefsGroupBuyLimitationsArticle } from "@/content/AhrefsGroupBuyLimitationsArticle";
import { DailyReportLimitsArticle } from "@/content/DailyReportLimitsArticle";
import { NoProjectsLimitationArticle } from "@/content/NoProjectsLimitationArticle";
import { AccountBansPreventionArticle } from "@/content/AccountBansPreventionArticle";
import { IsAhrefsGroupBuySafeArticle } from "@/content/IsAhrefsGroupBuySafeArticle";
import { CommonGroupBuyProblemsArticle } from "@/content/CommonGroupBuyProblemsArticle";
import { BestPlanInsteadOfAhrefsGroupBuyArticle } from "@/content/BestPlanInsteadOfAhrefsGroupBuyArticle";
import { AhrefsAlternativeListArticle } from "@/content/AhrefsAlternativeListArticle";
import { BestSeoToolAlternativesArticle } from "@/content/BestSeoToolAlternativesArticle";
import { GroupBuyVsAhrefsStarterArticle, GROUP_BUY_VS_STARTER_FAQS } from "@/content/GroupBuyVsAhrefsStarterArticle";
import { GroupBuyVsOfficialAhrefsArticle } from "@/content/GroupBuyVsOfficialAhrefsArticle";
import { TableOfContents } from "@/components/TableOfContents";
import { ArticleAuthorBox } from "@/components/ArticleAuthorBox";

const PAGE_FAQS: Record<string, ReadonlyArray<{ question: string; answer: string }>> = {
  "trusted-ahrefs-group-buy-sites": TRUSTED_SITES_FAQS,
  "provider-review-guide": PROVIDER_REVIEW_GUIDE_FAQS,
  "ahrefs-group-buy-scam-or-legit": SCAM_OR_LEGIT_FAQS,
  "how-to-choose-ahrefs-provider": HOW_TO_CHOOSE_FAQS,
  "ahrefs-group-buy-pricing": PRICING_PILLAR_FAQS,
  "group-buy-vs-ahrefs-starter": GROUP_BUY_VS_STARTER_FAQS,
};

export function DynamicPage() {
  const { slug } = useParams<{ slug: string }>();
  const page = slug ? PAGES[slug] : null;
  const articleBodyRef = useRef<HTMLDivElement>(null);

  if (!page) {
    return <Navigate to="/" replace />;
  }

  const canonicalUrl = canonicalForSlug(page.slug);
  const ogImage = SITE_CONFIG.ogImage;
  const supportingPages = Object.values(PAGES).filter((p) => p.parentSlug === page.slug);
  const siblingPages = page.parentSlug
    ? Object.values(PAGES).filter((p) => p.parentSlug === page.parentSlug && p.slug !== page.slug)
    : [];

  const articleDates = getArticleDatesForSlug(page.slug);
  const pageAuthor = getContentAuthorForSlug(page.slug);
  const faqItems = PAGE_FAQS[page.slug];

  const ldOrg = jsonLdOrganization();
  const ldSite = jsonLdWebsite();
  const ldCrumbs = jsonLdBreadcrumbs(page);
  const ldPage = jsonLdWebPage(page);
  const ldFaq = faqItems ? jsonLdFaqPage(faqItems) : null;

  return (
    <div className="min-h-screen bg-background pb-20 pt-20 md:pt-24">
      <Helmet>
        <title>{page.metaTitle ?? page.title}</title>
        <meta name="description" content={page.metaDescription ?? page.description} />
        <link rel="canonical" href={canonicalUrl} />
        <meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1" />
        <meta property="og:type" content="article" />
        <meta property="og:locale" content="en_US" />
        <meta property="og:site_name" content={SITE_CONFIG.name} />
        <meta property="og:title" content={page.metaTitle ?? page.title} />
        <meta property="og:description" content={page.metaDescription ?? page.description} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:image" content={ogImage} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content={page.metaTitle ?? page.title} />
        <meta name="author" content={pageAuthor.name} />
        <meta property="article:published_time" content={`${articleDates.datePublished}T12:00:00.000Z`} />
        <meta property="article:modified_time" content={`${articleDates.dateModified}T12:00:00.000Z`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={page.metaTitle ?? page.title} />
        <meta name="twitter:description" content={page.metaDescription ?? page.description} />
        <meta name="twitter:image" content={ogImage} />
        <meta name="twitter:image:alt" content={page.metaTitle ?? page.title} />
        <script type="application/ld+json">{JSON.stringify(ldOrg)}</script>
        <script type="application/ld+json">{JSON.stringify(ldSite)}</script>
        <script type="application/ld+json">{JSON.stringify(ldCrumbs)}</script>
        <script type="application/ld+json">{JSON.stringify(ldPage)}</script>
        {ldFaq && <script type="application/ld+json">{JSON.stringify(ldFaq)}</script>}
      </Helmet>

      <div className="border-b border-white/10 bg-[#1A284D] text-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 md:py-14 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-blue-100/80">
            <Link to="/" className="hover:text-white hover:underline">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden />
            {!page.isPillar && page.parentSlug ? (
              <>
                <Link to={`/${page.parentSlug}`} className="hover:text-white hover:underline">
                  {page.cluster}
                </Link>
                <ChevronRight className="h-3.5 w-3.5" aria-hidden />
              </>
            ) : null}
            <span className="text-white">{page.title}</span>
          </nav>

          <header className="max-w-3xl space-y-4">
            <p className="text-xs text-blue-200/85">
              {page.cluster} Guide · Published {formatArticleDate(articleDates.datePublished)}
              {articleDates.dateModified !== articleDates.datePublished
                ? ` · Updated ${formatArticleDate(articleDates.dateModified)}`
                : ""}
            </p>
            <h1 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl md:text-5xl">
              {page.title}
            </h1>
            <p className="text-base leading-relaxed text-blue-100/90 md:text-lg">{page.description}</p>
          </header>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <article className="space-y-10 lg:col-span-8">
            <div ref={articleBodyRef}>
              {page.slug === "ahrefs-group-buy-guide" ? (
                <AhrefsGroupBuyGuideArticle />
              ) : page.slug === "ahrefs-group-buy-risks" ? (
                <AhrefsGroupBuyRisksArticle />
              ) : page.slug === "best-ahrefs-group-buy-provider" ? (
                <BestAhrefsGroupBuyProviderArticle />
              ) : page.slug === "ahrefs-group-buy-pricing" ? (
                <AhrefsGroupBuyPricingArticle />
              ) : page.slug === "cheap-ahrefs-access-guide" ? (
                <CheapAhrefsAccessGuideArticle />
              ) : page.slug === "ahrefs-cost-comparison" ? (
                <AhrefsCostComparisonArticle />
              ) : page.slug === "low-cost-seo-tools" ? (
                <LowCostSeoToolsArticle />
              ) : page.slug === "ahrefs-monthly-price-breakdown" ? (
                <AhrefsMonthlyPriceBreakdownArticle />
              ) : page.slug === "trusted-ahrefs-group-buy-sites" ? (
                <TrustedAhrefsGroupBuySitesArticle />
              ) : page.slug === "provider-review-guide" ? (
                <ProviderReviewGuideArticle />
              ) : page.slug === "ahrefs-group-buy-scam-or-legit" ? (
                <AhrefsGroupBuyScamOrLegitArticle />
              ) : page.slug === "how-to-choose-ahrefs-provider" ? (
                <HowToChooseAhrefsProviderArticle />
              ) : page.slug === "uptime-guarantee-comparison" ? (
                <UptimeGuaranteeComparisonArticle />
              ) : page.slug === "ahrefs-group-buy-reddit-reviews" ? (
                <AhrefsGroupBuyRedditReviewsArticle />
              ) : page.slug === "what-is-ahrefs-group-buy" ? (
                <WhatIsAhrefsGroupBuyArticle />
              ) : page.slug === "is-ahrefs-group-buy-worth-it" ? (
                <IsAhrefsGroupBuyWorthItArticle />
              ) : page.slug === "ahrefs-group-buy-review" ? (
                <AhrefsGroupBuyReviewArticle />
              ) : page.slug === "pros-and-cons-of-ahrefs-group-buy" ? (
                <ProsAndConsOfAhrefsGroupBuyArticle />
              ) : page.slug === "why-search-for-ahrefs-group-buy" ? (
                <WhySearchForAhrefsGroupBuyArticle />
              ) : page.slug === "ahrefs-group-buy-limitations" ? (
                <AhrefsGroupBuyLimitationsArticle />
              ) : page.slug === "daily-report-limits" ? (
                <DailyReportLimitsArticle />
              ) : page.slug === "no-projects-limitation" ? (
                <NoProjectsLimitationArticle />
              ) : page.slug === "account-bans-prevention" ? (
                <AccountBansPreventionArticle />
              ) : page.slug === "is-ahrefs-group-buy-safe" ? (
                <IsAhrefsGroupBuySafeArticle />
              ) : page.slug === "common-group-buy-problems" ? (
                <CommonGroupBuyProblemsArticle />
              ) : page.slug === "best-plan-instead-of-ahrefs-group-buy" ? (
                <BestPlanInsteadOfAhrefsGroupBuyArticle />
              ) : page.slug === "ahrefs-alternative-list" ? (
                <AhrefsAlternativeListArticle />
              ) : page.slug === "group-buy-vs-official-ahrefs" ? (
                <GroupBuyVsOfficialAhrefsArticle />
              ) : page.slug === "group-buy-vs-ahrefs-starter" ? (
                <GroupBuyVsAhrefsStarterArticle />
              ) : page.slug === "best-seo-tool-alternatives" ? (
                <BestSeoToolAlternativesArticle />
              ) : (
                <Navigate to="/" replace />
              )}
            </div>

            <ArticleAuthorBox
              author={pageAuthor}
              datePublished={articleDates.datePublished}
              dateModified={articleDates.dateModified}
            />

            {supportingPages.length > 0 && (
              <section className="space-y-5">
                <h2 className="text-2xl font-bold tracking-tight text-[#1A284D]">Guides in this hub</h2>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {supportingPages.map((p) => (
                    <Link
                      key={p.slug}
                      to={`/${p.slug}`}
                      className="group rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-primary/40"
                    >
                      <h3 className="text-base font-bold text-[#1A284D] group-hover:text-primary">{p.title}</h3>
                      <p className="mt-1.5 line-clamp-2 text-sm text-slate-600">{p.description}</p>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {siblingPages.length > 0 && (
              <section className="space-y-4">
                <h2 className="text-xl font-bold tracking-tight text-[#1A284D]">Related {page.cluster} guides</h2>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {siblingPages.map((p) => (
                    <Link
                      key={p.slug}
                      to={`/${p.slug}`}
                      className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-[#1A284D] transition-colors hover:border-primary/40 hover:text-primary"
                    >
                      {p.title}
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </article>

          <aside className="space-y-6 lg:col-span-4">
            <TableOfContents containerRef={articleBodyRef} routeKey={page.slug} />

            <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4 lg:sticky lg:top-24">
              <h2 className="text-lg font-bold text-[#1A284D]">Compare plans &amp; limits</h2>
              <p className="text-sm leading-relaxed text-slate-600">
                Shared Ahrefs plans start at $5/mo (Toolbar) and $22/mo (30 credits/day). Always compare against
                official Starter ($29/mo) and Lite ($129/mo) before buying.
              </p>
              <Link
                to="/#pricing"
                className="block w-full rounded-lg bg-primary py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
              >
                View Plans &amp; Pricing
              </Link>
              <Link
                to="/#calculator"
                className="block w-full rounded-lg border border-slate-300 bg-white py-2.5 text-center text-sm font-semibold text-[#1A284D] transition-colors hover:bg-slate-50"
              >
                Open Cost Calculator
              </Link>
              <div className="flex items-center justify-center gap-2 border-t border-slate-100 pt-3 text-xs text-slate-600">
                <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-700" aria-hidden />
                <span>24h refund · Card, PayPal &amp; Crypto</span>
              </div>
              <div className="flex flex-wrap justify-center gap-x-3 gap-y-1 text-xs text-slate-500">
                {TRUST_PAGES.slice(0, 4).map((t) => (
                  <Link key={t.slug} to={`/${t.slug}`} className="hover:text-primary hover:underline">
                    {t.label}
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
