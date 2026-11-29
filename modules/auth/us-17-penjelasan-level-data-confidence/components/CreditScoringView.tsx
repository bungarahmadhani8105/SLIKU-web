'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { DashboardMenuKey } from '../../us-05a-dashboard/components/Sidebar';
import { useUserProfile } from '../../../../shared/hooks/useUserProfile';
import { useCreditScoringData } from '../hooks/useCreditScoringData';
import { ConfidenceLevelModal } from './ConfidenceLevelModal';
import { RadarAssessmentChart } from './RadarAssessmentChart';

interface CreditScoringViewProps {
  onNavigateMenu: (menu: DashboardMenuKey, featureTitle?: string) => void;
  onOpenMobileSidebar: () => void;
  onRequestLogout: () => void;
}

const COMPACT_NAV_ITEMS: { key: DashboardMenuKey; label: string }[] = [
  { key: 'beranda', label: 'Beranda' },
  { key: 'daily-closing', label: 'Daily Closing' },
  { key: 'profil-usaha', label: 'Profil Usaha' },
  { key: 'riwayat', label: 'Riwayat' },
  { key: 'credit-scoring', label: 'Credit Scoring' },
];

export function CreditScoringView({
  onNavigateMenu,
  onOpenMobileSidebar,
  onRequestLogout,
}: CreditScoringViewProps) {
  const router = useRouter();
  const profile = useUserProfile();
  const { data, isLoading, error, retry } = useCreditScoringData();

  const [isConfidenceModalOpen, setIsConfidenceModalOpen] = useState(false);
  const [isFactorDetailModalOpen, setIsFactorDetailModalOpen] = useState(false);
  const [showNotifPopover, setShowNotifPopover] = useState(false);
  const [showAccountMenu, setShowAccountMenu] = useState(false);
  const [showPassportRequirementModal, setShowPassportRequirementModal] = useState(false);
  const accountDropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!showAccountMenu) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (
        accountDropdownRef.current &&
        !accountDropdownRef.current.contains(event.target as Node)
      ) {
        setShowAccountMenu(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setShowAccountMenu(false);
        setShowNotifPopover(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [showAccountMenu]);

  const progressPercent =
    data.isRated && data.healthScore !== null
      ? Math.min(100, Math.max(0, (data.healthScore / 1000) * 100))
      : 0;

  return (
    <div className="flex-1 flex flex-col min-w-0 bg-[#FAF8EF] text-[#10343E] relative overflow-x-hidden">
      {/* ==================== TOP BAR: BACK PILL & HEADER CONTROLS ==================== */}
      <div className="bg-[#FAF8EF] px-5 sm:px-8 pt-4 pb-2 flex items-center justify-between shrink-0 sticky top-0 z-30 border-b border-[#EAE6D7]/70">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobileSidebar}
            aria-label="Buka menu navigasi"
            className="lg:hidden min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl border border-[#DCD7C6] text-[#0B3844] hover:bg-black/5 cursor-pointer"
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

          <Link
            href="/dashboard"
            className="min-h-[44px] inline-flex items-center gap-2 bg-white hover:bg-gray-50 border border-[#E5E1D2] text-[#0B3844] text-xs font-bold px-4 py-2 rounded-full shadow-2xs transition"
          >
            <svg
              className="w-3.5 h-3.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              viewBox="0 0 24 24"
            >
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
            <span>Kembali ke Beranda</span>
          </Link>
        </div>

        <div className="flex items-center gap-4 sm:gap-5">
          {/* Notification Bell */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setShowNotifPopover((prev) => !prev);
                setShowAccountMenu(false);
              }}
              aria-label="Notifikasi"
              className="relative min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-[#0B3844] hover:bg-black/5 rounded-full transition cursor-pointer"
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
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-[#FAF8EF]" />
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
                    Credit Scoring SLIKU
                  </p>
                  <p className="mt-0.5">
                    {data.isRated && data.healthScore !== null
                      ? `Skor Anda ${data.healthScore}/1.000 (Grade ${data.gradeCode}) dengan Confidence ${data.confidenceCode}.`
                      : 'Lengkapi catatan Daily Closing untuk mulai menghitung Skor Kesehatan usaha.'}
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="h-6 w-px bg-[#DCD7C6]" />

          {/* Store Selector Dropdown */}
          <div className="relative" ref={accountDropdownRef}>
            <button
              type="button"
              onClick={() => {
                setShowAccountMenu((prev) => !prev);
                setShowNotifPopover(false);
              }}
              aria-expanded={showAccountMenu}
              aria-haspopup="menu"
              className="min-h-[44px] flex items-center gap-2 text-sm font-semibold text-[#0B3844] hover:opacity-80 transition py-1.5 px-2 rounded-xl cursor-pointer"
            >
              <span className="max-w-[140px] sm:max-w-[180px] truncate">
                {profile.storeName}
              </span>
              <svg
                className={`w-4 h-4 transition-transform ${
                  showAccountMenu ? 'rotate-180' : ''
                }`}
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                viewBox="0 0 24 24"
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>

            {showAccountMenu && (
              <div
                role="menu"
                className="absolute right-0 mt-2 w-60 bg-white rounded-2xl shadow-lg border border-[#F0EDE1] p-2 z-40 text-sm"
              >
                <div className="px-3 py-2.5 border-b border-[#F0EDE1] flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-full bg-[#E8E6D9] text-[#0B3844] flex items-center justify-center shrink-0 overflow-hidden">
                    {profile.logoUrl ? (
                      <img
                        src={profile.logoUrl}
                        alt={profile.storeName}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                      >
                        <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                        <circle cx="12" cy="7" r="4" />
                      </svg>
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="font-bold text-[#0B3844] truncate">
                      {profile.storeName}
                    </p>
                    <p className="text-xs text-[#5A7178] truncate">UMKM</p>
                  </div>
                </div>

                <div className="py-1 space-y-0.5">
                  {COMPACT_NAV_ITEMS.map((item) => (
                    <button
                      key={item.key}
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setShowAccountMenu(false);
                        onNavigateMenu(item.key);
                      }}
                      className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-[#0B3844] hover:bg-[#FAF8EF] transition cursor-pointer"
                    >
                      {item.label}
                    </button>
                  ))}
                  <div className="border-t border-[#F0EDE1] my-1" />
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setShowAccountMenu(false);
                      onRequestLogout();
                    }}
                    className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-[#B93829] hover:bg-[#FDE8E5] transition cursor-pointer"
                  >
                    Keluar
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ==================== HERO BANNER ==================== */}
      <section className="relative bg-[#F6F4E1] px-5 sm:px-8 pt-5 pb-12 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 85% 90%, rgba(134, 180, 132, 0.35) 0%, transparent 55%)',
          }}
        />

        <div className="max-w-6xl mx-auto relative flex flex-col md:flex-row items-start md:items-end justify-between">
          <div className="z-10 max-w-2xl">
            <h1 className="text-3xl md:text-[36px] font-extrabold text-[#0B3844] tracking-tight leading-tight">
              Credit Scoring
            </h1>
            <p className="text-[#5A7178] text-sm md:text-base mt-1.5 font-medium">
              Penilaian kesehatan usaha Anda berdasarkan data terbaru.
            </p>
          </div>

          {/* Mascot Ciku */}
          <div className="hidden md:flex items-end justify-end relative z-10 -mb-12 pr-8 pointer-events-none select-none">
            <img
              src="/images/ciku-dashboard.png"
              alt="Maskot Ciku SLIKU"
              onError={(e) => {
                const target = e.currentTarget;
                if (target.src.endsWith('/images/ciku-dashboard.png')) {
                  target.src = '/images/ciku.png';
                }
              }}
              className="w-44 h-40 object-contain drop-shadow-sm"
            />
          </div>
        </div>
      </section>

      {/* ==================== MAIN CONTENT ==================== */}
      <main className="px-5 sm:px-8 -mt-5 pb-12 z-20 flex-1">
        <div className="max-w-6xl mx-auto space-y-5">
          {isLoading ? (
            <div className="bg-white rounded-3xl p-8 border border-[#ECE8D9] shadow-[0_4px_20px_-2px_rgba(11,56,68,0.06)] text-center text-sm font-semibold text-[#5A7178]">
              Memuat hasil penilaian Credit Scoring...
            </div>
          ) : error ? (
            <div
              role="alert"
              className="bg-white rounded-3xl p-8 border border-[#B93829]/30 shadow-[0_4px_20px_-2px_rgba(11,56,68,0.06)] text-center max-w-xl mx-auto"
            >
              <div className="w-12 h-12 rounded-full bg-[#FDE8E5] text-[#B93829] flex items-center justify-center mx-auto mb-3 text-lg font-extrabold">
                !
              </div>
              <h2 className="text-lg font-extrabold text-[#0B3844]">
                Data belum berhasil dimuat
              </h2>
              <p className="text-sm text-[#5A7178] mt-1.5 mb-5">{error}</p>
              <button
                type="button"
                onClick={retry}
                className="min-h-[44px] inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-[#0B3844] hover:bg-[#082A33] text-white text-sm font-bold transition cursor-pointer"
              >
                Coba Lagi
              </button>
            </div>
          ) : (
            <>
              {/* ==================== ROW 1: 3 SCORE SUMMARY CARDS ==================== */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
                {/* Card 1: Skor Kesehatan (Klikabel ke US-18) */}
                <button
                  type="button"
                  onClick={() => router.push('/credit-scoring/faktor')}
                  aria-label="Lihat Detail 5 Faktor Skor (US-18)"
                  className="bg-white hover:border-[#84C488] rounded-3xl p-6 shadow-[0_4px_20px_-2px_rgba(11,56,68,0.06)] border border-[#ECE8D9] flex flex-col justify-between text-left transition group cursor-pointer"
                >
                  <div className="w-full">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-11 h-11 rounded-2xl bg-[#DDF0D8] text-[#1E824C] flex items-center justify-center shrink-0">
                        <svg
                          className="w-6 h-6"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          viewBox="0 0 24 24"
                        >
                          <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
                          <polyline points="17 6 23 6 23 12" />
                        </svg>
                      </div>
                      <h2 className="text-base font-extrabold text-[#0B3844]">
                        Skor Kesehatan
                      </h2>
                    </div>

                    <div className="flex items-center justify-between gap-2 mb-3.5">
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-3xl font-extrabold text-[#0B3844] tracking-tight tabular-nums">
                          {data.isRated && data.healthScore !== null
                            ? data.healthScore.toLocaleString('id-ID')
                            : '--'}
                        </span>
                        <span className="text-sm font-semibold text-[#5A7178]">
                          / 1.000
                        </span>
                      </div>
                      <svg
                        className="w-4 h-4 text-[#0B3844] group-hover:translate-x-0.5 transition-transform shrink-0"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        viewBox="0 0 24 24"
                      >
                        <polyline points="9 18 15 12 9 6" />
                      </svg>
                    </div>

                    {/* Progress Bar */}
                    <div
                      role="progressbar"
                      aria-label="Skor Kesehatan"
                      aria-valuenow={data.healthScore ?? 0}
                      aria-valuemin={0}
                      aria-valuemax={1000}
                      className="w-full h-2.5 bg-[#E6ECE6] rounded-full overflow-hidden mb-4"
                    >
                      <div
                        style={{ width: `${progressPercent}%` }}
                        className="h-full bg-gradient-to-r from-[#2E8B57] to-[#68BE78] rounded-full transition-all duration-500"
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-[#5A7178]">
                      Kategori:
                    </span>
                    <span className="bg-[#D3EFCF] text-[#166534] text-xs font-extrabold px-3 py-0.5 rounded-full">
                      {data.categoryLabel}
                    </span>
                  </div>
                </button>

                {/* Card 2: Confidence (C1-C4 + ikon info pemicu US-17(2)) */}
                <div className="bg-white rounded-3xl p-6 shadow-[0_4px_20px_-2px_rgba(11,56,68,0.06)] border border-[#ECE8D9] flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-5">
                      <div className="w-11 h-11 rounded-2xl bg-[#DDF0D8] text-[#1E824C] flex items-center justify-center shrink-0">
                        <svg
                          className="w-6 h-6"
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
                      </div>
                      <h2 className="text-base font-extrabold text-[#0B3844]">
                        Confidence
                      </h2>
                      <button
                        type="button"
                        onClick={() => setIsConfidenceModalOpen(true)}
                        aria-label="Mengenal Level Confidence"
                        title="Info Level Confidence"
                        className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full text-[#0B3844] hover:bg-black/5 transition cursor-pointer"
                      >
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          viewBox="0 0 24 24"
                        >
                          <circle cx="12" cy="12" r="10" />
                          <line x1="12" y1="16" x2="12" y2="12" />
                          <line x1="12" y1="8" x2="12.01" y2="8" />
                        </svg>
                      </button>
                    </div>

                    <div className="flex items-center gap-3 my-2">
                      <div className="w-16 h-12 rounded-2xl bg-[#DDF0D8] text-[#1E824C] flex items-center justify-center font-extrabold text-xl shrink-0">
                        {data.confidenceCode}
                      </div>
                      <span className="bg-[#D9F2D4] text-[#236B3B] text-xs font-extrabold px-3 py-1 rounded-full shrink-0">
                        {data.confidenceShortBadge}
                      </span>
                      <p className="text-xs text-[#10343E] font-medium leading-snug">
                        {data.confidenceDescription}
                      </p>
                    </div>
                  </div>
                  <div className="h-2" />
                </div>

                {/* Card 3: Grade (A-E) */}
                <div className="bg-white rounded-3xl p-6 shadow-[0_4px_20px_-2px_rgba(11,56,68,0.06)] border border-[#ECE8D9] flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-5">
                      <div className="w-11 h-11 rounded-2xl bg-[#DDF0D8] text-[#1E824C] flex items-center justify-center shrink-0">
                        <svg
                          className="w-6 h-6"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          viewBox="0 0 24 24"
                        >
                          <circle cx="12" cy="8" r="7" />
                          <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
                        </svg>
                      </div>
                      <h2 className="text-base font-extrabold text-[#0B3844]">
                        Grade
                      </h2>
                    </div>

                    <div className="flex items-center gap-4 my-2">
                      <div className="w-16 h-16 rounded-full bg-[#E3F3E0] text-[#1E824C] flex items-center justify-center font-extrabold text-2xl shrink-0">
                        {data.gradeCode}
                      </div>
                      <p className="text-xs sm:text-sm font-medium text-[#10343E] leading-relaxed">
                        {data.gradeDescription}
                      </p>
                    </div>
                  </div>
                  <div className="h-2" />
                </div>
              </div>

              {/* ==================== ROW 2: DETAIL PENILAIAN ==================== */}
              <div className="bg-white rounded-3xl p-6 sm:p-7 shadow-[0_4px_20px_-2px_rgba(11,56,68,0.06)] border border-[#ECE8D9]">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-full bg-[#DDF0D8] text-[#1E824C] flex items-center justify-center shrink-0">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      viewBox="0 0 24 24"
                    >
                      <path d="M9 18h6" />
                      <path d="M10 22h4" />
                      <path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14" />
                    </svg>
                  </div>
                  <h2 className="text-lg font-extrabold text-[#0B3844]">
                    Detail Penilaian
                  </h2>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  {/* Left: Pentagon Radar Chart (5 Cols) */}
                  <div className="lg:col-span-5 flex items-center justify-center">
                    <RadarAssessmentChart
                      factors={data.radarFactors}
                      isRated={data.isRated}
                    />
                  </div>

                  {/* Middle: Ringkasan Hasil Analisis (4 Cols) */}
                  <div className="lg:col-span-4 lg:border-l lg:border-gray-200 lg:pl-6 space-y-3.5">
                    <h3 className="text-base font-extrabold text-[#0B3844]">
                      Ringkasan Hasil Analisis
                    </h3>
                    <p className="text-xs sm:text-sm text-[#5A7178] leading-relaxed">
                      {data.analysisSummary}
                    </p>

                    <ul className="space-y-2.5 pt-1 text-xs sm:text-sm font-medium text-[#0B3844]">
                      {data.analysisPoints.map((point) => (
                        <li key={point} className="flex items-start gap-2.5">
                          <span className="w-5 h-5 rounded-full bg-[#1E824C] text-white flex items-center justify-center shrink-0 mt-0.5">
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
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Right: Buat Paspor SLIKU CTA (3 Cols) */}
                  <div className="lg:col-span-3 flex flex-col items-center lg:items-end justify-center gap-2.5 pt-2 lg:pt-0">
                    <button
                      type="button"
                      onClick={() => {
                        if (data.totalClosedDays >= 7) {
                          router.push('/credit-scoring/paspor');
                        } else {
                          setShowPassportRequirementModal(true);
                        }
                      }}
                      className="w-full sm:w-auto min-h-[44px] bg-[#1B6B43] hover:bg-[#145535] text-white text-sm font-bold px-6 py-3.5 rounded-full inline-flex items-center justify-center gap-2.5 shadow-sm transition cursor-pointer"
                    >
                      <svg
                        className="w-4 h-4 shrink-0"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        viewBox="0 0 24 24"
                      >
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                        <polyline points="14 2 14 8 20 8" />
                        <line x1="16" y1="13" x2="8" y2="13" />
                        <line x1="16" y1="17" x2="8" y2="17" />
                      </svg>
                      <span>Buat Paspor SLIKU</span>
                      <svg
                        className="w-4 h-4 shrink-0"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        viewBox="0 0 24 24"
                      >
                        <line x1="5" y1="12" x2="19" y2="12" />
                        <polyline points="12 5 19 12 12 19" />
                      </svg>
                    </button>

                    <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#5A7178] text-center lg:text-right">
                      <svg
                        className="w-3.5 h-3.5 text-[#0B3844] shrink-0"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        viewBox="0 0 24 24"
                      >
                        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                      </svg>
                      <span>
                        {data.totalClosedDays >= 7
                          ? `${data.totalClosedDays} hari tercatat — syarat terpenuhi`
                          : `${data.totalClosedDays}/7 hari — belum memenuhi syarat`}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </main>

      {/* Subtle Decorative Bottom Foliage */}
      <div className="h-8 w-full bg-gradient-to-t from-[#9AC798]/20 to-transparent pointer-events-none" />

      {/* ==================== MODAL OVERLAY US-17(2): MENGENAL LEVEL CONFIDENCE ==================== */}
      <ConfidenceLevelModal
        isOpen={isConfidenceModalOpen}
        activeLevel={data.confidenceCode}
        onClose={() => setIsConfidenceModalOpen(false)}
      />

      {/* ==================== MODAL DETAIL 5 FAKTOR SKOR (US-18) ==================== */}
      {isFactorDetailModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="factor-detail-modal-title"
          className="fixed inset-0 z-50 bg-[#2A3C37]/45 backdrop-blur-[1px] flex items-center justify-center p-4"
          onClick={() => setIsFactorDetailModalOpen(false)}
        >
          <div
            className="bg-white w-full max-w-md rounded-[28px] p-6 sm:p-7 shadow-[0_25px_50px_-12px_rgba(10,45,57,0.35)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 mb-3">
              <h2
                id="factor-detail-modal-title"
                className="text-lg font-extrabold text-[#0B3844]"
              >
                Detail 5 Faktor Skor (US-18)
              </h2>
              <button
                type="button"
                onClick={() => setIsFactorDetailModalOpen(false)}
                aria-label="Tutup detail faktor skor"
                className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full text-[#0B3844] hover:bg-gray-100 cursor-pointer"
              >
                ✕
              </button>
            </div>
            <p className="text-xs sm:text-sm text-[#5A7178] mb-4">
              Rincian skor 5 faktor penyusun Skor Kesehatan usaha Anda saat ini:
            </p>
            <div className="space-y-3 mb-6">
              {data.radarFactors.map((factor) => (
                <div key={factor.key}>
                  <div className="flex items-center justify-between text-xs font-bold text-[#0B3844] mb-1">
                    <span>{factor.label}</span>
                    <span className="tabular-nums">
                      {data.isRated ? `${factor.score} / 100` : '--'}
                    </span>
                  </div>
                  <div className="w-full h-2 bg-[#E6ECE6] rounded-full overflow-hidden">
                    <div
                      style={{ width: `${data.isRated ? factor.score : 0}%` }}
                      className="h-full bg-[#1E824C] rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="space-y-2">
              <button
                type="button"
                onClick={() => { setIsFactorDetailModalOpen(false); router.push('/credit-scoring/faktor'); }}
                className="w-full min-h-[44px] bg-[#177A57] hover:bg-[#115F43] text-white font-bold text-sm py-3 px-6 rounded-xl transition cursor-pointer"
              >
                Lihat Detail Lengkap →
              </button>
              <button
                type="button"
                onClick={() => setIsFactorDetailModalOpen(false)}
                className="w-full min-h-[44px] bg-gray-100 hover:bg-gray-200 text-[#0B3844] font-bold text-sm py-3 px-6 rounded-xl transition cursor-pointer"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================== MODAL: SYARAT BELUM TERPENUHI (US-20) ==================== */}
      {showPassportRequirementModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="passport-req-modal-title"
          className="fixed inset-0 z-50 bg-[#2A3C37]/45 backdrop-blur-[1px] flex items-center justify-center p-4"
          onClick={() => setShowPassportRequirementModal(false)}
        >
          <div
            className="bg-white w-full max-w-sm rounded-[28px] p-6 shadow-[0_25px_50px_-12px_rgba(10,45,57,0.3)]"
            onClick={e => e.stopPropagation()}
          >
            {/* Icon */}
            <div className="w-14 h-14 rounded-full bg-[#FFF1CC] text-[#9A6700] flex items-center justify-center mx-auto mb-4">
              <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
            </div>

            <h2 id="passport-req-modal-title" className="text-lg font-extrabold text-[#0B3844] text-center mb-2">
              Syarat Belum Terpenuhi
            </h2>
            <p className="text-sm text-[#5A7178] text-center leading-relaxed mb-1">
              Minimal <strong className="text-[#0B3844]">7 hari</strong> Daily Closing aktif diperlukan untuk membuat Paspor SLIKU.
            </p>
            <p className="text-sm font-bold text-[#0B3844] text-center mb-5">
              Saat ini: {data.totalClosedDays} / 7 hari — Kurang{' '}
              <span className="text-[#B93829]">{Math.max(0, 7 - data.totalClosedDays)} hari</span>.
            </p>

            <div className="space-y-3">
              <button
                type="button"
                onClick={() => { setShowPassportRequirementModal(false); router.push('/daily-closing'); }}
                className="w-full min-h-[44px] bg-[#0B3844] hover:bg-[#082A33] text-white font-bold text-sm py-3 px-6 rounded-full transition cursor-pointer inline-flex items-center justify-center gap-2"
              >
                Mulai Daily Closing
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => setShowPassportRequirementModal(false)}
                className="w-full min-h-[44px] bg-gray-100 hover:bg-gray-200 text-[#0B3844] font-bold text-sm py-3 px-6 rounded-full transition cursor-pointer"
              >
                Mengerti
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
