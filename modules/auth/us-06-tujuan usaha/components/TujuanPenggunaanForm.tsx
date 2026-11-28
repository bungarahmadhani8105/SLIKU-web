'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  DRAFT_TUJUAN_SESSION_KEY,
  TujuanOptionId,
  saveUserProfile,
} from '../../../../shared/utils/profileStorage';

interface TujuanOptionItem {
  id: TujuanOptionId;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export const TUJUAN_OPTIONS: TujuanOptionItem[] = [
  {
    id: 'pencatatan_keuangan',
    title: 'Pencatatan Keuangan Harian',
    description:
      'Mencatat pemasukan dan pengeluaran usaha dengan lebih rapi.',
    icon: (
      <svg
        className="w-7 h-7 text-[#0B3844]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        viewBox="0 0 24 24"
      >
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
        <line x1="8" y1="14" x2="12" y2="14" />
        <line x1="8" y1="18" x2="11" y2="18" />
        <path d="m14.5 16.5 1.5 1.5 3-3" />
      </svg>
    ),
  },
  {
    id: 'pengajuan_kredit',
    title: 'Pengajuan Kredit',
    description:
      'Mempersiapkan kondisi dan informasi usaha sebelum mengajukan pembiayaan.',
    icon: (
      <svg
        className="w-7 h-7 text-[#0B3844]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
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
    ),
  },
  {
    id: 'manajemen_stok',
    title: 'Manajemen Stok',
    description:
      'Memantau persediaan barang agar operasional lebih teratur.',
    icon: (
      <svg
        className="w-7 h-7 text-[#0B3844]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        viewBox="0 0 24 24"
      >
        <path d="M12 2 7 4.8v5.4L12 13l5-2.8V4.8L12 2Z" />
        <path d="M7 4.8 12 7.6l5-2.8" />
        <path d="M12 7.6V13" />
        <path d="M7 11.2 2 14v5.2L7 22l5-2.8V14l-5-2.8Z" />
        <path d="M17 11.2 12 14v5.2L17 22l5-2.8V14l-5-2.8Z" />
      </svg>
    ),
  },
];

export interface TujuanPenggunaanPanelProps {
  selectedGoals: TujuanOptionId[];
  onToggleGoal: (goalId: TujuanOptionId) => void;
  onBack: () => void;
  onSaveSuccess: () => void;
}

export function TujuanPenggunaanPanel({
  selectedGoals,
  onToggleGoal,
  onBack,
  onSaveSuccess,
}: TujuanPenggunaanPanelProps) {
  const [validationError, setValidationError] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const handleToggle = (goalId: TujuanOptionId) => {
    if (isSaving) return;
    if (validationError) setValidationError('');
    onToggleGoal(goalId);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError('');

    if (selectedGoals.length === 0) {
      setValidationError('Pilih minimal satu tujuan penggunaan.');
      return;
    }

    setIsSaving(true);
    try {
      saveUserProfile({
        tujuanPenggunaan: selectedGoals,
      });

      if (typeof window !== 'undefined') {
        localStorage.setItem('sliku_profile_complete', 'true');
        localStorage.setItem('sliku_onboarding_step', 'completed');
        sessionStorage.removeItem(DRAFT_TUJUAN_SESSION_KEY);
      }

      onSaveSuccess();
    } catch {
      setIsSaving(false);
      setValidationError(
        'Pilihan belum berhasil disimpan. Silakan coba kembali.'
      );
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      {/* Pesan Validasi */}
      {validationError && (
        <div
          role="alert"
          className="mb-5 rounded-2xl bg-[#FDE8E5] border border-[#B93829]/30 px-5 py-3.5 flex items-center gap-2.5 text-xs sm:text-sm font-bold text-[#B93829]"
        >
          <span>⚠️</span>
          <span>{validationError}</span>
        </div>
      )}

      {/* 3 Kartu Multi-Select */}
      <div
        role="group"
        aria-label="Pilihan tujuan penggunaan SLIKU"
        className="grid grid-cols-1 md:grid-cols-3 gap-5"
      >
        {TUJUAN_OPTIONS.map((option) => {
          const isSelected = selectedGoals.includes(option.id);
          return (
            <div
              key={option.id}
              role="checkbox"
              aria-checked={isSelected}
              tabIndex={0}
              onClick={() => handleToggle(option.id)}
              onKeyDown={(e) => {
                if (e.key === ' ' || e.key === 'Enter') {
                  e.preventDefault();
                  handleToggle(option.id);
                }
              }}
              className={`rounded-3xl p-6 transition-all cursor-pointer select-none flex flex-col justify-between relative min-h-[210px] ${
                isSelected
                  ? 'border-2 border-[#68A36D] bg-[#F1F9ED] shadow-[0_6px_22px_-4px_rgba(75,155,94,0.18)]'
                  : validationError
                  ? 'border border-[#B93829]/45 bg-white hover:border-[#0B3844]/50 shadow-[0_4px_20px_-2px_rgba(11,56,68,0.05)]'
                  : 'border border-[#E6E3D5] bg-white hover:border-[#68A36D]/70 hover:bg-[#FCFDFB] shadow-[0_4px_20px_-2px_rgba(11,56,68,0.05)]'
              }`}
            >
              <div>
                {/* Baris Ikon + Checkbox Pojok Kanan Atas */}
                <div className="flex items-start justify-between mb-5">
                  <div
                    className={`w-14 h-14 rounded-full flex items-center justify-center transition-colors ${
                      isSelected ? 'bg-[#CCEBC0]' : 'bg-[#DDF2D1]'
                    }`}
                  >
                    {option.icon}
                  </div>

                  <button
                    type="button"
                    aria-label={`Pilih ${option.title}`}
                    aria-pressed={isSelected}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleToggle(option.id);
                    }}
                    className={`w-6 h-6 rounded-md flex items-center justify-center border-[1.5px] transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#0B3844] border-[#0B3844] text-white'
                        : 'bg-white border-[#8BA0A6] text-transparent hover:border-[#0B3844]'
                    }`}
                  >
                    <svg
                      className="w-3.5 h-3.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      viewBox="0 0 24 24"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </button>
                </div>

                {/* Judul & Deskripsi */}
                <h3 className="text-base sm:text-[17px] font-bold text-[#0B3844] leading-snug mb-2">
                  {option.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#5A7178] leading-relaxed">
                  {option.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Banner Info */}
      <div className="mt-6 rounded-2xl border border-[#CFE0C1] bg-[#E8F2DF] px-4 sm:px-5 py-3.5 flex items-start sm:items-center gap-3 text-xs sm:text-sm text-[#24473A]">
        <span className="w-5 h-5 rounded-full border border-[#0B3844] text-[#0B3844] inline-flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 sm:mt-0">
          i
        </span>
        <p>
          Pilih minimal satu tujuan, ya. Pilihanmu membantu kami menyusun rekomendasi yang lebih relevan.
        </p>
      </div>

      {/* Baris Aksi Bawah */}
      <div className="mt-6 flex flex-wrap items-center justify-end gap-3.5">
        <button
          type="button"
          onClick={onBack}
          className="min-w-[130px] py-3 px-7 rounded-full border border-[#0B3844]/40 bg-[#FAF8EF] hover:bg-[#EFECE0] text-[#0B3844] text-sm font-bold transition cursor-pointer"
        >
          Kembali
        </button>

        <button
          type="submit"
          disabled={isSaving}
          className="min-w-[205px] py-3 px-7 rounded-full bg-[#0B3844] hover:bg-[#082A33] active:scale-[0.99] disabled:opacity-60 text-white text-sm font-bold transition shadow-sm inline-flex items-center justify-center gap-2 cursor-pointer"
        >
          <span>{isSaving ? 'Menyimpan...' : 'Simpan & Lanjutkan'}</span>
          {!isSaving && (
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              viewBox="0 0 24 24"
            >
              <polyline points="9 18 15 12 9 6" />
            </svg>
          )}
        </button>
      </div>
    </form>
  );
}

export function TujuanPenggunaanForm() {
  const router = useRouter();
  const [selectedGoals, setSelectedGoals] = useState<TujuanOptionId[]>([]);

  const handleToggle = (goalId: TujuanOptionId) => {
    setSelectedGoals((prev) =>
      prev.includes(goalId)
        ? prev.filter((item) => item !== goalId)
        : [...prev, goalId]
    );
  };

  return (
    <div className="flex-1 p-5 sm:p-8 bg-[#FAF8EF]">
      <div className="max-w-6xl mx-auto">
        <TujuanPenggunaanPanel
          selectedGoals={selectedGoals}
          onToggleGoal={handleToggle}
          onBack={() => router.push('/profil-usaha')}
          onSaveSuccess={() => router.push('/dashboard')}
        />
      </div>
    </div>
  );
}
