import { Link } from "react-router-dom";
import { ToolLogo } from "@/components/ToolLogo";
import { CATALOG_TOOLS, getToolPricingLabel } from "@/data/homeMarketing";

const ROW_ONE = CATALOG_TOOLS.slice(0, 16);
const ROW_TWO = CATALOG_TOOLS.slice(16, 32);

function MarqueeTrack({
  items,
  direction = "left",
}: {
  items: typeof CATALOG_TOOLS;
  direction?: "left" | "right";
}) {
  // Duplicate array for seamless infinite CSS scroll
  const doubled = [...items, ...items];
  return (
    <div className="marquee-mask group overflow-hidden py-1.5">
      <div
        className={`flex w-max gap-3.5 ${
          direction === "left" ? "animate-marquee-left" : "animate-marquee-right"
        } group-hover:[animation-play-state:paused]`}
      >
        {doubled.map((tool, idx) => {
          const priceMeta = getToolPricingLabel(tool.includedIn, tool.slug);
          return (
            <Link
              key={`${tool.slug}-${idx}`}
              to={`/tool/${tool.slug}`}
              className="flex shrink-0 items-center gap-3 rounded-2xl border border-border bg-white px-4 py-2.5 shadow-[0_6px_18px_-10px_rgba(26,40,77,0.12)] transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/45 hover:shadow-[0_12px_26px_-10px_rgba(217,72,47,0.2)]"
            >
              <ToolLogo slug={tool.slug} name={tool.name} size="sm" />
              <div className="pr-1 leading-tight">
                <p className="text-xs font-extrabold text-navy whitespace-nowrap">{tool.name}</p>
                <p
                  className={`mt-0.5 text-[11px] font-bold tabular-lining whitespace-nowrap ${
                    priceMeta.isBundle ? "text-primary" : "text-slate-600"
                  }`}
                >
                  {priceMeta.shortPrice}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Dual-row infinite smooth scrolling logo marquee showcasing all 32 curated tools with live prices.
 */
export function LogoMarquee() {
  return (
    <section aria-label="Included SEO, AI and Design Tool Logos" className="border-b border-border bg-white py-9">
      <div className="mx-auto mb-5 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-bold tracking-wide text-slate-500">
            Featured logos in our shared SEO, AI &amp; design stack
          </p>
          <a href="#tools" className="text-xs font-bold text-primary hover:underline">
            Explore all 32 tool guides →
          </a>
        </div>
      </div>

      <div className="space-y-2.5">
        <MarqueeTrack items={ROW_ONE} direction="left" />
        <MarqueeTrack items={ROW_TWO} direction="right" />
      </div>
    </section>
  );
}
