import React from 'react';
import Link from 'next/link';

interface SlikuPublicLogoProps {
  size?: 'md' | 'sm';
}

/**
 * Logo SLIKU versi header/footer publik berlatar terang sesuai mockup-25.
 */
export function SlikuPublicLogo({ size = 'md' }: SlikuPublicLogoProps) {
  const iconClass = size === 'sm' ? 'w-7 h-7 text-[#0B3844]' : 'w-9 h-9 text-[#0B3844]';
  const textClass =
    size === 'sm'
      ? 'text-xl font-extrabold text-[#0B3844] tracking-tight'
      : 'text-2xl font-extrabold text-[#0B3844] tracking-tight';

  return (
    <Link
      href="/"
      className="inline-flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#147A56] rounded-lg"
    >
      <svg
        className={iconClass}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M23.5 7.5C17.5 6.5 12 10 12 15.2C12 20.4 17.5 21.5 21.5 23.2C25.5 24.9 28 27.2 26.5 31.2C25 35.2 18.5 36.2 13.5 33.5"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M27.5 11.5C22.5 8.5 15.5 10.5 15.5 15.5C15.5 20.5 21 21.5 24.5 23.5C28 25.5 29.5 29.5 26.5 33"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.8"
        />
        <circle
          cx="20"
          cy="20"
          r="16.5"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeDasharray="4 3"
          opacity="0.45"
        />
      </svg>
      <span className={textClass}>SLIKU</span>
    </Link>
  );
}
