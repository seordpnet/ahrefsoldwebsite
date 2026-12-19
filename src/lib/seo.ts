import { SITE_CONFIG, type PageData, type SiteContentAuthor } from "@/config/site";
import { getArticleDatesForSlug } from "@/lib/articleDates";
import { getContentAuthorForSlug } from "@/lib/contentAuthorPick";
import type { MarketingPlan } from "@/data/homeMarketing";

function stripTrailingSlash(url: string) {
  return url.endsWith("/") ? url.slice(0, -1) : url;
}

/** Always lock canonicals and structured data to the confirmed live domain. */
function baseUrl() {
  return stripTrailingSlash(SITE_CONFIG.url);
}

export function canonicalForSlug(slug: string) {
  const clean = slug.replace(/^\/+/, "");
  return `${baseUrl()}/${clean}`;
}

export function canonicalHome() {
  return `${baseUrl()}/`;
}

export function jsonLdOrganization() {
  const url = baseUrl();
  const org: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_CONFIG.name,
    url,
    description: SITE_CONFIG.description,
    logo: {
      "@type": "ImageObject",
      url: SITE_CONFIG.logo,
      width: 512,
      height: 512,
    },
    image: SITE_CONFIG.ogImage,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      availableLanguage: "English",
      url: SITE_CONFIG.whatsappUrl,
    },
  };
  if (SITE_CONFIG.sameAs.length) {
    org.sameAs = SITE_CONFIG.sameAs;
  }
  return org;
}

export function jsonLdWebsite() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_CONFIG.name,
    url: baseUrl(),
  };
}

/** Structured OfferCatalog for the 3 transparent USD plans shown on the homepage (no fake ratings). */
export function jsonLdPlanOfferCatalog(plans: ReadonlyArray<MarketingPlan>) {
  return {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: `${SITE_CONFIG.name} Shared SEO Tool Plans`,
    url: `${canonicalHome()}#pricing`,
    numberOfItems: plans.length,
    itemListElement: plans.map((plan) => ({
      "@type": "Offer",
      name: `${plan.name} (${plan.tagline})`,
      description: plan.description,
      url: plan.buyUrl,
      priceCurrency: "USD",
      price: plan.monthlyUsd.toFixed(2),
      availability: "https://schema.org/InStock",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: plan.monthlyUsd.toFixed(2),
        priceCurrency: "USD",
        unitText: "MONTH",
        referenceQuantity: {
          "@type": "QuantitativeValue",
          value: 1,
          unitCode: "MON",
        },
      },
      seller: {
        "@type": "Organization",
        name: SITE_CONFIG.name,
        url: baseUrl(),
      },
    })),
  };
}

/** Structured Product + Offer for an individual /tool/:slug landing page (strictly verified USD pricing, no fake reviews). */
export function jsonLdToolProductOffer(params: {
  name: string;
  slug: string;
  description: string;
  category: string;
  priceUsd: number;
  isBundleOnly: boolean;
  offerUrl: string;
  logoPath?: string;
}) {
  const pageUrl = canonicalForSlug(`tool/${params.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${params.name} Group Buy`,
    description: params.description,
    category: params.category,
    url: pageUrl,
    image: params.logoPath ? `${baseUrl()}${params.logoPath}` : SITE_CONFIG.ogImage,
    brand: {
      "@type": "Brand",
      name: SITE_CONFIG.name,
    },
    offers: {
      "@type": "Offer",
      url: params.offerUrl,
      priceCurrency: "USD",
      price: params.priceUsd.toFixed(2),
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
      description: params.isBundleOnly
        ? "Included inside the $35/mo Power Suite bundle covering 32 curated tools."
        : `Monthly USD shared access to ${params.name}.`,
      seller: {
        "@type": "Organization",
        name: SITE_CONFIG.name,
        url: baseUrl(),
      },
    },
  };
}

export function jsonLdBreadcrumbs(page: PageData) {
  const homeUrl = canonicalHome();
  const pageUrl = canonicalForSlug(page.slug);

  const itemListElement: Array<{ "@type": "ListItem"; position: number; name: string; item: string }> = [
    { "@type": "ListItem", position: 1, name: "Home", item: homeUrl },
  ];

  if (!page.isPillar && page.parentSlug) {
    itemListElement.push({
      "@type": "ListItem",
      position: 2,
      name: page.cluster,
      item: canonicalForSlug(page.parentSlug),
    });
    itemListElement.push({
      "@type": "ListItem",
      position: 3,
      name: page.title,
      item: pageUrl,
    });
  } else {
    itemListElement.push({
      "@type": "ListItem",
      position: 2,
      name: page.title,
      item: pageUrl,
    });
  }

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement,
  };
}

export function jsonLdSimpleBreadcrumbs(title: string, slug: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: canonicalHome() },
      { "@type": "ListItem", position: 2, name: title, item: canonicalForSlug(slug) },
    ],
  };
}

export function jsonLdFaqPage(items: ReadonlyArray<{ question: string; answer: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

function jsonLdContentAuthorPerson(a: SiteContentAuthor) {
  const home = baseUrl();
  const person: Record<string, unknown> = {
    "@type": "Person",
    name: a.name,
    url: a.url || home,
  };
  if (a.jobTitle) person.jobTitle = a.jobTitle;
  if (a.image) person.image = a.image;
  if (a.sameAs?.length) person.sameAs = a.sameAs;
  person.worksFor = {
    "@type": "Organization",
    name: SITE_CONFIG.name,
    url: home,
  };
  return person;
}

export function jsonLdWebPage(page: PageData) {
  const pageUrl = canonicalForSlug(page.slug);
  const home = baseUrl();
  const { datePublished, dateModified } = getArticleDatesForSlug(page.slug);
  const author = getContentAuthorForSlug(page.slug);
  return {
    "@context": "https://schema.org",
    "@type": page.isPillar ? "CollectionPage" : "Article",
    headline: page.title,
    description: page.metaDescription ?? page.description,
    image: {
      "@type": "ImageObject",
      url: SITE_CONFIG.ogImage,
      width: 1200,
      height: 630,
    },
    url: pageUrl,
    mainEntityOfPage: pageUrl,
    datePublished,
    dateModified,
    author: jsonLdContentAuthorPerson(author),
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      url: home,
      logo: {
        "@type": "ImageObject",
        url: SITE_CONFIG.logo,
        width: 512,
        height: 512,
      },
    },
    inLanguage: "en",
  };
}
