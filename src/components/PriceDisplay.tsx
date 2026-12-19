import { cn } from "@/lib/utils";

type PriceDisplayProps = {
  amount: number;
  currency?: "usd";
  suffix?: string;
  size?: "sm" | "md" | "lg" | "xl";
  tone?: "navy" | "primary" | "white";
  decimals?: boolean;
  className?: string;
};

const SIZE_CLASSES: Record<NonNullable<PriceDisplayProps["size"]>, { num: string; sym: string; suffix: string }> = {
  sm: {
    num: "text-xl font-extrabold tracking-[-0.03em]",
    sym: "text-[0.58em] font-bold mr-0.5 align-super",
    suffix: "text-xs font-semibold ml-0.5",
  },
  md: {
    num: "text-3xl font-extrabold tracking-[-0.035em]",
    sym: "text-[0.52em] font-bold mr-0.5 align-super",
    suffix: "text-sm font-semibold ml-1",
  },
  lg: {
    num: "text-[2.65rem] leading-none font-extrabold tracking-[-0.04em]",
    sym: "text-[0.46em] font-bold mr-0.5 -top-[0.42em] relative",
    suffix: "text-sm font-semibold ml-1.5",
  },
  xl: {
    num: "text-5xl leading-none font-extrabold tracking-[-0.045em]",
    sym: "text-[0.42em] font-bold mr-1 -top-[0.48em] relative",
    suffix: "text-base font-semibold ml-1.5",
  },
};

/**
 * Retail-grade USD price display using bold Plus Jakarta Sans lining tabular numerals
 * with a smaller superscript dollar sign.
 */
export function PriceDisplay({
  amount,
  suffix,
  size = "lg",
  tone = "navy",
  decimals = false,
  className,
}: PriceDisplayProps) {
  const styles = SIZE_CLASSES[size];
  const formatted = decimals
    ? amount.toFixed(2)
    : Number.isInteger(amount)
      ? String(amount)
      : amount.toFixed(2);

  const toneClass =
    tone === "white" ? "text-white" : tone === "primary" ? "text-primary" : "text-navy";
  const symTone =
    tone === "white" ? "text-coral-soft" : tone === "primary" ? "text-primary/85" : "text-navy/75";
  const suffixTone =
    tone === "white" ? "text-blue-200/85" : "text-slate-500";

  return (
    <span className={cn("inline-flex items-baseline whitespace-nowrap tabular-lining font-sans", toneClass, className)}>
      <span className={cn(styles.sym, symTone)}>$</span>
      <span className={styles.num}>{formatted}</span>
      {suffix && <span className={cn(styles.suffix, suffixTone)}>{suffix}</span>}
    </span>
  );
}
