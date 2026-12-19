import { Link } from "react-router-dom";

export const TRUSTED_SITES_FAQS = [
  {
    question: "Can any Ahrefs group buy site claim to be an official Ahrefs partner?",
    answer:
      "No. Ahrefs does not authorize third-party group buy resellers. Any website claiming official Ahrefs partnership or reseller certification is misrepresenting its relationship with the vendor.",
  },
  {
    question: "What is the single strongest trust signal before paying for shared access?",
    answer:
      "Look for an upfront Included vs. Not Included limits page stating exact daily credit caps, workspace privacy limits, payment methods, and a written refund window before you reach checkout.",
  },
  {
    question: "Why should I avoid sites displaying fake order popups or Trustpilot badges?",
    answer:
      "Rotating fake purchase notifications and hardcoded star counts hide real user risk. Trustworthy sites let verified limits, refund policies, and direct support channels speak for themselves.",
  },
  {
    question: "When should I skip group buy sites completely?",
    answer:
      "Skip shared-access sites if you handle client NDAs, require API/MCP connectors (available on official Lite at $129/mo+), or need private multi-month Rank Tracker history.",
  },
] as const;

export function TrustedAhrefsGroupBuySitesArticle() {
  return (
    <div className="content-article rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
      <h2>What &ldquo;trusted&rdquo; actually means for shared Ahrefs access</h2>
      <p>
        In the shared SEO tool market, <strong>trusted</strong> does not mean officially endorsed by Ahrefs. Ahrefs
        sells direct plans only—Starter ($29/mo, 200 monthly credits), Lite ($129/mo, 1,000 credits), Standard
        ($249/mo), and Advanced ($449/mo). A more trustworthy group buy platform is one that states its exact
        operational limits, payment terms, refund window, and shared-workspace risks plainly before asking for money.
      </p>

      <h2>Trust signals vs. red flags audit matrix</h2>
      <p>
        Use this table to separate transparent shared-access providers from risky reseller storefronts in under two
        minutes:
      </p>
      <div className="my-6 overflow-x-auto rounded-lg border border-slate-200">
        <table className="w-full min-w-[540px] text-left text-sm">
          <thead className="bg-slate-50 text-xs font-semibold text-[#1A284D]">
            <tr>
              <th className="px-4 py-3">Evaluation Check</th>
              <th className="px-4 py-3">Transparent Provider</th>
              <th className="px-4 py-3">High-Risk Red Flag</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            <tr>
              <td className="px-4 py-3 font-semibold text-[#1A284D]">Daily Credit Caps</td>
              <td className="px-4 py-3">Exact number published (e.g., 30 credits/day)</td>
              <td className="px-4 py-3">&ldquo;Unlimited Ahrefs&rdquo; with hidden cutoffs</td>
            </tr>
            <tr>
              <td className="px-4 py-3 font-semibold text-[#1A284D]">Refund Policy</td>
              <td className="px-4 py-3">Written window (e.g., 24-hour refund) linked in footer</td>
              <td className="px-4 py-3">No refund page or crypto-only zero-recourse terms</td>
            </tr>
            <tr>
              <td className="px-4 py-3 font-semibold text-[#1A284D]">Reviews &amp; Badges</td>
              <td className="px-4 py-3">No fabricated popups or fake star ratings</td>
              <td className="px-4 py-3">Fake &ldquo;Alex bought 2 min ago&rdquo; toasts &amp; static 5-star badges</td>
            </tr>
            <tr>
              <td className="px-4 py-3 font-semibold text-[#1A284D]">Workspace Privacy</td>
              <td className="px-4 py-3">Admits no private client projects exist</td>
              <td className="px-4 py-3">Claims full private enterprise data isolation</td>
            </tr>
            <tr>
              <td className="px-4 py-3 font-semibold text-[#1A284D]">Official Comparisons</td>
              <td className="px-4 py-3">Uses verified 2026 Starter ($29) &amp; Lite ($129) pricing</td>
              <td className="px-4 py-3">Outdated &ldquo;$99/mo&rdquo; scare tactics with no Starter mention</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Five-point verification check before paying</h2>
      <ol>
        <li>
          <strong>Open the Terms and Refund pages directly.</strong> Confirm whether a payment method you trust (Card,
          PayPal, or Crypto) is supported and how reversals work—see our{" "}
          <Link to="/refund-policy" className="font-semibold text-primary hover:underline">
            24-hour refund policy
          </Link>{" "}
          for an example.
        </li>
        <li>
          <strong>Verify what happens during downtime.</strong> Ask support directly how quickly accounts rotate when
          upstream vendor limits trigger.
        </li>
        <li>
          <strong>Check the tool list for filler bloat.</strong> Reputable SEO tool bundles keep catalogs focused on
          SEO, content, and research rather than stuffing dozens of unrelated streaming logins to inflate tool counts.
        </li>
        <li>
          <strong>Compare total price against official Starter.</strong> If you only need Ahrefs for one site and
          under 200 monthly lookups, official Starter at $29/mo removes every shared-account risk.
        </li>
        <li>
          <strong>Read the full <Link to="/best-ahrefs-group-buy-provider" className="font-semibold text-primary hover:underline">best Ahrefs group buy provider pillar</Link></strong>{" "}
          and{" "}
          <Link to="/limits" className="font-semibold text-primary hover:underline">
            our usage limits disclosure
          </Link>{" "}
          before deciding.
        </li>
      </ol>

      <h2>Frequently asked questions</h2>
      <div className="mt-4 space-y-4">
        {TRUSTED_SITES_FAQS.map((item) => (
          <div key={item.question} className="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
            <h3 className="!mt-0 !text-base font-bold text-[#1A284D]">{item.question}</h3>
            <p className="!mb-0 mt-1.5 text-sm text-slate-700">{item.answer}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
