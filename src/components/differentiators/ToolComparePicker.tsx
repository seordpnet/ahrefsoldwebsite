import { Link } from "react-router-dom";
import { ArrowRight, ExternalLink, X } from "lucide-react";
import { ToolLogo } from "@/components/ToolLogo";
import { Reveal } from "@/components/visuals/SectionMotion";
import {
  CATALOG_TOOLS,
  MARKETING_PLANS,
  formatUsdPrice,
  getToolPricingLabel,
} from "@/data/homeMarketing";
import { TOOL_PAGES_BY_SLUG } from "@/data/toolPages";

type ToolComparePickerProps = {
  compareSlugs: string[];
  onChangeSlot: (slotIndex: number, nextSlug: string) => void;
  onRemoveSlug: (slug: string) => void;
  onResetDefaults: () => void;
};

/**
 * Interactive 2–3 tool side-by-side comparison matrix driven by real catalog USD pricing and tool-page specs.
 */
export function ToolComparePicker({
  compareSlugs,
  onChangeSlot,
  onRemoveSlug,
  onResetDefaults,
}: ToolComparePickerProps) {
  const slots = [0, 1, 2];
  const selectedTools = compareSlugs
    .map((slug) => CATALOG_TOOLS.find((t) => t.slug === slug))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  return (
    <section id="compare-tools" className="scroll-mt-20 border-t border-border bg-white py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-9 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-bold tracking-wide text-primary">Interactive Side-by-Side Picker</p>
            <h2 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              Compare Any 3 SEO, AI or Design Tools Side by Side
            </h2>
            <p className="text-base text-slate-600">
              Swap tools using the dropdowns below—or click <strong>+ Compare</strong> on any card in the 32-tool
              directory—to inspect USD pricing, savings, workflows, and shared limits.
            </p>
          </div>
          <button
            type="button"
            onClick={onResetDefaults}
            className="text-xs font-bold text-primary hover:underline whitespace-nowrap"
          >
            Reset to Ahrefs · Semrush · Moz
          </button>
        </Reveal>

        {/* Slot Pickers */}
        <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          {slots.map((slotIndex) => {
            const currentSlug = compareSlugs[slotIndex] ?? "";
            return (
              <div key={slotIndex} className="ecom-card flex items-center gap-3 rounded-xl p-3">
                <label htmlFor={`compare-slot-${slotIndex}`} className="sr-only">
                  Select tool {slotIndex + 1} to compare
                </label>
                {currentSlug ? (
                  <ToolLogo
                    slug={currentSlug}
                    name={CATALOG_TOOLS.find((t) => t.slug === currentSlug)?.name ?? "Tool"}
                    size="sm"
                  />
                ) : (
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-dashed border-border bg-background text-xs font-bold text-slate-400">
                    +{slotIndex + 1}
                  </span>
                )}
                <select
                  id={`compare-slot-${slotIndex}`}
                  value={currentSlug}
                  onChange={(e) => onChangeSlot(slotIndex, e.target.value)}
                  className="min-w-0 flex-1 rounded-lg border border-border bg-background px-2.5 py-2 text-xs font-bold text-navy focus:border-primary focus:bg-white focus:outline-none"
                >
                  <option value="">Choose tool {slotIndex + 1}...</option>
                  {CATALOG_TOOLS.map((tool) => (
                    <option key={tool.slug} value={tool.slug}>
                      {tool.name} ({getToolPricingLabel(tool.includedIn, tool.slug).shortPrice})
                    </option>
                  ))}
                </select>
                {currentSlug && selectedTools.length > 1 && (
                  <button
                    type="button"
                    onClick={() => onRemoveSlug(currentSlug)}
                    aria-label={`Remove ${currentSlug} from comparison`}
                    className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-surface hover:text-primary"
                  >
                    <X className="h-4 w-4" aria-hidden />
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {/* Comparison Table */}
        {selectedTools.length > 0 && (
          <div className="ecom-card overflow-x-auto rounded-2xl">
            <table className="w-full min-w-[700px] table-fixed text-left text-sm">
              <thead className="bg-navy text-white">
                <tr>
                  <th className="w-44 px-5 py-4 font-bold">Attribute</th>
                  {selectedTools.map((tool) => (
                    <th key={tool.slug} className="px-5 py-4 font-bold">
                      <div className="flex items-center gap-2.5">
                        <ToolLogo slug={tool.slug} name={tool.name} size="xs" className="bg-white" />
                        <span className="truncate">{tool.name}</span>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border bg-white">
                <tr>
                  <td className="px-5 py-4 font-bold text-navy">Single-Tool Price</td>
                  {selectedTools.map((tool) => {
                    const p = getToolPricingLabel(tool.includedIn, tool.slug);
                    return (
                      <td key={tool.slug} className="px-5 py-4 tabular-lining">
                        <span className={`text-base font-extrabold ${p.isBundle ? "text-primary" : "text-navy"}`}>
                          {p.shortPrice}
                        </span>
                        <span className="mt-0.5 block text-xs text-slate-500">{p.perToolNote}</span>
                      </td>
                    );
                  })}
                </tr>

                <tr>
                  <td className="px-5 py-4 font-bold text-navy">Official Retail</td>
                  {selectedTools.map((tool) => {
                    const official = tool.officialMonthlyUsd;
                    const single = tool.singleMonthlyUsd;
                    const savePct =
                      typeof official === "number" && typeof single === "number"
                        ? Math.round(((official - single) / official) * 100)
                        : null;
                    return (
                      <td key={tool.slug} className="px-5 py-4 tabular-lining">
                        {typeof official === "number" ? (
                          <>
                            <span className="font-bold text-slate-500 line-through">
                              {formatUsdPrice(official)}/mo
                            </span>
                            {savePct !== null && (
                              <span className="ml-2 text-xs font-extrabold text-emerald-700">Save {savePct}%</span>
                            )}
                          </>
                        ) : (
                          <span className="text-xs text-slate-500">Varies by vendor tier</span>
                        )}
                      </td>
                    );
                  })}
                </tr>

                <tr>
                  <td className="px-5 py-4 font-bold text-navy">Category &amp; Plan</td>
                  {selectedTools.map((tool) => {
                    const plan = MARKETING_PLANS.find((p) => p.id === tool.includedIn)!;
                    return (
                      <td key={tool.slug} className="px-5 py-4 text-xs text-slate-700">
                        <span className="font-bold text-navy">{tool.category}</span>
                        <span className="block text-slate-500">
                          {plan.name} (${plan.monthlyUsd}/mo)
                        </span>
                      </td>
                    );
                  })}
                </tr>

                <tr>
                  <td className="px-5 py-4 font-bold text-navy">Primary Use Case</td>
                  {selectedTools.map((tool) => (
                    <td key={tool.slug} className="px-5 py-4 text-xs leading-relaxed text-slate-700">
                      {tool.useCase}
                    </td>
                  ))}
                </tr>

                <tr>
                  <td className="px-5 py-4 font-bold text-navy">Best Fit</td>
                  {selectedTools.map((tool) => {
                    const page = TOOL_PAGES_BY_SLUG[tool.slug];
                    return (
                      <td key={tool.slug} className="px-5 py-4 text-xs leading-relaxed text-slate-700">
                        {page?.bestFit ?? tool.useCase}
                      </td>
                    );
                  })}
                </tr>

                <tr>
                  <td className="px-5 py-4 font-bold text-navy">When to Skip</td>
                  {selectedTools.map((tool) => {
                    const page = TOOL_PAGES_BY_SLUG[tool.slug];
                    return (
                      <td key={tool.slug} className="px-5 py-4 text-xs leading-relaxed text-slate-600">
                        {page?.skipIf ?? "Skip if you need private client workspaces or guaranteed vendor SLAs."}
                      </td>
                    );
                  })}
                </tr>

                <tr className="bg-surface/50">
                  <td className="px-5 py-4 font-bold text-navy">Next Step</td>
                  {selectedTools.map((tool) => {
                    const plan = MARKETING_PLANS.find((p) => p.id === tool.includedIn)!;
                    return (
                      <td key={tool.slug} className="px-5 py-4">
                        <div className="flex flex-col gap-2">
                          <a
                            href={plan.buyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="cta-gradient inline-flex items-center justify-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold text-white whitespace-nowrap"
                          >
                            Select ${plan.monthlyUsd}/mo Plan
                            <ExternalLink className="h-3 w-3" aria-hidden />
                          </a>
                          <Link
                            to={`/tool/${tool.slug}`}
                            className="inline-flex items-center justify-center gap-1 text-xs font-bold text-navy hover:text-primary hover:underline"
                          >
                            Full guide <ArrowRight className="h-3 w-3" aria-hidden />
                          </Link>
                        </div>
                      </td>
                    );
                  })}
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
