'use client';

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";

interface LandingNavItem {
  label: string;
  href: string;
  isRoute?: boolean;
}

const LANDING_NAV_ITEMS: readonly LandingNavItem[] = [
  { label: "Beranda", href: "#beranda" },
  { label: "Fitur Utama", href: "#fitur" },
  { label: "Cara Kerja", href: "#cara-kerja" },
  { label: "Manfaat UMKM", href: "#manfaat" },
  { label: "Tentang Kami", href: "/tentang-kami", isRoute: true },
  { label: "FAQ", href: "#faq" },
];

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-[#0D3243]/90 border-b border-white/10 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* BRAND LOGO */}
        <Link
          href="/"
          className="flex items-center gap-3 focus:outline-none focus:ring-2 focus:ring-[#B4BD62] rounded-lg p-1 -m-1 group"
        >
          <div className="relative w-10 h-10 rounded-xl bg-white/10 p-1 flex items-center justify-center transition-transform group-hover:scale-105">
            <Image
              src="/images/logo.png"
              alt="SLIKU Logo"
              width={36}
              height={36}
              className="object-contain"
              priority
            />
          </div>
          <div className="flex flex-col">
            <span className="font-black text-2xl tracking-wider text-white">
              SLIKU
            </span>
            <span className="text-[10px] text-zinc-300 font-medium tracking-wide -mt-1 hidden sm:block">
              Sistem Informasi Kesehatan Usaha
            </span>
          </div>
        </Link>

        {/* NAVIGATION LINKS (DESKTOP) */}
        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-7 lg:gap-8 text-sm font-semibold text-zinc-200"
        >
          {LANDING_NAV_ITEMS.map((item) =>
            item.isRoute ? (
              <Link
                key={item.label}
                href={item.href}
                className="hover:text-[#B4BD62] transition-colors whitespace-nowrap"
              >
                {item.label}
              </Link>
            ) : (
              <a
                key={item.label}
                href={item.href}
                className="hover:text-[#B4BD62] transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            )
          )}
        </nav>

        {/* ACTIONS & MOBILE TOGGLE */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <Link
            href="/login"
            className="inline-flex items-center justify-center min-h-[44px] px-5 py-2 rounded-full text-sm font-bold border border-white/40 text-white hover:bg-white/10 active:scale-95 transition-all"
          >
            Masuk
          </Link>
          <Link
            href="/register"
            className="hidden sm:inline-flex items-center justify-center min-h-[44px] px-5 py-2 rounded-full text-sm font-bold bg-[#B4BD62] text-[#0D3243] hover:bg-[#a3ab52] active:scale-95 transition-all shadow-md"
          >
            Mulai Sekarang
          </Link>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="landing-mobile-nav"
            aria-label={
              isMobileMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"
            }
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-white/25 text-white hover:bg-white/10 transition cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#B4BD62]"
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

      {/* NAVIGATION LINKS (MOBILE) */}
      {isMobileMenuOpen && (
        <nav
          id="landing-mobile-nav"
          aria-label="Navigasi mobile"
          className="md:hidden border-t border-white/10 bg-[#0D3243]/95 px-4 sm:px-6 py-3 flex flex-col gap-1"
        >
          {LANDING_NAV_ITEMS.map((item) => {
            const linkClass =
              "min-h-[44px] flex items-center px-3 rounded-xl text-sm font-semibold text-zinc-200 hover:bg-white/10 hover:text-[#B4BD62] transition";

            return item.isRoute ? (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={linkClass}
              >
                {item.label}
              </Link>
            ) : (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={linkClass}
              >
                {item.label}
              </a>
            );
          })}

          <Link
            href="/register"
            onClick={() => setIsMobileMenuOpen(false)}
            className="sm:hidden mt-2 min-h-[44px] inline-flex items-center justify-center px-5 py-2 rounded-full text-sm font-bold bg-[#B4BD62] text-[#0D3243] hover:bg-[#a3ab52] transition-all shadow-md"
          >
            Mulai Sekarang
          </Link>
        </nav>
      )}
    </header>
  );
}
