interface BrandMarkProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function BrandMark({ size = 'md', className = '' }: BrandMarkProps) {
  const dimensions =
    size === 'sm' ? 'w-9 h-9' : size === 'lg' ? 'w-16 h-16' : 'w-11 h-11';

  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${dimensions} shrink-0 ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="aw-gold-stroke" x1="10" y1="8" x2="70" y2="72" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F3E5AB" />
          <stop offset="48%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#8F6D17" />
        </linearGradient>
      </defs>
      <circle cx="40" cy="40" r="36" stroke="url(#aw-gold-stroke)" strokeWidth="1.5" />
      <circle cx="40" cy="40" r="31.5" stroke="url(#aw-gold-stroke)" strokeWidth="0.7" strokeOpacity="0.55" />
      {/* Minimal crown above monogram */}
      <path
        d="M32 23.5L35 18.5L40 22L45 18.5L48 23.5H32Z"
        stroke="url(#aw-gold-stroke)"
        strokeWidth="1.25"
        strokeLinejoin="round"
        fill="rgba(212,175,55,0.12)"
      />
      <text
        x="40"
        y="49"
        textAnchor="middle"
        fill="url(#aw-gold-stroke)"
        fontFamily="Amiri, Georgia, serif"
        fontWeight="700"
        fontSize="24"
        letterSpacing="1.5"
      >
        AW
      </text>
    </svg>
  );
}
