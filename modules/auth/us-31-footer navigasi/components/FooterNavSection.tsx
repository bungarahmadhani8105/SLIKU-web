import React from 'react';
import { FOOTER_NAV_CONTENT } from '../data/footerNavContent';

// ---------------------------------------------------------------------------
// Inline SVG Icons (sesuai mockup-31.html & mockup-31.jpeg)
// ---------------------------------------------------------------------------

function IconTwitter() {
  return (
    <svg
      className="w-4 h-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
    </svg>
  );
}

function IconSend() {
  return (
    <svg
      className="w-4 h-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="m22 2-7 20-4-9-9-4Z" />
      <path d="M22 2 11 13" />
    </svg>
  );
}

function IconInstagram() {
  return (
    <svg
      className="w-4 h-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function SlikuFooterLogo() {
  return (
    <a
      href="#beranda"
      className="inline-flex items-center gap-2.5 group rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9AC5AD]"
    >
      <svg
        className="w-9 h-9 shrink-0"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M21 5C12.2 5 5 12.2 5 21C5 29.8 12.2 37 21 37C25.5 37 29.5 35.1 32.4 32"
          stroke="#9AC5AD"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <rect x="11" y="23" width="2.4" height="6" rx="1" fill="#9AC5AD" />
        <rect x="15" y="19" width="2.4" height="10" rx="1" fill="#9AC5AD" />
        <path
          d="M27.5 12.5C24.5 10.5 19.5 11.2 19.5 15.2C19.5 19.2 24.5 19.8 27.5 21.6C30.5 23.4 31.2 27.8 27.2 29.8C23.8 31.5 19.2 30.2 17.5 28.5"
          stroke="#FFFFFF"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      </svg>
      <span className="text-2xl font-extrabold tracking-tight text-white">
        SLIKU
      </span>
    </a>
  );
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

/**
 * Footer dan Navigasi Terstruktur (US-31):
 * Blok hijau tua #1A473C rounded-3xl di atas latar #FAF8EF dengan ornamen daun sudut kiri/kanan atas,
 * 4 kolom navigasi, serta bottom bar hak cipta resmi SLIKU.
 */
export function FooterNavSection() {
  return (
    <div className="bg-[#FAF8EF] text-[#10343E] py-10 sm:py-12 px-4 sm:px-6 lg:px-8 overflow-x-clip">
      <div className="w-full max-w-6xl mx-auto relative pt-10">
        {/* Ornamen Daun Sudut Kiri Atas */}
        <div
          className="absolute top-0 left-0 sm:-left-3 w-36 h-28 pointer-events-none z-0"
          aria-hidden="true"
        >
          <svg viewBox="0 0 160 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M58 95C50 68 45 45 44 22"
              stroke="#9BC0A4"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path d="M44 22C34 10 38 0 46 2C52 10 50 18 44 22Z" fill="#9BC0A4" />
            <path d="M45 38C28 26 24 14 33 12C42 18 45 28 45 38Z" fill="#B6D4BD" />
            <path d="M47 36C64 24 76 16 80 24C72 34 58 37 47 36Z" fill="#9BC0A4" />
            <path d="M49 54C30 42 22 32 30 28C40 34 46 44 49 54Z" fill="#9BC0A4" />
            <path d="M51 52C70 42 84 36 86 44C76 52 62 54 51 52Z" fill="#B6D4BD" />
            <path d="M54 72C34 62 24 52 31 46C42 52 50 62 54 72Z" fill="#B6D4BD" />
            <path d="M56 70C74 62 88 58 90 66C78 72 66 72 56 70Z" fill="#9BC0A4" />
          </svg>
        </div>

        {/* Ornamen Daun Sudut Kanan Atas */}
        <div
          className="absolute top-0 right-0 sm:-right-3 w-36 h-28 pointer-events-none z-0"
          aria-hidden="true"
        >
          <svg viewBox="0 0 160 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M102 95C110 68 115 45 116 22"
              stroke="#9BC0A4"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path d="M116 22C126 10 122 0 114 2C108 10 110 18 116 22Z" fill="#9BC0A4" />
            <path d="M115 38C132 26 136 14 127 12C118 18 115 28 115 38Z" fill="#B6D4BD" />
            <path d="M113 36C96 24 84 16 80 24C88 34 102 37 113 36Z" fill="#9BC0A4" />
            <path d="M111 54C130 42 138 32 130 28C120 34 114 44 111 54Z" fill="#9BC0A4" />
            <path d="M109 52C90 42 76 36 74 44C84 52 98 54 109 52Z" fill="#B6D4BD" />
            <path d="M106 72C126 62 136 52 129 46C118 52 110 62 106 72Z" fill="#B6D4BD" />
            <path d="M104 70C86 62 72 58 70 66C82 72 94 72 104 70Z" fill="#9BC0A4" />
          </svg>
        </div>

        {/* ==================== MAIN DARK GREEN FOOTER CARD ==================== */}
        <footer className="relative z-10 bg-[#1A473C] text-white rounded-3xl px-7 py-9 sm:px-12 sm:py-11 shadow-[0_20px_44px_-12px_rgba(15,46,39,0.28)]">
          {/* TOP 4-COLUMN NAVIGATION & BRAND GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-6 pb-8">
            {/* Kolom 1: Identitas Brand, Tagline & Ikon Media Sosial */}
            <div className="lg:col-span-4 space-y-4">
              <SlikuFooterLogo />

              <h2 className="text-base sm:text-[17px] font-bold text-white leading-snug">
                {FOOTER_NAV_CONTENT.taglineLine1}
                <br />
                {FOOTER_NAV_CONTENT.taglineLine2}
              </h2>

              <p className="text-xs sm:text-[13px] text-[#D6E4DD]/90 leading-relaxed max-w-xs">
                {FOOTER_NAV_CONTENT.description}
              </p>

              <div className="flex items-center gap-3 pt-1 text-[#9AC5AD]">
                <a
                  href="#kontak"
                  aria-label="Twitter SLIKU"
                  className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] sm:min-w-0 sm:min-h-0 sm:p-1 hover:text-[#CBE5D6] transition rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9AC5AD]"
                >
                  <IconTwitter />
                </a>

                <a
                  href="#kontak"
                  aria-label="Telegram SLIKU"
                  className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] sm:min-w-0 sm:min-h-0 sm:p-1 hover:text-[#CBE5D6] transition rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9AC5AD]"
                >
                  <IconSend />
                </a>

                <a
                  href="#kontak"
                  aria-label="Instagram SLIKU"
                  className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] sm:min-w-0 sm:min-h-0 sm:p-1 hover:text-[#CBE5D6] transition rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9AC5AD]"
                >
                  <IconInstagram />
                </a>

                <a
                  href="#kontak"
                  aria-label="LinkedIn SLIKU"
                  className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] sm:min-w-0 sm:min-h-0 sm:p-1 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9AC5AD] rounded-md"
                >
                  <span className="w-4 h-4 rounded-[3px] bg-[#9AC5AD] group-hover:bg-[#CBE5D6] text-[#1A473C] text-[10px] font-extrabold inline-flex items-center justify-center leading-none transition">
                    in
                  </span>
                </a>
              </div>
            </div>

            {/* Kolom 2: Halaman Utama */}
            <nav
              aria-label="Navigasi Footer Halaman Utama"
              className="lg:col-span-2 space-y-3.5"
            >
              <h3 className="text-sm sm:text-[15px] font-bold text-white">
                {FOOTER_NAV_CONTENT.mainLinksTitle}
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-[13px] text-[#D6E4DD]">
                {FOOTER_NAV_CONTENT.mainLinks.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="inline-flex items-center min-h-[44px] sm:min-h-0 hover:text-white transition rounded-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9AC5AD]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Kolom 3: Legal & Informasi */}
            <nav
              aria-label="Navigasi Footer Legal dan Informasi"
              className="lg:col-span-3 space-y-3.5"
            >
              <h3 className="text-sm sm:text-[15px] font-bold text-white">
                {FOOTER_NAV_CONTENT.legalLinksTitle}
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-[13px] text-[#D6E4DD]">
                {FOOTER_NAV_CONTENT.legalLinks.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="inline-flex items-center min-h-[44px] sm:min-h-0 hover:text-white transition rounded-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9AC5AD]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Kolom 4: Hubungi Kami */}
            <div className="lg:col-span-3 space-y-3.5">
              <h3 className="text-sm sm:text-[15px] font-bold text-white">
                {FOOTER_NAV_CONTENT.contactTitle}
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-[13px] text-[#D6E4DD]">
                <li>
                  <a
                    href={`mailto:${FOOTER_NAV_CONTENT.email}`}
                    className="inline-flex items-center min-h-[44px] sm:min-h-0 hover:text-white transition rounded-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9AC5AD]"
                  >
                    Email: {FOOTER_NAV_CONTENT.email}
                  </a>
                </li>
                <li>
                  <span>Waktu Respon: {FOOTER_NAV_CONTENT.responseTime}</span>
                </li>
                <li>
                  <a
                    href="#kontak"
                    className="inline-flex items-center min-h-[44px] sm:min-h-0 hover:text-white transition rounded-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9AC5AD]"
                  >
                    {FOOTER_NAV_CONTENT.chatHelpLabel}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* GARIS PEMBATAS HORIZONTAL */}
          <div className="border-t border-[#315E52]" />

          {/* BOTTOM BAR HAK CIPTA & TAUTAN TRUST */}
          <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] sm:text-xs text-[#D6E4DD]/90 text-center sm:text-left">
            <p>{FOOTER_NAV_CONTENT.copyright}</p>

            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <span>{FOOTER_NAV_CONTENT.trustLabel}</span>
              <span className="text-[#9AC5AD]" aria-hidden="true">
                &bull;
              </span>
              <a
                href="#syarat-ketentuan"
                className="hover:text-white transition rounded-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9AC5AD]"
              >
                Syarat &amp; Ketentuan
              </a>
              <span className="text-[#9AC5AD]" aria-hidden="true">
                &bull;
              </span>
              <a
                href="#kebijakan-privasi"
                className="hover:text-white transition rounded-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9AC5AD]"
              >
                Kebijakan Privasi
              </a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
