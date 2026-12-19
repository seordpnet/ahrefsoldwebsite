import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight, Layers } from "lucide-react";
import { ToolLogo } from "@/components/ToolLogo";
import { BrandMark } from "./BrandMark";

type HubToolNode = {
  slug: string;
  name: string;
  shortName: string;
  price: string;
  official: string;
  position: string;
  path: string;
  delay: number;
  floatOffset: number;
};

const HUB_NODES: HubToolNode[] = [
  {
    slug: "semrush-group-buy",
    name: "Semrush Guru",
    shortName: "SEMrush",
    price: "$3.50/mo",
    official: "$139.95",
    position: "left-[2%] top-[7%]",
    path: "M 92 78 C 145 78, 165 152, 210 158",
    delay: 0.1,
    floatOffset: -6,
  },
  {
    slug: "ahrefs-site-explorer-group-buy",
    name: "Ahrefs Site Explorer",
    shortName: "Ahrefs",
    price: "$18/mo",
    official: "$129",
    position: "right-[2%] top-[7%]",
    path: "M 328 78 C 275 78, 255 152, 210 158",
    delay: 0.2,
    floatOffset: 6,
  },
  {
    slug: "moz-pro-group-buy",
    name: "Moz Pro",
    shortName: "Moz Pro",
    price: "$2/mo",
    official: "$99",
    position: "left-[0%] top-[43%]",
    path: "M 88 164 C 136 164, 162 162, 210 158",
    delay: 0.3,
    floatOffset: -5,
  },
  {
    slug: "chatgpt-plus-group-buy",
    name: "ChatGPT Plus",
    shortName: "ChatGPT",
    price: "$8/mo",
    official: "$25",
    position: "right-[0%] top-[43%]",
    path: "M 332 164 C 284 164, 258 162, 210 158",
    delay: 0.38,
    floatOffset: 5,
  },
  {
    slug: "keywordtool-io-group-buy",
    name: "KeywordTool.io",
    shortName: "KeywordTool",
    price: "$6/mo",
    official: "$69",
    position: "left-[5%] bottom-[6%]",
    path: "M 102 252 C 150 252, 168 175, 210 158",
    delay: 0.45,
    floatOffset: -6,
  },
  {
    slug: "canva-pro-group-buy",
    name: "Canva Pro",
    shortName: "Canva Pro",
    price: "$2/mo",
    official: "$12.99",
    position: "right-[5%] bottom-[6%]",
    path: "M 318 252 C 270 252, 252 175, 210 158",
    delay: 0.52,
    floatOffset: 6,
  },
];

/**
 * Animated Hero visual combining real brand logos, flowing SVG hub-and-spoke connectors,
 * and an animated Retail vs. Shared monthly savings meter.
 */
export function HeroOrbitVisual() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-white/15 bg-[#121c38]/80 p-5 shadow-[0_32px_80px_-24px_rgba(0,0,0,0.65)] backdrop-blur-md sm:p-6"
    >
      {/* Ambient glow inside panel */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-[-10%] h-56 w-56 rounded-full bg-coral/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-[-10%] h-56 w-56 rounded-full bg-blue-500/20 blur-3xl"
      />

      {/* Top mini-header */}
      <div className="relative z-10 flex items-center justify-between gap-3 border-b border-white/10 pb-3.5">
        <div className="flex items-center gap-2.5">
          <BrandMark size={24} />
          <div className="leading-tight">
            <p className="text-xs font-extrabold text-white">One-Click Tools Hub</p>
            <p className="text-[11px] text-blue-200/75">Click any tool logo to view plan</p>
          </div>
        </div>
        <span className="text-[11px] font-bold text-coral-soft tabular-lining">32+ Active Tools</span>
      </div>

      {/* Interactive SVG Hub & Floating Logo Nodes */}
      <div className="relative mx-auto my-2 h-[310px] w-full max-w-[440px]">
        <svg
          viewBox="0 0 420 310"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="hub-line-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FF8C73" stopOpacity="0.9" />
              <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#60A5FA" stopOpacity="0.85" />
            </linearGradient>
          </defs>

          {/* Concentric orbit rings */}
          <circle cx="210" cy="158" r="64" stroke="white" strokeOpacity="0.1" strokeDasharray="4 6" />
          <circle cx="210" cy="158" r="112" stroke="white" strokeOpacity="0.07" />
          <circle cx="210" cy="158" r="150" stroke="white" strokeOpacity="0.04" strokeDasharray="2 8" />

          {/* Animated connector cables */}
          {HUB_NODES.map((node) => (
            <g key={node.slug}>
              <path d={node.path} stroke="white" strokeOpacity="0.14" strokeWidth="2" />
              <path
                d={node.path}
                stroke="url(#hub-line-grad)"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeDasharray="6 14"
                className="animate-dash-flow"
              />
            </g>
          ))}
        </svg>

        {/* Central Hub Card */}
        <motion.div
          animate={{ scale: [1, 1.035, 1] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-1/2 top-[51%] z-20 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-2xl border border-coral/50 bg-gradient-to-br from-[#1f2f5c] to-[#131d3a] px-4 py-3 text-center shadow-[0_0_40px_-8px_rgba(248,106,80,0.45)]"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-coral to-primary text-white shadow-md">
            <Layers className="h-5 w-5" aria-hidden />
          </div>
          <span className="mt-1.5 text-[11px] font-extrabold text-white whitespace-nowrap">Shared Suite</span>
          <span className="text-[10px] font-bold text-coral-soft tabular-lining">$35/mo · All 32</span>
        </motion.div>

        {/* 6 Floating Real Brand Logo Cards */}
        {HUB_NODES.map((node) => (
          <motion.div
            key={node.slug}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{
              opacity: 1,
              scale: 1,
              y: [0, node.floatOffset, 0],
            }}
            transition={{
              opacity: { duration: 0.4, delay: node.delay },
              scale: { duration: 0.4, delay: node.delay },
              y: {
                duration: 4.2 + node.delay * 2.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: node.delay,
              },
            }}
            className={`absolute z-10 ${node.position}`}
          >
            <Link
              to={`/tool/${node.slug}`}
              className="group flex items-center gap-2.5 rounded-xl border border-white/15 bg-white/[0.96] px-2.5 py-2 text-navy shadow-[0_14px_28px_-10px_rgba(0,0,0,0.45)] transition-transform duration-200 hover:-translate-y-0.5 hover:border-coral"
            >
              <ToolLogo slug={node.slug} name={node.name} size="sm" />
              <div className="pr-1 leading-tight">
                <p className="text-[11px] font-extrabold text-navy group-hover:text-primary whitespace-nowrap">
                  {node.shortName}
                </p>
                <div className="mt-0.5 flex items-baseline gap-1 tabular-lining">
                  <span className="text-[11px] font-extrabold text-primary">{node.price}</span>
                  <span className="hidden text-[9px] text-slate-400 line-through sm:inline">{node.official}</span>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Animated Retail vs Shared Savings Bar Graph */}
      <div className="relative z-10 space-y-2.5 rounded-2xl border border-white/10 bg-white/[0.06] p-4">
        <div className="flex items-center justify-between text-[11px] font-semibold">
          <span className="text-blue-100/80">Official Individual Retail Stack</span>
          <span className="text-blue-200/70 line-through tabular-lining">$474/mo</span>
        </div>
        <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/10">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: "left" }}
            className="h-full w-full rounded-full bg-gradient-to-r from-slate-400/70 to-slate-300/60"
          />
        </div>

        <div className="flex items-center justify-between pt-1 text-[11px] font-bold">
          <span className="text-white">Power Bundle (32 Tools)</span>
          <span className="text-coral-soft tabular-lining">$35/mo · Save 93%</span>
        </div>
        <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/10">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 0.08 }}
            transition={{ duration: 0.9, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: "left" }}
            className="h-full w-full rounded-full bg-gradient-to-r from-coral to-coral-soft shadow-[0_0_12px_rgba(248,106,80,0.8)]"
          />
        </div>

        <div className="flex items-center justify-between pt-1.5 text-[11px] text-blue-100/80">
          <span>Ahrefs + Semrush + Moz + AI + Design</span>
          <a
            href="#tools"
            className="inline-flex items-center gap-1 font-bold text-white hover:text-coral-soft whitespace-nowrap"
          >
            All tools <ArrowRight className="h-3 w-3" aria-hidden />
          </a>
        </div>
      </div>
    </motion.div>
  );
}
