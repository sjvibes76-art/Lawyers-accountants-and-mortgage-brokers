import { SITE_CONFIG, type BusinessType } from '../data/firmData';

// ============================================================================
// REUSABLE FIRM LOGO COMPONENT
// To swap this SVG mark with your own logo file (e.g. /logo.svg or /logo.png):
// Replace the <svg> inside FirmLogoMark with:
//   <img src="/your-logo-file.svg" alt={SITE_CONFIG.firmName} className="h-9 w-auto" />
// ============================================================================

interface FirmLogoProps {
  variant?: 'dark' | 'light';
  businessType?: BusinessType;
  showWordmark?: boolean;
  className?: string;
}

export function FirmLogoMark({
  variant = 'dark',
  businessType = SITE_CONFIG.businessType,
  className = 'h-9 w-9',
}: {
  variant?: 'dark' | 'light';
  businessType?: BusinessType;
  className?: string;
}) {
  const primaryStroke = variant === 'light' ? '#FFFFFF' : '#1C1F26';
  const shieldFill = variant === 'light' ? 'rgba(255,255,255,0.08)' : '#1C1F26';
  const accentStroke = '#2F5BEA';

  if (businessType === 'law') {
    // Balanced scales inside a refined shield
    return (
      <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
        <path
          d="M18 3L5 8.5V17.5C5 25.6 10.6 32.1 18 34C25.4 32.1 31 25.6 31 17.5V8.5L18 3Z"
          fill={variant === 'light' ? 'none' : '#F8F9FB'}
          stroke={primaryStroke}
          strokeWidth="1.75"
        />
        <path d="M18 10V25M12 14H24M14 25H22" stroke={primaryStroke} strokeWidth="1.6" strokeLinecap="round" />
        <path d="M12 14L9.5 19.5H14.5L12 14Z" stroke={accentStroke} strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M24 14L21.5 19.5H26.5L24 14Z" stroke={accentStroke} strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    );
  }

  if (businessType === 'accounting') {
    // Bar chart / ledger lines inside a crisp circle
    return (
      <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
        <circle cx="18" cy="18" r="15" stroke={primaryStroke} strokeWidth="1.75" />
        <path d="M11 24H25" stroke={primaryStroke} strokeWidth="1.6" strokeLinecap="round" />
        <rect x="12" y="18" width="2.8" height="6" rx="0.8" fill={primaryStroke} />
        <rect x="16.6" y="14" width="2.8" height="10" rx="0.8" fill={accentStroke} />
        <rect x="21.2" y="11" width="2.8" height="13" rx="0.8" fill={primaryStroke} />
      </svg>
    );
  }

  if (businessType === 'mortgage') {
    // House outline with integrated checkmark
    return (
      <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
        <path
          d="M6 17L18 7L30 17V29C30 29.8 29.3 30.5 28.5 30.5H7.5C6.7 30.5 6 29.8 6 29V17Z"
          stroke={primaryStroke}
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <path
          d="M13.5 21L16.8 24.3L23.2 17.5"
          stroke={accentStroke}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  // Combined firm: clean monogram of firm initials inside a shield shape
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <path
        d="M18 3L5 8.5V17.5C5 25.6 10.6 32.1 18 34C25.4 32.1 31 25.6 31 17.5V8.5L18 3Z"
        fill={shieldFill}
        stroke={variant === 'light' ? '#FFFFFF' : '#1C1F26'}
        strokeWidth="1.5"
      />
      <path
        d="M18 6.2L8 10.4V17.3C8 23.7 12.3 28.9 18 30.6C23.7 28.9 28 23.7 28 17.3V10.4L18 6.2Z"
        stroke={accentStroke}
        strokeWidth="1.25"
      />
      <text
        x="18"
        y="21.5"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="Source Serif 4, Georgia, serif"
        fontSize="11"
        fontWeight="700"
        letterSpacing="0.5"
      >
        {SITE_CONFIG.shortInitials}
      </text>
    </svg>
  );
}

export function FirmLogo({
  variant = 'dark',
  businessType = SITE_CONFIG.businessType,
  showWordmark = true,
  className = '',
}: FirmLogoProps) {
  const textColor = variant === 'light' ? 'text-white' : 'text-[#1C1F26]';

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <FirmLogoMark variant={variant} businessType={businessType} className="h-8 w-8 shrink-0" />
      {showWordmark && (
        <span className={`font-serif text-[19px] font-semibold tracking-tight ${textColor}`}>
          {SITE_CONFIG.firmName}
        </span>
      )}
    </span>
  );
}

export function EqualHousingLogo({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 36"
      fill="none"
      className={className}
      role="img"
      aria-label="Equal Housing Lender"
    >
      <path d="M20 3L4 14H8V32H32V14H36L20 3Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <rect x="13" y="16" width="14" height="3" fill="currentColor" />
      <rect x="13" y="22" width="14" height="3" fill="currentColor" />
    </svg>
  );
}
