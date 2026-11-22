'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { DashboardMenuKey } from '../../us-05a-dashboard/components/Sidebar';

export type TujuanOptionId =
  | 'pencatatan_keuangan'
  | 'pengajuan_kredit'
  | 'manajemen_stok';

interface TujuanOptionItem {
  id: TujuanOptionId;
  title: string;
  description: string;
  icon: React.ReactNode;
}

interface TujuanPenggunaanFormProps {
  storeName: string;
  onNavigateMenu: (menu: DashboardMenuKey, featureTitle?: string) => void;
  onOpenMobileSidebar: () => void;
}

const TUJUAN_OPTIONS: TujuanOptionItem[] = [
  {
    id: 'pencatatan_keuangan',
    title: 'Pencatatan Keuangan Harian',
    description:
      'Mencatat pemasukan dan pengeluaran usaha dengan lebih rapi.',
    icon: (
      <svg
        className="w-8 h-8 text-[#0B3844]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        viewBox="0 0 24 24"
      >
        <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" />
        <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />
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
        className="w-8 h-8 text-[#0B3844]"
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
        className="w-8 h-8 text-[#0B3844]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        viewBox="0 0 24 24"
      >
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
        <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
        <line x1="12" y1="22.08" x2="12" y2="12" />
      </svg>
    ),
  },
];

export function TujuanPenggunaanForm({
  storeName,
  onOpenMobileSidebar,
}: TujuanPenggunaanFormProps) {
  const router = useRouter();

  const [selectedGoals, setSelectedGoals] = useState<TujuanOptionId[]>([]);
  const [errorMessage, setErrorMessage] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [showNotifPopover, setShowNotifPopover] = useState(false);

  // Muat pilihan tersimpan jika pengguna membuka ulang halaman ini
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const savedPrefs = localStorage.getItem('sliku_user_preferences');
    if (savedPrefs) {
      try {
        const parsed = JSON.parse(savedPrefs);
        if (Array.isArray(parsed?.tujuan_penggunaan)) {
          setSelectedGoals(parsed.tujuan_penggunaan);
        }
      } catch {
        // Abaikan jika format lama tidak valid
      }
    }
  }, []);

  const toggleGoal = (goalId: TujuanOptionId) => {
    if (isSaving || isCompleted) return;

    setSelectedGoals((prev) =>
      prev.includes(goalId)
        ? prev.filter((item) => item !== goalId)
        : [...prev, goalId]
    );

    if (errorMessage) {
      setErrorMessage('');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    // Validasi Acceptance Criteria #1 US-06
    if (selectedGoals.length === 0) {
      setErrorMessage('Silakan pilih minimal satu tujuan penggunaan');
      return;
    }

    setIsSaving(true);

    // Simulasi penyimpanan ke tabel user_preferences (JSON / Array)
    setTimeout(() => {
      const preferencePayload = {
        tujuan_penggunaan: selectedGoals,
        updated_at: new Date().toISOString(),
      };

      if (typeof window !== 'undefined') {
        localStorage.setItem(
          'sliku_user_preferences',
          JSON.stringify(preferencePayload)
        );
        localStorage.setItem('sliku_profile_complete', 'true');
        localStorage.setItem('sliku_onboarding_step', 'completed');
      }

      setIsSaving(false);
      setIsCompleted(true);

      // Arahkan ke halaman Dashboard utama setelah tahapan selesai
      setTimeout(() => {
        router.push('/dashboard');
      }, 1100);
    }, 450);
  };

  return (
    <div className="flex-1 flex flex-col min-w-0 bg-[#FAF8EF] text-[#10343E] relative overflow-x-hidden">
      {/* ==================== TOP HEADER ==================== */}
      <header className="h-20 bg-[#FAF8EF] border-b border-[#EAE6D7] px-5 sm:px-8 flex items-center justify-between shrink-0 sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobileSidebar}
            aria-label="Buka menu navigasi"
            className="lg:hidden p-2 rounded-xl border border-[#DCD7C6] text-[#0B3844] hover:bg-black/5"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>

          <h1 className="text-2xl font-extrabold text-[#0B3844] tracking-tight">
            Tujuan Penggunaan
          </h1>
        </div>

        <div className="flex items-center gap-5">
          {/* Notification Bell */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowNotifPopover((prev) => !prev)}
              aria-label="Notifikasi"
              className="relative p-2 text-[#0B3844] hover:bg-black/5 rounded-full transition cursor-pointer"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                viewBox="0 0 24 24"
              >
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>
              <span className="absolute top-1.5 right-2 w-2 h-2 bg-red-500 rounded-full ring-2 ring-[#FAF8EF]" />
            </button>

            {showNotifPopover && (
              <div className="absolute right-0 mt-2 w-72 bg-white rounded-2xl shadow-lg border border-[#F0EDE1] p-4 z-40 text-xs">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-[#0B3844]">Notifikasi</span>
                  <button
                    type="button"
                    onClick={() => setShowNotifPopover(false)}
                    className="text-[#5A7178] hover:text-[#0B3844] cursor-pointer"
                  >
                    Tutup
                  </button>
                </div>
                <div className="p-2.5 rounded-xl bg-[#FAF8EF] text-[#5A7178]">
                  <p className="font-semibold text-[#0B3844]">
                    Satu Langkah Lagi!
                  </p>
                  <p className="mt-0.5">
                    Pilih tujuan penggunaan SLIKU untuk menyelesaikan pengaturan profil 100%.
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="h-6 w-px bg-[#DCD7C6]" />

          {/* Store Selector */}
          <div className="flex items-center gap-2 text-sm font-semibold text-[#0B3844]">
            <span>{storeName}</span>
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              viewBox="0 0 24 24"
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </div>
        </div>
      </header>

      {/* ==================== HERO BANNER + 3-STEP STEPPER ==================== */}
      <section className="relative bg-[#F6F4E1] px-5 sm:px-8 pt-6 pb-16 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 82% 85%, rgba(134, 180, 132, 0.35) 0%, transparent 55%)',
          }}
        />

        <div className="max-w-6xl mx-auto relative flex flex-col md:flex-row items-start md:items-end justify-between">
          <div className="z-10 max-w-2xl">
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-xs font-semibold text-[#5A7178] mb-3"
            >
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-1.5 hover:text-[#0B3844] transition-colors"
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
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                  <polyline points="9 22 9 12 15 12 15 22" />
                </svg>
                <span>Beranda</span>
              </Link>
              <span>›</span>
              <span className="text-[#0B3844]">Tujuan Penggunaan</span>
            </nav>

            <h2 className="text-3xl md:text-[34px] font-extrabold text-[#0B3844] tracking-tight">
              Apa tujuan utama menggunakan SLIKU?
            </h2>
            <p className="text-[#5A7178] text-sm sm:text-base mt-1.5 font-medium leading-relaxed">
              Pilih satu atau lebih tujuan agar kami bisa memberikan rekomendasi Jalur Perbaikan yang sesuai dengan kebutuhan usahamu.
            </p>

            {/* Stepper 3 Tahap (sesuai Mockup US-06) */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5 sm:gap-3.5">
              {/* Tahap 1: Identitas & Legalitas (Selesai) */}
              <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#3E5860]">
                <span className="w-6 h-6 rounded-full bg-[#77B26B] text-white flex items-center justify-center text-xs font-bold shrink-0">
                  ✓
                </span>
                <span>Identitas &amp; Legalitas</span>
              </div>

              <div className="w-8 sm:w-12 h-[1.5px] bg-[#D5CFB9]" />

              {/* Tahap 2: Tujuan Penggunaan (Aktif / Selesai) */}
              <div
                className={`inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold transition-all ${
                  !isCompleted
                    ? 'bg-white/95 text-[#0B3844] shadow-xs border border-[#E5DEC9]'
                    : 'text-[#3E5860]'
                }`}
              >
                <span
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-extrabold shrink-0 ${
                    !isCompleted
                      ? 'bg-[#0B3844] text-white'
                      : 'bg-[#77B26B] text-white'
                  }`}
                >
                  {isCompleted ? '✓' : '2'}
                </span>
                <span>Tujuan Penggunaan</span>
              </div>

              <div className="w-8 sm:w-12 h-[1.5px] bg-[#D5CFB9]" />

              {/* Tahap 3: Selesai */}
              <div
                className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs sm:text-sm font-bold transition-all ${
                  isCompleted
                    ? 'bg-white/95 text-[#0B3844] shadow-xs border border-[#77B26B]'
                    : 'text-[#8B9A9E]'
                }`}
              >
                <span
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-extrabold shrink-0 ${
                    isCompleted
                      ? 'bg-[#77B26B] text-white'
                      : 'bg-[#E5E3D8] text-[#7D8C90]'
                  }`}
                >
                  {isCompleted ? '✓' : '3'}
                </span>
                <span>Selesai</span>
              </div>
            </div>
          </div>

          {/* Maskot Ciku */}
          <div className="hidden md:flex items-end justify-end relative z-10 -mb-14 pr-6 pointer-events-none select-none">
            <img
              src="/images/ciku-profil.png"
              alt="Maskot Ciku SLIKU"
              onError={(e) => {
                const target = e.currentTarget;
                if (target.src.endsWith('/images/ciku-profil.png')) {
                  target.src = '/images/ciku-dashboard.png';
                } else if (target.src.endsWith('/images/ciku-dashboard.png')) {
                  target.src = '/images/ciku-login.png';
                }
              }}
              className="w-48 h-48 object-contain drop-shadow-sm"
            />
          </div>
        </div>
      </section>

      {/* ==================== MAIN CARD PILIHAN TUJUAN ==================== */}
      <main className="px-5 sm:px-8 -mt-8 pb-12 z-20 relative">
        <form onSubmit={handleSubmit} className="max-w-6xl mx-auto" noValidate>
          {/* Notifikasi Sukses */}
          {isCompleted && (
            <div
              role="status"
              className="mb-6 rounded-2xl bg-[#E6F4EA] border border-[#2D6A4F]/30 px-5 py-4 flex items-center gap-3 text-sm font-bold text-[#1E5631] shadow-xs"
            >
              <span className="w-6 h-6 rounded-full bg-[#2D6A4F] text-white flex items-center justify-center text-xs shrink-0">
                ✓
              </span>
              <span>
                Tujuan penggunaan berhasil disimpan! Setup profil 100% selesai, mengarahkan ke Dashboard...
              </span>
            </div>
          )}

          {/* Pesan Error Validasi Minimal 1 Pilihan */}
          {errorMessage && (
            <div
              role="alert"
              className="mb-6 rounded-2xl bg-[#FDE8E5] border border-[#B93829]/30 px-5 py-3.5 flex items-center gap-2.5 text-xs sm:text-sm font-bold text-[#B93829]"
            >
              <span>⚠️</span>
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Kartu Putih Utama */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-[0_4px_20px_-2px_rgba(11,56,68,0.06)] border border-[#F0EDE1]">
            {/* Header Dalam Kartu */}
            <div className="flex items-start sm:items-center gap-3.5 mb-6">
              <div className="w-11 h-11 rounded-full bg-[#D8F1C4] flex items-center justify-center text-[#0B3844] shrink-0">
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  viewBox="0 0 24 24"
                >
                  <circle cx="12" cy="12" r="10" />
                  <circle cx="12" cy="12" r="6" />
                  <circle cx="12" cy="12" r="2" />
                  <line x1="22" y1="2" x2="15" y2="9" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-[#0B3844]">
                  Pilih tujuan penggunaanmu
                </h3>
                <p className="text-xs sm:text-sm text-[#5A7178] mt-0.5">
                  Kamu bisa memilih lebih dari satu.
                </p>
              </div>
            </div>

            {/* 3 Kartu Opsi Multi-Select */}
            <div
              role="group"
              aria-label="Pilihan tujuan penggunaan SLIKU"
              className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5"
            >
              {TUJUAN_OPTIONS.map((option) => {
                const isSelected = selectedGoals.includes(option.id);
                return (
                  <div
                    key={option.id}
                    role="checkbox"
                    aria-checked={isSelected}
                    tabIndex={0}
                    onClick={() => toggleGoal(option.id)}
                    onKeyDown={(e) => {
                      if (e.key === ' ' || e.key === 'Enter') {
                        e.preventDefault();
                        toggleGoal(option.id);
                      }
                    }}
                    className={`rounded-2xl p-5 sm:p-6 transition-all cursor-pointer select-none flex flex-col justify-between relative border ${
                      isSelected
                        ? 'border-[#0B3844] border-[1.75px] bg-[#F7FBF3] shadow-xs'
                        : errorMessage
                        ? 'border-[#B93829]/45 bg-white hover:border-[#0B3844]/50'
                        : 'border-[#DCE2DA] bg-white hover:border-[#0B3844]/55 hover:bg-[#FCFDFB]'
                    }`}
                  >
                    <div>
                      {/* Baris Ikon + Checkbox Pojok Kanan Atas */}
                      <div className="flex items-start justify-between mb-4">
                        <div
                          className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors ${
                            isSelected ? 'bg-[#D8F1C4]' : 'bg-[#F4F7F2]'
                          }`}
                        >
                          {option.icon}
                        </div>

                        <span
                          aria-hidden="true"
                          className={`w-6 h-6 rounded-md flex items-center justify-center border transition-all ${
                            isSelected
                              ? 'bg-[#0B3844] border-[#0B3844] text-white'
                              : 'bg-white border-[#B9C4C8] text-transparent'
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
                        </span>
                      </div>

                      {/* Judul & Deskripsi Kartu */}
                      <h4 className="text-base sm:text-[17px] font-bold text-[#0B3844] leading-snug mb-2">
                        {option.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-[#5A7178] leading-relaxed">
                        {option.description}
                      </p>
                    </div>

                    {/* Label Status Aksesibilitas (Non-Color Cue sesuai Wireframe) */}
                    <div className="mt-4 pt-3 border-t border-[#F0EDE1] flex items-center justify-between text-xs font-semibold">
                      <span
                        className={
                          isSelected ? 'text-[#2D6A4F]' : 'text-[#8B9A9E]'
                        }
                      >
                        {isSelected ? '✓ Dipilih' : 'Klik untuk memilih'}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Kotak Pesan Bantuan Dalam Card */}
            <div className="mt-6 rounded-2xl border border-dashed border-[#D3CDB7] bg-[#F7F6EC] px-4 py-3.5 flex items-start sm:items-center gap-3 text-xs sm:text-sm text-[#3E5860]">
              <span className="w-5 h-5 rounded-full border border-[#0B3844] text-[#0B3844] inline-flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 sm:mt-0">
                i
              </span>
              <p>
                <strong className="text-[#0B3844]">
                  Pilih minimal satu tujuan, ya.
                </strong>{' '}
                Pilihanmu membantu kami menyusun rekomendasi yang lebih relevan.
              </p>
            </div>
          </div>

          {/* ==================== BARIS AKSI BAWAH ==================== */}
          <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs sm:text-sm text-[#3E5860] font-medium">
              <span className="w-5 h-5 rounded-full border border-[#0B3844] text-[#0B3844] inline-flex items-center justify-center text-xs font-bold shrink-0">
                i
              </span>
              <span>Pilih minimal satu tujuan untuk melanjutkan.</span>
            </div>

            <div className="flex items-center gap-3.5 justify-end">
              <button
                type="button"
                onClick={() => router.push('/profil-usaha')}
                className="min-w-[130px] py-3 px-7 rounded-full border border-[#0B3844]/40 bg-[#FAF8EF] hover:bg-[#EFECE0] text-[#0B3844] text-sm font-bold transition cursor-pointer"
              >
                Kembali
              </button>

              <button
                type="submit"
                disabled={isSaving || isCompleted}
                className="min-w-[200px] py-3 px-7 rounded-full bg-[#0B3844] hover:bg-[#082A33] active:scale-[0.99] disabled:opacity-60 text-white text-sm font-bold transition shadow-sm inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>
                  {isSaving ? 'Menyimpan...' : 'Simpan & Lanjutkan'}
                </span>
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
          </div>
        </form>
      </main>
    </div>
  );
}