import { motion } from "motion/react";
import { springSoft } from "@/lib/motion";
import { Star, ShieldCheck } from "lucide-react";

export const REVIEW_ITEMS = [
  {
    name: "Mark Thompson",
    role: "Freelance SEO",
    content:
      "This has been a smart budget choice for our team. We get the tools we need without paying for an expensive full subscription.",
    date: "2 days ago",
    avatar: "/avatars/a5.svg",
  },
  {
    name: "Sarah Chen",
    role: "Freelance SEO",
    content:
      "I tried a few other providers before this and this one has been much more consistent in daily use.",
    date: "1 week ago",
    avatar: "/avatars/a2.svg",
  },
  {
    name: "Rahul Kapoor",
    role: "Freelance SEO",
    content:
      "The value for money is excellent. It gives access to premium SEO workflows at a price that makes sense for freelancers.",
    date: "3 weeks ago",
    avatar: "/avatars/a3.svg",
  },
  {
    name: "Elena Rodriguez",
    role: "Freelance SEO",
    content:
      "Setup was simple and the whole experience felt easy from the start. I was able to begin using it without any hassle.",
    date: "1 month ago",
    avatar: "/avatars/a4.svg",
  },
  {
    name: "Priya Nair",
    role: "Freelance SEO",
    content:
      "Keyword research and backlink checks have been smooth so far. It covers the tasks I need on a regular basis.",
    date: "5 days ago",
    avatar: "/avatars/a1.svg",
  },
  {
    name: "Ahmed Hassan",
    role: "Freelance SEO",
    content:
      "Support was responsive when I had a question. That made the overall experience much better.",
    date: "2 weeks ago",
    avatar: "/avatars/a2.svg",
  },
  {
    name: "Maria Garcia",
    role: "Freelance SEO",
    content:
      "For small businesses and solo users this feels like a practical option when budget matters.",
    date: "4 weeks ago",
    avatar: "/avatars/a3.svg",
  },
  {
    name: "Daniel Kim",
    role: "Freelance SEO",
    content:
      "Overall it has saved me both time and money. That is the main reason I keep using it.",
    date: "6 days ago",
    avatar: "/avatars/a4.svg",
  },
];

export function Reviews() {
  return (
    <section className="relative overflow-hidden border-y border-border bg-surface py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* One-line header row */}
        <div className="mb-8 flex flex-col gap-4 border-b border-border pb-8 sm:mb-10 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-x-6 sm:gap-y-2 md:pb-10">
          <h2 className="text-2xl font-black uppercase leading-tight tracking-tight text-text sm:text-3xl md:text-4xl lg:text-5xl">
            What users say <span className="text-primary">about our access</span>
          </h2>
          <div className="flex flex-wrap items-center gap-3 sm:justify-end">
            <p className="text-xs font-medium text-muted sm:text-sm">12,000+ SEO professionals</p>
            <span className="hidden h-4 w-px bg-border sm:block" aria-hidden />
            <div className="flex items-center gap-2 rounded-md border border-border bg-background px-3 py-1.5">
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="h-3 w-3 fill-primary text-primary" />
                ))}
              </div>
              <span className="text-[10px] font-black uppercase tracking-widest text-muted">1,428 reviews</span>
            </div>
          </div>
        </div>

        {/* Compact cards — one row on xl */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {REVIEW_ITEMS.map((review, i) => (
            <motion.article
              key={review.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true }}
              whileHover={{ y: -4, transition: springSoft }}
              className="flex flex-col rounded-lg border border-border bg-background p-4 shadow-sm transition-colors hover:border-primary/25"
            >
              <div className="mb-3 flex items-center gap-3">
                <div className="h-10 w-10 shrink-0 overflow-hidden rounded-md border border-border bg-background">
                  <img
                    src={review.avatar}
                    alt={`${review.name}, ${review.role} customer review profile photo`}
                    className="h-full w-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="truncate text-xs font-black uppercase tracking-tight text-text">{review.name}</h3>
                  <p className="text-[9px] font-bold uppercase tracking-widest text-muted">{review.role}</p>
                </div>
              </div>

              <div className="mb-2 flex gap-0.5">
                {[1, 2, 3, 4, 5].map((j) => (
                  <Star key={j} className="h-2.5 w-2.5 fill-primary text-primary" />
                ))}
              </div>

              <p className="mb-4 line-clamp-3 flex-1 text-xs font-medium leading-relaxed text-muted">
                &ldquo;{review.content}&rdquo;
              </p>

              <div className="mt-auto flex items-center justify-between gap-2 border-t border-border pt-3 text-[9px] font-black uppercase tracking-widest text-muted">
                <span className="flex items-center gap-1 text-[8px] sm:text-[9px]">
                  <ShieldCheck className="h-3 w-3 shrink-0 text-primary" aria-hidden />
                  Verified
                </span>
                <span className="shrink-0">{review.date}</span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
