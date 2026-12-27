import React from 'react';

export const MughalArchDivider: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
    <div className="h-px flex-1 max-w-32 bg-gradient-to-r from-transparent to-[#C5A059]/60" />
    <svg
      width="36"
      height="22"
      viewBox="0 0 36 22"
      fill="none"
      className="text-[#B68D3E] shrink-0"
    >
      <path
        d="M18 2C14.5 6.5 10 9 3 11C10 13 14.5 15.5 18 20C21.5 15.5 26 13 33 11C26 9 21.5 6.5 18 2Z"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <circle cx="18" cy="11" r="2.2" fill="currentColor" />
    </svg>
    <div className="h-px flex-1 max-w-32 bg-gradient-to-l from-transparent to-[#C5A059]/60" />
  </div>
);

export const PalaceArchFrame: React.FC<{
  children: React.ReactNode;
  borderColorClass?: string;
  bgClass?: string;
}> = ({
  children,
  borderColorClass = 'border-[#C5A059]/45',
  bgClass = 'bg-white',
}) => (
  <div className={`relative border ${borderColorClass} ${bgClass} p-6 sm:p-10`}>
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="absolute top-2.5 left-2.5 text-[#C5A059]/70 pointer-events-none"
    >
      <path d="M2 16V4C2 2.9 2.9 2 4 2H16" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="6" cy="6" r="1.2" fill="currentColor" />
    </svg>
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="absolute top-2.5 right-2.5 text-[#C5A059]/70 pointer-events-none rotate-90"
    >
      <path d="M2 16V4C2 2.9 2.9 2 4 2H16" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="6" cy="6" r="1.2" fill="currentColor" />
    </svg>
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="absolute bottom-2.5 left-2.5 text-[#C5A059]/70 pointer-events-none -rotate-90"
    >
      <path d="M2 16V4C2 2.9 2.9 2 4 2H16" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="6" cy="6" r="1.2" fill="currentColor" />
    </svg>
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="absolute bottom-2.5 right-2.5 text-[#C5A059]/70 pointer-events-none rotate-180"
    >
      <path d="M2 16V4C2 2.9 2.9 2 4 2H16" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="6" cy="6" r="1.2" fill="currentColor" />
    </svg>
    {children}
  </div>
);
