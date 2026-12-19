import { useState } from "react";
import { cn } from "@/lib/utils";

type ToolLogoProps = {
  slug: string;
  name: string;
  size?: "xs" | "sm" | "md" | "lg";
  className?: string;
};

const SIZE_MAP: Record<NonNullable<ToolLogoProps["size"]>, { box: string; img: string; text: string }> = {
  xs: { box: "h-7 w-7 rounded-lg p-1", img: "h-full w-full", text: "text-[10px]" },
  sm: { box: "h-9 w-9 rounded-xl p-1.5", img: "h-full w-full", text: "text-xs" },
  md: { box: "h-11 w-11 rounded-xl p-2", img: "h-full w-full", text: "text-xs" },
  lg: { box: "h-16 w-16 rounded-2xl p-3", img: "h-full w-full", text: "text-lg" },
};

function toolMonogram(name: string) {
  const words = name.split(/[\s.]+/).filter(Boolean);
  if (words.length >= 2) return (words[0][0] + words[1][0]).toUpperCase();
  return name.slice(0, 2).toUpperCase();
}

/**
 * Renders the locally bundled real brand logo from /public/logos/<slug>.png
 * with an automatic monogram fallback if an image ever fails to load.
 */
export function ToolLogo({ slug, name, size = "md", className }: ToolLogoProps) {
  const [failed, setFailed] = useState(false);
  const s = SIZE_MAP[size];

  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center overflow-hidden border border-border/80 bg-white shadow-xs",
        s.box,
        className
      )}
    >
      {!failed ? (
        <img
          src={`/logos/${slug}.png`}
          alt={`${name} logo`}
          loading={size === "lg" ? "eager" : "lazy"}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={cn("object-contain", s.img)}
        />
      ) : (
        <span className={cn("font-mono font-bold text-navy", s.text)} aria-hidden="true">
          {toolMonogram(name)}
        </span>
      )}
    </span>
  );
}
