import { Link } from "react-router-dom";

export const SCAM_OR_LEGIT_FAQS = [
  {
    question: "Is Ahrefs group buy an outright scam?",
    answer:
      "Not every provider is a scam—many deliver working shared dashboard access at lower cost. However, poor-quality resellers, sudden downtime, and misleading 'unlimited' promises make buyer vetting essential.",
  },
  {
    question: "Does using a group buy violate Ahrefs Terms of Service?",
    answer:
      "Shared subscriptions typically run against official single-user account rules. That is why shared accounts can experience occasional resets or bans, and why agencies with client contracts should pay for official seats.",
  },
  {
    question: "What is the difference between a limited shared plan and fraud?",
    answer:
      "A limited shared plan tells you upfront about 30 credits/day, shared workspaces, and no API access, and honors refunds inside a stated window. Fraud takes payment, hides limits, or disappears with zero working access.",
  },
  {
    question: "How can I protect myself if I still choose to try shared access?",
    answer:
      "Use a payment method with clear dispute rules (Card or PayPal), keep sensitive client domains off shared workspaces, test within the 24-hour refund window, and avoid sharing your own primary Google credentials.",
  },
] as const;

export function AhrefsGroupBuyScamOrLegitArticle() {
  return (
    <div className="content-article rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
      <h2>Short answer: real utility, real policy trade-offs</h2>
      <p>
        Asking whether Ahrefs group buy is a <strong>scam or legit</strong> mixes two different questions: whether the
        dashboard actually returns real Ahrefs metrics, and whether shared access matches official vendor terms and
        agency reliability. In practice, established providers operate as functioning shared-access services—not
        official Ahrefs partners—meaning they deliver real research data inside strict daily and privacy boundaries.
      </p>

      <h2>Three categories of group buy offers</h2>
      <div className="my-6 overflow-x-auto rounded-lg border border-slate-200">
        <table className="w-full min-w-[540px] text-left text-sm">
          <thead className="bg-slate-50 text-xs font-semibold text-[#1A284D]">
            <tr>
              <th className="px-4 py-3">Offer Type</th>
              <th className="px-4 py-3">What Actually Happens</th>
              <th className="px-4 py-3">Risk Level</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            <tr>
              <td className="px-4 py-3 font-semibold text-[#1A284D]">Transparent Shared Service</td>
              <td className="px-4 py-3">Real Ahrefs data, published 30 credits/day cap, written 24h refund policy, Card/PayPal support</td>
              <td className="px-4 py-3">Low–Moderate (shared limits apply)</td>
            </tr>
            <tr>
              <td className="px-4 py-3 font-semibold text-[#1A284D]">Oversold Reseller</td>
              <td className="px-4 py-3">Promises &ldquo;unlimited Ahrefs&rdquo; for $3–$5/mo; frequent lockouts, broken logins, slow replies</td>
              <td className="px-4 py-3">High (wasted time &amp; frequent downtime)</td>
            </tr>
            <tr>
              <td className="px-4 py-3 font-semibold text-[#1A284D]">Outright Fraud</td>
              <td className="px-4 py-3">Fake checkout links, Telegram-only crypto transfers, zero dashboard access after payment</td>
              <td className="px-4 py-3">Critical (total loss of payment)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Warning signs to walk away from immediately</h2>
      <ul>
        <li>
          <strong>&ldquo;Official Ahrefs reseller&rdquo; claims:</strong> Ahrefs Pte. Ltd. does not license group buy
          resellers.
        </li>
        <li>
          <strong>Browser extensions demanding unrelated permissions:</strong> Never install untrusted ZIP extensions
          that request broad access to banking, Gmail, or password managers.
        </li>
        <li>
          <strong>No refund page or written contact channel:</strong> Anonymous sites with no Terms, Privacy, or Refund
          policy offer zero accountability when sessions break.
        </li>
        <li>
          <strong>High-pressure urgency timers:</strong> Artificial countdowns (&ldquo;90% off ends in 04:59&rdquo;)
          exist to rush buyers past checking limits.
        </li>
      </ul>

      <h2>Safer checklist for legitimate evaluation</h2>
      <p>
        Before paying any provider, review our{" "}
        <Link to="/ahrefs-group-buy-risks" className="font-semibold text-primary hover:underline">
          complete guide to Ahrefs group buy risks
        </Link>
        , check our{" "}
        <Link to="/best-ahrefs-group-buy-provider" className="font-semibold text-primary hover:underline">
          provider quality framework
        </Link>
        , and confirm whether{" "}
        <Link to="/group-buy-vs-ahrefs-starter" className="font-semibold text-primary hover:underline">
          official Ahrefs Starter ($29/mo)
        </Link>{" "}
        covers your monthly needs cleanly with full vendor ownership.
      </p>

      <h2>Frequently asked questions</h2>
      <div className="mt-4 space-y-4">
        {SCAM_OR_LEGIT_FAQS.map((item) => (
          <div key={item.question} className="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
            <h3 className="!mt-0 !text-base font-bold text-[#1A284D]">{item.question}</h3>
            <p className="!mb-0 mt-1.5 text-sm text-slate-700">{item.answer}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
