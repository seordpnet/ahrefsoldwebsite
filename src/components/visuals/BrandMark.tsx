type BrandMarkProps = {
  className?: string;
  size?: number;
};

/**
 * Crisp geometric SVG brand emblem for AhrefsGroupBuy — ascending SEO bars inside a rounded navy/coral shield.
 */
export function BrandMark({ className, size = 28 }: BrandMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id="agb-mark-grad" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F86A50" />
          <stop offset="100%" stopColor="#D9482F" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="9" fill="url(#agb-mark-grad)" />
      <rect x="7" y="18" width="4.2" height="7.5" rx="1.6" fill="#FFFFFF" fillOpacity="0.82" />
      <rect x="13.9" y="13" width="4.2" height="12.5" rx="1.6" fill="#FFFFFF" fillOpacity="0.92" />
      <rect x="20.8" y="8" width="4.2" height="17.5" rx="1.6" fill="#FFFFFF" />
      <path
        d="M8.5 14L15.8 9.2L22.5 5.5"
        stroke="#FFE5DE"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
