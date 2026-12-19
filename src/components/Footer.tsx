import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { SITE_CONFIG, TRUST_PAGES } from "@/config/site";
import { BrandMark } from "@/components/visuals/BrandMark";
import { PaymentMarksRow } from "@/components/visuals/SeoGraphics";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#1A284D] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-4 space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5 text-lg font-extrabold tracking-tight text-white">
              <BrandMark size={28} />
              <span>{SITE_CONFIG.name}</span>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-blue-100/80">
              Shared Ahrefs access with transparent 30 credits/day limits, honest 2026 official comparisons, 24-hour
              refund guarantee, and 24/7 WhatsApp support.
            </p>
            <PaymentMarksRow inverted />
            <a
              href={SITE_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-xs font-semibold text-[#1A284D] transition-colors hover:bg-blue-50"
            >
              WhatsApp Support (24/7)
              <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </a>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-bold tracking-wide text-blue-200">Trust &amp; Policies</p>
            <ul className="mt-4 space-y-2.5 text-sm text-blue-100/80">
              {TRUST_PAGES.map((page) => (
                <li key={page.slug}>
                  <Link className="transition-colors hover:text-white hover:underline" to={`/${page.slug}`}>
                    {page.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-bold tracking-wide text-coral-soft">Research Hubs</p>
            <ul className="mt-4 space-y-2.5 text-sm text-blue-100/80">
              <li>
                <Link className="font-semibold text-white transition-colors hover:text-coral-soft hover:underline" to="/blog">
                  All Research Guides (Blog)
                </Link>
              </li>
              {SITE_CONFIG.clusters.map((cluster) => (
                <li key={cluster.pillar}>
                  <Link className="transition-colors hover:text-white hover:underline" to={`/${cluster.pillar}`}>
                    {cluster.pillar
                      .split("-")
                      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
                      .join(" ")}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="text-xs font-bold tracking-wide text-coral-soft">Popular Tools</p>
            <ul className="mt-4 space-y-2.5 text-sm text-blue-100/80">
              <li>
                <Link className="transition-colors hover:text-white hover:underline" to="/tool/ahrefs-site-explorer-group-buy">
                  Ahrefs Site Explorer
                </Link>
              </li>
              <li>
                <Link className="transition-colors hover:text-white hover:underline" to="/tool/semrush-group-buy">
                  Semrush Guru
                </Link>
              </li>
              <li>
                <Link className="transition-colors hover:text-white hover:underline" to="/tool/moz-pro-group-buy">
                  Moz Pro
                </Link>
              </li>
              <li>
                <Link className="transition-colors hover:text-white hover:underline" to="/tool/chatgpt-plus-group-buy">
                  ChatGPT Plus
                </Link>
              </li>
              <li>
                <Link className="transition-colors hover:text-white hover:underline" to="/tool/canva-pro-group-buy">
                  Canva Pro
                </Link>
              </li>
              <li>
                <Link className="transition-colors hover:text-white hover:underline" to="/#tools">
                  All 32 Tools →
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-blue-200/65 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {SITE_CONFIG.name}. Independent service — not affiliated with Ahrefs Pte. Ltd.</p>
          <p>{SITE_CONFIG.business.domain}</p>
        </div>
      </div>
    </footer>
  );
}
