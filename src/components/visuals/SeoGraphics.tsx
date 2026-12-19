import { motion } from "motion/react";
import { ToolLogo } from "@/components/ToolLogo";

/**
 * Subtle geometric SVG grid + diagonal beam overlay for navy hero headers across Home, Tool Pages, and Blog.
 */
export function HeroBgPatternSvg() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <svg
        className="h-full w-full opacity-[0.14]"
        xmlns="http://www.w3.org/2000/svg"
        width="100%"
        height="100%"
      >
        <defs>
          <pattern id="hero-grid-pattern" width="44" height="44" patternUnits="userSpaceOnUse">
            <path d="M 44 0 L 0 0 0 44" fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="0.7" />
          </pattern>
          <radialGradient id="hero-grid-mask" cx="50%" cy="40%" r="70%">
            <stop offset="0%" stopColor="white" stopOpacity="1" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>
          <mask id="fade-grid-mask">
            <rect width="100%" height="100%" fill="url(#hero-grid-mask)" />
          </mask>
        </defs>
        <rect width="100%" height="100%" fill="url(#hero-grid-pattern)" mask="url(#fade-grid-mask)" />
      </svg>

      {/* Subtle drifting ambient light orbs */}
      <div className="animate-float-slow absolute -top-24 left-[15%] h-72 w-72 rounded-full bg-coral/15 blur-3xl" />
      <div className="animate-float-slow-reverse absolute -bottom-28 right-[12%] h-80 w-80 rounded-full bg-blue-400/15 blur-3xl" />
    </div>
  );
}

/**
 * Crisp animated browser dashboard illustration showing real tool logos & daily credit bar.
 */
export function DashboardPreviewVisual() {
  const tiles = [
    { slug: "ahrefs-site-explorer-group-buy", name: "Ahrefs", note: "30 credits/day" },
    { slug: "semrush-group-buy", name: "SEMrush", note: "Domain Overview" },
    { slug: "moz-pro-group-buy", name: "Moz Pro", note: "DA & Links" },
    { slug: "chatgpt-plus-group-buy", name: "ChatGPT", note: "AI Drafts" },
    { slug: "canva-pro-group-buy", name: "Canva Pro", note: "Templates" },
    { slug: "keywordtool-io-group-buy", name: "KeywordTool", note: "Autocomplete" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="overflow-hidden rounded-2xl border border-border bg-white shadow-[0_22px_50px_-20px_rgba(26,40,77,0.22)]"
    >
      {/* Window chrome */}
      <div className="flex items-center justify-between border-b border-border bg-navy px-4 py-2.5 text-white">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-coral/90" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
        </div>
        <span className="font-mono text-[11px] text-blue-200/85">dashboard.aherfsgroupbuy.com</span>
        <span className="text-[10px] font-bold text-coral-soft">1-Click Launch</span>
      </div>

      {/* App grid */}
      <div className="bg-background/70 p-4 sm:p-5">
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
          {tiles.map((t, i) => (
            <motion.div
              key={t.slug}
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.35, delay: 0.08 * i, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-2.5 rounded-xl border border-border bg-white p-2.5 shadow-xs"
            >
              <ToolLogo slug={t.slug} name={t.name} size="xs" />
              <div className="min-w-0 leading-tight">
                <p className="truncate text-xs font-extrabold text-navy">{t.name}</p>
                <p className="truncate text-[10px] text-slate-500">{t.note}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Animated Daily Credits Gauge */}
        <div className="mt-4 rounded-xl border border-border bg-white p-3.5">
          <div className="mb-1.5 flex items-center justify-between text-[11px] font-bold">
            <span className="text-navy">Daily Ahrefs Credit Meter</span>
            <span className="text-primary tabular-lining">30 / 30 credits reset daily</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-surface">
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 0.78 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: "left" }}
              className="h-full w-full rounded-full bg-gradient-to-r from-navy via-primary to-coral"
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

const CHART_ITEMS = [
  { name: "Semrush Guru", slug: "semrush-group-buy", official: 139.95, shared: 3.5 },
  { name: "Ahrefs Lite", slug: "ahrefs-site-explorer-group-buy", official: 129, shared: 18 },
  { name: "Moz Pro", slug: "moz-pro-group-buy", official: 99, shared: 2 },
  { name: "KeywordTool.io", slug: "keywordtool-io-group-buy", official: 69, shared: 6 },
  { name: "Jasper AI", slug: "jasper-ai-group-buy", official: 49, shared: 6 },
  { name: "ChatGPT Plus", slug: "chatgpt-plus-group-buy", official: 25, shared: 8 },
];

/**
 * Animated horizontal bar chart comparing Official Monthly Retail vs. Shared Single-Tool USD prices.
 */
export function ToolSavingsChart() {
  const maxOfficial = 140;

  return (
    <div className="ecom-card mb-8 rounded-2xl p-6 sm:p-7">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-extrabold text-navy">Visual Monthly Cost Gap — Official vs. Shared</h3>
          <p className="text-xs text-slate-600">Animated comparison using real single-tool monthly USD rates.</p>
        </div>
        <div className="flex items-center gap-4 text-xs font-semibold">
          <span className="inline-flex items-center gap-1.5 text-slate-500">
            <span className="h-2.5 w-2.5 rounded-sm bg-slate-300" />
            Official retail
          </span>
          <span className="inline-flex items-center gap-1.5 text-primary">
            <span className="h-2.5 w-2.5 rounded-sm bg-primary" />
            Shared price
          </span>
        </div>
      </div>

      <div className="space-y-4">
        {CHART_ITEMS.map((item, idx) => {
          const officialPct = Math.max(8, (item.official / maxOfficial) * 100);
          const sharedPct = Math.max(4, (item.shared / maxOfficial) * 100);
          const savePct = Math.round(((item.official - item.shared) / item.official) * 100);

          return (
            <div key={item.slug} className="grid grid-cols-1 items-center gap-2 sm:grid-cols-12 sm:gap-4">
              <div className="flex items-center gap-2.5 sm:col-span-3">
                <ToolLogo slug={item.slug} name={item.name} size="xs" />
                <span className="truncate text-sm font-bold text-navy">{item.name}</span>
              </div>

              <div className="space-y-1.5 sm:col-span-7">
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.7, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                    style={{ width: `${officialPct}%`, transformOrigin: "left" }}
                    className="h-full rounded-full bg-slate-300"
                  />
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-surface">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.7, delay: idx * 0.06 + 0.14, ease: [0.16, 1, 0.3, 1] }}
                    style={{ width: `${sharedPct}%`, transformOrigin: "left" }}
                    className="h-full rounded-full bg-gradient-to-r from-primary to-coral"
                  />
                </div>
              </div>

              <div className="flex items-baseline justify-between gap-2 text-xs tabular-lining sm:col-span-2 sm:flex-col sm:items-end sm:gap-0">
                <span className="font-extrabold text-primary">
                  ${Number.isInteger(item.shared) ? item.shared : item.shared.toFixed(2)}/mo
                </span>
                <span className="text-slate-400">
                  <span className="line-through">${item.official}</span> · -{savePct}%
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Clean overlapping brand logo stack displayed on hero and role solution cards.
 */
export function RoleLogoStack({ slugs, size = "sm" }: { slugs: string[]; size?: "xs" | "sm" }) {
  return (
    <div className="flex items-center -space-x-2">
      {slugs.map((slug) => (
        <ToolLogo
          key={slug}
          slug={slug}
          name={slug.replace(/-group-buy$/, "").replace(/-/g, " ")}
          size={size}
          className="ring-2 ring-white shadow-sm transition-transform duration-200 hover:z-10 hover:-translate-y-0.5"
        />
      ))}
    </div>
  );
}

/**
 * Crisp inline SVG payment badge row (Visa, Mastercard, Amex, PayPal, Crypto).
 */
export function PaymentMarksRow({ inverted = false }: { inverted?: boolean }) {
  const base = inverted
    ? "border-white/20 bg-white/10 text-white"
    : "border-border bg-white text-navy shadow-[0_2px_8px_-4px_rgba(26,40,77,0.12)]";

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className={`inline-flex items-center rounded-lg border px-2.5 py-1 font-sans text-[11px] font-black italic tracking-tight ${base}`}>
        VISA
      </span>
      <span className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-bold ${base}`}>
        <svg width="18" height="12" viewBox="0 0 24 16" fill="none" aria-hidden="true">
          <circle cx="9" cy="8" r="6" fill="#EB001B" fillOpacity="0.9" />
          <circle cx="15" cy="8" r="6" fill="#F79E1B" fillOpacity="0.9" />
        </svg>
        Mastercard
      </span>
      <span className={`inline-flex items-center rounded-lg border px-2.5 py-1 text-[11px] font-extrabold tracking-tight ${base}`}>
        AMEX
      </span>
      <span className={`inline-flex items-center rounded-lg border px-2.5 py-1 text-[11px] font-extrabold tracking-tight ${base}`}>
        Pay<span className={inverted ? "text-blue-200" : "text-blue-700"}>Pal</span>
      </span>
      <span className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-bold ${base}`}>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill={inverted ? "#F86A50" : "#F59E0B"} />
          <path d="M9.5 8h3.5a2 2 0 110 4H9.5V8zm0 4h4a2 2 0 110 4H9.5v-4z" stroke="#fff" strokeWidth="1.6" />
        </svg>
        Crypto
      </span>
    </div>
  );
}

/**
 * Clean geometric SVG shield emblem illustrating our 24-hour refund & honest limits promise.
 */
export function RefundShieldSvg({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id="shield-grad" x1="20" y1="12" x2="100" y2="108" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1A284D" />
          <stop offset="100%" stopColor="#263B70" />
        </linearGradient>
        <linearGradient id="shield-accent" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F86A50" />
          <stop offset="100%" stopColor="#D9482F" />
        </linearGradient>
      </defs>
      <circle cx="60" cy="60" r="52" fill="#FFF1ED" />
      <circle cx="60" cy="60" r="42" stroke="#F86A50" strokeOpacity="0.28" strokeDasharray="4 6" />
      <path
        d="M60 18L94 31V57C94 79.5 79.5 96.5 60 104C40.5 96.5 26 79.5 26 57V31L60 18Z"
        fill="url(#shield-grad)"
      />
      <path
        d="M60 26L86 36V56.5C86 74.2 74.8 87.8 60 94.5C45.2 87.8 34 74.2 34 56.5V36L60 26Z"
        stroke="white"
        strokeOpacity="0.18"
        strokeWidth="1.5"
      />
      <circle cx="60" cy="59" r="18" fill="url(#shield-accent)" />
      <path
        d="M52 59.5L57.5 65L69 53.5"
        stroke="white"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
