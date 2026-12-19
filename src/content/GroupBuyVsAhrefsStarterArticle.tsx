import { Link } from "react-router-dom";

export const GROUP_BUY_VS_STARTER_FAQS = [
  {
    question: "How much does Ahrefs Starter cost in 2026 and is there an annual discount?",
    answer:
      "Official Ahrefs Starter costs $29 per month with monthly billing only—there is no annual discount on the Starter tier.",
  },
  {
    question: "What are the main credit and history caps on Ahrefs Starter?",
    answer:
      "Starter includes 200 credits per month, 1 unverified competitor project, unlimited verified sites, 1 month of historical data, and 50 tracked keywords in Rank Tracker. It does not include Ahrefs API or AI MCP connectors.",
  },
  {
    question: "When is AhrefsGroupBuy Standard ($22/mo) better than Ahrefs Starter ($29/mo)?",
    answer:
      "Standard costs $7/mo less and offers 30 daily credits (~900 across a 30-day month if spread evenly) rather than a hard 200-credit monthly ceiling. It fits bloggers and freelancers running steady daily checks who do not need private client projects.",
  },
  {
    question: "When is official Ahrefs Starter clearly the better choice?",
    answer:
      "Starter wins whenever you want a private official login, direct vendor support, 50 tracked keywords for your own site, or zero risk of shared-session resets—especially if 200 monthly lookups cover your needs.",
  },
] as const;

export function GroupBuyVsAhrefsStarterArticle() {
  return (
    <div className="content-article rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
      <h2>Direct verdict: $22/mo shared vs. $29/mo official Starter</h2>
      <p>
        With official Ahrefs Starter priced at <strong>$29/mo</strong>, the gap between shared Ahrefs access and a
        direct vendor account is smaller than it used to be when people only compared against the $129/mo Lite plan.
        This guide compares verified 2026 limits head to head so you can pick the smarter option for your actual usage.
      </p>

      <h2>Verified 2026 head-to-head specs</h2>
      <div className="my-6 overflow-x-auto rounded-lg border border-slate-200">
        <table className="w-full min-w-[540px] text-left text-sm">
          <thead className="bg-slate-50 text-xs font-semibold text-[#1A284D]">
            <tr>
              <th className="px-4 py-3">Spec / Limit</th>
              <th className="px-4 py-3">AhrefsGroupBuy Standard</th>
              <th className="px-4 py-3">Official Ahrefs Starter</th>
              <th className="px-4 py-3">Official Ahrefs Lite</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            <tr>
              <td className="px-4 py-3 font-semibold text-[#1A284D]">Monthly Cost</td>
              <td className="px-4 py-3 font-mono tabular-nums">$22/mo ($19/mo annual)</td>
              <td className="px-4 py-3 font-mono tabular-nums">$29/mo (monthly only)</td>
              <td className="px-4 py-3 font-mono tabular-nums">$129/mo (~$108/mo annual)</td>
            </tr>
            <tr>
              <td className="px-4 py-3 font-semibold text-[#1A284D]">Credits</td>
              <td className="px-4 py-3 font-mono tabular-nums">30 / day</td>
              <td className="px-4 py-3 font-mono tabular-nums">200 / month</td>
              <td className="px-4 py-3 font-mono tabular-nums">1,000 / month</td>
            </tr>
            <tr>
              <td className="px-4 py-3 font-semibold text-[#1A284D]">Unverified Projects</td>
              <td className="px-4 py-3">None (shared only)</td>
              <td className="px-4 py-3 font-mono tabular-nums">1 project</td>
              <td className="px-4 py-3 font-mono tabular-nums">5 projects</td>
            </tr>
            <tr>
              <td className="px-4 py-3 font-semibold text-[#1A284D]">Historical Data</td>
              <td className="px-4 py-3">Depends on shared tier</td>
              <td className="px-4 py-3 font-mono tabular-nums">1 month</td>
              <td className="px-4 py-3 font-mono tabular-nums">6 months</td>
            </tr>
            <tr>
              <td className="px-4 py-3 font-semibold text-[#1A284D]">Rank Tracker</td>
              <td className="px-4 py-3">Not private</td>
              <td className="px-4 py-3 font-mono tabular-nums">50 keywords</td>
              <td className="px-4 py-3 font-mono tabular-nums">750 keywords</td>
            </tr>
            <tr>
              <td className="px-4 py-3 font-semibold text-[#1A284D]">API &amp; AI MCP Access</td>
              <td className="px-4 py-3">Not included</td>
              <td className="px-4 py-3">Not included</td>
              <td className="px-4 py-3">Included (200K units/mo)</td>
            </tr>
            <tr>
              <td className="px-4 py-3 font-semibold text-[#1A284D]">Account Ownership</td>
              <td className="px-4 py-3">Shared dashboard</td>
              <td className="px-4 py-3">Private official login</td>
              <td className="px-4 py-3">Private official login</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Who should pick official Starter ($29/mo)</h2>
      <ul>
        <li>Site owners managing a single verified website who value 100% account ownership.</li>
        <li>Light researchers who open fewer than 200 reports per month and do not need deep history.</li>
        <li>Anyone who wants zero risk of session resets or shared-workspace visibility.</li>
      </ul>

      <h2>Who gets more value from shared access ($22/mo or $35/mo)</h2>
      <ul>
        <li>Bloggers and niche site builders checking keywords most days of the month (200 Starter credits run out fast when filtering SERPs).</li>
        <li>Solo marketers who also want Semrush Guru, Moz Pro, ChatGPT Plus, Grammarly, and Canva Pro bundled in the $35/mo Power plan instead of paying separately.</li>
        <li>Users testing SEO workflows for a month before upgrading to official Lite ($129/mo)—backed by our <Link to="/refund-policy" className="font-semibold text-primary hover:underline">24-hour refund guarantee</Link>.</li>
      </ul>

      <p>
        Explore the interactive{" "}
        <Link to="/#calculator" className="font-semibold text-primary hover:underline">
          2026 Ahrefs cost &amp; credit calculator
        </Link>{" "}
        or compare{" "}
        <Link to="/group-buy-vs-official-ahrefs" className="font-semibold text-primary hover:underline">
          all official Ahrefs tiers vs. group buy
        </Link>{" "}
        and{" "}
        <Link to="/no-projects-limitation" className="font-semibold text-primary hover:underline">
          the no-projects limitation
        </Link>.
      </p>

      <h2>Frequently asked questions</h2>
      <div className="mt-4 space-y-4">
        {GROUP_BUY_VS_STARTER_FAQS.map((item) => (
          <div key={item.question} className="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
            <h3 className="!mt-0 !text-base font-bold text-[#1A284D]">{item.question}</h3>
            <p className="!mb-0 mt-1.5 text-sm text-slate-700">{item.answer}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
