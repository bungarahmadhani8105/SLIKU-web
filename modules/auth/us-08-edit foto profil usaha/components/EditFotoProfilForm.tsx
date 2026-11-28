'use client';

import React, { useEffect, useRef, useState } from 'react';
import { fileToProfileLogoDataUrl } from '../../../../shared/utils/profileStorage';

const MAX_AVATAR_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB
const ALLOWED_IMAGE_MIMES = ['image/jpeg', 'image/png'];
const ALLOWED_IMAGE_EXTS = ['.jpg', '.jpeg', '.png'];

export interface ProfileAvatarUploaderProps {
  logoUrl: string | null;
  storeName: string;
  hasUnsavedChange?: boolean;
  errorMessage?: string;
  autoOpenPicker?: boolean;
  onChangeLogoUrl: (nextLogoUrl: string | null) => void;
  onErrorChange: (message: string) => void;
  onSaveLogoImmediately?: (nextLogoUrl: string | null) => void;
  onRevertPendingLogo?: () => void;
}

export function ProfileAvatarUploader({
  logoUrl,
  storeName,
  hasUnsavedChange = false,
  errorMessage = '',
  autoOpenPicker = false,
  onChangeLogoUrl,
  onErrorChange,
  onSaveLogoImmediately,
  onRevertPendingLogo,
}: ProfileAvatarUploaderProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    if (autoOpenPicker && fileInputRef.current) {
      fileInputRef.current.focus();
    }
  }, [autoOpenPicker]);

  const openFilePicker = () => {
    if (!isProcessing) {
      fileInputRef.current?.click();
    }
  };

  const handleSelectPhoto = async (file: File | undefined) => {
    if (!file) return;
    onErrorChange('');

    const lowerName = file.name.toLowerCase();
    const validExt = ALLOWED_IMAGE_EXTS.some((ext) => lowerName.endsWith(ext));
    const validMime = ALLOWED_IMAGE_MIMES.includes(file.type);

    if ((!validExt && !validMime) || file.size > MAX_AVATAR_SIZE_BYTES) {
      onErrorChange('Format foto harus JPG atau PNG dengan ukuran maksimal 5 MB.');
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    setIsProcessing(true);
    try {
      const dataUrl = await fileToProfileLogoDataUrl(file);
      onChangeLogoUrl(dataUrl);
    } catch {
      onErrorChange('Gagal memproses foto profil. Silakan coba lagi.');
    } finally {
      setIsProcessing(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  return (
    <div className="shrink-0 flex flex-col items-center">
      <input
        ref={fileInputRef}
        type="file"
        accept=".jpg,.jpeg,.png,image/jpeg,image/png"
        onChange={(e) => void handleSelectPhoto(e.target.files?.[0])}
        className="hidden"
      />

      <div className="relative">
        <button
          type="button"
          onClick={openFilePicker}
          aria-label="Unggah atau ganti foto profil usaha"
          className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#DCE1E2] border-4 border-[#F4F2E8] flex items-center justify-center overflow-hidden shadow-2xs cursor-pointer group focus:outline-none focus:ring-2 focus:ring-[#0B3844]/40"
        >
          {logoUrl ? (
            <img
              src={logoUrl}
              alt={`Foto profil ${storeName}`}
              className="w-full h-full object-cover group-hover:opacity-90 transition-opacity"
            />
          ) : (
            <svg
              className="w-11 h-11 sm:w-12 sm:h-12 text-[#9AA3A6]"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 12c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm0 2c-3.33 0-10 1.67-10 5v2h20v-2c0-3.33-6.67-5-10-5z" />
            </svg>
          )}
        </button>

        <button
          type="button"
          onClick={openFilePicker}
          aria-label="Pilih foto profil baru"
          title="Unggah atau ganti foto profil"
          className="w-8 h-8 rounded-full bg-[#0B3844] hover:bg-[#082A33] text-white border-2 border-white flex items-center justify-center shadow-sm transition cursor-pointer absolute bottom-0 right-0"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            viewBox="0 0 24 24"
          >
            <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
            <circle cx="12" cy="13" r="4" />
          </svg>
        </button>
      </div>

      {(hasUnsavedChange || logoUrl) && (
        <div className="mt-2 flex flex-wrap items-center justify-center gap-1.5">
          {hasUnsavedChange && onSaveLogoImmediately && (
            <button
              type="button"
              onClick={() => onSaveLogoImmediately(logoUrl)}
              className="px-2.5 py-1 rounded-full bg-[#0B3844] hover:bg-[#082A33] text-white text-[11px] font-bold transition cursor-pointer"
            >
              Simpan Foto
            </button>
          )}
          {hasUnsavedChange && onRevertPendingLogo && (
            <button
              type="button"
              onClick={onRevertPendingLogo}
              className="px-2.5 py-1 rounded-full border border-[#D4D8D2] bg-white hover:bg-[#F5F7F4] text-[#5A7178] text-[11px] font-bold transition cursor-pointer"
            >
              Batal
            </button>
          )}
          {logoUrl && !hasUnsavedChange && (
            <button
              type="button"
              onClick={() => {
                onErrorChange('');
                onChangeLogoUrl(null);
                if (onSaveLogoImmediately) {
                  onSaveLogoImmediately(null);
                }
              }}
              className="text-[11px] font-semibold text-[#B93829] hover:underline cursor-pointer"
            >
              Hapus foto
            </button>
          )}
        </div>
      )}

      {errorMessage && (
        <p className="mt-1.5 text-[11px] font-semibold text-[#B93829] text-center max-w-[140px]">
          {errorMessage}
        </p>
      )}
    </div>
  );
}

export function EditFotoProfilForm() {
  return null;
}
