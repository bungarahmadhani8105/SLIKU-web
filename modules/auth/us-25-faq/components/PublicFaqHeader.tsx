'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { SlikuPublicLogo } from './SlikuPublicLogo';

interface PublicFaqHeaderProps {
  kontakHref?: string;
}

interface NavItem {
  label: string;
  href: string;
  isActive?: boolean;
}

/**
 * Header publik untuk halaman FAQ (US-25) tanpa sidebar dashboard.
 */
export function PublicFaqHeader({ kontakHref = '/kontak' }: PublicFaqHeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems: NavItem[] = [
    { label: 'Beranda', href: '/' },
    { label: 'FAQ', href: '/faq', isActive: true },
    { label: 'Kontak', href: kontakHref },
  ];

  return (
    <header className="w-full bg-white border-b border-[#E6EEE8] sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 h-16 flex items-center justify-between gap-4">
        {/* Kiri: Brand Logo & Menu Navigasi */}
        <div className="flex items-center gap-10">
          <SlikuPublicLogo />

          <nav aria-label="Navigasi publik" className="hidden sm:flex items-center gap-8 text-sm">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                aria-current={item.isActive ? 'page' : undefined}
                className={
                  item.isActive
                    ? 'font-extrabold text-[#0B3844] border-b-[2.5px] border-[#0B3844] py-5'
                    : 'font-semibold text-[#4D676D] hover:text-[#0B3844] transition py-5'
                }
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Kanan: Tombol Masuk + Toggle Menu Mobile */}
        <div className="flex items-center gap-2.5">
          <Link
            href="/login"
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-0 bg-white hover:bg-[#F2F8F4] border border-[#0B3844]/55 text-[#0B3844] text-sm font-bold px-5 py-2 rounded-full transition"
          >
            <span>Masuk</span>
            <svg
              className="w-4 h-4 shrink-0"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </Link>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="faq-mobile-nav"
            aria-label={isMobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="sm:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-[#E6EEE8] text-[#0B3844] hover:bg-[#F2F8F4] transition cursor-pointer"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              {isMobileMenuOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="4" y1="7" x2="20" y2="7" />
                  <line x1="4" y1="12" x2="20" y2="12" />
                  <line x1="4" y1="17" x2="20" y2="17" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Drawer Navigasi Mobile */}
      {isMobileMenuOpen && (
        <nav
          id="faq-mobile-nav"
          aria-label="Navigasi publik mobile"
          className="sm:hidden border-t border-[#E6EEE8] bg-white px-6 py-3 flex flex-col gap-1"
        >
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              aria-current={item.isActive ? 'page' : undefined}
              onClick={() => setIsMobileMenuOpen(false)}
              className={
                item.isActive
                  ? 'min-h-[44px] flex items-center px-3 rounded-xl bg-[#EDF7F1] text-sm font-extrabold text-[#0B3844]'
                  : 'min-h-[44px] flex items-center px-3 rounded-xl text-sm font-semibold text-[#4D676D] hover:bg-[#F2F8F4] hover:text-[#0B3844] transition'
              }
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
