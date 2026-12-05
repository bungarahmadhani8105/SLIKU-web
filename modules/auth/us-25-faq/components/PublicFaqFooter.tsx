import React from 'react';
import Link from 'next/link';
import { SlikuPublicLogo } from './SlikuPublicLogo';

interface PublicFaqFooterProps {
  kontakHref?: string;
}

/**
 * Footer publik untuk halaman FAQ (US-25) sesuai wireframe.md.
 */
export function PublicFaqFooter({ kontakHref = '/kontak' }: PublicFaqFooterProps) {
  const footerLinks = [
    { label: 'FAQ', href: '/faq' },
    { label: 'Tentang Kami', href: '/tentang-kami' },
    { label: 'Kontak', href: kontakHref },
  ];

  return (
    <footer className="w-full bg-white/95 border-t border-[#E6EEE8] text-[#10343E] relative z-20">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">
          <SlikuPublicLogo size="sm" />
          <span className="hidden sm:inline text-[#0B3844]/20">|</span>
          <p className="text-xs text-[#4D676D] font-medium">
            © 2026 SLIKU. Seluruh hak dilindungi.
          </p>
        </div>

        <nav
          aria-label="Navigasi footer publik"
          className="flex flex-wrap items-center justify-center gap-5 sm:gap-6 text-sm"
        >
          {footerLinks.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="min-h-[44px] sm:min-h-0 inline-flex items-center font-semibold text-[#4D676D] hover:text-[#0B3844] transition"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
