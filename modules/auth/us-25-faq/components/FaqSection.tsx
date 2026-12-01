'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { FAQ_ITEMS } from '../data/faqItems';

// ---------------------------------------------------------------------------
// Inline SVG Icons (sesuai mockup-25.png & mockup-25.html)
// ---------------------------------------------------------------------------

function IconQuestionBubble() {
  return (
    <svg
      className="w-8 h-8 sm:w-9 sm:h-9"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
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
    >
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export function FaqSection() {
  // Semua 11 pertanyaan tertutup secara default; pola single-open accordion
  const [openId, setOpenId] = useState<number | null>(null);

  const handleToggle = (id: number) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-section-heading"
      className="relative overflow-hidden py-16 sm:py-20 px-4 sm:px-6 lg:px-8 text-[#10343E]"
      style={{
        background:
          'linear-gradient(180deg, #E7F4EC 0%, #EEF7F0 45%, #FAF8EF 100%)',
      }}
    >
      {/* Aksen daun botanikal sudut kiri atas/bawah */}
      <div
        className="absolute top-24 left-0 w-40 h-32 pointer-events-none opacity-65"
        aria-hidden="true"
      >
        <svg viewBox="0 0 180 150" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M-15 150C-5 95 30 75 62 150H-15Z" fill="#B8E2C6" />
          <path d="M25 150C45 85 88 92 102 150H25Z" fill="#9FD4B2" />
        </svg>
      </div>

      {/* Aksen daun botanikal sudut kanan */}
      <div
        className="absolute top-20 right-0 w-52 h-40 pointer-events-none opacity-65"
        aria-hidden="true"
      >
        <svg viewBox="0 0 220 160" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M95 160C115 95 165 95 180 160H95Z" fill="#9FD4B2" />
          <path d="M145 160C170 80 215 85 235 160H145Z" fill="#B8E2C6" />
        </svg>
      </div>

      {/* Aksen daun botanikal sudut kiri & kanan bawah */}
      <div
        className="absolute bottom-0 left-0 w-36 h-28 pointer-events-none opacity-55"
        aria-hidden="true"
      >
        <svg viewBox="0 0 150 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M-15 120C-5 70 28 55 55 120H-15Z" fill="#9ED3B0" />
          <path d="M25 120C42 65 82 70 95 120H25Z" fill="#BBE3C8" />
        </svg>
      </div>
      <div
        className="absolute bottom-0 right-0 w-44 h-32 pointer-events-none opacity-55"
        aria-hidden="true"
      >
        <svg viewBox="0 0 180 130" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M80 130C98 75 140 78 155 130H80Z" fill="#BBE3C8" />
          <path d="M125 130C145 60 185 65 200 130H125Z" fill="#9ED3B0" />
        </svg>
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        {/* ==================== HEADER SECTION + MASKOT CIKU ==================== */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-4 md:mb-0">
          {/* Kiri: Badge lingkaran mint + Judul + Subjudul */}
          <div className="flex items-start gap-4 sm:gap-5 max-w-2xl pb-2 md:pb-6">
            <div className="w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-full bg-[#D7EFE0] flex items-center justify-center text-[#0B3844] shrink-0 relative mt-0.5">
              <IconQuestionBubble />
              {/* Garis kilau hijau */}
              <span
                className="w-2.5 h-1 bg-[#48A868] rounded-full -rotate-45 absolute -top-0.5 right-0.5"
                aria-hidden="true"
              />
              <span
                className="w-2.5 h-1 bg-[#48A868] rounded-full rotate-12 absolute top-2 -right-2"
                aria-hidden="true"
              />
            </div>

            <div>
              <h2
                id="faq-section-heading"
                className="text-2xl sm:text-3xl md:text-[34px] font-extrabold text-[#0B3844] tracking-tight leading-tight"
              >
                Pertanyaan yang Sering Diajukan
              </h2>
              <p className="text-sm sm:text-base text-[#0B3844]/85 mt-2 leading-relaxed font-medium">
                Belum menemukan jawaban yang kamu cari? Cek di sini dulu. Kalau
                masih bingung, hubungi kami lewat{' '}
                <a
                  href="#kontak"
                  className="font-bold text-[#157A57] underline underline-offset-4 hover:text-[#0B3844] transition"
                >
                  halaman Kontak
                </a>
                .
              </p>
            </div>
          </div>

          {/* Kanan: Maskot Ciku (public/images/ciku-us25.png) */}
          <div className="hidden md:flex items-end justify-end relative z-10 shrink-0 -mb-2 pr-2">
            <Image
              src="/images/ciku-us25.png"
              alt="Maskot Ciku SLIKU sedang mencari jawaban FAQ"
              width={210}
              height={176}
              className="w-44 lg:w-52 h-auto object-contain select-none pointer-events-none"
            />
          </div>
        </div>

        {/* ==================== KARTU PUTIH ACCORDION (11 ITEM) ==================== */}
        <div className="bg-white rounded-[28px] p-4 sm:p-6 shadow-[0_8px_30px_-4px_rgba(11,56,68,0.06)] border border-[#E5ECE7] space-y-2.5 relative z-20">
          {FAQ_ITEMS.map((item) => {
            const isExpanded = openId === item.id;
            const panelId = `faq-answer-${item.id}`;
            const buttonId = `faq-question-${item.id}`;

            return (
              <div
                key={item.id}
                className="rounded-2xl border border-[#E5ECE7] bg-white overflow-hidden transition"
              >
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isExpanded}
                  aria-controls={panelId}
                  onClick={() => handleToggle(item.id)}
                  className="w-full px-4 sm:px-5 py-3.5 flex items-center justify-between gap-4 text-left hover:bg-[#F7FCF9] transition cursor-pointer"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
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
                    className="px-4 sm:px-5 pb-4 pt-3 pl-14 sm:pl-16 text-xs sm:text-sm text-[#4E686E] leading-relaxed border-t border-[#F0F5F2]"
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
        <div className="mt-7 flex justify-center relative z-20">
          <div className="w-full max-w-2xl rounded-2xl bg-[#E4F2E7] border border-[#CCE3D2] px-6 py-3.5 flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm">
            <div className="flex items-center gap-2.5 text-[#0B3844] font-medium">
              <IconHeadphones />
              <span>Masih butuh bantuan?</span>
            </div>

            <span className="text-[#0B3844]/25 hidden sm:inline">|</span>

            <a
              href="#kontak"
              className="inline-flex items-center gap-1.5 font-extrabold text-[#157A57] underline underline-offset-4 hover:text-[#0B3844] transition"
            >
              <span>Hubungi kami</span>
              <IconArrowRight />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
