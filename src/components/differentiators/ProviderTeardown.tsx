import { useState } from "react";
import { Check, AlertTriangle, X } from "lucide-react";
import { Reveal } from "@/components/visuals/SectionMotion";

type TeardownCategory = "All" | "Pricing & Limits" | "Trust & Refunds" | "Privacy & Risk";

type TeardownRow = {
  category: Exclude<TeardownCategory, "All">;
  criterion: string;
  ours: { status: "yes" | "warn" | "no"; text: string };
  typical: { status: "yes" | "warn" | "no"; text: string };
  official: { status: "yes" | "warn" | "no"; text: string };
};

const TABS: TeardownCategory[] = ["All", "Pricing & Limits", "Trust & Refunds", "Privacy & Risk"];

const ROWS: TeardownRow[] = [
  {
    category: "Pricing & Limits",
    criterion: "Published daily credit cap",
    ours: { status: "yes", text: "Exact 30 credits/day stated upfront" },
    typical: { status: "no", text: "Vague 'unlimited' promises with hidden lockouts" },
    official: { status: "yes", text: "200/mo Starter or 1,000/mo Lite" },
  },
  {
    category: "Pricing & Limits",
    criterion: "Interactive credit simulator",
    ours: { status: "yes", text: "Test your workload before paying" },
    typical: { status: "no", text: "None — pay first, discover limits later" },
    official: { status: "warn", text: "Docs only, no workload slider" },
  },
  {
    category: "Pricing & Limits",
    criterion: "Single-tool vs. bundle honesty",
    ours: { status: "yes", text: "Bundle builder recommends cheapest option" },
    typical: { status: "no", text: "Pushes highest bundle regardless of need" },
    official: { status: "no", text: "Single vendor seat only ($29–$129/mo+)" },
  },
  {
    category: "Trust & Refunds",
    criterion: "Written refund guarantee",
    ours: { status: "yes", text: "Standalone 24-hour full refund policy" },
    typical: { status: "warn", text: "Store credit only or strict 'no refund' clause" },
    official: { status: "yes", text: "Vendor billing & direct invoice support" },
  },
  {
    category: "Trust & Refunds",
    criterion: "Zero fake popups or timers",
    ours: { status: "yes", text: "No rotating fake orders or countdown scams" },
    typical: { status: "no", text: "Fake 'John bought 2 min ago' popups everywhere" },
    official: { status: "yes", text: "Clean direct SaaS checkout" },
  },
  {
    category: "Trust & Refunds",
    criterion: "24/7 human pre-sale chat",
    ours: { status: "yes", text: "Direct WhatsApp Q&A before checkout" },
    typical: { status: "warn", text: "Slow ticket replies only after payment" },
    official: { status: "yes", text: "Official live chat & email" },
  },
  {
    category: "Privacy & Risk",
    criterion: "Honest 'no private projects' warning",
    ours: { status: "yes", text: "Explicitly advises official plans for client NDAs" },
    typical: { status: "no", text: "Rarely warns about shared-workspace visibility" },
    official: { status: "yes", text: "100% isolated private projects & API/MCP" },
  },
  {
    category: "Privacy & Risk",
    criterion: "Secure payment transparency",
    ours: { status: "yes", text: "USD only · Card, PayPal & Crypto" },
    typical: { status: "warn", text: "Often forces irreversible transfers only" },
    official: { status: "yes", text: "Card, PayPal & corporate billing" },
  },
];

function StatusCell({ status, text }: { status: "yes" | "warn" | "no"; text: string }) {
  return (
    <div className="flex items-start gap-2">
      <span
        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
          status === "yes"
            ? "bg-emerald-50 text-emerald-700"
            : status === "warn"
              ? "bg-amber-50 text-amber-700"
              : "bg-slate-100 text-slate-500"
        }`}
      >
        {status === "yes" ? (
          <Check className="h-3.5 w-3.5" aria-hidden />
        ) : status === "warn" ? (
          <AlertTriangle className="h-3 w-3" aria-hidden />
        ) : (
          <X className="h-3.5 w-3.5" aria-hidden />
        )}
      </span>
      <span className="text-xs leading-relaxed text-slate-700">{text}</span>
    </div>
  );
}

/**
 * Filterable honest teardown answering "Why buy from AhrefsGroupBuy instead of typical group buy sites?"
 */
export function ProviderTeardown() {
  const [activeTab, setActiveTab] = useState<TeardownCategory>("All");
  const filteredRows = activeTab === "All" ? ROWS : ROWS.filter((row) => row.category === activeTab);

  return (
    <section id="why-us-teardown" className="scroll-mt-20 soft-section-tint border-y border-border py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-bold tracking-wide text-primary">Why Buy From Us?</p>
            <h2 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              AhrefsGroupBuy vs. Typical Group Buy Sites vs. Official Plans
            </h2>
            <p className="text-base text-slate-600">
              Most group buy sites copy the same promises. Filter by category below to see exactly where we differ—and
              where official plans still win.
            </p>
          </div>

          <div
            className="ecom-card inline-flex flex-wrap gap-1 rounded-xl p-1"
            role="tablist"
            aria-label="Filter provider comparison criteria"
          >
            {TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={activeTab === tab}
                onClick={() => setActiveTab(tab)}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                  activeTab === tab ? "bg-navy text-white shadow-xs" : "text-slate-600 hover:text-navy"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="ecom-card overflow-x-auto rounded-2xl">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-navy text-white">
              <tr>
                <th className="w-56 px-6 py-4 font-bold">Buyer Check</th>
                <th className="bg-primary/95 px-6 py-4 font-bold">AhrefsGroupBuy</th>
                <th className="px-6 py-4 font-bold">Typical Group Buy Sites</th>
                <th className="px-6 py-4 font-bold">Official Direct Plans</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border bg-white">
              {filteredRows.map((row) => (
                <tr key={row.criterion} className="transition-colors hover:bg-surface/35">
                  <td className="px-6 py-4">
                    <span className="block font-bold text-navy">{row.criterion}</span>
                    <span className="text-[11px] text-slate-500">{row.category}</span>
                  </td>
                  <td className="bg-surface/40 px-6 py-4">
                    <StatusCell {...row.ours} />
                  </td>
                  <td className="px-6 py-4">
                    <StatusCell {...row.typical} />
                  </td>
                  <td className="px-6 py-4">
                    <StatusCell {...row.official} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
