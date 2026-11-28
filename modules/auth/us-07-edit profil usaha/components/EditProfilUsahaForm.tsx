'use client';

import React, { useEffect, useState } from 'react';
import { ProfileAvatarUploader } from '../../us-08-edit foto profil usaha/components/EditFotoProfilForm';
import { formatUpdatedAtWib } from '../../../../shared/utils/profileStorage';

export interface AccountInfoCardProps {
  storeName: string;
  email: string;
  phone: string;
  logoUrl: string | null;
  savedLogoUrl: string | null;
  isVerified: boolean;
  updatedAt?: string;
  logoError: string;
  autoFocusTarget?: 'foto' | 'akun' | null;
  resetToken: number;
  onChangeLogoUrl: (nextLogoUrl: string | null) => void;
  onLogoError: (message: string) => void;
  onSaveLogoImmediately: (nextLogoUrl: string | null) => void;
  onCommitField: (patch: {
    storeName?: string;
    ownerName?: string;
    email?: string;
    phone?: string;
  }) => void;
}

type ActiveEditor = 'name' | 'email' | 'phone' | null;

export function AccountInfoCard({
  storeName,
  email,
  phone,
  logoUrl,
  savedLogoUrl,
  isVerified,
  updatedAt,
  logoError,
  autoFocusTarget,
  resetToken,
  onChangeLogoUrl,
  onLogoError,
  onSaveLogoImmediately,
  onCommitField,
}: AccountInfoCardProps) {
  const [activeEditor, setActiveEditor] = useState<ActiveEditor>(null);
  const [draftName, setDraftName] = useState(storeName);
  const [draftEmail, setDraftEmail] = useState(email);
  const [draftPhone, setDraftPhone] = useState(phone);
  const [inlineError, setInlineError] = useState('');
  const [inlineFeedback, setInlineFeedback] = useState('');

  useEffect(() => {
    setDraftName(storeName);
    setDraftEmail(email);
    setDraftPhone(phone);
    setActiveEditor(null);
    setInlineError('');
  }, [resetToken, storeName, email, phone]);

  useEffect(() => {
    if (autoFocusTarget === 'akun') {
      setActiveEditor('name');
    }
  }, [autoFocusTarget]);

  const showTempFeedback = (message: string) => {
    setInlineFeedback(message);
    setTimeout(() => {
      setInlineFeedback((current) => (current === message ? '' : current));
    }, 2500);
  };

  const handleOpenEditor = (field: Exclude<ActiveEditor, null>) => {
    setInlineError('');
    setInlineFeedback('');
    if (field === 'name') setDraftName(storeName);
    if (field === 'email') setDraftEmail(email);
    if (field === 'phone') setDraftPhone(phone);
    setActiveEditor(field);
  };

  const handleCancelEditor = () => {
    setActiveEditor(null);
    setInlineError('');
    setDraftName(storeName);
    setDraftEmail(email);
    setDraftPhone(phone);
  };

  const handleSaveName = () => {
    const trimmed = draftName.trim();
    if (!trimmed) {
      setInlineError('Nama usaha tidak boleh kosong.');
      return;
    }
    onCommitField({ storeName: trimmed, ownerName: trimmed });
    setActiveEditor(null);
    setInlineError('');
    showTempFeedback('Nama usaha berhasil diperbarui.');
  };

  const handleSaveEmail = () => {
    const trimmed = draftEmail.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!trimmed || !emailPattern.test(trimmed)) {
      setInlineError('Masukkan format email yang valid.');
      return;
    }
    onCommitField({ email: trimmed });
    setActiveEditor(null);
    setInlineError('');
    showTempFeedback('Email berhasil diperbarui.');
  };

  const handleSavePhone = () => {
    const trimmed = draftPhone.trim();
    const digits = trimmed.replace(/\D/g, '');
    if (digits.length < 8) {
      setInlineError('Nomor telepon minimal 8 digit angka.');
      return;
    }
    onCommitField({ phone: trimmed });
    setActiveEditor(null);
    setInlineError('');
    showTempFeedback('Nomor telepon berhasil diperbarui.');
  };

  const hasUnsavedLogoChange = logoUrl !== savedLogoUrl;

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-7 shadow-[0_4px_20px_-2px_rgba(11,56,68,0.06)] border border-[#F0EDE1] flex flex-col justify-between">
      <div>
        {/* Header Kartu */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-full bg-[#D8F1C4] flex items-center justify-center text-[#0B3844] shrink-0">
            <svg
              className="w-5 h-5"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 12c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm0 2c-3.33 0-10 1.67-10 5v2h20v-2c0-3.33-6.67-5-10-5z" />
            </svg>
          </div>
          <h3 className="text-lg sm:text-xl font-bold text-[#0B3844]">
            Informasi Akun
          </h3>
        </div>

        {/* Feedback Inline Simpan */}
        {inlineFeedback && (
          <div
            role="status"
            className="mb-4 rounded-xl bg-[#EEF6E8] border border-[#9AC798] px-3.5 py-2 text-xs font-semibold text-[#22613C]"
          >
            ✓ {inlineFeedback}
          </div>
        )}

        {/* Avatar + Nama Pengguna / Usaha + Email */}
        <div className="flex items-center gap-4 sm:gap-5 mb-6">
          <ProfileAvatarUploader
            logoUrl={logoUrl}
            storeName={storeName}
            hasUnsavedChange={hasUnsavedLogoChange}
            errorMessage={logoError}
            autoOpenPicker={autoFocusTarget === 'foto'}
            onChangeLogoUrl={onChangeLogoUrl}
            onErrorChange={onLogoError}
            onSaveLogoImmediately={(nextUrl) => {
              onSaveLogoImmediately(nextUrl);
              showTempFeedback(
                nextUrl
                  ? 'Foto profil berhasil disimpan.'
                  : 'Foto profil berhasil dihapus.'
              );
            }}
            onRevertPendingLogo={() => {
              onLogoError('');
              onChangeLogoUrl(savedLogoUrl);
            }}
          />

          <div className="min-w-0 flex-1">
            <p className="text-xs font-medium text-[#5A7178]">Nama Pengguna</p>

            {activeEditor === 'name' ? (
              <div className="mt-1 space-y-2">
                <input
                  type="text"
                  aria-label="Edit nama usaha"
                  value={draftName}
                  onChange={(e) => {
                    setDraftName(e.target.value);
                    if (inlineError) setInlineError('');
                  }}
                  placeholder="Masukkan nama usaha"
                  className="w-full rounded-xl border border-[#0B3844] bg-white px-3 py-1.5 text-sm font-semibold text-[#0B3844] outline-none focus:ring-2 focus:ring-[#0B3844]/15"
                />
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleSaveName}
                    className="px-3 py-1 rounded-full bg-[#0B3844] hover:bg-[#082A33] text-white text-xs font-bold transition cursor-pointer"
                  >
                    Simpan
                  </button>
                  <button
                    type="button"
                    onClick={handleCancelEditor}
                    className="px-3 py-1 rounded-full border border-[#D4D8D2] bg-white hover:bg-[#F5F7F4] text-[#5A7178] text-xs font-bold transition cursor-pointer"
                  >
                    Batal
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2 mt-0.5">
                <p className="text-lg sm:text-xl font-extrabold text-[#0B3844] leading-tight truncate">
                  {storeName}
                </p>
                <button
                  type="button"
                  onClick={() => handleOpenEditor('name')}
                  aria-label="Ubah nama usaha"
                  title="Ubah nama usaha"
                  className="p-1 rounded-lg text-[#5A7178] hover:text-[#0B3844] hover:bg-[#F4F6F0] transition cursor-pointer shrink-0"
                >
                  <svg
                    className="w-3.5 h-3.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 20h9" />
                    <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                  </svg>
                </button>
              </div>
            )}

            <p className="text-xs sm:text-sm text-[#5A7178] mt-0.5 truncate">
              {email}
            </p>
          </div>
        </div>

        {/* Baris Email & Nomor Telepon */}
        <div className="space-y-3.5">
          {/* Baris Email */}
          <div className="rounded-2xl border border-transparent py-1">
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex items-center gap-3 min-w-0 flex-1">
                <svg
                  className="w-5 h-5 text-[#3E5860] shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  viewBox="0 0 24 24"
                >
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <span className="text-xs sm:text-sm font-medium text-[#3E5860] w-24 sm:w-28 shrink-0">
                  Email
                </span>
                {activeEditor !== 'email' && (
                  <span className="text-sm font-semibold text-[#0B3844] truncate">
                    {email}
                  </span>
                )}
              </div>

              {activeEditor !== 'email' && (
                <button
                  type="button"
                  onClick={() => handleOpenEditor('email')}
                  className="px-4 py-1.5 rounded-full border border-[#D4D8D2] bg-white hover:bg-[#F5F7F4] text-xs font-bold text-[#0B3844] transition cursor-pointer shrink-0"
                >
                  Ubah
                </button>
              )}
            </div>

            {activeEditor === 'email' && (
              <div className="mt-2.5 pl-8 space-y-2">
                <input
                  type="email"
                  aria-label="Edit email"
                  value={draftEmail}
                  onChange={(e) => {
                    setDraftEmail(e.target.value);
                    if (inlineError) setInlineError('');
                  }}
                  placeholder="contoh@email.com"
                  className="w-full rounded-xl border border-[#0B3844] bg-white px-3.5 py-2 text-sm text-[#0B3844] outline-none focus:ring-2 focus:ring-[#0B3844]/15"
                />
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleSaveEmail}
                    className="px-4 py-1.5 rounded-full bg-[#0B3844] hover:bg-[#082A33] text-white text-xs font-bold transition cursor-pointer"
                  >
                    Simpan
                  </button>
                  <button
                    type="button"
                    onClick={handleCancelEditor}
                    className="px-4 py-1.5 rounded-full border border-[#D4D8D2] bg-white hover:bg-[#F5F7F4] text-[#5A7178] text-xs font-bold transition cursor-pointer"
                  >
                    Batal
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Baris Nomor Telepon */}
          <div className="rounded-2xl border border-transparent py-1">
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex items-center gap-3 min-w-0 flex-1">
                <svg
                  className="w-5 h-5 text-[#3E5860] shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  viewBox="0 0 24 24"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <span className="text-xs sm:text-sm font-medium text-[#3E5860] w-24 sm:w-28 shrink-0">
                  Nomor Telepon
                </span>
                {activeEditor !== 'phone' && (
                  <span className="text-sm font-semibold text-[#0B3844] truncate">
                    {phone}
                  </span>
                )}
              </div>

              {activeEditor !== 'phone' && (
                <button
                  type="button"
                  onClick={() => handleOpenEditor('phone')}
                  className="px-4 py-1.5 rounded-full border border-[#D4D8D2] bg-white hover:bg-[#F5F7F4] text-xs font-bold text-[#0B3844] transition cursor-pointer shrink-0"
                >
                  Ubah
                </button>
              )}
            </div>

            {activeEditor === 'phone' && (
              <div className="mt-2.5 pl-8 space-y-2">
                <input
                  type="tel"
                  aria-label="Edit nomor telepon"
                  value={draftPhone}
                  onChange={(e) => {
                    setDraftPhone(e.target.value);
                    if (inlineError) setInlineError('');
                  }}
                  placeholder="0812 3456 7890"
                  className="w-full rounded-xl border border-[#0B3844] bg-white px-3.5 py-2 text-sm text-[#0B3844] outline-none focus:ring-2 focus:ring-[#0B3844]/15"
                />
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleSavePhone}
                    className="px-4 py-1.5 rounded-full bg-[#0B3844] hover:bg-[#082A33] text-white text-xs font-bold transition cursor-pointer"
                  >
                    Simpan
                  </button>
                  <button
                    type="button"
                    onClick={handleCancelEditor}
                    className="px-4 py-1.5 rounded-full border border-[#D4D8D2] bg-white hover:bg-[#F5F7F4] text-[#5A7178] text-xs font-bold transition cursor-pointer"
                  >
                    Batal
                  </button>
                </div>
              </div>
            )}
          </div>

          {inlineError && (
            <p className="text-xs font-semibold text-[#B93829] pt-1">
              ⚠️ {inlineError}
            </p>
          )}
        </div>
      </div>

      {/* Divider + Status Akun */}
      <div className="mt-6 pt-5 border-t border-[#ECE9DC]">
        <div className="flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-full bg-[#D8F1C4] flex items-center justify-center text-[#0B3844] shrink-0">
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              viewBox="0 0 24 24"
            >
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              <polyline points="9 12 11 14 15 10" />
            </svg>
          </div>

          <div>
            <h4 className="text-base font-bold text-[#0B3844]">Status Akun</h4>
            <div className="mt-1.5 flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-[#4B9B5E] text-white inline-flex items-center justify-center shrink-0">
                <svg
                  className="w-3 h-3"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  viewBox="0 0 24 24"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </span>
              <span className="inline-flex items-center bg-[#DDF3D1] text-[#22613C] text-xs font-bold px-3 py-1 rounded-full">
                {isVerified ? 'Akun Terverifikasi' : 'Menunggu Verifikasi'}
              </span>
            </div>
            <p className="text-xs text-[#5A7178] mt-2">
              Terakhir diperbarui: {formatUpdatedAtWib(updatedAt)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function EditProfilUsahaForm() {
  return null;
}
