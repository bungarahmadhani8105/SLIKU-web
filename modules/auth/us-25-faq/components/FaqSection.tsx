'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FAQ_ITEMS } from '../data/faqItems';

export interface FaqSectionProps {
  /** Target tautan ke halaman/bagian Kontak. */
  kontakHref?: string;
  /** Level heading untuk semantik halaman standalone (h1) vs section landing page (h2). */
  headingAs?: 'h1' | 'h2';
}

// ---------------------------------------------------------------------------
// Inline SVG Icons (sesuai mockup-25.png & mockup-25.html)
// ---------------------------------------------------------------------------

function IconQuestionBubble() {
  return (
    <svg
      className="w-8 h-8 sm:w-9 sm:h-9"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
      <path d="M12 17h.01" />
    </svg>
  );
}

function IconPlusMinus({ isOpen }: { isOpen: boolean }) {
  return (
    <svg
      className="w-5 h-5 text-[#0B3844] shrink-0 transition-transform duration-200"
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
      strokeWidth="2"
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

export function FaqSection({
  kontakHref = '/kontak',
  headingAs = 'h2',
}: FaqSectionProps) {
  // Semua 11 pertanyaan tertutup di awal; perilaku single-open accordion
  const [openId, setOpenId] = useState<number | null>(null);

  const handleToggle = (id: number) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const HeadingTag = headingAs;

  return (
    <section
      id="faq"
      aria-labelledby="faq-section-heading"
      className="relative bg-[#FAF8EF] text-[#10343E] overflow-hidden"
    >
      {/* ==================== HERO SECTION ==================== */}
      <div
        className="relative pt-8 pb-16 px-6 sm:px-10 overflow-hidden"
        style={{
          background:
            'linear-gradient(180deg, #E2F1E8 0%, #EDF7F1 72%, #FAF8EF 100%)',
        }}
      >
        {/* Ornamen daun botanikal kiri bawah hero */}
        <div
          className="absolute bottom-2 left-0 w-40 h-32 pointer-events-none opacity-70"
          aria-hidden="true"
        >
          <svg viewBox="0 0 160 130" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M-12 115C15 85 45 92 65 122C35 128 8 126 -12 115Z" fill="#B2DFC2" />
            <path d="M-8 90C12 68 38 72 52 96C28 102 6 100 -8 90Z" fill="#C4E8D1" />
          </svg>
        </div>

        {/* Ornamen daun botanikal kanan bawah hero */}
        <div
          className="absolute bottom-0 right-0 w-60 h-40 pointer-events-none opacity-70"
          aria-hidden="true"
        >
          <svg viewBox="0 0 240 160" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M115 160C132 100 172 102 186 160H115Z" fill="#A5D8B7" />
            <path d="M162 160C184 85 224 90 242 160H162Z" fill="#BCE4CA" />
          </svg>
        </div>

        <div className="max-w-5xl mx-auto relative flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          {/* Kiri: Ikon balon tanya + Judul + Subjudul */}
          <div className="flex items-start gap-4 sm:gap-5 z-10 max-w-2xl">
            <div className="w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-full bg-[#D7EFE0] flex items-center justify-center text-[#0B3844] shrink-0 relative mt-0.5">
              <IconQuestionBubble />
              {/* Garis kilau hijau kanan atas */}
              <span
                className="w-2.5 h-1 bg-[#49AA69] rounded-full -rotate-45 absolute -top-0.5 right-0.5"
                aria-hidden="true"
              />
              <span
                className="w-2.5 h-1 bg-[#49AA69] rounded-full rotate-12 absolute top-2 -right-2"
                aria-hidden="true"
              />
            </div>

            <div>
              <HeadingTag
                id="faq-section-heading"
                className="text-2xl sm:text-3xl md:text-[34px] font-extrabold text-[#0B3844] tracking-tight leading-tight"
              >
                Pertanyaan yang Sering Diajukan
              </HeadingTag>
              <p className="text-sm sm:text-[15px] text-[#0B3844]/85 mt-2 leading-relaxed font-medium">
                Belum menemukan jawaban yang kamu cari? Cek di sini dulu. Kalau
                masih bingung, hubungi kami lewat{' '}
                <Link
                  href={kontakHref}
                  className="font-bold text-[#147A56] underline underline-offset-4 hover:text-[#0B3844] transition"
                >
                  halaman Kontak
                </Link>
                .
              </p>
            </div>
          </div>

          {/* Kanan: Maskot Ciku SLIKU */}
          <div className="hidden md:flex items-end justify-end relative z-10 -mb-16 pr-6 shrink-0">
            <Image
              src="/images/ciku-us25.png"
              alt="Maskot Ciku SLIKU dengan kaca pembesar dan balon tanda tanya"
              width={240}
              height={176}
              className="w-52 lg:w-56 h-auto object-contain select-none pointer-events-none"
              priority
            />
          </div>
        </div>
      </div>

      {/* ==================== MAIN FAQ ACCORDION CARD ==================== */}
      <div className="px-6 sm:px-10 -mt-8 pb-14 relative z-20">
        <div className="max-w-5xl mx-auto space-y-6">
          {/* Kartu Putih Tunggal dengan 11 Baris Pertanyaan */}
          <div className="bg-white rounded-[26px] shadow-[0_10px_32px_-6px_rgba(11,56,68,0.07)] border border-[#E5ECE7] divide-y divide-[#E8EFEA] overflow-hidden">
            {FAQ_ITEMS.map((item) => {
              const isExpanded = openId === item.id;
              const panelId = `faq-answer-${item.id}`;
              const buttonId = `faq-question-${item.id}`;

              return (
                <div key={item.id}>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isExpanded}
                    aria-controls={panelId}
                    onClick={() => handleToggle(item.id)}
                    className="w-full px-5 sm:px-8 py-4 min-h-[56px] flex items-center justify-between gap-4 text-left hover:bg-[#F7FCF9] transition cursor-pointer"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <span className="w-7 h-7 rounded-full bg-[#0B3844] text-white text-xs font-extrabold flex items-center justify-center shrink-0">
                        {item.id}
                      </span>
                      <span className="text-sm sm:text-[15px] font-bold text-[#0B3844]">
                        {item.question}
                      </span>
                    </div>
                    <IconPlusMinus isOpen={isExpanded} />
                  </button>

                  {isExpanded && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className="px-5 sm:px-8 pb-4 pt-3 pl-16 sm:pl-[76px] text-xs sm:text-sm text-[#4D676D] leading-relaxed bg-[#FAFDFB] border-t border-[#E8EFEA]"
                    >
                      {item.answerParts.map((part, index) =>
                        part.bold ? (
                          <strong
                            key={index}
                            className="font-bold text-[#0B3844]"
                          >
                            {part.text}
                          </strong>
                        ) : (
                          <React.Fragment key={index}>{part.text}</React.Fragment>
                        )
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* ==================== PILL CTA BANTUAN BAWAH ==================== */}
          <div id="kontak-bantuan" className="flex justify-center pt-1">
            <div className="w-full max-w-2xl rounded-2xl bg-[#E4F2E8] border border-[#CCE3D3] px-6 py-3.5 flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm">
              <div className="flex items-center gap-2.5 text-[#0B3844] font-medium">
                <IconHeadphones />
                <span>Masih butuh bantuan?</span>
              </div>

              <span className="text-[#0B3844]/25 hidden sm:inline">|</span>

              <Link
                href={kontakHref}
                className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-0 font-extrabold text-[#147A56] underline underline-offset-4 hover:text-[#0B3844] transition"
              >
                <span>Hubungi kami</span>
                <IconArrowRight />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Ornamen daun botanikal sudut kiri & kanan bawah */}
      <div
        className="absolute bottom-0 left-0 w-36 h-28 pointer-events-none opacity-55 z-10"
        aria-hidden="true"
      >
        <svg viewBox="0 0 150 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M-15 120C-5 70 28 55 55 120H-15Z" fill="#9FD4B2" />
          <path d="M25 120C42 65 82 70 95 120H25Z" fill="#BCE4CA" />
        </svg>
      </div>
      <div
        className="absolute bottom-0 right-0 w-44 h-32 pointer-events-none opacity-55 z-10"
        aria-hidden="true"
      >
        <svg viewBox="0 0 180 130" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M80 130C98 75 140 78 155 130H80Z" fill="#BCE4CA" />
          <path d="M125 130C145 60 185 65 200 130H125Z" fill="#9FD4B2" />
        </svg>
      </div>
    </section>
  );
}
