export function BrandMark({ className = "size-9 sm:size-10" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="10" fill="url(#tt-brand-grad)" />
      <rect x="0.75" y="0.75" width="38.5" height="38.5" rx="9.25" stroke="#FFFFFF" strokeOpacity="0.16" strokeWidth="1.5" />
      <rect x="11" y="7.5" width="5.5" height="2.8" rx="1" fill="#FDE68A" />
      <rect x="23.5" y="7.5" width="5.5" height="2.8" rx="1" fill="#FDE68A" />
      <path
        d="M8.5 13.5H19V17H15.5V29.5H12V17H8.5V13.5ZM21 13.5H31.5V17H28V29.5H24.5V17H21V13.5Z"
        fill="#FFFFFF"
      />
      <rect x="12" y="31.5" width="16" height="1.75" rx="0.875" fill="#FCA5A5" fillOpacity="0.7" />
      <defs>
        <linearGradient id="tt-brand-grad" x1="4" y1="2" x2="36" y2="38" gradientUnits="userSpaceOnUse">
          <stop stopColor="#B91C1C" />
          <stop offset="1" stopColor="#88131D" />
        </linearGradient>
      </defs>
    </svg>
  );
}
