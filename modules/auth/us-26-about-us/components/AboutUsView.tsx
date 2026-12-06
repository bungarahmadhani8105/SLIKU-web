import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ABOUT_US_CONTENT } from '../data/aboutUsContent';
import { TeamAvatar } from './TeamAvatar';

export interface AboutUsViewProps {
  /** Target tautan CTA Hubungi kami (default: '#kontak' saat di Landing Page). */
  kontakHref?: string;
  /** Level heading untuk Hero Tentang Kami ('h2' di Landing Page, 'h1' jika standalone). */
  headingAs?: 'h1' | 'h2';
}

// ---------------------------------------------------------------------------
// Inline SVG Icons (sesuai mockup-26.html & mockup-26.png)
// ---------------------------------------------------------------------------

function IconUsers({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

function IconBookOpen() {
  return (
    <svg
      className="w-4 h-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
    </svg>
  );
}

function IconEye() {
  return (
    <svg
      className="w-4 h-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function IconTarget({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="2" />
    </svg>
  );
}

function IconHeadphones() {
  return (
    <svg
      className="w-5 h-5 text-[#0B3844] shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3" />
    </svg>
  );
}

function IconArrowRight() {
  return (
    <svg
      className="w-4 h-4 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

/**
 * Section Tentang Kami (US-26) tanpa header navbar atas untuk disematkan di Landing Page.
 * Memuat Hero dengan maskot Ciku, kartu Cerita Kami, Visi, Misi, Tim Kami, dan CTA Kontak.
 */
export function AboutUsView({
  kontakHref = '#kontak',
  headingAs = 'h2',
}: AboutUsViewProps) {
  const HeadingTag = headingAs;

  return (
    <section
      id="tentang-kami"
      aria-labelledby="about-hero-title"
      className="relative scroll-mt-20 bg-[#FAF8EF] text-[#10343E] overflow-hidden"
    >
      {/* ==================== HERO SECTION ==================== */}
      <div className="relative bg-[#E6EFE4] pt-8 pb-14 px-6 sm:px-10 overflow-hidden">
        {/* Latar lengkung tengah-kanan */}
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/4 w-[480px] h-[210px] rounded-t-full bg-[#D8E7D5]/60 pointer-events-none"
          aria-hidden="true"
        />

        {/* Ornamen daun botanikal kiri hero */}
        <div
          className="absolute bottom-0 left-0 w-36 h-32 pointer-events-none opacity-75"
          aria-hidden="true"
        >
          <svg viewBox="0 0 150 130" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M-10 130C-4 78 24 62 48 130H-10Z" fill="#B5CEB4" />
            <path d="M22 130C36 74 68 78 80 130H22Z" fill="#C7DEC5" />
            <path
              d="M-15 112C8 85 32 90 44 122C20 128 0 124 -15 112Z"
              fill="#A6C4A6"
            />
          </svg>
        </div>

        {/* Ornamen daun botanikal kanan hero */}
        <div
          className="absolute bottom-0 right-0 w-40 h-32 pointer-events-none opacity-75"
          aria-hidden="true"
        >
          <svg viewBox="0 0 160 130" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M80 130C94 78 126 74 140 130H80Z" fill="#C7DEC5" />
            <path d="M112 130C136 62 164 78 170 130H112Z" fill="#B5CEB4" />
            <path
              d="M116 122C128 90 152 85 175 112C160 124 140 128 116 122Z"
              fill="#A6C4A6"
            />
          </svg>
        </div>

        <div className="max-w-6xl mx-auto relative flex items-center justify-between gap-4 sm:gap-6">
          {/* Kiri: Ikon grup lingkaran + Judul + Subjudul */}
          <div className="flex items-center gap-4 sm:gap-5 z-10 max-w-2xl">
            <div className="w-14 h-14 sm:w-[70px] sm:h-[70px] rounded-full bg-[#F5F4EA] border border-[#E2E6DA] flex items-center justify-center text-[#0B3844] shrink-0 shadow-xs">
              <IconUsers className="w-7 h-7 sm:w-8 sm:h-8" />
            </div>

            <div>
              <HeadingTag
                id="about-hero-title"
                className="text-2xl sm:text-[36px] font-extrabold text-[#0B3844] tracking-tight leading-tight"
              >
                {ABOUT_US_CONTENT.heroTitle}
              </HeadingTag>
              <p className="text-xs sm:text-[15px] text-[#4A6369] mt-1.5 font-medium leading-relaxed">
                {ABOUT_US_CONTENT.heroSubtitle}
              </p>
            </div>
          </div>

          {/* Kanan: Maskot Ciku SLIKU */}
          <div className="flex items-end justify-end relative z-10 sm:pr-4 md:pr-8 shrink-0">
            <div className="w-20 h-20 sm:w-28 sm:h-28 md:w-36 md:h-36 rounded-3xl overflow-hidden border-2 border-white/85 bg-[#0D3243] shadow-[0_10px_26px_-8px_rgba(11,56,68,0.22)]">
              <Image
                src="/images/ciku-hero.png"
                alt=""
                width={144}
                height={144}
                className="w-full h-full object-cover select-none pointer-events-none"
              />
            </div>
          </div>
        </div>
      </div>

      {/* ==================== MAIN CONTENT CONTAINER ==================== */}
      <div className="px-6 sm:px-10 -mt-6 pb-12 relative z-20">
        <div className="max-w-6xl mx-auto space-y-6">
          {/* Kartu Putih-Krem Utama */}
          <div className="bg-[#FCFBF5] rounded-[28px] p-6 sm:p-8 shadow-[0_8px_28px_-6px_rgba(11,56,68,0.06)] border border-[#E2E5DA] space-y-8">
            {/* BARIS ATAS: Cerita Kami (Kiri) & Visi + Misi (Kanan) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* KOLOM KIRI: Cerita Kami */}
              <div className="lg:col-span-6 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#147053] text-white flex items-center justify-center shrink-0">
                    <IconBookOpen />
                  </div>
                  <h3 className="text-lg sm:text-xl font-extrabold text-[#0B3844] tracking-tight">
                    Cerita Kami
                  </h3>
                </div>

                <div className="space-y-4 text-sm sm:text-[14px] text-[#10343E]/90 leading-relaxed font-normal">
                  {ABOUT_US_CONTENT.stories.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              </div>

              {/* KOLOM KANAN: Visi & Misi */}
              <div className="lg:col-span-6 space-y-6">
                {/* Bagian Visi */}
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-[#147053] text-white flex items-center justify-center shrink-0">
                      <IconEye />
                    </div>
                    <h3 className="text-lg sm:text-xl font-extrabold text-[#0B3844] tracking-tight">
                      Visi
                    </h3>
                  </div>

                  <div className="rounded-2xl bg-[#EAEFE2] border border-[#D8E1CE] p-4 flex items-center gap-3.5 sm:gap-4">
                    <div className="w-10 h-10 rounded-full bg-white border border-[#DCE4D3] text-[#147053] flex items-center justify-center shrink-0 shadow-2xs">
                      <IconTarget className="w-5 h-5" />
                    </div>
                    <span
                      className="h-9 w-px bg-[#C7D4BD] hidden sm:inline-block shrink-0"
                      aria-hidden="true"
                    />
                    <p className="text-xs sm:text-sm font-bold text-[#0B3844] leading-snug">
                      {ABOUT_US_CONTENT.vision}
                    </p>
                  </div>
                </div>

                {/* Bagian Misi */}
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-[#147053] text-white flex items-center justify-center shrink-0">
                      <IconTarget />
                    </div>
                    <h3 className="text-lg sm:text-xl font-extrabold text-[#0B3844] tracking-tight">
                      Misi
                    </h3>
                  </div>

                  <ol className="space-y-2.5">
                    {ABOUT_US_CONTENT.missions.map((mission, index) => (
                      <li
                        key={index}
                        className="rounded-xl bg-[#FCFBF7] border border-[#E2E5DA] px-4 py-3 flex items-center gap-3.5"
                      >
                        <span className="w-6 h-6 rounded-full bg-[#147053] text-white text-xs font-extrabold flex items-center justify-center shrink-0">
                          {index + 1}
                        </span>
                        <p className="text-xs sm:text-[13.5px] font-medium text-[#0B3844] leading-snug">
                          {mission}
                        </p>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>

            {/* BARIS BAWAH: Tim Kami (5 Kartu Anggota Responsif) */}
            <div className="space-y-4 pt-1">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#147053] text-white flex items-center justify-center shrink-0">
                  <IconUsers />
                </div>
                <h3 className="text-lg sm:text-xl font-extrabold text-[#0B3844] tracking-tight">
                  Tim Kami
                </h3>
              </div>

              <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
                {ABOUT_US_CONTENT.teamMembers.map((member, index) => {
                  const isFifthCard =
                    index === ABOUT_US_CONTENT.teamMembers.length - 1;

                  return (
                    <li
                      key={member.id}
                      className={`rounded-2xl bg-[#F9F8F1] border border-[#E2E5DA] p-4 sm:p-5 flex flex-col items-center text-center hover:border-[#8DB596] transition ${
                        isFifthCard
                          ? 'col-span-2 justify-self-center w-[calc(50%-0.375rem)] md:col-span-1 md:w-full'
                          : ''
                      }`}
                    >
                      <TeamAvatar
                        name={member.name}
                        role={member.role}
                        initials={member.initials}
                        imageSrc={member.imageSrc}
                      />
                      <h4 className="text-xs sm:text-sm font-extrabold text-[#0B3844] leading-snug mb-2.5">
                        {member.name}
                      </h4>
                      <span className="inline-flex items-center justify-center w-full max-w-[144px] bg-[#ECEFE4] border border-[#DCE1D2] text-[#4A6369] text-[11px] font-semibold px-3 py-1 rounded-full">
                        {member.role}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* ==================== BOTTOM HELP CTA PILL ==================== */}
          <div className="flex justify-center">
            <div className="w-full max-w-2xl rounded-2xl bg-[#EBF0E3] border border-[#D7E0CC] px-6 py-3.5 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-2.5 sm:gap-4 text-xs sm:text-sm text-center">
              <div className="flex items-center gap-2.5 text-[#0B3844] font-medium">
                <IconHeadphones />
                <span>{ABOUT_US_CONTENT.ctaPrompt}</span>
              </div>

              <span
                className="h-5 w-0.5 bg-[#2B8A64] hidden sm:inline-block"
                aria-hidden="true"
              />

              {kontakHref.startsWith('#') ? (
                <a
                  href={kontakHref}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-0 px-2 font-extrabold text-[#147A56] underline underline-offset-4 hover:text-[#0B3844] transition rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#147A56]"
                >
                  <span>{ABOUT_US_CONTENT.ctaLabel}</span>
                  <IconArrowRight />
                </a>
              ) : (
                <Link
                  href={kontakHref}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-0 px-2 font-extrabold text-[#147A56] underline underline-offset-4 hover:text-[#0B3844] transition rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#147A56]"
                >
                  <span>{ABOUT_US_CONTENT.ctaLabel}</span>
                  <IconArrowRight />
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Ornamen daun botanikal sudut kiri & kanan bawah */}
      <div
        className="absolute bottom-0 left-0 w-36 h-28 pointer-events-none opacity-65 z-10"
        aria-hidden="true"
      >
        <svg viewBox="0 0 150 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M-12 120C-4 68 24 52 48 120H-12Z" fill="#B5CEB4" />
          <path d="M22 120C36 64 68 68 80 120H22Z" fill="#C7DEC5" />
        </svg>
      </div>
      <div
        className="absolute bottom-0 right-0 w-40 h-28 pointer-events-none opacity-65 z-10"
        aria-hidden="true"
      >
        <svg viewBox="0 0 160 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M80 120C94 68 126 64 140 120H80Z" fill="#C7DEC5" />
          <path d="M112 120C136 52 164 68 170 120H112Z" fill="#B5CEB4" />
        </svg>
      </div>
    </section>
  );
}
