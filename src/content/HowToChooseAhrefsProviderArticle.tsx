import { Link } from "react-router-dom";

export const HOW_TO_CHOOSE_FAQS = [
  {
    question: "Should I pick a Chrome-extension-only plan or full dashboard access?",
    answer:
      "Choose extension-only ($5/mo) strictly for quick DR/UR overlays while browsing Google. If you need full referring-domain lists, Content Gap, or Keywords Explorer filters, pick Standard ($22/mo) or Power ($35/mo).",
  },
  {
    question: "Is the Power bundle worth $13/mo more than Standard?",
    answer:
      "Only if you actively use at least one extra tool like Semrush Guru, Moz Pro, Grammarly, ChatGPT Plus, or Canva Pro. If you only use Ahrefs, Standard ($22/mo) saves $156 per year with the exact same 30 daily Ahrefs credits.",
  },
  {
    question: "How does 30 credits/day compare to official Ahrefs Starter's 200 credits/month?",
    answer:
      "On paper, 30 credits/day allows up to ~900 lookups across a 30-day month if spread evenly, whereas official Starter gives 200 flexible monthly credits plus a private account and 1 unverified project.",
  },
  {
    question: "What is the biggest mistake first-time group buy buyers make?",
    answer:
      "Buying a yearly bundle before checking daily limits, refund rules, and whether their workflow actually needs private client project tracking or API/MCP integrations.",
  },
] as const;

export function HowToChooseAhrefsProviderArticle() {
  return (
    <div className="content-article rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
      <h2>Decision flow: choose by workflow, not lowest headline price</h2>
      <p>
        The cheapest shared Ahrefs offer is rarely the best fit if it locks you out mid-research or hides strict report
        caps. Follow this four-step decision tree using verified 2026 pricing so you pay only for what your actual SEO
        tasks require.
      </p>

      <h2>Step-by-step selection matrix by user profile</h2>
      <div className="my-6 overflow-x-auto rounded-lg border border-slate-200">
        <table className="w-full min-w-[540px] text-left text-sm">
          <thead className="bg-slate-50 text-xs font-semibold text-[#1A284D]">
            <tr>
              <th className="px-4 py-3">Your Profile</th>
              <th className="px-4 py-3">Recommended Path</th>
              <th className="px-4 py-3">Monthly Cost</th>
              <th className="px-4 py-3">Why It Fits</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            <tr>
              <td className="px-4 py-3 font-semibold text-[#1A284D]">SERP Spot-Checker</td>
              <td className="px-4 py-3">Extension-only shared plan</td>
              <td className="px-4 py-3 font-mono tabular-nums">$5/mo</td>
              <td className="px-4 py-3">DR/UR and KD checks in Chrome without dashboard overhead</td>
            </tr>
            <tr>
              <td className="px-4 py-3 font-semibold text-[#1A284D]">Solo Blogger / Niche Site</td>
              <td className="px-4 py-3">Standard shared Ahrefs</td>
              <td className="px-4 py-3 font-mono tabular-nums">$22/mo</td>
              <td className="px-4 py-3">30 daily credits covers steady keyword and backlink checks</td>
            </tr>
            <tr>
              <td className="px-4 py-3 font-semibold text-[#1A284D]">Solo Marketer (Multi-Tool)</td>
              <td className="px-4 py-3">Power SEO Suite bundle</td>
              <td className="px-4 py-3 font-mono tabular-nums">$35/mo</td>
              <td className="px-4 py-3">Replaces separate Semrush, Moz, Grammarly, and Canva bills</td>
            </tr>
            <tr>
              <td className="px-4 py-3 font-semibold text-[#1A284D]">Own-Site Privacy Focus</td>
              <td className="px-4 py-3">Official Ahrefs Starter</td>
              <td className="px-4 py-3 font-mono tabular-nums">$29/mo</td>
              <td className="px-4 py-3">Direct vendor login, 1 unverified project, 200 monthly credits</td>
            </tr>
            <tr>
              <td className="px-4 py-3 font-semibold text-[#1A284D]">Client Agency / API User</td>
              <td className="px-4 py-3">Official Ahrefs Lite or Standard</td>
              <td className="px-4 py-3 font-mono tabular-nums">$129–$249/mo</td>
              <td className="px-4 py-3">5–20 private projects, 6mo–2yr history, API/MCP connectors</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Four pre-checkout checks every buyer should run</h2>
      <ol>
        <li>
          <strong>Confirm daily credit math:</strong> Verify whether 30 credits/day covers your typical lookup session.
          Read our{" "}
          <Link to="/daily-report-limits" className="font-semibold text-primary hover:underline">
            daily report limits breakdown
          </Link>{" "}
          before choosing a tier.
        </li>
        <li>
          <strong>Verify payment &amp; refund terms:</strong> Stick with providers offering recognizable checkout options
          (Card, PayPal, or documented Crypto review) plus a written{" "}
          <Link to="/refund-policy" className="font-semibold text-primary hover:underline">
            24-hour refund guarantee
          </Link>.
        </li>
        <li>
          <strong>Check support responsiveness first:</strong> Test WhatsApp or ticket support with a direct question
          about toolbar setup or renewal cancellation before sending money.
        </li>
        <li>
          <strong>Cross-check alternatives:</strong> Compare our{" "}
          <Link to="/best-ahrefs-group-buy-provider" className="font-semibold text-primary hover:underline">
            best provider guide
          </Link>{" "}
          and{" "}
          <Link to="/ahrefs-group-buy-pricing" className="font-semibold text-primary hover:underline">
            2026 Ahrefs pricing breakdown
          </Link>{" "}
          side by side.
        </li>
      </ol>

      <h2>Frequently asked questions</h2>
      <div className="mt-4 space-y-4">
        {HOW_TO_CHOOSE_FAQS.map((item) => (
          <div key={item.question} className="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
            <h3 className="!mt-0 !text-base font-bold text-[#1A284D]">{item.question}</h3>
            <p className="!mb-0 mt-1.5 text-sm text-slate-700">{item.answer}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
