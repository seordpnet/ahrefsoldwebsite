import { Link } from "react-router-dom";
import { CATALOG_TOOLS, OFFICIAL_AHREFS_PLANS } from "@/data/homeMarketing";

export const PRICING_PILLAR_FAQS = [
  {
    question: "How much does official Ahrefs cost in 2026?",
    answer:
      "Official Ahrefs plans cost $0 for Webmaster Tools (verified sites), $29/mo for Starter (200 credits/mo, monthly only), $129/mo for Lite (1,000 credits/mo), $249/mo for Standard, and $449/mo for Advanced. Annual billing saves roughly 17% on Lite and above.",
  },
  {
    question: "How much does AhrefsGroupBuy cost per day?",
    answer:
      "On monthly billing, Ahrefs Extension ($5/mo) is about $0.17/day, Ahrefs + Extension ($22/mo) is about $0.73/day, and Ahrefs + SEO Suite ($35/mo) is about $1.17/day. Annual billing reduces rates to $4, $19, and $29/mo equivalent.",
  },
  {
    question: "Are extra team seats free on official Ahrefs plans?",
    answer:
      "No. Every official paid tier includes 1 user seat. Adding extra team seats costs additional monthly fees (starting around $40/mo per extra user on Lite, scaling higher on Standard and Advanced).",
  },
  {
    question: "Do AhrefsGroupBuy plans include a refund if the pricing or limits do not fit?",
    answer:
      "Yes. First-time purchases include a 24-hour full refund guarantee via WhatsApp support, and we accept Credit/Debit Cards, PayPal, and Cryptocurrency.",
  },
] as const;

export function AhrefsGroupBuyPricingArticle() {
  return (
    <div className="content-article rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
      <h2>Verified 2026 official Ahrefs pricing tiers</h2>
      <p>
        Before comparing shared plans, check the real 2026 official pricing—many older SEO blogs still quote stale
        &ldquo;$99/mo&rdquo; numbers. Ahrefs offers Free Webmaster Tools for site owners you verify, a Starter entry tier
        at $29/mo, and full paid tiers starting at $129/mo for Lite.
      </p>

      <div className="my-6 overflow-x-auto rounded-lg border border-slate-200">
        <table className="w-full min-w-[580px] text-left text-sm">
          <thead className="bg-slate-50 text-xs font-semibold text-[#1A284D]">
            <tr>
              <th className="px-4 py-3">Official Tier</th>
              <th className="px-4 py-3">Monthly</th>
              <th className="px-4 py-3">Annual (~17% off)</th>
              <th className="px-4 py-3">Credits</th>
              <th className="px-4 py-3">Projects / History</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {OFFICIAL_AHREFS_PLANS.map((plan) => (
              <tr key={plan.id}>
                <td className="px-4 py-3 font-semibold text-[#1A284D]">{plan.name}</td>
                <td className="px-4 py-3 font-mono tabular-nums">${plan.monthlyUsd}/mo</td>
                <td className="px-4 py-3 font-mono tabular-nums">
                  {plan.id === "starter" ? "N/A (monthly only)" : `~$${plan.annualMonthlyUsd}/mo`}
                </td>
                <td className="px-4 py-3 font-mono text-xs tabular-nums sm:text-sm">{plan.credits}</td>
                <td className="px-4 py-3 text-xs text-slate-600 sm:text-sm">
                  {plan.unverifiedProjects} · {plan.history}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>AhrefsGroupBuy shared pricing &amp; per-day math</h2>
      <p>
        Our three plans map cleanly to lookup depth and tool needs, with transparent daily allowances and no hidden
        setup fees:
      </p>
      <div className="my-6 overflow-x-auto rounded-lg border border-slate-200">
        <table className="w-full min-w-[540px] text-left text-sm">
          <thead className="bg-slate-50 text-xs font-semibold text-[#1A284D]">
            <tr>
              <th className="px-4 py-3">Shared Plan</th>
              <th className="px-4 py-3">Monthly (Per Day)</th>
              <th className="px-4 py-3">Annual Rate</th>
              <th className="px-4 py-3">Allowance &amp; Scope</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            <tr>
              <td className="px-4 py-3 font-semibold text-[#1A284D]">Ahrefs Extension</td>
              <td className="px-4 py-3 font-mono tabular-nums">$5/mo ($0.17/day)</td>
              <td className="px-4 py-3 font-mono tabular-nums">$4/mo ($48/yr)</td>
              <td className="px-4 py-3">Chrome toolbar SERP metrics only</td>
            </tr>
            <tr>
              <td className="px-4 py-3 font-semibold text-[#1A284D]">Ahrefs + Extension</td>
              <td className="px-4 py-3 font-mono tabular-nums">$22/mo ($0.73/day)</td>
              <td className="px-4 py-3 font-mono tabular-nums">$19/mo ($228/yr)</td>
              <td className="px-4 py-3">30 credits/day + Chrome toolbar</td>
            </tr>
            <tr>
              <td className="px-4 py-3 font-semibold text-[#1A284D]">Ahrefs + SEO Suite</td>
              <td className="px-4 py-3 font-mono tabular-nums">$35/mo ($1.17/day)</td>
              <td className="px-4 py-3 font-mono tabular-nums">$29/mo ($348/yr)</td>
              <td className="px-4 py-3">30 credits/day + {CATALOG_TOOLS.length} curated tools</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>When lower sticker price is actually worse value</h2>
      <ul>
        <li>
          <strong>High-volume client reporting:</strong> Spending time rationing 30 credits/day across 5 clients costs
          more in lost hours than upgrading to official Lite ($129/mo) or Standard ($249/mo).
        </li>
        <li>
          <strong>API or AI assistant workflows:</strong> Connecting Ahrefs directly to ChatGPT/Claude via MCP or
          automated scripts requires official Lite or higher—shared dashboards never include API keys.
        </li>
        <li>
          <strong>Single-site private monitoring:</strong> If you run fewer than 200 lookups/month and need your own
          unshared workspace, compare our{" "}
          <Link to="/group-buy-vs-ahrefs-starter" className="font-semibold text-primary hover:underline">
            group buy vs. official Starter guide
          </Link>{" "}
          before choosing.
        </li>
      </ul>

      <p>
        Run your own numbers with our{" "}
        <Link to="/#calculator" className="font-semibold text-primary hover:underline">
          interactive 2026 cost savings calculator
        </Link>
        , review our{" "}
        <Link to="/limits" className="font-semibold text-primary hover:underline">
          full usage &amp; limits table
        </Link>
        , or read the{" "}
        <Link to="/refund-policy" className="font-semibold text-primary hover:underline">
          24-hour refund policy
        </Link>.
      </p>

      <h2>Frequently asked questions</h2>
      <div className="mt-4 space-y-4">
        {PRICING_PILLAR_FAQS.map((item) => (
          <div key={item.question} className="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
            <h3 className="!mt-0 !text-base font-bold text-[#1A284D]">{item.question}</h3>
            <p className="!mb-0 mt-1.5 text-sm text-slate-700">{item.answer}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
