'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { CONTACT_CONTENT } from '../data/contactContent';

export interface ContactHelpSectionProps {
  /** Target tautan FAQ pada teks pengantar Hero (default: '#faq'). */
  faqHref?: string;
  /** Level heading untuk judul Hero ('h2' di Landing Page, 'h1' jika standalone). */
  headingAs?: 'h1' | 'h2';
}

interface ContactFormValues {
  nama: string;
  email: string;
  pesan: string;
}

interface ContactFormErrors {
  nama?: string;
  email?: string;
  pesan?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// ---------------------------------------------------------------------------
// Inline SVG Icons (sesuai mockup-30.html & wireframe.md)
// ---------------------------------------------------------------------------

function IconMessagesSquare() {
  return (
    <svg
      className="w-8 h-8"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M14 9a2 2 0 0 1-2 2H6l-4 4V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2z" />
      <path d="M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1" />
    </svg>
  );
}

function IconMail() {
  return (
    <svg
      className="w-4 h-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function IconClock() {
  return (
    <svg
      className="w-4 h-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}

function IconTwitter() {
  return (
    <svg
      className="w-4 h-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
    </svg>
  );
}

function IconSend({ className = 'w-4 h-4' }: { className?: string }) {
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
      <path d="m22 2-7 20-4-9-9-4Z" />
      <path d="M22 2 11 13" />
    </svg>
  );
}

function IconMapPin() {
  return (
    <svg
      className="w-4 h-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function IconCheckCircle() {
  return (
    <svg
      className="w-5 h-5 text-[#1B5244] shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="m9 12 2 2 4-4" />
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
 * Section Kontak / Bantuan (US-30) untuk disematkan langsung di Landing Page
 * tanpa navbar maupun footer ganda.
 */
export function ContactHelpSection({
  faqHref = '#faq',
  headingAs = 'h2',
}: ContactHelpSectionProps) {
  const [values, setValues] = useState<ContactFormValues>({
    nama: '',
    email: '',
    pesan: '',
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [mascotError, setMascotError] = useState(false);

  const nameInputRef = useRef<HTMLInputElement | null>(null);

  const validateForm = (formValues: ContactFormValues): ContactFormErrors => {
    const nextErrors: ContactFormErrors = {};

    if (!formValues.nama.trim()) {
      nextErrors.nama = 'Nama wajib diisi.';
    }

    const trimmedEmail = formValues.email.trim();
    if (!trimmedEmail) {
      nextErrors.email = 'Email wajib diisi.';
    } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
      nextErrors.email = 'Masukkan format email yang valid (contoh: nama@email.com).';
    }

    if (!formValues.pesan.trim()) {
      nextErrors.pesan = 'Pesan wajib diisi.';
    }

    return nextErrors;
  };

  const handleFieldChange = (
    field: keyof ContactFormValues,
    value: string
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (isSubmitted) {
      setIsSubmitted(false);
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateForm(values);

    if (
      validationErrors.nama ||
      validationErrors.email ||
      validationErrors.pesan
    ) {
      setErrors(validationErrors);
      setIsSubmitted(false);
      return;
    }

    setErrors({});
    setValues({ nama: '', email: '', pesan: '' });
    setIsSubmitted(true);
  };

  const handleFocusForm = () => {
    const inputEl = nameInputRef.current;
    if (!inputEl) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    inputEl.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'center',
    });
    window.setTimeout(() => {
      inputEl.focus();
    }, 300);
  };

  const HeadingTag = headingAs;

  return (
    <section
      id="kontak"
      aria-labelledby="kontak-heading"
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

        <div className="max-w-6xl mx-auto relative flex items-center justify-between gap-4 sm:gap-6">
          {/* Kiri: Ikon Gelembung Chat + Judul + Teks Pengantar dengan tautan FAQ */}
          <div className="flex items-start sm:items-center gap-4 sm:gap-5 z-10 max-w-2xl">
            <div className="w-14 h-14 sm:w-[70px] sm:h-[70px] rounded-full bg-[#4A7261] text-white flex items-center justify-center shrink-0 shadow-xs mt-0.5 sm:mt-0">
              <IconMessagesSquare />
            </div>

            <div>
              <HeadingTag
                id="kontak-heading"
                className="text-2xl sm:text-[38px] font-extrabold text-[#0B3844] tracking-tight leading-tight"
              >
                {CONTACT_CONTENT.heroTitle}
              </HeadingTag>
              <p className="text-xs sm:text-[14.5px] text-[#10343E]/85 mt-1.5 leading-relaxed font-medium max-w-xl">
                {CONTACT_CONTENT.heroIntroPrefix}{' '}
                {faqHref.startsWith('#') ? (
                  <a
                    href={faqHref}
                    className="font-semibold text-[#0B3844] hover:text-[#266B5A] underline decoration-[#266B5A]/50 underline-offset-4 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#266B5A] rounded-xs"
                  >
                    {CONTACT_CONTENT.heroFaqLinkLabel}
                  </a>
                ) : (
                  <Link
                    href={faqHref}
                    className="font-semibold text-[#0B3844] hover:text-[#266B5A] underline decoration-[#266B5A]/50 underline-offset-4 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#266B5A] rounded-xs"
                  >
                    {CONTACT_CONTENT.heroFaqLinkLabel}
                  </Link>
                )}
                .
              </p>
            </div>
          </div>

          {/* Kanan: Maskot Ciku dengan fallback aman */}
          <div className="hidden sm:flex items-end justify-end relative z-10 md:pr-8 shrink-0">
            {mascotError ? (
              <div
                aria-hidden="true"
                className="w-28 h-28 md:w-36 md:h-36 rounded-3xl bg-[#D8E7D5] border-2 border-white/85 flex flex-col items-center justify-center text-center p-3 shadow-sm"
              >
                <span className="w-10 h-10 rounded-full bg-[#4A7261] text-white text-sm font-extrabold flex items-center justify-center mb-1.5">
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

      {/* ==================== MAIN CONTACT CONTAINER ==================== */}
      <div className="px-6 sm:px-10 -mt-6 pb-12 relative z-20">
        <div className="max-w-6xl mx-auto space-y-6">
          {/* Grid 2 Kartu */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* KARTU KIRI (4 Kolom): Kontak Kami */}
            <div className="lg:col-span-4 bg-[#FCFBF6] rounded-[28px] p-6 sm:p-8 shadow-[0_10px_30px_-6px_rgba(11,56,68,0.06)] border border-[#E2E6DA] flex flex-col justify-between">
              <div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-[#0B3844] tracking-tight mb-6">
                  {CONTACT_CONTENT.leftCardTitle}
                </h3>

                {/* Daftar Informasi Kontak */}
                <div className="space-y-4">
                  {/* Email */}
                  <div className="flex items-center gap-3 text-xs sm:text-[14px] text-[#0B3844]">
                    <div className="w-7 h-7 rounded-lg bg-[#E4EDE1] text-[#266B5A] flex items-center justify-center shrink-0">
                      <IconMail />
                    </div>
                    <p className="font-medium">
                      {CONTACT_CONTENT.emailLabel}{' '}
                      <a
                        href={`mailto:${CONTACT_CONTENT.emailAddress}`}
                        className="font-semibold underline underline-offset-2 hover:text-[#266B5A] transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#266B5A] rounded-xs"
                      >
                        {CONTACT_CONTENT.emailAddress}
                      </a>
                    </p>
                  </div>

                  {/* Waktu Respon */}
                  <div className="flex items-center gap-3 text-xs sm:text-[14px] text-[#0B3844]">
                    <div className="w-7 h-7 rounded-lg bg-[#E4EDE1] text-[#266B5A] flex items-center justify-center shrink-0">
                      <IconClock />
                    </div>
                    <p className="font-medium">
                      {CONTACT_CONTENT.responseLabel}{' '}
                      <span className="font-semibold">
                        {CONTACT_CONTENT.responseTime}
                      </span>
                    </p>
                  </div>
                </div>

                {/* Catatan Pendukung */}
                <p className="text-xs sm:text-[13.5px] text-[#10343E]/85 leading-relaxed mt-6">
                  {CONTACT_CONTENT.supportNote}
                </p>

                {/* Ikon Kanal Pendukung */}
                <div className="flex items-center gap-3.5 mt-7">
                  <span
                    title="Media Sosial SLIKU"
                    aria-hidden="true"
                    className="w-9 h-9 rounded-full bg-[#DCE7D8] text-[#266B5A] flex items-center justify-center"
                  >
                    <IconTwitter />
                  </span>

                  <a
                    href={`mailto:${CONTACT_CONTENT.emailAddress}`}
                    aria-label={`Kirim email ke ${CONTACT_CONTENT.emailAddress}`}
                    className="w-11 h-11 sm:w-9 sm:h-9 rounded-full bg-[#DCE7D8] hover:bg-[#CEDEC8] text-[#266B5A] flex items-center justify-center transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#266B5A]"
                  >
                    <IconSend />
                  </a>

                  <span
                    title="Lokasi SLIKU"
                    aria-hidden="true"
                    className="w-9 h-9 rounded-full bg-[#DCE7D8] text-[#266B5A] flex items-center justify-center"
                  >
                    <IconMapPin />
                  </span>
                </div>
              </div>
            </div>

            {/* KARTU KANAN (8 Kolom): Form Hubungi Kami */}
            <div
              id="form-hubungi-kami"
              className="lg:col-span-8 bg-[#FCFBF6] rounded-[28px] p-6 sm:p-8 shadow-[0_10px_30px_-6px_rgba(11,56,68,0.06)] border border-[#E2E6DA]"
            >
              <h3 className="text-xl sm:text-2xl font-extrabold text-[#0B3844] tracking-tight mb-5">
                {CONTACT_CONTENT.rightCardTitle}
              </h3>

              {isSubmitted && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mb-5 rounded-2xl bg-[#E7EFE5] border border-[#8EB996] px-4 py-3.5 flex items-center gap-3 text-xs sm:text-sm font-semibold text-[#0B3844]"
                >
                  <IconCheckCircle />
                  <span>{CONTACT_CONTENT.successMessage}</span>
                </div>
              )}

              <form noValidate onSubmit={handleSubmit} className="space-y-4">
                {/* Kolom 1: Nama */}
                <div>
                  <label
                    htmlFor="contactName"
                    className="block text-xs sm:text-sm font-bold text-[#0B3844] mb-1.5"
                  >
                    {CONTACT_CONTENT.nameLabel}
                  </label>
                  <input
                    ref={nameInputRef}
                    type="text"
                    id="contactName"
                    name="nama"
                    value={values.nama}
                    onChange={(e) => handleFieldChange('nama', e.target.value)}
                    placeholder={CONTACT_CONTENT.namePlaceholder}
                    aria-invalid={Boolean(errors.nama)}
                    aria-describedby={errors.nama ? 'contactName-error' : undefined}
                    className={`w-full h-11 px-4 rounded-xl bg-white border text-xs sm:text-sm text-[#0B3844] placeholder:text-[#4B6369]/55 focus:outline-none focus:ring-2 transition ${
                      errors.nama
                        ? 'border-[#B4472F] focus:border-[#B4472F] focus:ring-[#B4472F]/20'
                        : 'border-[#DDE2D6] focus:border-[#266B5A] focus:ring-[#266B5A]/15'
                    }`}
                  />
                  {errors.nama && (
                    <p
                      id="contactName-error"
                      role="alert"
                      className="mt-1.5 text-xs font-semibold text-[#B4472F]"
                    >
                      {errors.nama}
                    </p>
                  )}
                </div>

                {/* Kolom 2: Email */}
                <div>
                  <label
                    htmlFor="contactEmail"
                    className="block text-xs sm:text-sm font-bold text-[#0B3844] mb-1.5"
                  >
                    {CONTACT_CONTENT.emailFieldLabel}
                  </label>
                  <input
                    type="email"
                    id="contactEmail"
                    name="email"
                    value={values.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    placeholder={CONTACT_CONTENT.emailPlaceholder}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={
                      errors.email ? 'contactEmail-error' : undefined
                    }
                    className={`w-full h-11 px-4 rounded-xl bg-white border text-xs sm:text-sm text-[#0B3844] placeholder:text-[#4B6369]/55 focus:outline-none focus:ring-2 transition ${
                      errors.email
                        ? 'border-[#B4472F] focus:border-[#B4472F] focus:ring-[#B4472F]/20'
                        : 'border-[#DDE2D6] focus:border-[#266B5A] focus:ring-[#266B5A]/15'
                    }`}
                  />
                  {errors.email && (
                    <p
                      id="contactEmail-error"
                      role="alert"
                      className="mt-1.5 text-xs font-semibold text-[#B4472F]"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Kolom 3: Pesan */}
                <div>
                  <label
                    htmlFor="contactMessage"
                    className="block text-xs sm:text-sm font-bold text-[#0B3844] mb-1.5"
                  >
                    {CONTACT_CONTENT.messageLabel}
                  </label>
                  <textarea
                    id="contactMessage"
                    name="pesan"
                    rows={5}
                    value={values.pesan}
                    onChange={(e) => handleFieldChange('pesan', e.target.value)}
                    placeholder={CONTACT_CONTENT.messagePlaceholder}
                    aria-invalid={Boolean(errors.pesan)}
                    aria-describedby={
                      errors.pesan ? 'contactMessage-error' : undefined
                    }
                    className={`w-full p-4 rounded-xl bg-white border text-xs sm:text-sm text-[#0B3844] placeholder:text-[#4B6369]/55 focus:outline-none focus:ring-2 transition resize-y ${
                      errors.pesan
                        ? 'border-[#B4472F] focus:border-[#B4472F] focus:ring-[#B4472F]/20'
                        : 'border-[#DDE2D6] focus:border-[#266B5A] focus:ring-[#266B5A]/15'
                    }`}
                  />
                  {errors.pesan && (
                    <p
                      id="contactMessage-error"
                      role="alert"
                      className="mt-1.5 text-xs font-semibold text-[#B4472F]"
                    >
                      {errors.pesan}
                    </p>
                  )}
                </div>

                {/* Tombol Kirim */}
                <div className="pt-1">
                  <button
                    type="submit"
                    className="w-full min-h-[48px] bg-[#266B5A] hover:bg-[#1B5244] active:scale-[0.99] text-white font-bold text-sm py-3.5 px-6 rounded-full flex items-center justify-center gap-2.5 transition shadow-xs cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3844] focus-visible:ring-offset-2"
                  >
                    <span>{CONTACT_CONTENT.submitLabel}</span>
                    <IconSend className="w-4 h-4 shrink-0" />
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* ==================== BOTTOM HELP CTA BAR ==================== */}
          <div className="flex justify-center pt-1">
            <div className="w-full max-w-2xl rounded-2xl bg-[#E7ECE0] border border-[#D6DFCD] px-6 py-3.5 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-2.5 sm:gap-4 text-xs sm:text-sm text-center">
              <div className="flex items-center gap-2.5 text-[#0B3844] font-medium">
                <IconHeadphones />
                <span>{CONTACT_CONTENT.ctaPrompt}</span>
              </div>

              <span
                className="h-5 w-[1.5px] bg-[#266B5A] hidden sm:inline-block"
                aria-hidden="true"
              />

              <button
                type="button"
                onClick={handleFocusForm}
                className="inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-0 px-2 font-extrabold text-[#0B3844] underline underline-offset-4 hover:text-[#266B5A] transition rounded-md cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#266B5A]"
              >
                <span>{CONTACT_CONTENT.ctaLabel}</span>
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
