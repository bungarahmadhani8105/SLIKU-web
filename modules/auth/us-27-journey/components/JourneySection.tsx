'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { JOURNEY_CONTENT, type JourneyIconName } from '../data/journeySteps';

export interface JourneySectionProps {
  /** Level heading untuk judul Hero ('h2' di Landing Page, 'h1' jika standalone). */
  headingAs?: 'h1' | 'h2';
}

function isUserLoggedIn(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const raw = window.localStorage.getItem('sliku_user');
    if (!raw) return false;
    const trimmed = raw.trim();
    if (!trimmed || trimmed === 'null' || trimmed === 'undefined') return false;

    const parsed: unknown = JSON.parse(trimmed);
    if (typeof parsed !== 'object' || parsed === null) return false;

    const record = parsed as Record<string, unknown>;
    if (record.isLoggedIn === false || record.isAuthenticated === false) {
      return false;
    }

    const id = typeof record.id === 'string' ? record.id.trim() : '';
    const userId =
      typeof record.user_id === 'string' ? record.user_id.trim() : '';
    const email = typeof record.email === 'string' ? record.email.trim() : '';

    return Boolean((id || userId) && email);
  } catch {
    return false;
  }
}

// ---------------------------------------------------------------------------
// Inline SVG Icons (sesuai mockup-27.html & mockup-27.png)
// ---------------------------------------------------------------------------

function IconNetworkNodes() {
  return (
    <svg
      className="w-11 h-11 sm:w-12 sm:h-12"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="11" cy="24" r="5" stroke="currentColor" strokeWidth="2.6" />
      <circle cx="35" cy="12" r="5" stroke="currentColor" strokeWidth="2.6" />
      <circle cx="35" cy="36" r="5" stroke="currentColor" strokeWidth="2.6" />
      <path
        d="M15.5 21.8L30.5 14.2"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M15.5 26.2L30.5 33.8"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconRoute() {
  return (
    <svg
      className="w-6 h-6"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <circle cx="6" cy="19" r="3" />
      <path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15" />
      <circle cx="18" cy="5" r="3" />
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

function StepIcon({ name }: { name: JourneyIconName }) {
  const sharedProps = {
    className: 'w-6 h-6',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    viewBox: '0 0 24 24',
    'aria-hidden': true as const,
  };

  switch (name) {
    case 'user-plus':
      return (
        <svg {...sharedProps}>
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <line x1="19" y1="8" x2="19" y2="14" />
          <line x1="22" y1="11" x2="16" y2="11" />
        </svg>
      );
    case 'store':
      return (
        <svg {...sharedProps}>
          <path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7" />
          <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
          <path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4" />
          <path d="M2 7h20" />
          <path d="M22 7v3a2 2 0 0 1-2 2a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12a2.7 2.7 0 0 1-2-2V7" />
        </svg>
      );
    case 'calendar-days':
      return (
        <svg {...sharedProps}>
          <path d="M8 2v4" />
          <path d="M16 2v4" />
          <rect width="18" height="18" x="3" y="4" rx="2" />
          <path d="M3 10h18" />
          <path d="M8 14h.01" />
          <path d="M12 14h.01" />
          <path d="M16 14h.01" />
          <path d="M8 18h.01" />
          <path d="M12 18h.01" />
          <path d="M16 18h.01" />
        </svg>
      );
    case 'trending-up':
      return (
        <svg {...sharedProps} strokeWidth={2.2}>
          <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
          <polyline points="16 7 22 7 22 13" />
        </svg>
      );
    case 'file-check-2':
      return (
        <svg {...sharedProps}>
          <path d="M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4" />
          <path d="M14 2v4a2 2 0 0 0 2 2h4" />
          <path d="m3 15 2 2 4-4" />
        </svg>
      );
    case 'id-card':
      return (
        <svg {...sharedProps}>
          <path d="M16 10h2" />
          <path d="M16 14h2" />
          <path d="M6.17 15a3 3 0 0 1 5.66 0" />
          <circle cx="9" cy="11" r="2" />
          <rect x="2" y="5" width="20" height="14" rx="2" />
        </svg>
      );
    case 'share-2':
      return (
        <svg {...sharedProps}>
          <circle cx="18" cy="5" r="3" />
          <circle cx="6" cy="12" r="3" />
          <circle cx="18" cy="19" r="3" />
          <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
          <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
        </svg>
      );
  }
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

/**
 * Section Cara Kerja SLIKU (US-27) untuk disematkan langsung di Landing Page
 * tanpa navbar maupun footer ganda.
 */
export function JourneySection({ headingAs = 'h2' }: JourneySectionProps) {
  const router = useRouter();
  const [mascotError, setMascotError] = useState(false);

  const handleStartClick = () => {
    const targetRoute = isUserLoggedIn() ? '/dashboard' : '/register';
    router.push(targetRoute);
  };

  const HeadingTag = headingAs;

  return (
    <section
      id="cara-kerja"
      aria-labelledby="cara-kerja-heading"
      className="relative scroll-mt-20 bg-[#FAF8EF] text-[#10343E] overflow-hidden"
    >
      {/* ==================== HERO SECTION ==================== */}
      <div className="relative bg-[#E6EFE4] pt-10 pb-16 px-6 sm:px-10 overflow-hidden">
        {/* Latar lengkung tengah-kanan */}
        <div
          className="absolute bottom-0 right-1/4 translate-x-1/4 w-[420px] h-[200px] rounded-t-full bg-[#D8E7D5]/65 pointer-events-none"
          aria-hidden="true"
        />

        {/* Ornamen daun botanikal kiri hero */}
        <div
          className="absolute bottom-0 left-0 w-40 h-32 pointer-events-none opacity-80"
          aria-hidden="true"
        >
          <svg viewBox="0 0 160 130" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M-10 130C-4 76 24 60 48 130H-10Z" fill="#B2CEB1" />
            <path d="M22 130C36 72 68 76 80 130H22Z" fill="#C6DEC4" />
            <path
              d="M-15 112C8 84 32 89 44 122C20 128 0 124 -15 112Z"
              fill="#A2C2A2"
            />
          </svg>
        </div>

        {/* Ornamen daun botanikal kanan hero */}
        <div
          className="absolute bottom-0 right-0 w-44 h-36 pointer-events-none opacity-80"
          aria-hidden="true"
        >
          <svg viewBox="0 0 180 140" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M90 140C106 82 140 78 154 140H90Z" fill="#C6DEC4" />
            <path d="M124 140C148 64 176 80 184 140H124Z" fill="#B2CEB1" />
            <path
              d="M128 130C142 96 168 90 190 118C174 132 152 136 128 130Z"
              fill="#A2C2A2"
            />
          </svg>
        </div>

        <div className="max-w-6xl mx-auto relative flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          {/* Kiri: Ikon jaringan + Judul + Subjudul + CTA 1 */}
          <div className="flex items-start gap-4 sm:gap-5 z-10 max-w-2xl">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white/85 border border-[#DCE4D5] flex items-center justify-center text-[#156856] shrink-0 shadow-xs mt-0.5">
              <IconNetworkNodes />
            </div>

            <div>
              <HeadingTag
                id="cara-kerja-heading"
                className="text-3xl sm:text-[38px] font-extrabold text-[#0B3844] tracking-tight leading-tight"
              >
                {JOURNEY_CONTENT.heroTitle}
              </HeadingTag>
              <p className="text-sm sm:text-[15.5px] text-[#0B3844]/85 mt-2 leading-relaxed font-medium max-w-lg">
                {JOURNEY_CONTENT.heroSubtitle}
              </p>

              <div className="mt-5">
                <button
                  type="button"
                  onClick={handleStartClick}
                  className="inline-flex items-center justify-center gap-2.5 min-h-[44px] bg-[#156856] hover:bg-[#0F5243] active:scale-[0.98] text-white text-sm font-bold px-7 py-3 rounded-full transition shadow-sm cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3844] focus-visible:ring-offset-2"
                >
                  <span>{JOURNEY_CONTENT.ctaLabel}</span>
                  <IconArrowRight />
                </button>
              </div>
            </div>
          </div>

          {/* Kanan: Maskot Ciku dengan fallback aman */}
          <div className="hidden sm:flex items-end justify-end relative z-10 md:pr-8 self-center md:self-auto shrink-0">
            {mascotError ? (
              <div
                aria-hidden="true"
                className="w-32 h-32 md:w-40 md:h-40 rounded-3xl bg-[#D8E7D5] border-2 border-white/85 flex flex-col items-center justify-center text-center p-4 shadow-sm"
              >
                <span className="w-12 h-12 rounded-full bg-[#156856] text-white text-base font-extrabold flex items-center justify-center mb-2">
                  CK
                </span>
                <span className="text-xs font-bold text-[#0B3844]">
                  Maskot Ciku SLIKU
                </span>
              </div>
            ) : (
              <div className="w-32 h-32 md:w-40 md:h-40 rounded-3xl overflow-hidden border-2 border-white/85 bg-[#0D3243] shadow-[0_10px_26px_-8px_rgba(11,56,68,0.22)]">
                <Image
                  src="/images/ciku-hero.png"
                  alt=""
                  width={160}
                  height={160}
                  onError={() => setMascotError(true)}
                  className="w-full h-full object-cover select-none pointer-events-none"
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ==================== MAIN JOURNEY CONTENT ==================== */}
      <div className="px-6 sm:px-10 -mt-7 pb-12 relative z-20">
        <div className="max-w-6xl mx-auto">
          {/* Kartu Utama #FCFBF6 */}
          <div className="bg-[#FCFBF6] rounded-[28px] p-6 sm:p-8 shadow-[0_10px_30px_-6px_rgba(11,56,68,0.06)] border border-[#E2E6DA] space-y-7">
            {/* Header Section Journey */}
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#156856] text-white flex items-center justify-center shrink-0 shadow-2xs">
                <IconRoute />
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-extrabold text-[#0B3844] tracking-tight leading-snug">
                  {JOURNEY_CONTENT.sectionTitle}
                </h3>
                <p className="text-xs sm:text-sm text-[#4A6369] font-medium mt-0.5">
                  {JOURNEY_CONTENT.sectionSubtitle}
                </p>
              </div>
            </div>

            {/* ==================== 7-STEP PROCESS TIMELINE ==================== */}
            <div className="relative pt-1">
              {/* Garis Penghubung Horizontal Desktop */}
              <div
                className="hidden lg:block absolute top-[20px] left-[7%] right-[7%] h-[2px] bg-[#D6E1D4] z-0"
                aria-hidden="true"
              />
              {/* Garis Penghubung Vertikal Mobile */}
              <div
                className="sm:hidden absolute left-[15px] top-6 bottom-6 w-[2px] bg-[#D6E1D4] z-0"
                aria-hidden="true"
              />

              <ol className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3.5 relative z-10">
                {JOURNEY_CONTENT.steps.map((step) => (
                  <li
                    key={step.stepNumber}
                    className="flex flex-row sm:flex-col items-start sm:items-center gap-3 sm:gap-0"
                  >
                    {/* Badge Nomor 1–7 */}
                    <div className="w-8 h-8 rounded-full bg-[#2A7B67] text-white text-xs font-extrabold flex items-center justify-center ring-4 ring-[#FCFBF6] mt-3 sm:mt-0 sm:mb-3 shrink-0">
                      <span className="sr-only">Langkah </span>
                      {step.stepNumber}
                    </div>

                    {/* Kartu Langkah */}
                    <div className="w-full flex-1 rounded-2xl bg-[#F7F6EE] border border-[#E2E6DA] p-4 flex flex-col items-start sm:items-center text-left sm:text-center hover:border-[#8DB596] transition">
                      <div className="w-10 h-10 rounded-xl bg-[#E6EFE4] text-[#156856] flex items-center justify-center mb-2.5 shrink-0">
                        <StepIcon name={step.icon} />
                      </div>
                      <h4 className="text-xs sm:text-[13px] font-extrabold text-[#0B3844] leading-snug mb-2">
                        {step.title}
                      </h4>
                      <p className="text-xs sm:text-[11.5px] text-[#4A6369] leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* ==================== BOTTOM CTA BANNER ==================== */}
            <div className="rounded-3xl bg-[#E7ECE0] border border-[#D6DFCD] px-6 sm:px-10 py-6 flex flex-col md:flex-row items-center justify-center gap-5 md:gap-10 text-center md:text-left">
              <div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-[#0B3844] tracking-tight">
                  {JOURNEY_CONTENT.ctaBannerTitle}
                </h3>
                <p className="text-xs sm:text-sm text-[#4A6369] font-medium mt-1">
                  {JOURNEY_CONTENT.ctaBannerSubtitle}
                </p>
              </div>

              <span
                className="h-10 w-px bg-[#C7D3BE] hidden md:inline-block shrink-0"
                aria-hidden="true"
              />

              <button
                type="button"
                onClick={handleStartClick}
                className="inline-flex items-center justify-center gap-2.5 min-h-[44px] bg-[#156856] hover:bg-[#0F5243] active:scale-[0.98] text-white text-sm font-bold px-8 py-3.5 rounded-full transition shadow-sm shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3844] focus-visible:ring-offset-2"
              >
                <span>{JOURNEY_CONTENT.ctaLabel}</span>
                <IconArrowRight />
              </button>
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
          <path d="M-12 120C-4 68 24 52 48 120H-12Z" fill="#B2CEB1" />
          <path d="M22 120C36 64 68 68 80 120H22Z" fill="#C6DEC4" />
        </svg>
      </div>
      <div
        className="absolute bottom-0 right-0 w-40 h-28 pointer-events-none opacity-65 z-10"
        aria-hidden="true"
      >
        <svg viewBox="0 0 160 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M80 120C94 68 126 64 140 120H80Z" fill="#C6DEC4" />
          <path d="M112 120C136 52 164 68 170 120H112Z" fill="#B2CEB1" />
        </svg>
      </div>
    </section>
  );
}