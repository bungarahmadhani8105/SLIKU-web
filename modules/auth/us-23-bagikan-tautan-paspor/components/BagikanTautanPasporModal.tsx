'use client';

import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import { ActiveShareLinkDetails } from '../types/shareLink';
import {
  readActiveShareLink,
  recordShareActivity,
} from '../utils/shareLinkStorage';

// ---------------------------------------------------------------------------
// Props
// ---------------------------------------------------------------------------

export interface BagikanTautanPasporModalProps {
  isOpen: boolean;
  shareId?: string;
  storeName?: string;
  onClose: () => void;
}

// ---------------------------------------------------------------------------
// Inline SVG Icons (sesuai mockup-23.png & mockup-23.html)
// ---------------------------------------------------------------------------

function IconClose() {
  return (
    <svg
      className="w-5 h-5"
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

function IconLink({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
    >
      <path d="M9 17H7A5 5 0 0 1 7 7h2" />
      <path d="M15 7h2a5 5 0 1 1 0 10h-2" />
      <line x1="8" y1="12" x2="16" y2="12" />
    </svg>
  );
}

function IconCopy() {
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
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  );
}

function IconShare() {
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
      <circle cx="18" cy="5" r="3" />
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="19" r="3" />
      <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
      <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
    </svg>
  );
}

function IconInfo() {
  return (
    <svg
      className="w-3 h-3"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
    >
      <line x1="12" y1="16" x2="12" y2="12" />
      <line x1="12" y1="8" x2="12.01" y2="8" />
    </svg>
  );
}

function IconCheckCircle() {
  return (
    <svg
      className="w-4 h-4 text-[#6EE7B7] shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
    >
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  );
}

function PassportLinkIllustration() {
  return (
    <div
      className="relative w-32 h-24 flex items-center justify-center mb-3"
      aria-hidden="true"
    >
      {/* Accent green sparkle lines */}
      <span className="absolute left-3 top-3 w-1 h-3 rounded-full bg-[#6AB583] -rotate-45" />
      <span className="absolute left-1 top-7 w-1 h-2.5 rounded-full bg-[#8CCBA0] -rotate-[72deg]" />
      <span className="absolute right-3 top-2.5 w-1 h-3 rounded-full bg-[#6AB583] rotate-45" />
      <span className="absolute right-1 top-6.5 w-1 h-2.5 rounded-full bg-[#8CCBA0] rotate-[72deg]" />

      {/* Mint foliage circle backdrop */}
      <div className="w-24 h-24 rounded-full bg-[#DCF0E4]/85 flex items-center justify-center relative">
        <span className="absolute -left-2 bottom-2 w-7 h-9 rounded-full bg-[#B9E2C9]/70 -rotate-12" />
        <span className="absolute -right-2 bottom-2 w-7 h-9 rounded-full bg-[#B9E2C9]/70 rotate-12" />

        {/* SLIKU document card */}
        <div className="w-14 h-16 bg-white rounded-xl border border-[#CBE4D4] shadow-sm flex flex-col items-center justify-center p-1.5 relative z-10">
          <div className="w-6 h-6 rounded-full border border-[#197B56] flex items-center justify-center text-[#197B56] font-extrabold text-[10px]">
            S
          </div>
          <span className="text-[8px] font-extrabold text-[#0B3844] mt-0.5 tracking-tight">
            SLIKU
          </span>
          <div className="w-8 h-0.5 bg-gray-200 rounded mt-1" />
          <div className="w-6 h-0.5 bg-gray-200 rounded mt-0.5" />
        </div>

        {/* Dark teal link circle badge (#09555B) */}
        <div className="w-9 h-9 rounded-full bg-[#09555B] text-white flex items-center justify-center shadow-md absolute bottom-1.5 right-1 z-20 ring-2 ring-white">
          <IconLink className="w-4 h-4" />
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Main Component (US-23)
// ---------------------------------------------------------------------------

export function BagikanTautanPasporModal({
  isOpen,
  shareId,
  storeName,
  onClose,
}: BagikanTautanPasporModalProps) {
  const titleId = useId();
  const urlSpanRef = useRef<HTMLSpanElement | null>(null);

  const [shareDetails, setShareDetails] =
    useState<ActiveShareLinkDetails | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [isCopiedBtn, setIsCopiedBtn] = useState(false);
  const [copyError, setCopyError] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const loadShareLink = useCallback(() => {
    try {
      const details = readActiveShareLink(shareId);
      setShareDetails(details);
      setLoadError(null);
    } catch {
      setShareDetails(null);
      setLoadError('Data tautan gagal dimuat. Silakan coba lagi.');
    }
  }, [shareId]);

  useEffect(() => {
    if (!isOpen) return;
    loadShareLink();
    setIsCopiedBtn(false);
    setCopyError(null);
    setToastMessage(null);
  }, [isOpen, loadShareLink]);

  // Escape key closes modal without deleting saved link/consent
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage((prev) => (prev === message ? null : prev));
    }, 3200);
  }, []);

  const selectUrlText = useCallback(() => {
    if (typeof window === 'undefined' || !urlSpanRef.current) return;
    try {
      const selection = window.getSelection();
      if (!selection) return;
      const range = document.createRange();
      range.selectNodeContents(urlSpanRef.current);
      selection.removeAllRanges();
      selection.addRange(range);
    } catch {
      /* silent */
    }
  }, []);

  const handleCopyLink = useCallback(async () => {
    if (!shareDetails || shareDetails.linkStatus !== 'ACTIVE') return;

    setCopyError(null);

    try {
      if (
        typeof navigator === 'undefined' ||
        !navigator.clipboard ||
        typeof navigator.clipboard.writeText !== 'function'
      ) {
        throw new Error('Clipboard API tidak tersedia.');
      }

      await navigator.clipboard.writeText(shareDetails.shareUrl);

      const { copyCount, lastCopiedAt } = recordShareActivity({
        shareId: shareDetails.shareId,
        actionType: 'COPY_LINK',
        channelHint: 'CLIPBOARD',
      });

      setShareDetails((prev) =>
        prev ? { ...prev, copyCount, lastCopiedAt } : prev
      );
      setIsCopiedBtn(true);
      showToast('Tautan Paspor berhasil disalin.');
      setTimeout(() => setIsCopiedBtn(false), 2200);
    } catch {
      setIsCopiedBtn(false);
      selectUrlText();
      setCopyError(
        'Tautan belum berhasil disalin. Silakan salin tautan secara manual.'
      );
    }
  }, [shareDetails, selectUrlText, showToast]);

  const handleBagikanLainnya = useCallback(async () => {
    if (!shareDetails || shareDetails.linkStatus !== 'ACTIVE') return;

    if (
      typeof navigator !== 'undefined' &&
      typeof navigator.share === 'function'
    ) {
      try {
        await navigator.share({
          title: storeName
            ? `Paspor SLIKU - ${storeName}`
            : 'Paspor SLIKU',
          text: 'Lihat resume finansial Paspor SLIKU melalui tautan berikut:',
          url: shareDetails.shareUrl,
        });

        const { copyCount, lastCopiedAt } = recordShareActivity({
          shareId: shareDetails.shareId,
          actionType: 'NATIVE_SHARE',
          channelHint: 'OS_SHARE_SHEET',
        });

        setShareDetails((prev) =>
          prev ? { ...prev, copyCount, lastCopiedAt } : prev
        );
        return;
      } catch (err) {
        // Jika pengguna menutup share sheet sendiri (AbortError), jangan fallback/tampilkan error
        if (err instanceof Error && err.name === 'AbortError') {
          return;
        }
        // Error selain pembatalan user -> fallback salin tautan
      }
    }

    // Fallback bila perangkat/browser tidak mendukung Web Share API
    await handleCopyLink();
  }, [shareDetails, storeName, handleCopyLink]);

  if (!isOpen) return null;

  const isLinkActive = shareDetails?.linkStatus === 'ACTIVE';

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1B2C28]/55 backdrop-blur-[1.5px] flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onClick={onClose}
    >
      <div
        className="bg-white w-full max-w-[440px] rounded-[28px] p-6 sm:p-8 shadow-[0_25px_50px_-12px_rgba(10,45,57,0.38)] relative overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Tombol tutup (X) di kanan atas */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup modal"
          className="absolute top-5 right-5 p-1.5 text-[#0B3844] hover:bg-gray-100 rounded-full transition z-20 cursor-pointer"
        >
          <IconClose />
        </button>

        {/* Ilustrasi Dokumen SLIKU + Lencana Tautan Dark Teal */}
        <div className="flex flex-col items-center text-center mb-5">
          <PassportLinkIllustration />

          <h2
            id={titleId}
            className="text-xl sm:text-[23px] font-extrabold text-[#0B3844] tracking-tight leading-tight"
          >
            Bagikan Tautan Paspor
          </h2>

          <p className="text-xs sm:text-sm text-[#0B3844]/85 mt-2 leading-relaxed max-w-xs">
            Paspor SLIKU Anda siap dibagikan.
            <br />
            Salin tautan atau bagikan melalui aplikasi pilihan Anda.
          </p>
        </div>

        {/* Kondisi gagal memuat tautan */}
        {loadError ? (
          <div
            role="alert"
            className="rounded-2xl bg-red-50 border border-red-200 p-4 mb-5 text-center space-y-3"
          >
            <p className="text-xs sm:text-sm font-semibold text-red-800">
              {loadError}
            </p>
            <button
              type="button"
              onClick={loadShareLink}
              className="inline-flex items-center justify-center px-5 py-2 rounded-full bg-[#09555B] hover:bg-[#064146] text-white text-xs font-bold transition cursor-pointer"
            >
              Coba Lagi
            </button>
          </div>
        ) : (
          <>
            {/* Kotak Mint: Tautan Unik Paspor */}
            <div className="rounded-2xl bg-[#E7F4EC] border border-[#CBE4D4] p-4 mb-5">
              <p className="text-xs sm:text-sm font-extrabold text-[#0B3844] mb-2.5">
                Tautan Unik Paspor
              </p>

              <div className="bg-white rounded-xl border border-[#D4E7DC] px-3 py-2.5 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="text-[#0B3844] shrink-0">
                    <IconLink className="w-4 h-4" />
                  </span>
                  <span
                    ref={urlSpanRef}
                    onClick={selectUrlText}
                    className="text-xs sm:text-[13px] font-semibold text-[#0B3844] truncate select-all cursor-text"
                  >
                    {shareDetails?.shareUrl}
                  </span>
                </div>

                {isLinkActive ? (
                  <span className="inline-flex items-center gap-1.5 bg-[#D8F3DC] text-[#187942] text-[11px] font-bold px-2.5 py-1 rounded-full shrink-0">
                    <span className="w-2 h-2 rounded-full bg-[#1E9E54]" />
                    <span>Tautan aktif</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 bg-red-100 text-red-700 text-[11px] font-bold px-2.5 py-1 rounded-full shrink-0">
                    <span className="w-2 h-2 rounded-full bg-red-600" />
                    <span>
                      {shareDetails?.linkStatus === 'REVOKED'
                        ? 'Dicabut'
                        : 'Kedaluwarsa'}
                    </span>
                  </span>
                )}
              </div>

              {!isLinkActive && shareDetails && (
                <p className="mt-2.5 text-xs font-medium text-red-700 leading-relaxed">
                  Tautan ini sudah tidak berlaku. Tutup jendela ini dan buat
                  tautan berbagi baru melalui pengaturan berbagi Paspor SLIKU.
                </p>
              )}
            </div>

            {/* Pesan fallback jika Copy Link gagal */}
            {copyError && (
              <div
                role="alert"
                className="rounded-xl bg-amber-50 border border-amber-200 px-3.5 py-2.5 mb-4 text-xs font-medium text-amber-900 leading-relaxed"
              >
                {copyError}
              </div>
            )}

            {/* Action Buttons */}
            <div className="space-y-3 mb-4">
              {/* Primary CTA: Copy Link */}
              <button
                type="button"
                onClick={handleCopyLink}
                disabled={!isLinkActive}
                className="w-full bg-[#09555B] hover:bg-[#064146] disabled:bg-[#A6B3AE] disabled:cursor-not-allowed text-white font-bold text-sm py-3.5 px-6 rounded-full inline-flex items-center justify-center gap-2.5 transition shadow-sm cursor-pointer"
              >
                <IconCopy />
                <span>{isCopiedBtn ? 'Tersalin ✓' : 'Copy Link'}</span>
              </button>

              {/* Secondary CTA: Bagikan Lainnya */}
              <button
                type="button"
                onClick={handleBagikanLainnya}
                disabled={!isLinkActive}
                className="w-full bg-white hover:bg-[#F3FAF6] disabled:opacity-50 disabled:cursor-not-allowed border border-[#177A57] text-[#0E6856] font-bold text-sm py-3.5 px-6 rounded-full inline-flex items-center justify-center gap-2.5 transition cursor-pointer"
              >
                <IconShare />
                <span>Bagikan Lainnya</span>
              </button>
            </div>

            {/* Footer Info Note */}
            <div className="flex items-start justify-center gap-2.5 text-left px-2 pt-1">
              <div className="w-5 h-5 rounded-full border border-[#177A57] text-[#177A57] flex items-center justify-center shrink-0 mt-0.5">
                <IconInfo />
              </div>
              <p className="text-[11px] sm:text-xs text-[#3F5A5E] leading-snug">
                Tautan dapat dibagikan melalui WhatsApp, Email, Telegram, dan
                aplikasi lainnya.
              </p>
            </div>
          </>
        )}
      </div>

      {/* Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-6 right-6 z-[60] bg-[#0B3844] text-white text-xs sm:text-sm font-semibold px-5 py-3 rounded-2xl shadow-lg flex items-center gap-2.5"
        >
          <IconCheckCircle />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
