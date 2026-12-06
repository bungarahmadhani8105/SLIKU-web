'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  PRIVACY_POLICY_ITEMS,
  PRIVACY_POLICY_METADATA,
} from '../data/privacyPolicyItems';

export interface PrivacyPolicySectionProps {
  /** Target tautan banner "Hubungi kami" (default: '#kontak' saat di Landing Page). */
  kontakHref?: string;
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
    if (typeof parsed === 'object' && parsed !== null) {
      return Object.keys(parsed).length > 0;
    }
    return Boolean(parsed);
  } catch {
    return false;
  }
}

// ---------------------------------------------------------------------------
// Inline SVG Icons (sesuai mockup-28.html & wireframe.md)
// ---------------------------------------------------------------------------

function IconShieldLock() {
  return (
    <div className="relative flex items-center justify-center" aria-hidden="true">
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        viewBox="0 0 24 24"
      >
        <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      </svg>
      <svg
        className="w-3.5 h-3.5 absolute"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        viewBox="0 0 24 24"
      >
        <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </svg>
    </div>
  );
}

function IconCalendar({ className = 'w-3.5 h-3.5' }: { className?: string }) {
  return (
    <svg
      className={className}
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

function IconCloud({ className = 'w-3.5 h-3.5' }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
    </svg>
  );
}

function IconChevrons({ isUp }: { isUp: boolean }) {
  return (
    <svg
      className="w-3.5 h-3.5 text-[#1D6B57] shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      {isUp ? (
        <>
          <path d="m17 11-5-5-5 5" />
          <path d="m17 18-5-5-5 5" />
        </>
      ) : (
        <>
          <path d="m7 6 5 5 5-5" />
          <path d="m7 13 5 5 5-5" />
        </>
      )}
    </svg>
  );
}

function IconPlusMinus({ isOpen }: { isOpen: boolean }) {
  return (
    <svg
      className="w-4 h-4 text-[#0B3844] shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.3"
      strokeLinecap="round"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <line x1="5" y1="12" x2="19" y2="12" />
      {!isOpen && <line x1="12" y1="5" x2="12" y2="19" />}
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
 * Section Kebijakan Privasi (US-28) untuk disematkan langsung di Landing Page
 * tanpa navbar maupun footer ganda.
 */
export function PrivacyPolicySection({
  kontakHref = '#kontak',
  headingAs = 'h2',
}: PrivacyPolicySectionProps) {
  const router = useRouter();
  // State A wajib tertutup semua saat awal dimuat
  const [openItems, setOpenItems] = useState<number[]>([]);
  const [mascotError, setMascotError] = useState(false);

  const isAllOpen = openItems.length === PRIVACY_POLICY_ITEMS.length;

  const handleToggleItem = (id: number) => {
    setOpenItems((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleToggleAll = () => {
    if (isAllOpen) {
      setOpenItems([]);
    } else {
      setOpenItems(PRIVACY_POLICY_ITEMS.map((item) => item.id));
    }
  };

  const handleConsentWalletClick = () => {
    const destination = isUserLoggedIn() ? '/consent-wallet' : '/login';
    router.push(destination);
  };

  const HeadingTag = headingAs;

  return (
    <section
      id="kebijakan-privasi"
      aria-labelledby="kebijakan-privasi-heading"
      className="relative scroll-mt-20 bg-[#FAF8EF] text-[#10343E] overflow-hidden"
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

        <div className="max-w-5xl mx-auto relative flex items-center justify-between gap-4 sm:gap-6">
          {/* Kiri: Ikon Perisai Gembok + Judul + Badge Tanggal Pembaruan */}
          <div className="flex items-center gap-4 sm:gap-5 z-10 max-w-2xl">
            <div className="w-14 h-14 sm:w-[70px] sm:h-[70px] rounded-full bg-[#F6F5EC] border border-[#E1E6DA] flex items-center justify-center text-[#0B3844] shrink-0 shadow-2xs">
              <IconShieldLock />
            </div>

            <div>
              <HeadingTag
                id="kebijakan-privasi-heading"
                className="text-2xl sm:text-[38px] font-extrabold text-[#0B3844] tracking-tight leading-tight"
              >
                {PRIVACY_POLICY_METADATA.title}
              </HeadingTag>

              <div className="mt-2 inline-flex items-center gap-2 bg-white/90 border border-[#D8E2D4] px-3.5 py-1 rounded-full text-xs font-semibold text-[#0B3844] shadow-2xs">
                <IconCalendar className="w-3.5 h-3.5 text-[#1D6B57] shrink-0" />
                <span>{PRIVACY_POLICY_METADATA.lastUpdated}</span>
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
                <span className="w-10 h-10 rounded-full bg-[#1D6B57] text-white text-sm font-extrabold flex items-center justify-center mb-1.5">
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

      {/* ==================== MAIN PRIVACY POLICY CONTAINER ==================== */}
      <div className="px-6 sm:px-10 -mt-6 pb-12 relative z-20">
        <div className="max-w-5xl mx-auto space-y-6">
          {/* Kartu Putih-Krem Utama */}
          <div className="bg-[#FCFBF6] rounded-[28px] p-5 sm:p-7 shadow-[0_10px_30px_-6px_rgba(11,56,68,0.06)] border border-[#E2E6DA] space-y-4">
            {/* Toolbar Atas: Instruksi + Tombol Global Buka/Tutup Semua */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-1 pb-1">
              <p className="text-xs sm:text-sm text-[#4B6369] font-medium">
                {PRIVACY_POLICY_METADATA.instruction}
              </p>

              <button
                type="button"
                onClick={handleToggleAll}
                aria-expanded={isAllOpen}
                className="self-start sm:self-auto inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-[36px] bg-white hover:bg-[#F2F7F0] border border-[#0B3844]/60 text-[#0B3844] text-xs font-bold px-4 py-1.5 rounded-full transition shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6B57]"
              >
                <IconChevrons isUp={isAllOpen} />
                <span>{isAllOpen ? 'Tutup semua' : 'Buka semua'}</span>
              </button>
            </div>

            {/* ==================== 9 POLICY ACCORDION ITEMS ==================== */}
            <div className="space-y-2.5">
              {PRIVACY_POLICY_ITEMS.map((item) => {
                const isOpen = openItems.includes(item.id);
                const buttonId = `kebijakan-btn-${item.id}`;
                const panelId = `panel-poin-${item.id}`;

                return (
                  <div
                    key={item.id}
                    className={
                      isOpen
                        ? 'rounded-2xl border-[1.5px] border-[#8EB996] bg-[#F6FAF5] overflow-hidden transition'
                        : 'rounded-2xl border border-[#E2E6DA] bg-white overflow-hidden transition'
                    }
                  >
                    <h3>
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => handleToggleItem(item.id)}
                        className={
                          isOpen
                            ? 'w-full min-h-[48px] px-5 pt-4 pb-2 flex items-center justify-between gap-4 text-left transition cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1D6B57]'
                            : 'w-full min-h-[48px] px-5 py-3.5 flex items-center justify-between gap-4 text-left hover:bg-[#F7FBF6] transition cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1D6B57]'
                        }
                      >
                        <div className="flex items-center gap-3.5 min-w-0">
                          <span className="w-7 h-7 rounded-full bg-[#216A57] text-white text-xs font-extrabold flex items-center justify-center shrink-0">
                            {item.id}
                          </span>
                          <span
                            className={`text-sm sm:text-[15px] text-[#0B3844] ${
                              isOpen ? 'font-extrabold' : 'font-bold'
                            }`}
                          >
                            {item.title}
                          </span>
                        </div>
                        <IconPlusMinus isOpen={isOpen} />
                      </button>
                    </h3>

                    {isOpen && (
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        className="px-5 pb-4 pt-1 pl-14 sm:pl-[62px] space-y-3 text-xs sm:text-[13.5px] text-[#10343E]/85 leading-relaxed"
                      >
                        {item.paragraphs?.map((paragraph, index) => (
                          <p key={index}>
                            {paragraph}
                            {item.hasConsentWalletLink &&
                              index === (item.paragraphs?.length ?? 0) - 1 && (
                                <>
                                  {' '}
                                  <button
                                    type="button"
                                    onClick={handleConsentWalletClick}
                                    className="inline font-bold text-[#1D6B57] underline underline-offset-4 hover:text-[#0B3844] transition cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6B57] rounded-xs"
                                  >
                                    Consent Wallet
                                  </button>
                                  .
                                </>
                              )}
                            {item.hasContactEmail &&
                              index === (item.paragraphs?.length ?? 0) - 1 && (
                                <>
                                  {' '}
                                  <a
                                    href={`mailto:${PRIVACY_POLICY_METADATA.contactEmail}`}
                                    className="font-bold text-[#1D6B57] underline underline-offset-4 hover:text-[#0B3844] transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6B57] rounded-xs"
                                  >
                                    {PRIVACY_POLICY_METADATA.contactEmail}
                                  </a>
                                  .
                                </>
                              )}
                          </p>
                        ))}

                        {item.bullets && (
                          <ul className="list-disc pl-5 space-y-1.5">
                            {item.bullets.map((bullet, index) => (
                              <li key={index}>
                                {bullet.lead && (
                                  <strong className="font-bold text-[#0B3844]">
                                    {bullet.lead}{' '}
                                  </strong>
                                )}
                                <span>{bullet.text}</span>
                              </li>
                            ))}
                          </ul>
                        )}

                        {item.chips && (
                          <div className="flex flex-wrap items-center gap-2.5 pt-0.5">
                            {item.chips.map((chip) => (
                              <span
                                key={chip.label}
                                className="inline-flex items-center gap-1.5 bg-[#E7EFE5] border border-[#D4E0D1] text-[#0B3844] text-[11px] sm:text-xs font-bold px-3.5 py-1.5 rounded-full"
                              >
                                {chip.icon === 'cloud' ? (
                                  <IconCloud className="w-3.5 h-3.5 text-[#1D6B57] shrink-0" />
                                ) : (
                                  <IconCalendar className="w-3.5 h-3.5 text-[#1D6B57] shrink-0" />
                                )}
                                <span>{chip.label}</span>
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* ==================== BOTTOM HELP CTA BANNER ==================== */}
          <div className="flex justify-center pt-1">
            <div className="w-full max-w-2xl rounded-2xl bg-[#E8EDE1] border border-[#D6DFCD] px-6 py-3.5 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-2.5 sm:gap-4 text-xs sm:text-sm text-center">
              <div className="flex items-center gap-2.5 text-[#0B3844] font-medium">
                <IconHeadphones />
                <span>{PRIVACY_POLICY_METADATA.ctaPrompt}</span>
              </div>

              <span
                className="h-5 w-[1.5px] bg-[#1D6B57] hidden sm:inline-block"
                aria-hidden="true"
              />

              {kontakHref.startsWith('#') ? (
                <a
                  href={kontakHref}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-0 px-2 font-extrabold text-[#0B3844] underline underline-offset-4 hover:text-[#1D6B57] transition rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6B57]"
                >
                  <span>{PRIVACY_POLICY_METADATA.ctaLabel}</span>
                  <IconArrowRight />
                </a>
              ) : (
                <Link
                  href={kontakHref}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-0 px-2 font-extrabold text-[#0B3844] underline underline-offset-4 hover:text-[#1D6B57] transition rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6B57]"
                >
                  <span>{PRIVACY_POLICY_METADATA.ctaLabel}</span>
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
