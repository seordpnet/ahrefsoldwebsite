import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { SITE_CONFIG } from "@/config/site";
import { BrandMark } from "@/components/visuals/BrandMark";

const NAV_LINKS = [
  { label: "Pricing", to: "/#pricing" },
  { label: "Tools", to: "/#tools" },
  { label: "Blog", to: "/blog" },
  { label: "Limits", to: "/limits" },
  { label: "Contact", to: "/contact" },
] as const;

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const lightNav = scrolled || pathname !== "/";

  return (
    <header
      className={cn(
        "fixed top-0 right-0 left-0 z-50 border-b transition-colors duration-150",
        lightNav
          ? "border-border bg-white/95 backdrop-blur-sm"
          : "border-transparent bg-navy/95"
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Zone 1: Brand mark + wordmark (single line) */}
        <Link
          to="/"
          className={cn(
            "inline-flex items-center gap-2.5 text-lg font-extrabold tracking-tight whitespace-nowrap shrink-0",
            lightNav ? "text-[#1A284D]" : "text-white"
          )}
        >
          <BrandMark size={28} />
          <span>{SITE_CONFIG.name}</span>
        </Link>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              className={cn(
                "text-sm font-medium transition-colors whitespace-nowrap shrink-0 hover:underline underline-offset-4",
                lightNav ? "text-slate-700 hover:text-[#1A284D]" : "text-blue-100 hover:text-white"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="hidden items-center md:flex shrink-0">
          <Link
            to="/#pricing"
            className="rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-primary-hover whitespace-nowrap shrink-0"
          >
            View Plans
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          className={cn("inline-flex h-10 w-10 items-center justify-center rounded-lg md:hidden", lightNav ? "text-[#1A284D]" : "text-white")}
          onClick={() => setIsOpen((v) => !v)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-5 shadow-lg md:hidden">
          <nav aria-label="Mobile" className="flex flex-col space-y-1">
            <Link
              to="/"
              onClick={() => setIsOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-semibold text-[#1A284D] hover:bg-slate-50"
            >
              Home
            </Link>
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                onClick={() => setIsOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-3 border-t border-slate-100 mt-2 flex flex-wrap gap-x-4 gap-y-2 px-3 text-xs text-slate-600">
              <Link to="/refund-policy" onClick={() => setIsOpen(false)}>Refund Policy</Link>
              <Link to="/how-it-works" onClick={() => setIsOpen(false)}>How It Works</Link>
              <Link to="/contact" onClick={() => setIsOpen(false)}>Contact</Link>
            </div>
            <Link
              to="/#pricing"
              onClick={() => setIsOpen(false)}
              className="mt-3 block w-full rounded-lg bg-primary px-4 py-3 text-center text-sm font-semibold text-white"
            >
              View Plans
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
