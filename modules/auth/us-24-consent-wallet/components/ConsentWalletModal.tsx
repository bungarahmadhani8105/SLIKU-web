'use client';

import React, { useCallback, useEffect, useId, useState } from 'react';
import {
  ConsentWalletRecipientItem,
  SHARE_LINKS_STORAGE_KEY,
  SHARE_LINKS_UPDATED_EVENT,
} from '../types/consentWallet';
import {
  readConsentWalletLinks,
  revokeShareLinkById,
} from '../utils/consentWalletStorage';

// ---------------------------------------------------------------------------
// Props
// ---------------------------------------------------------------------------

export interface ConsentWalletModalProps {
  isOpen: boolean;
  onClose: () => void;
}

// ---------------------------------------------------------------------------
// Inline SVG Icons (konsisten dengan desain SLIKU)
// ---------------------------------------------------------------------------

function IconShieldCheck({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      className={className}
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

function IconClose({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.3"
      strokeLinecap="round"
      viewBox="0 0 24 24"
    >
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

function IconInfo() {
  return (
    <svg
      className="w-4 h-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
    >
      <line x1="12" y1="16" x2="12" y2="12" />
      <line x1="12" y1="8" x2="12.01" y2="8" />
    </svg>
  );
}

function IconUsers() {
  return (
    <svg
      className="w-5 h-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
    >
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

function IconCheck({ className = 'w-3.5 h-3.5' }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function IconLandmark() {
  return (
    <svg
      className="w-5 h-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
    >
      <line x1="3" y1="22" x2="21" y2="22" />
      <line x1="6" y1="18" x2="6" y2="11" />
      <line x1="10" y1="18" x2="10" y2="11" />
      <line x1="14" y1="18" x2="14" y2="11" />
      <line x1="18" y1="18" x2="18" y2="11" />
      <polygon points="12 2 20 7 4 7" />
    </svg>
  );
}

function IconDatabase() {
  return (
    <svg
      className="w-3.5 h-3.5 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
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

function IconCalendar() {
  return (
    <svg
      className="w-3.5 h-3.5 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
    >
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  );
}

function IconTrash() {
  return (
    <svg
      className="w-3.5 h-3.5 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
    >
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      <line x1="10" y1="11" x2="10" y2="17" />
      <line x1="14" y1="11" x2="14" y2="17" />
    </svg>
  );
}

function IconWarningTriangle() {
  return (
    <svg
      className="w-8 h-8"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
    >
      <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
      <line x1="12" y1="9" x2="12" y2="13" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  );
}

// ---------------------------------------------------------------------------
// Main Component
// ---------------------------------------------------------------------------

export function ConsentWalletModal({
  isOpen,
  onClose,
}: ConsentWalletModalProps) {
  const titleId = useId();
  const confirmTitleId = useId();

  const [items, setItems] = useState<ConsentWalletRecipientItem[]>([]);
  const [revokeTarget, setRevokeTarget] =
    useState<ConsentWalletRecipientItem | null>(null);
  const [isRevoking, setIsRevoking] = useState(false);
  const [revokeError, setRevokeError] = useState<string | null>(null);
  const [successToast, setSuccessToast] = useState<string | null>(null);

  const loadLinks = useCallback(() => {
    setItems(readConsentWalletLinks());
  }, []);

  // Muat ulang data setiap kali modal dibuka
  useEffect(() => {
    if (!isOpen) return;
    loadLinks();
    setRevokeTarget(null);
    setIsRevoking(false);
    setRevokeError(null);
    setSuccessToast(null);
  }, [isOpen, loadLinks]);

  // Sinkronisasi perubahan storage dari tab lain atau aksi berbagi baru
  useEffect(() => {
    if (!isOpen || typeof window === 'undefined') return;
    const handleStorage = (e: StorageEvent) => {
      if (e.key === null || e.key === SHARE_LINKS_STORAGE_KEY) {
        loadLinks();
      }
    };
    const handleCustom = () => loadLinks();

    window.addEventListener('storage', handleStorage);
    window.addEventListener(SHARE_LINKS_UPDATED_EVENT, handleCustom);
    return () => {
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener(SHARE_LINKS_UPDATED_EVENT, handleCustom);
    };
  }, [isOpen, loadLinks]);

  // Lock body scroll selama modal terbuka
  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  // Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' || isRevoking) return;
      if (revokeTarget) {
        setRevokeTarget(null);
        setRevokeError(null);
      } else {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, isRevoking, revokeTarget, onClose]);

  const handleOpenRevokeConfirm = useCallback(
    (item: ConsentWalletRecipientItem) => {
      if (item.linkStatus !== 'ACTIVE') return;
      setRevokeTarget(item);
      setRevokeError(null);
    },
    []
  );

  const handleCancelRevoke = useCallback(() => {
    if (isRevoking) return;
    setRevokeTarget(null);
    setRevokeError(null);
  }, [isRevoking]);

  const handleConfirmRevoke = useCallback(() => {
    if (!revokeTarget || isRevoking) return;

    setIsRevoking(true);
    setRevokeError(null);

    try {
      const { updatedLinks } = revokeShareLinkById(
        revokeTarget.shareId,
        revokeTarget.recipientName
      );
      setItems(updatedLinks);
      setIsRevoking(false);
      setRevokeTarget(null);
      setSuccessToast('Akses berhasil dicabut.');
      setTimeout(() => {
        setSuccessToast((curr) =>
          curr === 'Akses berhasil dicabut.' ? null : curr
        );
      }, 3500);
    } catch {
      setIsRevoking(false);
      setRevokeError('Akses gagal dicabut. Silakan coba lagi.');
    }
  }, [revokeTarget, isRevoking]);

  if (!isOpen) return null;

  const totalRecipients = items.length;
  const activeCount = items.filter((item) => item.linkStatus === 'ACTIVE').length;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1B2D28]/55 backdrop-blur-[1.5px] flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onClick={() => {
        if (isRevoking) return;
        if (revokeTarget) {
          handleCancelRevoke();
        } else {
          onClose();
        }
      }}
    >
      <div
        className="w-full max-w-[820px] flex flex-col lg:flex-row items-center justify-center relative my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* ==================== PRIMARY MODAL: IZIN AKSES DATA ==================== */}
        <div
          className={`bg-white w-full max-w-[540px] rounded-[28px] p-6 sm:p-7 shadow-[0_25px_50px_-12px_rgba(10,45,57,0.35)] relative z-10 transition-transform duration-200 ${
            revokeTarget ? 'lg:-translate-x-16' : ''
          }`}
        >
          {/* Header modal */}
          <div className="flex items-start justify-between gap-3 mb-4">
            <div className="flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-full bg-[#DCF0E4] text-[#177A57] flex items-center justify-center shrink-0 mt-0.5">
                <IconShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h2
                  id={titleId}
                  className="text-xl sm:text-[22px] font-extrabold text-[#0B3844] tracking-tight leading-tight"
                >
                  Izin Akses Data
                </h2>
                <p className="text-xs sm:text-sm text-[#5A7178] mt-0.5">
                  Kelola pihak yang memiliki izin untuk melihat Paspor SLIKU
                  Anda.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              disabled={isRevoking}
              aria-label="Tutup dialog"
              className="p-1.5 text-[#0B3844] hover:bg-gray-100 rounded-full transition shrink-0 cursor-pointer disabled:opacity-40"
            >
              <IconClose />
            </button>
          </div>

          {/* Banner Info Mint: Kontrol akses Paspor SLIKU */}
          <div className="rounded-2xl bg-[#E7F4EC] border border-[#C6E2D1] px-4 py-3 flex items-center gap-3.5 mb-4">
            <div className="w-7 h-7 rounded-full bg-[#177A57] text-white flex items-center justify-center shrink-0">
              <IconInfo />
            </div>
            <div>
              <p className="text-xs sm:text-sm font-extrabold text-[#0B3844] leading-snug">
                Kontrol akses Paspor SLIKU
              </p>
              <p className="text-xs text-[#5A7178] mt-0.5">
                Anda dapat melihat dan mencabut izin akses kapan saja.
              </p>
            </div>
          </div>

          {/* 2 Kartu Ringkasan: Total Penerima & Akses Aktif */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-5">
            <div className="rounded-2xl border border-[#E2E8E4] bg-white p-4 flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-full bg-[#E5F4EA] text-[#177A57] flex items-center justify-center shrink-0">
                <IconUsers />
              </div>
              <div>
                <p className="text-xs font-bold text-[#0B3844]">
                  Total Penerima
                </p>
                <p className="text-2xl font-extrabold text-[#0B3844] leading-tight my-0.5">
                  {totalRecipients}
                </p>
                <p className="text-[11px] text-[#5A7178]">Pihak terdaftar</p>
              </div>
            </div>

            <div className="rounded-2xl border border-[#E2E8E4] bg-white p-4 flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-full bg-[#E5F4EA] flex items-center justify-center shrink-0">
                <div className="w-6 h-6 rounded-full bg-[#1E9E54] text-white flex items-center justify-center">
                  <IconCheck />
                </div>
              </div>
              <div>
                <p className="text-xs font-bold text-[#0B3844]">Akses Aktif</p>
                <p className="text-2xl font-extrabold text-[#0B3844] leading-tight my-0.5">
                  {activeCount}
                </p>
                <p className="text-[11px] text-[#5A7178]">
                  Tautan masih berlaku
                </p>
              </div>
            </div>
          </div>

          {/* Daftar Penerima */}
          <div className="mb-5">
            <div className="flex items-center gap-2.5 mb-3">
              <h3 className="text-sm sm:text-base font-extrabold text-[#0B3844]">
                Daftar Penerima
              </h3>
              <span className="bg-[#D8F3DE] text-[#156A3C] text-xs font-extrabold px-2.5 py-0.5 rounded-full">
                {activeCount} Aktif
              </span>
            </div>

            {items.length === 0 ? (
              <div className="rounded-2xl border border-[#E2E8E4] bg-[#FAFBF9] px-5 py-8 text-center">
                <div className="w-11 h-11 rounded-full bg-[#E5F4EA] text-[#177A57] flex items-center justify-center mx-auto mb-3">
                  <IconShieldCheck className="w-5 h-5" />
                </div>
                <p className="text-xs sm:text-sm font-semibold text-[#5A7178]">
                  Belum ada pihak yang memiliki akses Paspor SLIKU.
                </p>
              </div>
            ) : (
              <div className="rounded-2xl border border-[#E2E8E4] bg-white divide-y divide-[#E9EFEA] max-h-[260px] overflow-y-auto">
                {items.map((item) => {
                  const isActive = item.linkStatus === 'ACTIVE';
                  const isRevoked = item.linkStatus === 'REVOKED';

                  return (
                    <div
                      key={item.shareId}
                      className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                        <div className="w-11 h-11 rounded-full bg-[#E3F3EA] text-[#177A57] flex items-center justify-center shrink-0">
                          <IconLandmark />
                        </div>
                        <div className="min-w-0">
                          <h4 className="text-sm font-extrabold text-[#0B3844] leading-tight truncate">
                            {item.recipientName}
                          </h4>
                          <div className="mt-1 space-y-0.5 text-xs text-[#5A7178] font-medium">
                            <p className="flex items-center gap-1.5">
                              <IconDatabase />
                              <span>
                                Data:{' '}
                                <strong className="text-[#0B3844] font-semibold">
                                  {item.dataScopeLabel}
                                </strong>
                              </span>
                            </p>
                            <p className="flex items-center gap-1.5">
                              <IconCalendar />
                              <span>
                                Masa akses:{' '}
                                <strong className="text-[#0B3844] font-semibold">
                                  {item.durationLabel}
                                </strong>
                              </span>
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                        {isActive ? (
                          <span className="inline-flex items-center gap-1.5 bg-[#D8F3DE] text-[#156A3C] text-xs font-bold px-3 py-1 rounded-full">
                            <span className="w-2 h-2 rounded-full bg-[#1E9E54]" />
                            <span>Aktif</span>
                          </span>
                        ) : isRevoked ? (
                          <span className="inline-flex items-center gap-1.5 bg-gray-100 text-gray-500 text-xs font-bold px-3 py-1 rounded-full">
                            <span className="w-2 h-2 rounded-full bg-gray-400" />
                            <span>Dicabut</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 bg-amber-50 text-amber-700 text-xs font-bold px-3 py-1 rounded-full">
                            <span className="w-2 h-2 rounded-full bg-amber-500" />
                            <span>Kedaluwarsa</span>
                          </span>
                        )}

                        {isActive && (
                          <button
                            type="button"
                            onClick={() => handleOpenRevokeConfirm(item)}
                            className="inline-flex items-center gap-1.5 bg-[#FFF1F0] hover:bg-[#FFE4E1] border border-[#F5C6C3] text-[#C92A2A] text-xs font-bold px-3 py-1.5 rounded-xl transition cursor-pointer"
                          >
                            <IconTrash />
                            <span>Cabut Akses</span>
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Footer modal */}
          <div className="flex justify-end">
            <button
              type="button"
              onClick={onClose}
              disabled={isRevoking}
              className="bg-white hover:bg-gray-50 border border-[#0B3844]/70 text-[#0B3844] text-xs sm:text-sm font-bold px-7 py-2.5 rounded-full transition cursor-pointer disabled:opacity-40"
            >
              Tutup
            </button>
          </div>
        </div>

        {/* ==================== DIALOG KONFIRMASI: CABUT IZIN AKSES? ==================== */}
        {revokeTarget && (
          <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby={confirmTitleId}
            className="bg-white w-full max-w-[330px] rounded-[26px] p-6 shadow-[0_20px_45px_-10px_rgba(10,45,57,0.32)] border border-[#E8ECEA] relative z-20 mt-4 lg:mt-0 lg:absolute lg:right-2"
          >
            {/* Tombol tutup (X) */}
            <button
              type="button"
              onClick={handleCancelRevoke}
              disabled={isRevoking}
              aria-label="Tutup konfirmasi"
              className="absolute top-4 right-4 p-1.5 text-[#0B3844] hover:bg-gray-100 rounded-full transition cursor-pointer disabled:opacity-40"
            >
              <IconClose className="w-4 h-4" />
            </button>

            {/* Ikon Peringatan Merah */}
            <div className="flex flex-col items-center text-center pt-1">
              <div className="w-16 h-16 rounded-full bg-[#FADBD8] text-[#D9382E] flex items-center justify-center mb-4">
                <IconWarningTriangle />
              </div>

              <h3
                id={confirmTitleId}
                className="text-lg sm:text-xl font-extrabold text-[#0B3844] tracking-tight"
              >
                Cabut Izin Akses?
              </h3>

              <p className="text-xs sm:text-[13px] font-medium text-[#0B3844]/90 mt-2.5 leading-relaxed">
                Apakah Anda yakin ingin mencabut akses Paspor SLIKU untuk{' '}
                <span className="font-extrabold">
                  {revokeTarget.recipientName}
                </span>
                ?
              </p>

              <p className="text-[11px] sm:text-xs text-[#5A7178] mt-2 leading-relaxed">
                Setelah dicabut, pihak tersebut tidak dapat lagi membuka tautan
                Paspor SLIKU Anda.
              </p>
            </div>

            {/* Pesan gagal + opsi Coba Lagi bila penyimpanan gagal */}
            {revokeError && (
              <div
                role="alert"
                className="mt-4 rounded-xl bg-red-50 border border-red-200 px-3 py-2.5 text-xs text-red-800 flex items-center justify-between gap-2"
              >
                <span className="font-medium">{revokeError}</span>
                <button
                  type="button"
                  onClick={handleConfirmRevoke}
                  disabled={isRevoking}
                  className="shrink-0 font-bold text-red-700 hover:text-red-900 underline cursor-pointer"
                >
                  Coba Lagi
                </button>
              </div>
            )}

            {/* Tombol Batal & Ya, Cabut Akses */}
            <div className="grid grid-cols-2 gap-2.5 mt-5">
              <button
                type="button"
                onClick={handleCancelRevoke}
                disabled={isRevoking}
                className="w-full bg-white hover:bg-gray-50 border border-[#0B3844]/70 text-[#0B3844] text-xs sm:text-[13px] font-bold py-2.5 px-3 rounded-full transition cursor-pointer disabled:opacity-40"
              >
                Batal
              </button>

              <button
                type="button"
                onClick={handleConfirmRevoke}
                disabled={isRevoking}
                className="w-full bg-[#D92D20] hover:bg-[#B42318] text-white text-xs sm:text-[13px] font-bold py-2.5 px-3 rounded-full transition shadow-sm cursor-pointer disabled:opacity-60"
              >
                {isRevoking ? 'Mencabut...' : 'Ya, Cabut Akses'}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Toast Notifikasi Sukses */}
      {successToast && (
        <div
          role="status"
          className="fixed bottom-6 right-6 z-[60] bg-[#0B3844] text-white text-xs sm:text-sm font-semibold px-5 py-3 rounded-2xl shadow-lg flex items-center gap-2.5"
        >
          <span className="w-5 h-5 rounded-full bg-[#1E9E54] text-white flex items-center justify-center shrink-0">
            <IconCheck className="w-3 h-3" />
          </span>
          <span>{successToast}</span>
        </div>
      )}
    </div>
  );
}
