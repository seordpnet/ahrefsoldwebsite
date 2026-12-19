import { useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronRight, Search } from "lucide-react";
import { PAGES, SITE_CONFIG, type PageData } from "@/config/site";
import { HeroBgPatternSvg, RoleLogoStack } from "@/components/visuals/SeoGraphics";
import { StaggerGrid, StaggerItem } from "@/components/visuals/SectionMotion";
import { CURRENT_REVISION_DATE, formatArticleDate, getArticleDatesForSlug } from "@/lib/articleDates";
import {
  canonicalForSlug,
  canonicalHome,
  jsonLdOrganization,
  jsonLdSimpleBreadcrumbs,
  jsonLdWebsite,
} from "@/lib/seo";

const UPDATED_2026_SLUGS = [
  "trusted-ahrefs-group-buy-sites",
  "provider-review-guide",
  "ahrefs-group-buy-scam-or-legit",
  "how-to-choose-ahrefs-provider",
  "ahrefs-group-buy-pricing",
  "group-buy-vs-ahrefs-starter",
] as const;

const CLUSTER_TABS = ["All", "Main", "Trust", "Pricing", "Risks", "Alternatives"] as const;
type ClusterTab = (typeof CLUSTER_TABS)[number];

export function BlogHub() {
  const [selectedCluster, setSelectedCluster] = useState<ClusterTab>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const allGuides = useMemo<PageData[]>(() => Object.values(PAGES), []);

  const updatedGuides = useMemo<PageData[]>(
    () => UPDATED_2026_SLUGS.map((slug) => PAGES[slug]).filter((p): p is PageData => Boolean(p)),
    []
  );

  const filteredGuides = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allGuides.filter((page) => {
      const clusterOk = selectedCluster === "All" || page.cluster === selectedCluster;
      const queryOk =
        !q ||
        page.title.toLowerCase().includes(q) ||
        page.description.toLowerCase().includes(q) ||
        page.cluster.toLowerCase().includes(q) ||
        page.slug.toLowerCase().includes(q);
      return clusterOk && queryOk;
    });
  }, [allGuides, searchQuery, selectedCluster]);

  const pageUrl = canonicalForSlug("blog");
  const metaTitle = "Ahrefs Group Buy Blog & SEO Tool Guides (2026)";
  const metaDescription =
    "Browse all 30 practical SEO guides covering Ahrefs group buy pricing, daily credit limits, safety risks, provider reviews, and official 2026 alternatives.";

  const ldOrg = jsonLdOrganization();
  const ldSite = jsonLdWebsite();
  const ldBreadcrumbs = jsonLdSimpleBreadcrumbs("Blog", "blog");
  const ldCollection = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: metaTitle,
    description: metaDescription,
    url: pageUrl,
    mainEntityOfPage: pageUrl,
    isPartOf: { "@type": "WebSite", name: SITE_CONFIG.name, url: canonicalHome() },
  };

  return (
    <div className="bg-background text-navy">
      <Helmet>
        <title>{metaTitle}</title>
        <meta name="description" content={metaDescription} />
        <link rel="canonical" href={pageUrl} />
        <meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1" />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="en_US" />
        <meta property="og:site_name" content={SITE_CONFIG.name} />
        <meta property="og:title" content={metaTitle} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:image" content={SITE_CONFIG.ogImage} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content={metaTitle} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={metaTitle} />
        <meta name="twitter:description" content={metaDescription} />
        <meta name="twitter:image" content={SITE_CONFIG.ogImage} />
        <meta name="twitter:image:alt" content={metaTitle} />
        <script type="application/ld+json">{JSON.stringify(ldOrg)}</script>
        <script type="application/ld+json">{JSON.stringify(ldSite)}</script>
        <script type="application/ld+json">{JSON.stringify(ldBreadcrumbs)}</script>
        <script type="application/ld+json">{JSON.stringify(ldCollection)}</script>
      </Helmet>

      {/* Atmospheric Navy Gradient Hero */}
      <section className="hero-navy-mesh relative overflow-hidden pt-28 pb-14 text-white md:pt-32 md:pb-16">
        <HeroBgPatternSvg />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-1.5 text-xs text-blue-200/85">
            <Link to="/" className="hover:text-white hover:underline">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-blue-200/50" aria-hidden />
            <span className="text-white">Blog</span>
          </nav>

          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold text-coral-soft">
                {allGuides.length} guides · {SITE_CONFIG.clusters.length} research hubs · Updated{" "}
                {formatArticleDate(CURRENT_REVISION_DATE)}
              </p>
              <h1 className="mt-3 max-w-3xl text-3xl font-extrabold leading-[1.12] tracking-[-0.03em] sm:text-4xl lg:text-[2.85rem]">
                Ahrefs Group Buy Blog &amp; SEO Tool Guides
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-blue-100/90 sm:text-lg">
                Plain-language analysis of shared Ahrefs access, verified 2026 official pricing, daily credit caps, account
                risks, and when paying Ahrefs directly is the smarter call.
              </p>
            </div>
            <div className="shrink-0">
              <RoleLogoStack
                slugs={[
                  "ahrefs-site-explorer-group-buy",
                  "semrush-group-buy",
                  "moz-pro-group-buy",
                  "chatgpt-plus-group-buy",
                  "canva-pro-group-buy",
                ]}
                size="sm"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Recently Updated 2026 Highlights */}
      <section className="border-b border-border bg-white py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 max-w-2xl space-y-1.5">
            <p className="text-xs font-bold text-primary">Substantively updated for 2026</p>
            <h2 className="text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">
              Updated 2026 Buyer Guides
            </h2>
          </div>

          <StaggerGrid className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3" stagger={0.05}>
            {updatedGuides.map((guide) => {
              const dates = getArticleDatesForSlug(guide.slug);
              return (
                <StaggerItem key={guide.slug}>
                  <Link
                    to={`/${guide.slug}`}
                    className="ecom-card ecom-card-hover group flex h-full flex-col justify-between rounded-2xl p-6"
                  >
                    <div>
                      <p className="text-xs font-semibold text-slate-500">
                        {guide.cluster} · Updated {formatArticleDate(dates.dateModified)}
                      </p>
                      <h3 className="mt-2.5 text-lg font-extrabold leading-snug text-navy group-hover:text-primary">
                        {guide.title}
                      </h3>
                      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600">
                        {guide.metaDescription ?? guide.description}
                      </p>
                    </div>
                    <span className="mt-5 inline-flex items-center gap-1 text-xs font-bold text-primary">
                      Read guide <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                    </span>
                  </Link>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* Full Searchable Library */}
      <section className="soft-section-tint py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-9 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-1">
              <h2 className="text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">
                Browse All {allGuides.length} Group Buy SEO Guides
              </h2>
              <p className="text-sm text-slate-600">
                Showing {filteredGuides.length} guide{filteredGuides.length === 1 ? "" : "s"}. Filter by topic hub or
                search keywords.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div
                className="ecom-card flex flex-wrap gap-1 rounded-xl p-1"
                role="tablist"
                aria-label="Filter guides by topic"
              >
                {CLUSTER_TABS.map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={selectedCluster === tab}
                    onClick={() => setSelectedCluster(tab)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                      selectedCluster === tab ? "bg-navy text-white shadow-xs" : "text-slate-600 hover:text-navy"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search guides..."
                  aria-label="Search blog guides"
                  className="w-full rounded-xl border border-border bg-white py-2 pl-9 pr-3 text-sm text-navy focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 sm:w-56"
                />
              </div>
            </div>
          </div>

          {filteredGuides.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredGuides.map((page) => {
                const dates = getArticleDatesForSlug(page.slug);
                const dateLabel =
                  dates.dateModified !== dates.datePublished
                    ? `Updated ${formatArticleDate(dates.dateModified)}`
                    : `Published ${formatArticleDate(dates.datePublished)}`;
                return (
                  <Link
                    key={page.slug}
                    to={`/${page.slug}`}
                    className="ecom-card ecom-card-hover group flex flex-col justify-between rounded-2xl p-5"
                  >
                    <div>
                      <p className="text-xs font-semibold text-slate-500">
                        {page.cluster}
                        {page.isPillar ? " · Topic Hub" : ""} · {dateLabel}
                      </p>
                      <h3 className="mt-2 text-base font-extrabold leading-snug text-navy group-hover:text-primary">
                        {page.title}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-600">
                        {page.metaDescription ?? page.description}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-primary">
                      Read article <ArrowRight className="h-3 w-3" aria-hidden />
                    </span>
                  </Link>
                );
              })}
            </div>
          ) : (
            <div className="ecom-card rounded-2xl p-10 text-center">
              <p className="text-sm text-slate-600">No guides matched &ldquo;{searchQuery}&rdquo; in {selectedCluster}.</p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCluster("All");
                  setSearchQuery("");
                }}
                className="mt-3 text-sm font-bold text-primary hover:underline"
              >
                Reset filters
              </button>
            </div>
          )}

          <div className="ecom-card-featured mt-12 flex flex-col items-start justify-between gap-4 rounded-2xl p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
              <h2 className="text-lg font-extrabold text-navy">Looking for a specific SEO, AI, or design tool?</h2>
              <p className="mt-1 text-sm text-slate-600">
                Explore individual pages with exact workflows, limits, and plan mappings for all 32 tools.
              </p>
            </div>
            <Link
              to="/#tools"
              className="cta-gradient inline-flex shrink-0 items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-white whitespace-nowrap"
            >
              Browse 32 Tools
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
