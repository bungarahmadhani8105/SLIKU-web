'use client';

import React, { useCallback, useEffect, useId, useState } from 'react';
import {
  CONSENT_STATEMENT_TEXT,
  ConsentAuditLog,
  ConsentTargetEntityType,
} from '../types/consent';
import { saveConsentAuditLog } from '../utils/consentStorage';

// ---------------------------------------------------------------------------
// Props
// ---------------------------------------------------------------------------

export interface ConsentModalProps {
  isOpen: boolean;
  targetEntityType?: ConsentTargetEntityType;
  targetEntityId: string;
  passportId?: string;
  shareScope?: {
    recipient_name: string;
    data_scope: string;
    duration_label: string;
    duration_days: number;
  };
  onConfirmSuccess: (auditLog: ConsentAuditLog) => void;
  onCancel: () => void;
}

// ---------------------------------------------------------------------------
// Icons (inline SVG konsisten dengan modul auth SLIKU)
// ---------------------------------------------------------------------------

function IconClose() {
  return (
    <svg
      className="w-5 h-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      viewBox="0 0 24 24"
    >
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

function IconLock() {
  return (
    <svg
      className="w-6 h-6"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
    >
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
      <circle cx="12" cy="16" r="1" fill="currentColor" />
    </svg>
  );
}

function IconTarget() {
  return (
    <svg
      className="w-4 h-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
    >
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" />
    </svg>
  );
}

function IconDatabase() {
  return (
    <svg
      className="w-4 h-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
    >
      <ellipse cx="12" cy="5" rx="8" ry="3" />
      <path d="M4 5v6c0 1.66 3.58 3 8 3s8-1.34 8-3V5" />
      <path d="M4 11v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6" />
    </svg>
  );
}

function IconShieldCheck() {
  return (
    <svg
      className="w-4 h-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <polyline points="9 12 11 14 15 10" />
    </svg>
  );
}

function IconAlert() {
  return (
    <svg
      className="w-4 h-4 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
    >
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="8" x2="12" y2="12" />
      <line x1="12" y1="16" x2="12.01" y2="16" />
    </svg>
  );
}

// ---------------------------------------------------------------------------
// Sub-components
// ---------------------------------------------------------------------------

function ConsentIllustration() {
  return (
    <div className="relative w-28 h-20 flex items-center justify-center mb-3" aria-hidden="true">
      {/* Accent rays top-left */}
      <span className="absolute left-2 top-2 w-1 h-3 rounded-full bg-[#77B98E] -rotate-45" />
      <span className="absolute left-0 top-6 w-1 h-2.5 rounded-full bg-[#9AC798] -rotate-[70deg]" />

      {/* Soft mint backdrop */}
      <div className="w-20 h-20 rounded-full bg-[#DCF0E4]/85 flex items-center justify-center relative">
        <span className="absolute -left-2 bottom-2 w-6 h-8 rounded-full bg-[#B9E2C9]/75 -rotate-12" />
        <span className="absolute -right-2 bottom-2 w-6 h-8 rounded-full bg-[#B9E2C9]/75 rotate-12" />

        {/* Green shield + white lock */}
        <div className="w-12 h-14 bg-[#197B56] rounded-t-xl rounded-b-[24px] flex items-center justify-center text-white shadow-sm relative z-10">
          <IconLock />
        </div>
      </div>
    </div>
  );
}

function ConsentInformationSection() {
  const clauses = [
    {
      title: 'Tujuan Pemrosesan Data',
      description:
        'Data digunakan untuk membuat dan/atau membagikan resume finansial usaha.',
      icon: <IconTarget />,
    },
    {
      title: 'Cakupan Data',
      description:
        'Data skor, Confidence, faktor penilaian, dan informasi lainnya sesuai izin yang dipilih.',
      icon: <IconDatabase />,
    },
    {
      title: 'Hak Pengguna',
      description:
        'Anda dapat mencabut izin berbagi data kapan saja melalui pengaturan akun.',
      icon: <IconShieldCheck />,
    },
  ];

  return (
    <div className="rounded-2xl bg-[#E7F4EC] border border-[#CBE4D4] p-4 sm:p-5 space-y-4 mb-5">
      {clauses.map(clause => (
        <div key={clause.title} className="flex items-start gap-3.5">
          <div className="w-8 h-8 rounded-full bg-white text-[#197B56] flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
            {clause.icon}
          </div>
          <div>
            <h3 className="text-xs sm:text-sm font-extrabold text-[#0B3844] leading-tight">
              {clause.title}
            </h3>
            <p className="text-xs text-[#10343E]/80 mt-0.5 leading-relaxed">
              {clause.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

interface ConsentCheckboxProps {
  id: string;
  checked: boolean;
  disabled: boolean;
  onChange: (checked: boolean) => void;
}

function ConsentCheckbox({
  id,
  checked,
  disabled,
  onChange,
}: ConsentCheckboxProps) {
  return (
    <label
      htmlFor={id}
      className="flex items-start gap-3 cursor-pointer select-none mb-5"
    >
      <input
        id={id}
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={e => onChange(e.target.checked)}
        className="mt-0.5 w-5 h-5 rounded-md border-2 border-[#197B56] text-[#197B56] accent-[#197B56] cursor-pointer shrink-0 disabled:cursor-not-allowed"
      />
      <span className="text-xs sm:text-sm font-semibold text-[#0B3844] leading-snug">
        {CONSENT_STATEMENT_TEXT}
      </span>
    </label>
  );
}

// ---------------------------------------------------------------------------
// Main Consent Modal (US-22)
// ---------------------------------------------------------------------------

export function ConsentModal({
  isOpen,
  targetEntityType = 'SHARE_LINK',
  targetEntityId,
  passportId,
  shareScope,
  onConfirmSuccess,
  onCancel,
}: ConsentModalProps) {
  const checkboxId = useId();
  const titleId = useId();

  // Wajib tidak tercentang secara default (UU PDP compliance)
  const [isConsentChecked, setIsConsentChecked] = useState(false);
  const [isSavingConsent, setIsSavingConsent] = useState(false);
  const [consentSaveError, setConsentSaveError] = useState<string | null>(null);

  // Reset state setiap kali modal dibuka (selalu unchecked secara default)
  useEffect(() => {
    if (isOpen) {
      setIsConsentChecked(false);
      setIsSavingConsent(false);
      setConsentSaveError(null);
    }
  }, [isOpen]);

  // Escape key untuk membatalkan dan kembali ke US-21
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isSavingConsent) {
        onCancel();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, isSavingConsent, onCancel]);

  const handleSubmitConsent = useCallback(() => {
    if (!isConsentChecked || isSavingConsent) return;

    setIsSavingConsent(true);
    setConsentSaveError(null);

    try {
      const auditLog = saveConsentAuditLog({
        targetEntityType,
        targetEntityId,
        isConsented: isConsentChecked,
        passportId,
        shareScope,
      });

      setIsSavingConsent(false);
      onConfirmSuccess(auditLog);
    } catch {
      setIsSavingConsent(false);
      setConsentSaveError(
        'Persetujuan belum berhasil disimpan. Silakan coba kembali.'
      );
    }
  }, [
    isConsentChecked,
    isSavingConsent,
    targetEntityType,
    targetEntityId,
    passportId,
    shareScope,
    onConfirmSuccess,
  ]);

  if (!isOpen) return null;

  const isPrimaryDisabled = !isConsentChecked || isSavingConsent;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
    >
      {/* Dimmed overlay backdrop */}
      <div
        className="absolute inset-0 bg-[#1F302C]/50 backdrop-blur-[1.5px]"
        onClick={() => {
          if (!isSavingConsent) onCancel();
        }}
        aria-hidden="true"
      />

      {/* Modal card */}
      <div className="relative z-10 bg-white w-full max-w-[460px] max-h-[92vh] overflow-y-auto rounded-[28px] p-6 sm:p-8 shadow-[0_25px_50px_-12px_rgba(10,45,57,0.35)]">
        {/* Tombol tutup (X) kanan atas */}
        <button
          type="button"
          onClick={onCancel}
          disabled={isSavingConsent}
          aria-label="Tutup modal"
          className="absolute top-5 right-5 p-1.5 text-[#0B3844] hover:bg-gray-100 rounded-full transition z-20 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <IconClose />
        </button>

        {/* Ilustrasi Shield / Padlock + Judul + Deskripsi */}
        <div className="flex flex-col items-center text-center mb-4">
          <ConsentIllustration />

          <h2
            id={titleId}
            className="text-xl sm:text-[23px] font-extrabold text-[#0B3844] tracking-tight leading-snug max-w-xs"
          >
            Persetujuan Penggunaan Data Paspor SLIKU
          </h2>

          <p className="text-xs sm:text-sm text-[#0B3844]/85 mt-2 leading-relaxed max-w-sm">
            Sebelum melanjutkan, mohon baca dan setujui pernyataan penggunaan
            data berikut:
          </p>
        </div>

        {/* Kotak Mint berisi 3 poin pernyataan */}
        <ConsentInformationSection />

        {/* Checkbox Persetujuan Eksplisit (unchecked by default) */}
        <ConsentCheckbox
          id={checkboxId}
          checked={isConsentChecked}
          disabled={isSavingConsent}
          onChange={checked => {
            setIsConsentChecked(checked);
            if (consentSaveError) setConsentSaveError(null);
          }}
        />

        {/* Pesan gagal + opsi Coba Lagi jika penyimpanan audit log gagal */}
        {consentSaveError && (
          <div
            role="alert"
            className="mb-4 rounded-xl bg-red-50 border border-red-200 px-3.5 py-3 flex items-start justify-between gap-3 text-xs text-red-800"
          >
            <div className="flex items-start gap-2">
              <span className="text-red-600 mt-0.5">
                <IconAlert />
              </span>
              <span className="font-medium leading-relaxed">
                {consentSaveError}
              </span>
            </div>
            <button
              type="button"
              onClick={handleSubmitConsent}
              disabled={!isConsentChecked || isSavingConsent}
              className="shrink-0 font-bold text-red-700 hover:text-red-900 underline cursor-pointer disabled:opacity-50"
            >
              Coba Lagi
            </button>
          </div>
        )}

        {/* Action Buttons */}
        <div className="space-y-3 text-center">
          <button
            type="button"
            disabled={isPrimaryDisabled}
            onClick={handleSubmitConsent}
            className={
              isPrimaryDisabled
                ? 'w-full bg-[#A6B3AE] text-white font-bold text-sm py-3.5 px-6 rounded-full cursor-not-allowed transition'
                : 'w-full bg-[#177A57] hover:bg-[#115E43] text-white font-bold text-sm py-3.5 px-6 rounded-full cursor-pointer transition shadow-sm'
            }
          >
            {isSavingConsent ? 'Menyimpan Persetujuan...' : 'Setujui & Lanjutkan'}
          </button>

          <button
            type="button"
            onClick={onCancel}
            disabled={isSavingConsent}
            className="inline-block text-xs sm:text-sm font-extrabold text-[#177A57] hover:text-[#0B3844] transition py-1 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Batal
          </button>
        </div>
      </div>
    </div>
  );
}
