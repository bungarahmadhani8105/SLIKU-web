'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  TERMS_CLAUSES,
  TERMS_METADATA,
  type TermsClause,
} from '../data/termsContent';

export interface TermsAndConditionsSectionProps {
  /** Target tautan banner "Hubungi kami" (default: '#kontak' saat di Landing Page). */
  kontakHref?: string;
  /** Level heading untuk judul Hero ('h2' di Landing Page, 'h1' jika standalone). */
  headingAs?: 'h1' | 'h2';
}

// ---------------------------------------------------------------------------
// Inline SVG Icons (sesuai mockup-29.html & wireframe.md)
// ---------------------------------------------------------------------------

function IconGavel() {
  return (
    <svg
      className="w-8 h-8"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="m14.5 12.5-8 8a2.119 2.119 0 1 1-3-3l8-8" />
      <path d="m16 16 6-6" />
      <path d="m8 8 6-6" />
      <path d="m9 7 8 8" />
      <path d="m21 11-8-8" />
    </svg>
  );
}

function IconCalendar() {
  return (
    <svg
      className="w-3.5 h-3.5 text-[#246B58] shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M8 2v4" />
      <path d="M16 2v4" />
      <rect width="18" height="18" x="3" y="4" rx="2" />
      <path d="M3 10h18" />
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

function ClauseCard({
  clause,
  isHighlighted,
}: {
  clause: TermsClause;
  isHighlighted: boolean;
}) {
  return (
    <article
      id={`pasal-${clause.id}`}
      data-clause-id={clause.id}
      className={`rounded-2xl p-3.5 transition duration-300 scroll-mt-24 ${
        isHighlighted ? 'bg-[#F2F7F0] ring-2 ring-[#9BC1A2]' : ''
      }`}
    >
      <h3 className="text-sm sm:text-[15.5px] font-extrabold text-[#0B3844] mb-1.5">
        {clause.id}. {clause.title}
      </h3>
      <p className="text-xs sm:text-[13.5px] text-[#10343E]/85 leading-relaxed">
        {clause.body}
        {clause.hasContactEmail && (
          <>
            {' '}
            <a
              href={`mailto:${TERMS_METADATA.contactEmail}`}
              className="font-bold text-[#246B58] underline underline-offset-2 hover:text-[#0B3844] transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#246B58] rounded-xs"
            >
              {TERMS_METADATA.contactEmail}
            </a>
            .
          </>
        )}
      </p>
    </article>
  );
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

/**
 * Section Syarat dan Ketentuan (US-29) untuk disematkan di Landing Page
 * tanpa navbar maupun footer ganda.
 */
export function TermsAndConditionsSection({
  kontakHref = '#kontak',
  headingAs = 'h2',
}: TermsAndConditionsSectionProps) {
  const [activeClauseId, setActiveClauseId] = useState<number>(1);
  const [highlightedClauseId, setHighlightedClauseId] = useState<number | null>(
    null
  );
  const [mascotError, setMascotError] = useState(false);

  const highlightTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const suppressSpyUntilRef = useRef<number>(0);

  // Scroll-spy otomatis memperbarui item aktif di Daftar Isi saat panel baca di-scroll
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const elements = TERMS_CLAUSES.map((clause) =>
      document.getElementById(`pasal-${clause.id}`)
    ).filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (Date.now() < suppressSpyUntilRef.current) return;

        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top
          );

        if (visible.length > 0) {
          const rawId = visible[0].target.getAttribute('data-clause-id');
          const parsedId = rawId ? Number(rawId) : NaN;
          if (!Number.isNaN(parsedId)) {
            setActiveClauseId(parsedId);
          }
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: 0.1,
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    return () => {
      if (highlightTimerRef.current) {
        clearTimeout(highlightTimerRef.current);
      }
    };
  }, []);

  const handleSelectToc = (
    event: React.MouseEvent<HTMLAnchorElement>,
    clauseId: number
  ) => {
    event.preventDefault();
    setActiveClauseId(clauseId);
    suppressSpyUntilRef.current = Date.now() + 800;

    const targetEl = document.getElementById(`pasal-${clauseId}`);
    if (targetEl) {
      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      targetEl.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'center',
      });
    }

    setHighlightedClauseId(clauseId);
    if (highlightTimerRef.current) {
      clearTimeout(highlightTimerRef.current);
    }
    highlightTimerRef.current = setTimeout(() => {
      setHighlightedClauseId(null);
    }, 1800);
  };

  const leftColumnClauses = TERMS_CLAUSES.slice(0, 5);
  const rightColumnClauses = TERMS_CLAUSES.slice(5, 10);
  const HeadingTag = headingAs;

  return (
    <section
      id="syarat-ketentuan"
      aria-labelledby="syarat-ketentuan-heading"
      className="relative scroll-mt-20 bg-[#FAF8EF] text-[#10343E] overflow-x-clip"
    >
      {/* ==================== HERO BANNER ==================== */}
      <div className="relative bg-[#E6EFE4] pt-8 pb-14 px-6 sm:px-10 overflow-hidden">
        {/* Latar lengkung tengah-kanan */}
        <div
          className="absolute bottom-0 right-1/4 translate-x-1/4 w-[420px] h-[190px] rounded-t-full bg-[#D8E7D5]/60 pointer-events-none"
          aria-hidden="true"
        />

        {/* Ornamen daun botanikal kiri */}
        <div
          className="absolute bottom-0 left-0 w-36 h-28 pointer-events-none opacity-75"
          aria-hidden="true"
        >
          <svg viewBox="0 0 150 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M-10 120C-4 70 24 55 48 120H-10Z" fill="#B5CEB4" />
            <path d="M22 120C36 66 68 70 80 120H22Z" fill="#C7DEC5" />
          </svg>
        </div>

        {/* Ornamen daun botanikal kanan */}
        <div
          className="absolute bottom-0 right-0 w-40 h-28 pointer-events-none opacity-75"
          aria-hidden="true"
        >
          <svg viewBox="0 0 160 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M80 120C94 70 126 66 140 120H80Z" fill="#C7DEC5" />
            <path d="M112 120C136 55 164 70 170 120H112Z" fill="#B5CEB4" />
          </svg>
        </div>

        <div className="max-w-6xl mx-auto relative flex items-center justify-between gap-4 sm:gap-6">
          {/* Kiri: Ikon Palu Sidang + Judul + Chip Tanggal */}
          <div className="flex items-center gap-4 sm:gap-5 z-10 max-w-2xl">
            <div className="w-14 h-14 sm:w-[70px] sm:h-[70px] rounded-full bg-[#246B58] text-white flex items-center justify-center shrink-0 shadow-xs">
              <IconGavel />
            </div>

            <div>
              <HeadingTag
                id="syarat-ketentuan-heading"
                className="text-2xl sm:text-[38px] font-extrabold text-[#0B3844] tracking-tight leading-tight"
              >
                {TERMS_METADATA.title}
              </HeadingTag>

              <div className="mt-2 inline-flex items-center gap-2 bg-white/90 border border-[#D8E2D4] px-3.5 py-1 rounded-full text-xs font-semibold text-[#0B3844] shadow-2xs">
                <IconCalendar />
                <span>{TERMS_METADATA.lastUpdated}</span>
              </div>
            </div>
          </div>

          {/* Kanan: Maskot Ciku dengan fallback aman */}
          <div className="hidden sm:flex items-end justify-end relative z-10 md:pr-8 shrink-0">
            {mascotError ? (
              <div
                aria-hidden="true"
                className="w-28 h-28 md:w-36 md:h-36 rounded-3xl bg-[#D8E7D5] border-2 border-white/85 flex flex-col items-center justify-center text-center p-3 shadow-sm"
              >
                <span className="w-10 h-10 rounded-full bg-[#246B58] text-white text-sm font-extrabold flex items-center justify-center mb-1.5">
                  CK
                </span>
                <span className="text-[11px] font-bold text-[#0B3844]">
                  Maskot Ciku SLIKU
                </span>
              </div>
            ) : (
              <div className="w-28 h-28 md:w-36 md:h-36 rounded-3xl overflow-hidden border-2 border-white/85 bg-[#0D3243] shadow-[0_10px_26px_-8px_rgba(11,56,68,0.22)]">
                <Image
                  src="/images/ciku-hero.png"
                  alt=""
                  width={144}
                  height={144}
                  onError={() => setMascotError(true)}
                  className="w-full h-full object-cover select-none pointer-events-none"
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ==================== MAIN TERMS & CONDITIONS CONTAINER ==================== */}
      <div className="px-6 sm:px-10 -mt-6 pb-12 relative z-20">
        <div className="max-w-6xl mx-auto space-y-6">
          {/* Kartu Utama 2 Kolom (Sidebar Daftar Isi + Panel Baca 2 Sub-Kolom) */}
          <div className="bg-[#FCFBF6] rounded-[28px] shadow-[0_10px_30px_-6px_rgba(11,56,68,0.06)] border border-[#E2E6DA]">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* KOLOM KIRI (3 Kolom): Sidebar Sticky Daftar Isi 1–10 */}
              <aside className="lg:col-span-3 bg-[#F7F6EE]/75 rounded-t-[28px] lg:rounded-tr-none lg:rounded-l-[28px] border-b lg:border-b-0 lg:border-r border-[#E2E6DA] p-5 sm:p-6">
                <div className="lg:sticky lg:top-24">
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#4B6369] px-3 mb-3">
                    {TERMS_METADATA.tocLabel}
                  </p>

                  <nav
                    aria-label="Daftar Isi Syarat dan Ketentuan"
                    className="flex overflow-x-auto sm:grid sm:grid-cols-2 lg:flex lg:flex-col gap-1.5 lg:gap-1 pb-1 sm:pb-0"
                  >
                    {TERMS_CLAUSES.map((clause) => {
                      const isActive = activeClauseId === clause.id;

                      return (
                        <a
                          key={clause.id}
                          href={`#pasal-${clause.id}`}
                          aria-current={isActive ? 'location' : undefined}
                          onClick={(e) => handleSelectToc(e, clause.id)}
                          className={`shrink-0 lg:shrink whitespace-nowrap lg:whitespace-normal px-3.5 py-2 min-h-[44px] lg:min-h-0 flex items-center rounded-xl text-xs sm:text-[13px] transition leading-snug focus:outline-none focus-visible:ring-2 focus-visible:ring-[#246B58] ${
                            isActive
                              ? 'font-extrabold text-[#0B3844] bg-[#DCE7D8]'
                              : 'font-medium text-[#4B6369] hover:text-[#0B3844] hover:bg-black/[0.03]'
                          }`}
                        >
                          {clause.id}. {clause.title}
                        </a>
                      );
                    })}
                  </nav>
                </div>
              </aside>

              {/* KOLOM KANAN (9 Kolom): Panel Baca 2 Sub-Kolom (Pasal 1–5 & 6–10) */}
              <div className="lg:col-span-9 p-6 sm:p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5 items-start">
                  {/* SUB-KOLOM 1: Pasal 1 - 5 */}
                  <div className="space-y-4">
                    {leftColumnClauses.map((clause) => (
                      <ClauseCard
                        key={clause.id}
                        clause={clause}
                        isHighlighted={highlightedClauseId === clause.id}
                      />
                    ))}
                  </div>

                  {/* SUB-KOLOM 2: Pasal 6 - 10 */}
                  <div className="space-y-4">
                    {rightColumnClauses.map((clause) => (
                      <ClauseCard
                        key={clause.id}
                        clause={clause}
                        isHighlighted={highlightedClauseId === clause.id}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ==================== BOTTOM HELP CTA BANNER ==================== */}
          <div className="flex justify-center pt-1">
            <div className="w-full max-w-2xl rounded-2xl bg-[#E7ECE0] border border-[#D6DFCD] px-6 py-3.5 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-2.5 sm:gap-3.5 text-xs sm:text-sm text-center">
              <div className="flex items-center gap-2.5 text-[#0B3844] font-medium">
                <IconHeadphones />
                <span>{TERMS_METADATA.ctaPrompt}</span>
              </div>

              <span
                className="h-5 w-[1.5px] bg-[#246B58] hidden sm:inline-block"
                aria-hidden="true"
              />

              {kontakHref.startsWith('#') ? (
                <a
                  href={kontakHref}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-0 px-2 font-extrabold text-[#0B3844] underline underline-offset-4 hover:text-[#246B58] transition rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#246B58]"
                >
                  <span>{TERMS_METADATA.ctaLabel}</span>
                  <IconArrowRight />
                </a>
              ) : (
                <Link
                  href={kontakHref}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-0 px-2 font-extrabold text-[#0B3844] underline underline-offset-4 hover:text-[#246B58] transition rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#246B58]"
                >
                  <span>{TERMS_METADATA.ctaLabel}</span>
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
