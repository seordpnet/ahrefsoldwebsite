import { SEO_TOOL_PAGES } from "./toolPagesSeo";
import { CREATIVE_TOOL_PAGES } from "./toolPagesCreative";

export type ToolPageRecord = {
  slug: string;
  name: string;
  category: "SEO" | "Content & AI" | "Design & Assets";
  planId: "lite" | "standard" | "power";
  offerType: string;
  metaTitle: string;
  metaDescription: string;
  officialRef: string;
  summary: string;
  workflows: string[];
  bestFit: string;
  skipIf: string;
  fairUseNote: string;
  preCheckoutChecks: string[];
  flagshipLimits?: {
    included: string[];
    notIncluded: string[];
  };
  faqs: ReadonlyArray<{ question: string; answer: string }>;
};

export const ALL_TOOL_PAGES: ToolPageRecord[] = [...SEO_TOOL_PAGES, ...CREATIVE_TOOL_PAGES];

export const TOOL_PAGES_BY_SLUG: Record<string, ToolPageRecord> = Object.fromEntries(
  ALL_TOOL_PAGES.map((tool) => [tool.slug, tool])
);

export function getRelatedTools(tool: ToolPageRecord, count = 4): ToolPageRecord[] {
  return ALL_TOOL_PAGES.filter((t) => t.category === tool.category && t.slug !== tool.slug).slice(0, count);
}
