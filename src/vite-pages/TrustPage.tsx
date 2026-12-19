import { useState, type FormEvent } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Check, ChevronRight, MessageCircle, X, ArrowRight } from "lucide-react";
import { SITE_CONFIG, TRUST_PAGES } from "@/config/site";
import { CATALOG_TOOLS, INCLUDED_ITEMS, MARKETING_PLANS, NOT_INCLUDED_ITEMS } from "@/data/homeMarketing";
import { canonicalForSlug, jsonLdOrganization, jsonLdSimpleBreadcrumbs } from "@/lib/seo";

export type TrustSlug =
  | "how-it-works"
  | "limits"
  | "refund-policy"
  | "about"
  | "contact"
  | "terms"
  | "dmca";

const LAST_UPDATED_LABEL = "December 18, 2026";

function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("Pre-purchase question");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || name.trim().length < 2) {
      setError("Please enter your name.");
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    if (message.trim().length < 10) {
      setError("Please include at least a short message (10+ characters).");
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  if (submitted) {
    const waText = encodeURIComponent(
      `Hi AhrefsGroupBuy — ${topic}\nName: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );
    return (
      <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-6 space-y-4">
        <div className="flex items-center gap-2 text-emerald-900 font-semibold">
          <Check className="h-5 w-5 text-emerald-700" aria-hidden />
          <span>Inquiry prepared</span>
        </div>
        <p className="text-sm text-slate-700 leading-relaxed">
          Thank you, {name.trim()}. Because this static site does not store personal submissions on an email backend,
          click below to send your pre-filled message straight to our 24/7 WhatsApp support team for an immediate reply.
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href={`${SITE_CONFIG.whatsappUrl}?text=${waText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1fa855] transition-colors"
          >
            <MessageCircle className="h-4 w-4" aria-hidden />
            Send on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setMessage("");
            }}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
          >
            Edit message
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="contact-name" className="block text-sm font-medium text-slate-800">
            Your name
          </label>
          <input
            id="contact-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Tariq Mahmood"
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            required
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="contact-email" className="block text-sm font-medium text-slate-800">
            Order or contact email
          </label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            required
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="contact-topic" className="block text-sm font-medium text-slate-800">
          Topic
        </label>
        <select
          id="contact-topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
        >
          <option>Pre-purchase question</option>
          <option>Access or login issue</option>
          <option>24-hour refund request</option>
          <option>Billing or cancellation</option>
          <option>DMCA / copyright notice</option>
        </select>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="contact-message" className="block text-sm font-medium text-slate-800">
          Message
        </label>
        <textarea
          id="contact-message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us which plan you are looking at or include your order email for faster support."
          className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          required
        />
      </div>

      {error && (
        <p role="alert" className="text-sm font-medium text-red-700">
          {error}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-hover transition-colors"
        >
          Prepare Support Message
          <ArrowRight className="h-4 w-4" aria-hidden />
        </button>
        <a
          href={SITE_CONFIG.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
        >
          <MessageCircle className="h-4 w-4 text-[#16a34a]" aria-hidden />
          Open WhatsApp directly
        </a>
      </div>
    </form>
  );
}

export function TrustPage({ slug }: { slug: TrustSlug }) {
  const meta = TRUST_PAGES.find((p) => p.slug === slug) ?? TRUST_PAGES[0];
  const canonicalUrl = canonicalForSlug(slug);
  const ldOrg = jsonLdOrganization();
  const ldCrumbs = jsonLdSimpleBreadcrumbs(meta.title, slug);

  return (
    <div className="min-h-screen bg-background pt-24 pb-20">
      <Helmet>
        <title>{`${meta.title} | ${SITE_CONFIG.name}`}</title>
        <meta name="description" content={meta.description} />
        <link rel="canonical" href={canonicalUrl} />
        <meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1" />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="en_US" />
        <meta property="og:site_name" content={SITE_CONFIG.name} />
        <meta property="og:title" content={`${meta.title} | ${SITE_CONFIG.name}`} />
        <meta property="og:description" content={meta.description} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:image" content={SITE_CONFIG.ogImage} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content={`${meta.title} | ${SITE_CONFIG.name}`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`${meta.title} | ${SITE_CONFIG.name}`} />
        <meta name="twitter:description" content={meta.description} />
        <meta name="twitter:image" content={SITE_CONFIG.ogImage} />
        <meta name="twitter:image:alt" content={`${meta.title} | ${SITE_CONFIG.name}`} />
        <script type="application/ld+json">{JSON.stringify(ldOrg)}</script>
        <script type="application/ld+json">{JSON.stringify(ldCrumbs)}</script>
      </Helmet>

      <div className="border-b border-slate-200 bg-[#1A284D] text-white">
        <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 md:py-14 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-1.5 text-xs text-blue-100/80">
            <Link to="/" className="hover:text-white hover:underline">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden />
            <span className="text-white">{meta.label}</span>
          </nav>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{meta.title}</h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-blue-100/90">{meta.description}</p>
          <p className="mt-4 text-xs text-blue-200/80">
            {SITE_CONFIG.name} · Last updated {LAST_UPDATED_LABEL}
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <article className="content-article space-y-6 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-8">
            {slug === "how-it-works" && (
              <>
                <h2>Four steps from signup to active access</h2>
                <ol>
                  <li>
                    <strong>Pick the plan that matches your lookups.</strong> Choose the $5/mo Chrome Extension for
                    quick SERP DR/UR checks, $22/mo Standard for shared Ahrefs dashboard research (30 credits/day), or
                    $35/mo Power for the full {CATALOG_TOOLS.length}-tool SEO, content, and design bundle.
                  </li>
                  <li>
                    <strong>Complete checkout securely.</strong> Pay with Credit/Debit Card (Visa, Mastercard, Amex),
                    PayPal, or Cryptocurrency on the checkout portal.
                  </li>
                  <li>
                    <strong>Open your dashboard or install the toolbar.</strong> Standard and Power members launch
                    supported tools inside the web dashboard—no desktop software downloads required. Extension users
                    install the browser toolbar for live SERP metrics.
                  </li>
                  <li>
                    <strong>Stay within daily fair-use caps.</strong> Daily credits reset every 24 hours. Avoid
                    automated scripts, bots, or multi-user sharing so access stays stable for all members.
                  </li>
                </ol>

                <h2>Plan overview at a glance</h2>
                <div className="overflow-x-auto rounded-lg border border-slate-200">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50 text-xs font-semibold text-slate-700">
                      <tr>
                        <th className="px-4 py-3">Plan</th>
                        <th className="px-4 py-3">Monthly Price</th>
                        <th className="px-4 py-3">Daily Allowance</th>
                        <th className="px-4 py-3">Best Fit</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {MARKETING_PLANS.map((plan) => (
                        <tr key={plan.id}>
                          <td className="px-4 py-3 font-semibold text-[#1A284D]">{plan.name}</td>
                          <td className="px-4 py-3 font-mono tabular-nums">${plan.monthlyUsd}/mo</td>
                          <td className="px-4 py-3">{plan.dailyCreditsLabel}</td>
                          <td className="px-4 py-3 text-slate-600">{plan.bestFor}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <h2>What to check before paying</h2>
                <p>
                  Read our <Link to="/limits" className="font-semibold text-primary hover:underline">Usage Rules &amp; Tool Limits</Link>{" "}
                  and <Link to="/refund-policy" className="font-semibold text-primary hover:underline">24-Hour Refund Policy</Link>{" "}
                  before purchasing. If you need private client projects, API/MCP integrations, or guaranteed SLAs, compare{" "}
                  <Link to="/group-buy-vs-ahrefs-starter" className="font-semibold text-primary hover:underline">
                    Group Buy vs. Official Ahrefs Starter
                  </Link>{" "}
                  first.
                </p>
              </>
            )}

            {slug === "limits" && (
              <>
                <h2>Verified daily credit and workspace limits</h2>
                <p>
                  Transparency about limits is essential before choosing shared access. Here is exactly what our plans
                  include and exclude as of December 2026:
                </p>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="rounded-lg border border-emerald-200 bg-emerald-50/40 p-5 space-y-3">
                    <h3 className="!mt-0 text-base font-bold text-emerald-900">Included</h3>
                    <ul className="!mb-0 !list-none !pl-0 space-y-3">
                      {INCLUDED_ITEMS.map((item) => (
                        <li key={item.title} className="flex items-start gap-2.5 text-sm text-slate-700">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" aria-hidden />
                          <span>
                            <strong className="text-slate-900">{item.title}:</strong> {item.detail}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-5 space-y-3">
                    <h3 className="!mt-0 text-base font-bold text-slate-900">Not included</h3>
                    <ul className="!mb-0 !list-none !pl-0 space-y-3">
                      {NOT_INCLUDED_ITEMS.map((item) => (
                        <li key={item.title} className="flex items-start gap-2.5 text-sm text-slate-700">
                          <X className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" aria-hidden />
                          <span>
                            <strong className="text-slate-900">{item.title}:</strong> {item.detail}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <h2>Fair-use rules that prevent account bans</h2>
                <ul>
                  <li>One active user session per subscription; credential sharing is prohibited.</li>
                  <li>No automated scrapers, headless browsers, or bulk export bots.</li>
                  <li>Do not modify shared account passwords, billing settings, or workspace alerts.</li>
                  <li>Do not save confidential client domains inside shared Rank Tracker projects.</li>
                </ul>
                <p>
                  Read our detailed breakdown of{" "}
                  <Link to="/daily-report-limits" className="font-semibold text-primary hover:underline">
                    how daily report limits work
                  </Link>{" "}
                  and{" "}
                  <Link to="/no-projects-limitation" className="font-semibold text-primary hover:underline">
                    working around the no-projects limitation
                  </Link>.
                </p>
              </>
            )}

            {slug === "refund-policy" && (
              <>
                <h2>24-hour full refund guarantee</h2>
                <p>
                  Every first-time subscription purchased through {SITE_CONFIG.name} is backed by a{" "}
                  <strong>24-hour full refund window</strong>. If the shared dashboard, toolbar, or tool lineup does not
                  fit your workflow within 24 hours of your initial order confirmation, we will issue a full refund.
                </p>

                <h2>How to request a refund</h2>
                <ol>
                  <li>Message our support team on WhatsApp within 24 hours of your purchase timestamp.</li>
                  <li>Share your order email address, plan name, and payment method used at checkout.</li>
                  <li>Optionally note why you are canceling so we can improve documentation or troubleshoot access first.</li>
                </ol>

                <h2>Accepted payments &amp; reversal notes</h2>
                <ul>
                  <li>
                    <strong>Credit &amp; Debit Cards (Visa, Mastercard, Amex):</strong> Refunds return to the original
                    card; bank posting typically takes 3–7 business days.
                  </li>
                  <li>
                    <strong>PayPal:</strong> Refunds return directly to your PayPal balance or funding source.
                  </li>
                  <li>
                    <strong>Cryptocurrency:</strong> Refunds are reviewed manually via WhatsApp support using your
                    verified transaction hash and receiving wallet address.
                  </li>
                </ul>

                <h2>Exclusions from refund eligibility</h2>
                <ul>
                  <li>Requests submitted after the initial 24-hour window has closed.</li>
                  <li>Accounts suspended for violating fair-use rules (automated scraping, credential resale, or sharing).</li>
                  <li>Repeat trial/refund cycles by the same user.</li>
                </ul>
                <p>
                  Need help right away? Reach us via our{" "}
                  <Link to="/contact" className="font-semibold text-primary hover:underline">
                    Contact page
                  </Link>{" "}
                  or directly on{" "}
                  <a href={SITE_CONFIG.whatsappUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary hover:underline">
                    WhatsApp Support
                  </a>.
                </p>
              </>
            )}

            {slug === "about" && (
              <>
                <h2>Who we are and why we publish transparent limits</h2>
                <p>
                  {SITE_CONFIG.name} ({SITE_CONFIG.business.domain}) helps freelance SEOs, bloggers, and lean marketing
                  teams evaluate and access lower-cost SEO research tools without inflated promises. We publish both
                  shared-access plans and independent guides comparing group buy tools against official Ahrefs Starter
                  ($29/mo), Lite ($129/mo), Standard ($249/mo), and Advanced ($449/mo) subscriptions.
                </p>

                <h2>Our editorial standards</h2>
                <ul>
                  <li>
                    <strong>Honest limits over hype:</strong> We explicitly state our 30 credits/day cap, shared
                    workspace limitation, and when paying for official Ahrefs is the smarter decision.
                  </li>
                  <li>
                    <strong>Verified official pricing:</strong> Comparison guides are checked against current vendor
                    pricing tiers rather than stale historical numbers.
                  </li>
                  <li>
                    <strong>Genuine revision dates:</strong> Pages only display an updated date when content or pricing
                    data is substantively revised—never automated daily date rotation.
                  </li>
                  <li>
                    <strong>Zero fabricated social proof:</strong> We do not publish synthetic purchase popups or
                    unverified third-party star badges.
                  </li>
                </ul>

                <h2>Support &amp; contact</h2>
                <p>
                  Our team supports members <strong>24/7 via WhatsApp</strong>. We operate online as a digital SEO tool
                  access service and intentionally do not list a fake physical office address. Reach out anytime through
                  our{" "}
                  <Link to="/contact" className="font-semibold text-primary hover:underline">
                    Contact page
                  </Link>.
                </p>
              </>
            )}

            {slug === "contact" && (
              <>
                <h2>Get help 24/7</h2>
                <p>
                  Have a question about daily credits, Chrome toolbar installation, accepted payments (Card, PayPal,
                  Crypto), or our 24-hour refund policy? Send a prepared message below or open WhatsApp directly.
                </p>
                <ContactForm />

                <h2>Quick reference before messaging</h2>
                <ul>
                  <li><strong>Support channel:</strong> WhatsApp ({SITE_CONFIG.business.supportHours})</li>
                  <li><strong>Accepted payments:</strong> Card (Visa/Mastercard/Amex), PayPal, Cryptocurrency</li>
                  <li><strong>Refund window:</strong> Within 24 hours of first-time purchase</li>
                  <li><strong>Canonical domain:</strong> https://{SITE_CONFIG.business.domain}</li>
                </ul>
              </>
            )}

            {slug === "terms" && (
              <>
                <h2>1. Service scope</h2>
                <p>
                  {SITE_CONFIG.name} provides shared access to third-party SEO, content, and design research tools
                  through a managed web dashboard and optional browser extension. We are an independent group buy
                  service and are not affiliated with, endorsed by, or officially partnered with Ahrefs Pte. Ltd.
                </p>

                <h2>2. Billing, renewals &amp; cancellation</h2>
                <ul>
                  <li>Subscriptions are billed monthly or annually according to the cycle selected at checkout.</li>
                  <li>Accepted payment methods are Credit/Debit Card, PayPal, and Cryptocurrency.</li>
                  <li>You may cancel future renewals anytime before the next billing date through the checkout portal or via WhatsApp support.</li>
                  <li>First-time purchases are eligible for a full refund within 24 hours under our <Link to="/refund-policy" className="font-semibold text-primary hover:underline">Refund Policy</Link>.</li>
                </ul>

                <h2>3. Account responsibility &amp; acceptable use</h2>
                <ul>
                  <li>One subscription equals one individual user. Sharing login credentials, reselling access, or running concurrent team logins is prohibited.</li>
                  <li>Automated scraping, bulk API imitation, bots, or attempts to alter underlying vendor account settings may result in immediate suspension without refund.</li>
                  <li>Members are responsible for backing up exported reports locally; shared workspaces do not guarantee long-term data retention.</li>
                </ul>

                <h2>4. Service availability</h2>
                <p>
                  Because shared accounts rely on third-party platforms, occasional maintenance windows, credential
                  rotations, or upstream vendor restrictions may temporarily interrupt access. We actively monitor and
                  restore access, but we do not provide a guaranteed zero-downtime SLA.
                </p>
              </>
            )}

            {slug === "dmca" && (
              <>
                <h2>Respect for intellectual property</h2>
                <p>
                  {SITE_CONFIG.name} respects the intellectual property rights of copyright holders and responds promptly
                  to valid takedown requests concerning content hosted directly on {SITE_CONFIG.business.domain}.
                </p>

                <h2>How to submit a DMCA / copyright notice</h2>
                <p>To help us review and act on a claim promptly, please include:</p>
                <ol>
                  <li>Identification of the copyrighted work claimed to have been infringed.</li>
                  <li>The exact URL on {SITE_CONFIG.business.domain} where the material appears.</li>
                  <li>Your name, organization (if applicable), and verifiable contact email address.</li>
                  <li>A statement of good-faith belief that the disputed use is unauthorized.</li>
                  <li>A statement that the information provided is accurate and that you are authorized to act on behalf of the copyright owner.</li>
                </ol>

                <h2>Where to send notices</h2>
                <p>
                  Submit your notice through our{" "}
                  <Link to="/contact" className="font-semibold text-primary hover:underline">
                    Contact page
                  </Link>{" "}
                  (select &ldquo;DMCA / copyright notice&rdquo; as the topic) or directly via{" "}
                  <a href={SITE_CONFIG.whatsappUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary hover:underline">
                    WhatsApp Support
                  </a>.
                </p>
              </>
            )}
          </article>

          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <h2 className="mb-3 text-sm font-bold text-[#1A284D]">Trust &amp; Policy Pages</h2>
              <ul className="space-y-2 text-sm">
                {TRUST_PAGES.map((page) => (
                  <li key={page.slug}>
                    <Link
                      to={`/${page.slug}`}
                      className={
                        page.slug === slug
                          ? "font-semibold text-primary"
                          : "text-slate-600 hover:text-[#1A284D] hover:underline"
                      }
                    >
                      {page.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-slate-200 bg-surface p-5 space-y-3">
              <h2 className="text-sm font-bold text-[#1A284D]">Need a quick answer?</h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Ask about daily credits, Chrome toolbar setup, payment options, or the 24-hour refund window.
              </p>
              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#25D366] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1fa855] transition-colors"
              >
                <MessageCircle className="h-4 w-4" aria-hidden />
                Chat on WhatsApp
              </a>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
