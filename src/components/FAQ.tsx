"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus, Minus } from "lucide-react";

export const FAQ_ITEMS = [
  {
    question: "How does shared Ahrefs access differ from official Ahrefs Starter ($29/mo) or Lite ($129/mo)?",
    answer:
      "Official Ahrefs plans give you a private account, your own verified and unverified projects, Rank Tracker history, and—on Lite ($129/mo) or above—API and AI MCP connectors. AhrefsGroupBuy provides shared dashboard access designed for lower-cost daily keyword, backlink, and competitor lookups without private project ownership or guaranteed SLAs.",
  },
  {
    question: "What is the exact daily credit limit on Standard and Power plans?",
    answer:
      "Standard ($22/mo) and Power ($35/mo) plans include 30 Ahrefs credits per day, resetting every 24 hours. The $5/mo Ahrefs Extension plan provides browser-based Chrome toolbar SERP metrics only and does not include dashboard credits.",
  },
  {
    question: "Are private client projects or Rank Tracker campaigns isolated?",
    answer:
      "No. Because dashboard access is shared across members, you should not store confidential client domains or private Rank Tracker projects inside a shared account. Use Google Search Console for owned-site tracking or an official Ahrefs subscription if strict workspace privacy is required.",
  },
  {
    question: "What happens if an account hits a limit or resets during the day?",
    answer:
      "We actively monitor shared sessions and rotate backup accounts when interruptions happen. Rare resets can still occur during peak usage, so mission-critical agency work with strict deadlines is better served by an official Ahrefs subscription.",
  },
  {
    question: "What is your refund policy?",
    answer:
      "We offer a 24-hour full refund guarantee. If shared access does not fit your workflow within 24 hours of your initial purchase, message our WhatsApp support team with your order email and we will process a full refund.",
  },
  {
    question: "Which payment methods do you accept?",
    answer:
      "We accept major Credit and Debit Cards (Visa, Mastercard, Amex), PayPal, and Cryptocurrency through our checkout portal. Plans renew on the billing cycle you choose (monthly or annual) and can be canceled before the next cycle.",
  },
  {
    question: "Can I share my login with my team or use automated scraping scripts?",
    answer:
      "No. Each subscription covers one individual user on one active browser session. Automated scraping, bots, or multi-user credential sharing trigger account suspension to keep access stable for other members.",
  },
  {
    question: "Do I need to install desktop software to use the tools?",
    answer:
      "No desktop software is required. You access tools inside our web dashboard. Only the Ahrefs SEO Toolbar uses a lightweight Chrome browser extension.",
  },
  {
    question: "How quickly is my access activated after checkout?",
    answer:
      "Standard orders activate shortly after payment confirmation inside the checkout portal. If you run into any activation delay or login question, our support team is reachable 24/7 on WhatsApp.",
  },
  {
    question: "Who should skip group buy and pay for official Ahrefs instead?",
    answer:
      "Skip shared access if you manage client NDAs, require Ahrefs API or ChatGPT/Claude MCP integrations, need 6 months to 5 years of guaranteed private historical tracking, or run heavy agency reporting exceeding 30 lookups per day.",
  },
] as const;

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-16 md:py-20 soft-section-tint">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 space-y-3 text-center">
          <h2 className="mx-auto max-w-2xl text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
            Ahrefs Group Buy — Frequently Asked Questions
          </h2>
          <p className="text-base text-slate-600">
            Straight answers on credits, privacy limits, refunds, payments, and when to choose official Ahrefs instead.
          </p>
        </div>

        <div className="ecom-card overflow-hidden divide-y divide-border rounded-2xl">
          {FAQ_ITEMS.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={faq.question}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-surface/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
                >
                  <span className="text-sm font-bold text-navy sm:text-[15px]">{faq.question}</span>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-navy">
                    {isOpen ? <Minus className="h-4 w-4 text-primary" /> : <Plus className="h-4 w-4" />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-5 text-sm leading-relaxed text-slate-600">{faq.answer}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
