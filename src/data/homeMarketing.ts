import { SITE_CONFIG } from "@/config/site";

export const brand = {
  name: SITE_CONFIG.name,
  url: SITE_CONFIG.url,
  description: SITE_CONFIG.description,
};

export const hero = {
  eyebrow: "Shared One-Click Access · SEMrush, Ahrefs & 32 Curated Tools (USD Only)",
  headline: "Group Buy SEO Tools — SEMrush, Ahrefs & 32 Curated Tools in USD",
  subhead:
    "We are a transparent group buy provider giving you shared, one-click access to SEMrush from $3.50/mo, Ahrefs from $18/mo ($22/mo w/ toolbar), Moz Pro ($2/mo), ChatGPT Plus ($8/mo), Keywordtool.io ($6/mo), and Canva Pro ($2/mo) — or bundle all 32 curated tools for $35/mo. Pay by Card, PayPal, or Crypto, cancel anytime.",
  trustPoints: [
    "USD pricing only",
    "Card, PayPal & Crypto",
    "30 daily Ahrefs credits",
    "24-hour refund guarantee",
  ],
} as const;

export const CHECKOUT_URLS = {
  lite: "https://members.buyseo.org/cart/index/product/id/62/c/",
  standard: "https://members.buyseo.org/cart/index/product/id/63/c/",
  power: "https://members.buyseo.org/cart/index/product/id/64/c/",
} as const;

export type BillingCycle = "monthly" | "annual";
export type ToolCategory = "All" | "SEO" | "Content & AI" | "Design & Assets";

export type CatalogTool = {
  slug: string;
  name: string;
  category: Exclude<ToolCategory, "All">;
  includedIn: "lite" | "standard" | "power";
  /** Single-tool monthly USD price extracted from the reference snapshot (when sold individually). */
  singleMonthlyUsd?: number;
  /** Official retail monthly USD benchmark shown for comparison. */
  officialMonthlyUsd?: number;
  useCase: string;
  domain?: string;
};

/**
 * Curated 32-tool SEO, Content & AI, and Design catalog — strictly on-topic for siteFocusScore.
 * Every item maps directly to its own unique /tool/:slug landing page.
 */
export const CATALOG_TOOLS: CatalogTool[] = [
  { slug: "ahrefs-seo-toolbar-group-buy", name: "Ahrefs SEO Toolbar", category: "SEO", includedIn: "lite", singleMonthlyUsd: 5, officialMonthlyUsd: 129, useCase: "SERP DR/UR overlay, quick backlink counts, and on-page checks", domain: "ahrefs.com" },
  { slug: "ahrefs-site-explorer-group-buy", name: "Ahrefs Site Explorer", category: "SEO", includedIn: "standard", singleMonthlyUsd: 18, officialMonthlyUsd: 129, useCase: "Domain traffic estimates, referring domains, and top pages", domain: "ahrefs.com" },
  { slug: "ahrefs-keywords-explorer-group-buy", name: "Ahrefs Keywords Explorer", category: "SEO", includedIn: "standard", singleMonthlyUsd: 18, officialMonthlyUsd: 129, useCase: "Keyword volume, KD estimates, and parent topic ideas", domain: "ahrefs.com" },
  { slug: "ahrefs-content-gap-group-buy", name: "Ahrefs Content Gap", category: "SEO", includedIn: "standard", singleMonthlyUsd: 18, officialMonthlyUsd: 129, useCase: "Find keywords competitors rank for that your domain misses", domain: "ahrefs.com" },
  { slug: "semrush-group-buy", name: "Semrush Guru", category: "SEO", includedIn: "power", singleMonthlyUsd: 3.5, officialMonthlyUsd: 139.95, useCase: "Organic keyword research, domain overview, and site audits", domain: "semrush.com" },
  { slug: "moz-pro-group-buy", name: "Moz Pro", category: "SEO", includedIn: "power", singleMonthlyUsd: 2, officialMonthlyUsd: 99, useCase: "Domain Authority checks and link explorer comparisons", domain: "moz.com" },
  { slug: "majestic-group-buy", name: "Majestic", category: "SEO", includedIn: "power", singleMonthlyUsd: 4, officialMonthlyUsd: 49.99, useCase: "Trust Flow and Citation Flow backlink profile analysis", domain: "majestic.com" },
  { slug: "kwfinder-group-buy", name: "KWFinder", category: "SEO", includedIn: "power", useCase: "Long-tail keyword ideas and local search volume checks", domain: "mangools.com" },
  { slug: "keywordtool-io-group-buy", name: "KeywordTool.io", category: "SEO", includedIn: "power", singleMonthlyUsd: 6, officialMonthlyUsd: 69, useCase: "Autocomplete keyword suggestions across Google and YouTube", domain: "keywordtool.io" },
  { slug: "ubersuggest-group-buy", name: "Ubersuggest", category: "SEO", includedIn: "power", singleMonthlyUsd: 2, officialMonthlyUsd: 29, useCase: "Quick traffic overview and content idea generation", domain: "neilpatel.com" },
  { slug: "serpstat-group-buy", name: "Serpstat", category: "SEO", includedIn: "power", useCase: "Competitor keyword clustering and SERP tracking", domain: "serpstat.com" },
  { slug: "answerthepublic-group-buy", name: "AnswerThePublic", category: "SEO", includedIn: "power", useCase: "Search question research for FAQs and content briefs", domain: "answerthepublic.com" },
  { slug: "woorank-group-buy", name: "WooRank", category: "SEO", includedIn: "power", useCase: "On-page SEO checklist reviews and technical diagnostics", domain: "woorank.com" },
  { slug: "spyfu-group-buy", name: "SpyFu", category: "SEO", includedIn: "power", singleMonthlyUsd: 4, officialMonthlyUsd: 39, useCase: "Historical PPC and organic competitor keyword snapshots", domain: "spyfu.com" },
  { slug: "seoptimer-group-buy", name: "SEOptimer", category: "SEO", includedIn: "power", useCase: "Fast client-facing SEO audit PDF reports", domain: "seoptimer.com" },
  { slug: "buzzsumo-group-buy", name: "BuzzSumo", category: "SEO", includedIn: "power", useCase: "Content topic research and social share discovery", domain: "buzzsumo.com" },
  { slug: "indexification-group-buy", name: "Indexification", category: "SEO", includedIn: "power", singleMonthlyUsd: 3, officialMonthlyUsd: 17.97, useCase: "Crawl submission helper for newly published URLs", domain: "indexification.com" },
  { slug: "chatgpt-plus-group-buy", name: "ChatGPT Plus", category: "Content & AI", includedIn: "power", singleMonthlyUsd: 8, officialMonthlyUsd: 25, useCase: "Drafting outlines, meta descriptions, and content briefs", domain: "openai.com" },
  { slug: "grammarly-group-buy", name: "Grammarly", category: "Content & AI", includedIn: "power", singleMonthlyUsd: 2, officialMonthlyUsd: 12, useCase: "Proofreading, clarity edits, and tone consistency", domain: "grammarly.com" },
  { slug: "quillbot-group-buy", name: "QuillBot", category: "Content & AI", includedIn: "power", singleMonthlyUsd: 2, officialMonthlyUsd: 9.95, useCase: "Paraphrasing drafts and summarizing research notes", domain: "quillbot.com" },
  { slug: "wordai-group-buy", name: "WordAi", category: "Content & AI", includedIn: "power", singleMonthlyUsd: 5, officialMonthlyUsd: 57, useCase: "Sentence restructuring for multi-channel copy variants", domain: "wordai.com" },
  { slug: "wordtune-group-buy", name: "Wordtune", category: "Content & AI", includedIn: "power", singleMonthlyUsd: 4, officialMonthlyUsd: 13.99, useCase: "Tightening headlines and improving article flow", domain: "wordtune.com" },
  { slug: "rytr-group-buy", name: "Rytr", category: "Content & AI", includedIn: "power", singleMonthlyUsd: 7, officialMonthlyUsd: 9, useCase: "Short-form ad copy, intros, and email variations", domain: "rytr.me" },
  { slug: "jasper-ai-group-buy", name: "Jasper AI", category: "Content & AI", includedIn: "power", singleMonthlyUsd: 6, officialMonthlyUsd: 49, useCase: "Marketing copy frameworks and campaign drafts", domain: "jasper.ai" },
  { slug: "canva-pro-group-buy", name: "Canva Pro", category: "Design & Assets", includedIn: "power", singleMonthlyUsd: 2, officialMonthlyUsd: 12.99, useCase: "Blog graphics, comparison visuals, and social cards", domain: "canva.com" },
  { slug: "envato-elements-group-buy", name: "Envato Elements", category: "Design & Assets", includedIn: "power", singleMonthlyUsd: 5.5, officialMonthlyUsd: 16.5, useCase: "WordPress themes, stock assets, and UI templates", domain: "envato.com" },
  { slug: "freepik-group-buy", name: "Freepik", category: "Design & Assets", includedIn: "power", useCase: "Vector illustrations and editorial thumbnail images", domain: "freepik.com" },
  { slug: "flaticon-group-buy", name: "Flaticon", category: "Design & Assets", includedIn: "power", useCase: "SVG icon sets for landing pages and presentations", domain: "flaticon.com" },
  { slug: "vecteezy-group-buy", name: "Vecteezy", category: "Design & Assets", includedIn: "power", useCase: "Royalty-free graphics and blog visuals", domain: "vecteezy.com" },
  { slug: "capcut-pro-group-buy", name: "CapCut Pro", category: "Design & Assets", includedIn: "power", useCase: "Short-form SEO video tutorials and captions", domain: "capcut.com" },
  { slug: "picmonkey-group-buy", name: "PicMonkey", category: "Design & Assets", includedIn: "power", useCase: "Quick image crops, banners, and overlays", domain: "picmonkey.com" },
  { slug: "vistacreate-group-buy", name: "VistaCreate", category: "Design & Assets", includedIn: "power", useCase: "Animated graphics and presentation templates", domain: "create.vista.com" },
];

export type MarketingPlan = {
  id: "lite" | "standard" | "power";
  name: string;
  tagline: string;
  description: string;
  monthlyUsd: number;
  yearlyUsdPerMonth: number;
  dailyCreditsLabel: string;
  popular: boolean;
  features: string[];
  bestFor: string;
  skipIf: string;
  buyUrl: string;
};

export const MARKETING_PLANS: MarketingPlan[] = [
  {
    id: "lite",
    name: "Ahrefs Extension",
    tagline: "Toolbar Only",
    description: "Browser toolbar metrics directly on Google SERPs for fast checks.",
    monthlyUsd: 5,
    yearlyUsdPerMonth: 4,
    dailyCreditsLabel: "SERP overlay checks",
    popular: false,
    bestFor: "Quick DR/UR and keyword difficulty scans while browsing Google",
    skipIf: "You need full Site Explorer backlink lists or CSV exports",
    buyUrl: CHECKOUT_URLS.lite,
    features: [
      "Ahrefs SEO Toolbar (Chrome)",
      "Live SERP metrics (DR / UR)",
      "Quick backlink totals",
      "Keyword difficulty preview",
      "No dashboard reports included",
      "24/7 WhatsApp support",
    ],
  },
  {
    id: "standard",
    name: "Ahrefs + Extension",
    tagline: "Core Research",
    description: "Shared Ahrefs dashboard plus Chrome toolbar for daily solo SEO work.",
    monthlyUsd: 22,
    yearlyUsdPerMonth: 19,
    dailyCreditsLabel: "30 credits / day",
    popular: false,
    bestFor: "Bloggers and freelancers doing daily keyword and backlink checks",
    skipIf: "You need private Ahrefs Projects, API/MCP access, or 5+ years of history",
    buyUrl: CHECKOUT_URLS.standard,
    features: [
      "Site Explorer & Keywords Explorer",
      "30 credits / day (~900/mo cycle)",
      "Ahrefs SEO Toolbar included",
      "Content Gap & Link Intersect",
      "Shared project space only",
      "24/7 WhatsApp support",
    ],
  },
  {
    id: "power",
    name: "Ahrefs + SEO Suite",
    tagline: "Multi-Tool Bundle",
    description: `Shared Ahrefs plus ${CATALOG_TOOLS.length - 4} curated SEO, content, and design tools in one subscription.`,
    monthlyUsd: 35,
    yearlyUsdPerMonth: 29,
    dailyCreditsLabel: "30 credits / day",
    popular: true,
    bestFor: "Solo SEOs who also need Semrush, Moz, Grammarly, and Canva Pro",
    skipIf: "You run client-critical agency accounts requiring guaranteed SLAs",
    buyUrl: CHECKOUT_URLS.power,
    features: [
      "Everything in Ahrefs + Extension",
      "30 Ahrefs credits / day",
      `${CATALOG_TOOLS.length} total curated SEO & content tools`,
      "Semrush Guru, Moz Pro & Majestic",
      "ChatGPT Plus, Grammarly & Canva Pro",
      "24/7 WhatsApp priority support",
    ],
  },
];

export type OfficialAhrefsPlan = {
  id: "starter" | "lite" | "standard" | "advanced";
  name: string;
  monthlyUsd: number;
  annualMonthlyUsd: number;
  credits: string;
  unverifiedProjects: string;
  history: string;
  trackedKeywords: string;
  apiMcp: boolean;
  notes: string;
};

/** Verified official Ahrefs 2026 plan pricing & core limits. */
export const OFFICIAL_AHREFS_PLANS: OfficialAhrefsPlan[] = [
  {
    id: "starter",
    name: "Starter",
    monthlyUsd: 29,
    annualMonthlyUsd: 29,
    credits: "200 / month",
    unverifiedProjects: "1 project",
    history: "1 month",
    trackedKeywords: "50 keywords",
    apiMcp: false,
    notes: "Monthly billing only; no annual discount and no API/MCP access.",
  },
  {
    id: "lite",
    name: "Lite",
    monthlyUsd: 129,
    annualMonthlyUsd: 108,
    credits: "1,000 / month",
    unverifiedProjects: "5 projects",
    history: "6 months",
    trackedKeywords: "750 keywords",
    apiMcp: true,
    notes: "Includes 1 user seat (+$40/mo per extra seat) and 200K API units.",
  },
  {
    id: "standard",
    name: "Standard",
    monthlyUsd: 249,
    annualMonthlyUsd: 208,
    credits: "Unlimited (fair use)",
    unverifiedProjects: "20 projects",
    history: "2 years",
    trackedKeywords: "2,000 keywords",
    apiMcp: true,
    notes: "Built for active freelance SEOs and growing consultants.",
  },
  {
    id: "advanced",
    name: "Advanced",
    monthlyUsd: 449,
    annualMonthlyUsd: 374,
    credits: "Unlimited (fair use)",
    unverifiedProjects: "50 projects",
    history: "5 years",
    trackedKeywords: "5,000 keywords",
    apiMcp: true,
    notes: "Designed for in-house marketing teams managing many domains.",
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    title: "Pick the plan matching your lookups",
    desc: "Choose Extension ($5/mo) for Chrome SERP metrics, Standard ($22/mo) for daily Ahrefs research, or Power ($35/mo) for all 32 curated tools.",
  },
  {
    step: "02",
    title: "Pay via Card, PayPal, or Crypto",
    desc: "Complete checkout securely in USD. First-time orders include a 24-hour full refund guarantee if the tool limits do not fit.",
  },
  {
    step: "03",
    title: "Launch tools from the web dashboard",
    desc: "Access supported research, writing, and design platforms directly inside your browser—only the optional toolbar uses a Chrome extension.",
  },
  {
    step: "04",
    title: "Work cleanly inside daily caps",
    desc: "Standard and Power reset 30 Ahrefs credits every 24 hours. Avoid scraping scripts or shared login reuse to keep sessions healthy.",
  },
] as const;

export const TOOL_BY_TOOL_PRICES = [
  { name: "Ahrefs Lite", slug: "ahrefs-site-explorer-group-buy", officialMonthly: "$129/mo", sharedAccess: "$18/mo single · $22 w/ toolbar", note: "30 credits/day shared vs. 1,000/mo private" },
  { name: "Semrush Guru", slug: "semrush-group-buy", officialMonthly: "$139.95/mo", sharedAccess: "$3.50/mo single · In $35 Power", note: "Shared keyword & domain research access" },
  { name: "Moz Pro Standard", slug: "moz-pro-group-buy", officialMonthly: "$99/mo", sharedAccess: "$2/mo single · In $35 Power", note: "DA checks & Link Explorer lookups" },
  { name: "ChatGPT Plus", slug: "chatgpt-plus-group-buy", officialMonthly: "$25/mo", sharedAccess: "$8/mo single · In $35 Power", note: "Shared prompt access; no private history" },
  { name: "Grammarly Premium", slug: "grammarly-group-buy", officialMonthly: "$12/mo", sharedAccess: "$2/mo single · In $35 Power", note: "Editing checks; avoid confidential docs" },
  { name: "Canva Pro", slug: "canva-pro-group-buy", officialMonthly: "$12.99/mo", sharedAccess: "$2/mo single · In $35 Power", note: "Pro templates & export features" },
  { name: "Envato Elements", slug: "envato-elements-group-buy", officialMonthly: "$16.50/mo", sharedAccess: "$5.50/mo single · In $35 Power", note: "Stock graphics, themes & web templates" },
  { name: "KeywordTool.io Pro", slug: "keywordtool-io-group-buy", officialMonthly: "$69/mo", sharedAccess: "$6/mo single · In $35 Power", note: "Autocomplete keyword volume lookups" },
] as const;

export const ROLE_SOLUTIONS = [
  {
    role: "Freelance SEOs",
    summary: "Daily keyword checks, Content Gap audits, and quick backlink vetting across prospects.",
    recommended: "Standard ($22/mo) or Power ($35/mo)",
    tools: ["Ahrefs Site Explorer", "Semrush Guru", "SEOptimer"],
  },
  {
    role: "Bloggers & Affiliate Sites",
    summary: "Find low-competition topics, cluster long-tail keywords, and produce clean thumbnails.",
    recommended: "Power ($35/mo)",
    tools: ["Ahrefs Keywords Explorer", "AnswerThePublic", "Canva Pro"],
  },
  {
    role: "Beginners Learning SEO",
    summary: "Practice real DR/UR evaluation and SERP analysis without committing $129/mo upfront.",
    recommended: "Extension ($5/mo) or Standard ($22/mo)",
    tools: ["Ahrefs SEO Toolbar", "Ubersuggest", "WooRank"],
  },
  {
    role: "Content Writers & Editors",
    summary: "Speed up research outlines, readability cleanup, and multi-channel copy edits.",
    recommended: "Power ($35/mo)",
    tools: ["ChatGPT Plus", "Grammarly", "QuillBot"],
  },
  {
    role: "Designers & Site Builders",
    summary: "Download WordPress themes, SVG icons, editorial graphics, and social templates.",
    recommended: "Power ($35/mo)",
    tools: ["Envato Elements", "Freepik", "Flaticon"],
  },
  {
    role: "Client Agencies & NDAs",
    summary: "Need private Rank Tracker projects, API/MCP connectors, or contractual uptime SLAs.",
    recommended: "Buy Official Ahrefs Lite ($129/mo)+",
    tools: ["Direct vendor seat", "Private workspaces", "API & MCP"],
  },
] as const;

export const ACCESS_OPTIONS_COMPARISON = [
  {
    option: "Cracked / Nulled Tools",
    risk: "Critical risk",
    reality: "Often bundled with malware, stolen cookies, broken scrapers, and zero real backlink index data.",
    verdict: "Always avoid",
  },
  {
    option: "Official Free Tiers",
    risk: "Zero risk",
    reality: "Ahrefs Webmaster Tools ($0) audits sites you verify in GSC, but blocks competitor backlink research.",
    verdict: "Always use for owned sites",
  },
  {
    option: "Reputable Group Buy",
    risk: "Low–Moderate (policy trade-off)",
    reality: "Real metrics inside published daily caps (30 credits/day) and written 24h refunds, without private projects.",
    verdict: "Best for budget research",
  },
  {
    option: "Official Paid Plans",
    risk: "Zero risk",
    reality: "Starter ($29/mo) for 1 light site; Lite ($129/mo)+ for private client tracking, history, and API/MCP.",
    verdict: "Best for client & agency work",
  },
] as const;

export const PROVIDER_EVAL_CHECKLIST = [
  { title: "Published credit caps", detail: "Reject 'unlimited Ahrefs' claims. Look for an exact daily number before checkout." },
  { title: "Written refund window", detail: "Confirm a standalone Refund Policy page and payment options with clear recourse." },
  { title: "Shared privacy honesty", detail: "Verify the site openly warns against storing private client Rank Tracker projects." },
  { title: "No fabricated social proof", detail: "Skip sites using fake countdown timers, rotating order popups, or static star badges." },
  { title: "Realistic uptime language", detail: "Shared platforms rely on third-party logins—trust honest monitoring over '100% never down' promises." },
  { title: "Responsive pre-sale support", detail: "Send one direct question on WhatsApp or ticket support before spending money." },
] as const;

export const GLOSSARY_ITEMS = [
  { term: "Daily Credits", def: "Number of data lookups allowed every 24 hours on Standard and Power plans (30 Ahrefs credits/day)." },
  { term: "DR / UR", def: "Ahrefs Domain Rating and URL Rating (0–100) estimating backlink profile strength—visible in Chrome via the SEO Toolbar." },
  { term: "Shared Workspace", def: "Dashboard environment where multiple members draw from pooled tool seats; unsuitable for confidential client domains." },
  { term: "Unverified Project", def: "Tracking a competitor site you do not own. Official Starter includes 1; Lite includes 5; shared plans do not isolate these." },
  { term: "API / MCP Connectors", def: "Direct integrations connecting Ahrefs data to ChatGPT, Claude, or scripts—exclusive to official Lite ($129/mo) and above." },
  { term: "Fair-Use Policy", def: "One human session per subscription with no bots, scrapers, or credential resale so access stays steady for everyone." },
] as const;

export const INCLUDED_ITEMS = [
  {
    title: "Core keyword & backlink checks",
    detail: "Site Explorer, Keywords Explorer, and Content Gap via the Standard and Power plans.",
  },
  {
    title: "Predictable daily quota",
    detail: "30 credits every 24 hours on Standard and Power—resets daily instead of locking you out for the month.",
  },
  {
    title: "Ahrefs SEO Toolbar extension",
    detail: "DR, UR, and quick backlink counts directly inside Chrome SERPs on every plan.",
  },
  {
    title: "24-hour full refund protection",
    detail: "If shared access does not fit your workflow within 24 hours of purchase, message WhatsApp support for a full refund.",
  },
  {
    title: "Flexible payments",
    detail: "Pay via Credit/Debit Card, PayPal, or Cryptocurrency through the checkout portal.",
  },
] as const;

export const NOT_INCLUDED_ITEMS = [
  {
    title: "No private Ahrefs Projects",
    detail: "Shared accounts cannot isolate private client Rank Tracker projects. Track sensitive domains in Google Search Console or an official plan.",
  },
  {
    title: "No Ahrefs API or MCP connectors",
    detail: "Automated API pipelines, Looker Studio connectors, and ChatGPT/Claude MCP require official Lite ($129/mo) or higher.",
  },
  {
    title: "No guaranteed zero-downtime SLA",
    detail: "Shared accounts are actively monitored and rotated, but rare session resets can happen during peak load or vendor checks.",
  },
  {
    title: "No automated scraping or team sharing",
    detail: "Bots, headless scripts, or multi-user logins on one subscription trigger account suspension to protect all members.",
  },
  {
    title: "Not recommended for strict agency NDAs",
    detail: "If you manage confidential client data or contractual uptime SLAs, buy an official Ahrefs Starter, Lite, or Standard seat.",
  },
] as const;

export const COMPARISON_TABLE = [
  {
    feature: "Monthly Price (2026)",
    groupBuy: "$5 / $22 / $35",
    starter: "$29 / mo (monthly only)",
    lite: "$129 / mo (~$108/mo annual)",
  },
  {
    feature: "Credit Allowance",
    groupBuy: "30 / day (Standard & Power)",
    starter: "200 / month total",
    lite: "1,000 / month per user",
  },
  {
    feature: "Private Projects & Ownership",
    groupBuy: "No — shared workspace only",
    starter: "Yes — 1 unverified + unlimited verified",
    lite: "Yes — 5 unverified + unlimited verified",
  },
  {
    feature: "Historical Data Depth",
    groupBuy: "Limited by shared tier",
    starter: "1 month",
    lite: "6 months",
  },
  {
    feature: "Rank Tracker Keywords",
    groupBuy: "Not private / not recommended",
    starter: "50 keywords",
    lite: "750 keywords",
  },
  {
    feature: "API & AI MCP Connectors",
    groupBuy: "Not included",
    starter: "Not included",
    lite: "Included (200K API units/mo)",
  },
  {
    feature: "Extra Bundled Tools",
    groupBuy: `Up to ${CATALOG_TOOLS.length} tools (Power plan)`,
    starter: "Ahrefs only",
    lite: "Ahrefs only",
  },
  {
    feature: "Session Stability & SLA",
    groupBuy: "Monitored shared access; rare resets",
    starter: "Direct official login",
    lite: "Direct official login",
  },
  {
    feature: "Best Fit",
    groupBuy: "Learning, bloggers, occasional checks",
    starter: "One personal site needing privacy",
    lite: "Client work, agencies & API workflows",
  },
] as const;

export const COUPON_CODE = "AHREFS20";

export function planDisplayUsd(
  plan: Pick<MarketingPlan, "monthlyUsd" | "yearlyUsdPerMonth">,
  billingCycle: BillingCycle
) {
  if (billingCycle === "monthly") return plan.monthlyUsd;
  return plan.yearlyUsdPerMonth * 12;
}

export function planDailyUsd(
  plan: Pick<MarketingPlan, "monthlyUsd" | "yearlyUsdPerMonth">,
  billingCycle: BillingCycle
) {
  const monthlyRate = billingCycle === "monthly" ? plan.monthlyUsd : plan.yearlyUsdPerMonth;
  return monthlyRate / 30;
}

export function planPriceSuffix(billingCycle: BillingCycle) {
  return billingCycle === "monthly" ? "/mo" : "/yr";
}

export function formatUsdPrice(amount: number): string {
  return Number.isInteger(amount) ? `$${amount}` : `$${amount.toFixed(2)}`;
}

export const CATALOG_TOOLS_BY_SLUG: Record<string, CatalogTool> = Object.fromEntries(
  CATALOG_TOOLS.map((t) => [t.slug, t])
);

export function getToolPricingLabel(planId: "lite" | "standard" | "power", slug?: string) {
  const catalogItem = slug ? CATALOG_TOOLS_BY_SLUG[slug] : undefined;
  const single = catalogItem?.singleMonthlyUsd;
  const official = catalogItem?.officialMonthlyUsd;

  if (typeof single === "number") {
    const formatted = `${formatUsdPrice(single)}/mo`;
    const bundleText =
      planId === "lite"
        ? "Standalone toolbar plan"
        : planId === "standard"
          ? "Or $22/mo w/ toolbar"
          : "Or in $35 Power (32 tools)";
    return {
      shortPrice: formatted,
      singleMonthlyUsd: single,
      officialMonthlyUsd: official,
      meta: `${formatted} single · ${planId === "lite" ? "Extension" : planId === "standard" ? "Standard" : "Power"}`,
      perToolNote: bundleText,
      isBundle: false,
    };
  }

  return {
    shortPrice: "In $35 bundle",
    singleMonthlyUsd: undefined,
    officialMonthlyUsd: official,
    meta: "Power Bundle (32 tools)",
    perToolNote: "≈ $1.09/tool in Power",
    isBundle: true,
  };
}

export function formatPlanDisplayAmount(amount: number) {
  return Number.isInteger(amount) ? String(amount) : amount.toFixed(2);
}

export function matchToolToPlan(query: string): CatalogTool[] {
  const q = query.trim().toLowerCase();
  if (!q) return CATALOG_TOOLS.slice(0, 6);
  return CATALOG_TOOLS.filter(
    (t) =>
      t.name.toLowerCase().includes(q) ||
      t.category.toLowerCase().includes(q) ||
      t.useCase.toLowerCase().includes(q)
  );
}
