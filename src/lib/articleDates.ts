/**
 * Genuine editorial publish/revision dates.
 * No hash-based or randomized fake date rotation.
 * Only pages substantively rewritten or newly created carry 2026-12-18.
 */

export const BASELINE_PUBLISH_DATE = "2026-04-14";
export const CURRENT_REVISION_DATE = "2026-12-18";

const REAL_REVISION_DATES: Record<string, { datePublished: string; dateModified: string }> = {
  "trusted-ahrefs-group-buy-sites": { datePublished: BASELINE_PUBLISH_DATE, dateModified: CURRENT_REVISION_DATE },
  "provider-review-guide": { datePublished: BASELINE_PUBLISH_DATE, dateModified: CURRENT_REVISION_DATE },
  "ahrefs-group-buy-scam-or-legit": { datePublished: BASELINE_PUBLISH_DATE, dateModified: CURRENT_REVISION_DATE },
  "how-to-choose-ahrefs-provider": { datePublished: BASELINE_PUBLISH_DATE, dateModified: CURRENT_REVISION_DATE },
  "ahrefs-group-buy-pricing": { datePublished: BASELINE_PUBLISH_DATE, dateModified: CURRENT_REVISION_DATE },
  "group-buy-vs-ahrefs-starter": { datePublished: BASELINE_PUBLISH_DATE, dateModified: CURRENT_REVISION_DATE },
};

/** Human-readable date for UI (e.g. "December 18, 2026"). */
export function formatArticleDate(isoDate: string): string {
  const [y, m, d] = isoDate.split("-").map(Number);
  if (!y || !m || !d) return isoDate;
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(y, m - 1, d)));
}

/** Real editorial dates for a slug. Never generates synthetic dates. */
export function getArticleDatesForSlug(slug: string): { datePublished: string; dateModified: string } {
  return (
    REAL_REVISION_DATES[slug] ?? {
      datePublished: BASELINE_PUBLISH_DATE,
      dateModified: BASELINE_PUBLISH_DATE,
    }
  );
}
