import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ChevronRight, MessageCircle } from "lucide-react";
import { SITE_CONFIG, TRUST_PAGES } from "@/config/site";
import { canonicalForSlug, jsonLdOrganization, jsonLdSimpleBreadcrumbs } from "@/lib/seo";

const TITLE = "Privacy Policy";
const DESCRIPTION =
  "Read how AhrefsGroupBuy collects, uses, and protects visitor information—including cookies, third-party services, your privacy rights, and support contact details.";
const LAST_UPDATED_LABEL = "December 18, 2026";

export function Privacy() {
  const canonicalUrl = canonicalForSlug("privacy");
  const ldOrg = jsonLdOrganization();
  const ldCrumbs = jsonLdSimpleBreadcrumbs(TITLE, "privacy");

  return (
    <div className="min-h-screen bg-background pt-24 pb-20">
      <Helmet>
        <title>{`${TITLE} | ${SITE_CONFIG.name}`}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href={canonicalUrl} />
        <meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1" />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="en_US" />
        <meta property="og:site_name" content={SITE_CONFIG.name} />
        <meta property="og:title" content={`${TITLE} | ${SITE_CONFIG.name}`} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:image" content={SITE_CONFIG.ogImage} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content={`${TITLE} | ${SITE_CONFIG.name}`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`${TITLE} | ${SITE_CONFIG.name}`} />
        <meta name="twitter:description" content={DESCRIPTION} />
        <meta name="twitter:image" content={SITE_CONFIG.ogImage} />
        <meta name="twitter:image:alt" content={`${TITLE} | ${SITE_CONFIG.name}`} />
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
            <span className="text-white">{TITLE}</span>
          </nav>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{TITLE}</h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-blue-100/90">
            Clear information about how {SITE_CONFIG.name} handles visitor and customer data across{" "}
            {SITE_CONFIG.business.domain}.
          </p>
          <p className="mt-4 text-xs text-blue-200/80">
            {SITE_CONFIG.name} · Last updated {LAST_UPDATED_LABEL}
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <article className="content-article space-y-6 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-8">
            <h2>Introduction</h2>
            <p>
              Welcome to {SITE_CONFIG.name}. This Privacy Policy explains how we collect, use, and protect information
              when you browse {SITE_CONFIG.business.domain} or contact support.
            </p>

            <h2>Information we collect</h2>
            <ul>
              <li>Contact details (such as your name or email) only when you voluntarily share them via support or checkout.</li>
              <li>Non-personal technical details such as browser type, device category, and pages visited.</li>
              <li>Payment processing is handled through the external checkout portal (Card, PayPal, or Cryptocurrency); we do not store full card numbers on this website.</li>
            </ul>

            <h2>How we use information</h2>
            <ul>
              <li>To answer pre-purchase, access, and 24-hour refund requests.</li>
              <li>To improve site navigation, documentation clarity, and tool compatibility.</li>
              <li>To maintain service security and enforce fair-use rules against automated abuse.</li>
            </ul>
            <p>
              We do not sell, rent, or trade your personal information to third-party data brokers or advertisers.
            </p>

            <h2>Cookies and third-party services</h2>
            <p>
              Our website may use basic cookies or third-party analytics and font delivery services to operate reliably.
              You can disable cookies at any time in your browser settings. External checkout and messaging links
              (such as WhatsApp and the billing portal) follow their own privacy policies.
            </p>

            <h2>Shared-access privacy reminder</h2>
            <p>
              Because group buy SEO tools run inside shared accounts, do not store sensitive client websites, private
              Rank Tracker campaigns, or confidential URLs inside shared workspaces. See our{" "}
              <Link to="/limits" className="font-semibold text-primary hover:underline">
                Usage Rules &amp; Tool Limits
              </Link>{" "}
              for details.
            </p>

            <h2>Your rights &amp; contact</h2>
            <p>
              Depending on your jurisdiction, you may request access to, correction of, or deletion of personal contact
              records you have shared with us. Reach us via our{" "}
              <Link to="/contact" className="font-semibold text-primary hover:underline">
                Contact page
              </Link>{" "}
              or directly on WhatsApp.
            </p>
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
                        page.slug === "privacy"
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
              <h2 className="text-sm font-bold text-[#1A284D]">Privacy questions?</h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Message support 24/7 on WhatsApp for any data or order-record inquiry.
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
