import { Link } from "react-router-dom";

export const PROVIDER_REVIEW_GUIDE_FAQS = [
  {
    question: "How many credits per day should a fair shared Ahrefs plan clearly document?",
    answer:
      "Most stable shared plans publish 25 to 50 daily credits per member (AhrefsGroupBuy documents 30 credits/day on Standard and Power). Beware any listing claiming unlimited credits for $5 to $25/mo.",
  },
  {
    question: "Should I test a provider with an annual plan first?",
    answer:
      "No. Always start with the lowest monthly cycle first so you can evaluate session stability, dashboard speed, and support response times before committing to a full year.",
  },
  {
    question: "What makes a provider review actually trustworthy online?",
    answer:
      "Credible reviews describe specific workflows—such as daily credit reset behavior, export limits, or login interruptions—rather than generic praise like 'great service and fast support.'",
  },
  {
    question: "Which official metric benchmark should I compare every provider against?",
    answer:
      "Benchmark every shared plan against Ahrefs Starter ($29/mo for 200 monthly credits, 1 unverified project, 1-month history) and Lite ($129/mo for 1,000 credits, 5 projects, API/MCP access).",
  },
] as const;

export function ProviderReviewGuideArticle() {
  return (
    <div className="content-article rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
      <h2>A practical rubric for scoring any group buy provider</h2>
      <p>
        Reading promotional landing pages rarely tells you how a shared SEO dashboard performs during a real workday.
        This review rubric uses six measurable criteria—credit math, session handling, billing transparency, privacy
        honesty, support reachability, and tool hygiene—so you can compare providers objectively before subscribing.
      </p>

      <h2>Six-criteria evaluation scorecard</h2>
      <div className="my-6 overflow-x-auto rounded-lg border border-slate-200">
        <table className="w-full min-w-[540px] text-left text-sm">
          <thead className="bg-slate-50 text-xs font-semibold text-[#1A284D]">
            <tr>
              <th className="px-4 py-3">Criterion</th>
              <th className="px-4 py-3">Weight</th>
              <th className="px-4 py-3">What Strong Providers Show</th>
              <th className="px-4 py-3">Pass / Fail Test</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            <tr>
              <td className="px-4 py-3 font-semibold text-[#1A284D]">Credit Clarity</td>
              <td className="px-4 py-3 font-mono tabular-nums">25%</td>
              <td className="px-4 py-3">Exact daily cap and reset interval published upfront</td>
              <td className="px-4 py-3">Can you find the credit number before clicking Buy?</td>
            </tr>
            <tr>
              <td className="px-4 py-3 font-semibold text-[#1A284D]">Refund &amp; Billing</td>
              <td className="px-4 py-3 font-mono tabular-nums">20%</td>
              <td className="px-4 py-3">Written refund window + clear Card/PayPal/Crypto options</td>
              <td className="px-4 py-3">Is the refund policy linked on its own dedicated page?</td>
            </tr>
            <tr>
              <td className="px-4 py-3 font-semibold text-[#1A284D]">Privacy Honesty</td>
              <td className="px-4 py-3 font-mono tabular-nums">20%</td>
              <td className="px-4 py-3">Warns against storing client sites in shared Rank Tracker</td>
              <td className="px-4 py-3">Does the site explain the no-private-projects rule?</td>
            </tr>
            <tr>
              <td className="px-4 py-3 font-semibold text-[#1A284D]">Session Recovery</td>
              <td className="px-4 py-3 font-mono tabular-nums">15%</td>
              <td className="px-4 py-3">Honest uptime caveats and monitored backup account rotation</td>
              <td className="px-4 py-3">Avoids impossible 100% zero-downtime promises?</td>
            </tr>
            <tr>
              <td className="px-4 py-3 font-semibold text-[#1A284D]">Support Access</td>
              <td className="px-4 py-3 font-mono tabular-nums">10%</td>
              <td className="px-4 py-3">Live channel (WhatsApp / ticket) testable pre-purchase</td>
              <td className="px-4 py-3">Send a pre-sale question and measure reply clarity</td>
            </tr>
            <tr>
              <td className="px-4 py-3 font-semibold text-[#1A284D]">Catalog Hygiene</td>
              <td className="px-4 py-3 font-mono tabular-nums">10%</td>
              <td className="px-4 py-3">Focused SEO, writing, and design tools</td>
              <td className="px-4 py-3">Free of misleading &ldquo;lifetime&rdquo; or unrelated bloat?</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>How to run a 24-hour real-world trial audit</h2>
      <ol>
        <li>
          <strong>Start with one research sprint:</strong> Run 10–15 keyword lookups and 5 domain checks in Site Explorer
          to verify that the credit counter matches the advertised daily allowance.
        </li>
        <li>
          <strong>Test export and filter behavior:</strong> Check whether CSV downloads, Content Gap, and date-range
          filters trigger extra credit usage or load cleanly.
        </li>
        <li>
          <strong>Check peak-hour responsiveness:</strong> Log back in 8–12 hours later to confirm session stability.
        </li>
        <li>
          <strong>Ask support one specific question:</strong> Test reply quality before your refund window closes.
        </li>
      </ol>

      <p>
        Next steps: compare our{" "}
        <Link to="/best-ahrefs-group-buy-provider" className="font-semibold text-primary hover:underline">
          provider comparison guide
        </Link>
        , inspect{" "}
        <Link to="/daily-report-limits" className="font-semibold text-primary hover:underline">
          how daily report credits get consumed
        </Link>
        , or review{" "}
        <Link to="/group-buy-vs-official-ahrefs" className="font-semibold text-primary hover:underline">
          group buy vs. official Ahrefs plans
        </Link>.
      </p>

      <h2>Frequently asked questions</h2>
      <div className="mt-4 space-y-4">
        {PROVIDER_REVIEW_GUIDE_FAQS.map((item) => (
          <div key={item.question} className="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
            <h3 className="!mt-0 !text-base font-bold text-[#1A284D]">{item.question}</h3>
            <p className="!mb-0 mt-1.5 text-sm text-slate-700">{item.answer}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
