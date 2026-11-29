'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { DashboardMenuKey } from '../../auth/us-05a-dashboard/components/Sidebar';
import { useUserProfile } from '../../../shared/hooks/useUserProfile';
import { useBusinessEligibility } from '../hooks/useBusinessEligibility';
import { ChartPeriod } from '../types/scoring';
import { filterHistoryByPeriod } from '../utils/scoreCalculator';
import { ScoreTrendChart } from './ScoreTrendChart';

interface RingkasanKelayakanViewProps {
  onNavigateMenu: (menu: DashboardMenuKey, featureTitle?: string) => void;
  onOpenMobileSidebar: () => void;
  onRequestLogout: () => void;
}

type InfoTooltipKey = 'health-score' | 'grade' | 'confidence';

const COMPACT_NAV_ITEMS: { key: DashboardMenuKey; label: string }[] = [
  { key: 'beranda', label: 'Beranda' },
  { key: 'daily-closing', label: 'Daily Closing' },
  { key: 'profil-usaha', label: 'Profil Usaha' },
  { key: 'riwayat', label: 'Riwayat' },
  { key: 'credit-scoring', label: 'Credit Scoring' },
];

const TOOLTIP_CONTENT: Record<InfoTooltipKey, { title: string; body: string }> =
  {
    'health-score': {
      title: 'Health Score (0–1.000)',
      body: 'Mengukur kesehatan arus kas usaha berdasarkan profitabilitas pemasukan vs pengeluaran, akurasi rekonsiliasi, kestabilan omzet, dan disiplin pencatatan harian.',
    },
    grade: {
      title: 'Grade Kelayakan (A–E)',
      body: 'Pemetaan skor: A (800–1000) Sangat Sehat, B (650–799) Sehat, C (500–649) Cukup Sehat, D (350–499) Perlu Perhatian, E (<350) Rentan.',
    },
    confidence: {
      title: 'Data Confidence (V1–V3)',
      body: 'V1: Catatan Mandiri, V2: Didukung Bukti Nota (OCR), V3: Terverifikasi Sumber Data Digital aktif (QRIS/POS/Mutasi Rekening).',
    },
  };

function getGradeColorClasses(grade: string): {
  text: string;
  badgeBg: string;
  badgeText: string;
} {
  if (grade === 'A' || grade === 'B') {
    return {
      text: 'text-[#1E824C]',
      badgeBg: 'bg-[#CFEED0]',
      badgeText: 'text-[#166534]',
    };
  }
  if (grade === 'C') {
    return {
      text: 'text-[#B45309]',
      badgeBg: 'bg-[#FEF3C7]',
      badgeText: 'text-[#92400E]',
    };
  }
  if (grade === 'D' || grade === 'E') {
    return {
      text: 'text-[#B93829]',
      badgeBg: 'bg-[#FDE8E5]',
      badgeText: 'text-[#991B1B]',
    };
  }
  return {
    text: 'text-[#5A7178]',
    badgeBg: 'bg-[#EBF0F2]',
    badgeText: 'text-[#49636C]',
  };
}

function getConfidenceBadgeClasses(level: 'V1' | 'V2' | 'V3'): string {
  if (level === 'V3') {
    return 'bg-[#CFEED0] text-[#166534]';
  }
  if (level === 'V2') {
    return 'bg-[#FEF3C7] text-[#92400E]';
  }
  return 'bg-[#EBF0F2] text-[#49636C]';
}

export function RingkasanKelayakanView({
  onNavigateMenu,
  onOpenMobileSidebar,
  onRequestLogout,
}: RingkasanKelayakanViewProps) {
  const profile = useUserProfile();
  const { summary, isLoading, error, retry } = useBusinessEligibility();

  const [period, setPeriod] = useState<ChartPeriod>('30d');
  const [isMeaningOpen, setIsMeaningOpen] = useState(true);
  const [activeTooltip, setActiveTooltip] = useState<InfoTooltipKey | null>(
    null
  );
  const [showNotifPopover, setShowNotifPopover] = useState(false);
  const [showAccountMenu, setShowAccountMenu] = useState(false);
  const accountDropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        accountDropdownRef.current &&
        target &&
        !accountDropdownRef.current.contains(target)
      ) {
        setShowAccountMenu(false);
      }
      if (target && !target.closest('[data-tooltip-container="true"]')) {
        setActiveTooltip(null);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setShowAccountMenu(false);
        setShowNotifPopover(false);
        setActiveTooltip(null);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const filteredHistory = useMemo(
    () => filterHistoryByPeriod(summary.history, period),
    [summary.history, period]
  );

  const progressPercent =
    summary.isRated && summary.healthScore !== null
      ? Math.min(100, Math.max(0, (summary.healthScore / 1000) * 100))
      : 0;

  const gradeColors = getGradeColorClasses(summary.gradeCode);
  const confidenceBadgeClasses = getConfidenceBadgeClasses(
    summary.confidenceLevel
  );

  const toggleTooltip = (key: InfoTooltipKey) => {
    setActiveTooltip((prev) => (prev === key ? null : key));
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

          <h1 className="text-xl sm:text-2xl font-extrabold text-[#0B3844] tracking-tight">
            Detail Daily Closing
          </h1>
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
                    Ringkasan Kelayakan Usaha
                  </p>
                  <p className="mt-0.5">
                    {summary.isRated && summary.healthScore !== null
                      ? `Skor usaha Anda saat ini ${summary.healthScore}/1.000 (Grade ${summary.gradeCode}) dengan Data Confidence ${summary.confidenceLevel}.`
                      : 'Catat Daily Closing agar Health Score dan Grade usaha mulai dihitung.'}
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
      </header>

      {/* ==================== HERO BANNER ==================== */}
      <section className="relative bg-[#F6F4E1] px-5 sm:px-8 pt-6 pb-10 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 85% 90%, rgba(134, 180, 132, 0.35) 0%, transparent 55%)',
          }}
        />

        <div className="max-w-6xl mx-auto relative flex flex-col md:flex-row items-start md:items-end justify-between">
          <div className="z-10 max-w-2xl">
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#5A7178] mb-3"
            >
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-1.5 hover:text-[#0B3844] transition"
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
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <polyline points="9 18 15 12 9 6" />
              </svg>
              <Link
                href="/daily-closing"
                className="hover:text-[#0B3844] transition"
              >
                Daily Closing
              </Link>
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <polyline points="9 18 15 12 9 6" />
              </svg>
              <span className="font-semibold text-[#0B3844]">Detail</span>
            </nav>

            <h2 className="text-3xl md:text-[34px] font-extrabold text-[#0B3844] tracking-tight">
              Ringkasan Kelayakan Usaha
            </h2>
            <p className="text-[#5A7178] text-sm md:text-base mt-1 font-medium">
              Lihat performa kesehatan usaha Anda berdasarkan data terbaru.
            </p>
          </div>

          {/* Mascot SLIKU */}
          <div className="hidden md:flex items-end justify-end relative z-10 -mb-10 pr-8 pointer-events-none select-none">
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
      <main className="px-5 sm:px-8 pt-4 pb-12 z-20 flex-1">
        <div className="max-w-6xl mx-auto space-y-5">
          {isLoading ? (
            <div className="bg-white rounded-3xl p-8 border border-[#ECE8D9] shadow-[0_4px_20px_-2px_rgba(11,56,68,0.06)] text-center text-sm font-semibold text-[#5A7178]">
              Memuat ringkasan kelayakan usaha...
            </div>
          ) : error ? (
            <div
              role="alert"
              className="bg-white rounded-3xl p-8 border border-[#B93829]/30 shadow-[0_4px_20px_-2px_rgba(11,56,68,0.06)] text-center max-w-xl mx-auto"
            >
              <div className="w-12 h-12 rounded-full bg-[#FDE8E5] text-[#B93829] flex items-center justify-center mx-auto mb-3 text-lg font-extrabold">
                !
              </div>
              <h3 className="text-lg font-extrabold text-[#0B3844]">
                Data belum berhasil dimuat
              </h3>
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
              {/* ==================== ROW 1: 3 SUMMARY KPI CARDS ==================== */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
                {/* KPI 1: Health Score */}
                <div className="bg-[#E6F5E5] rounded-3xl p-5 border border-[#C6E3C4] shadow-[0_4px_20px_-2px_rgba(11,56,68,0.06)] flex flex-col justify-between relative">
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-11 h-11 rounded-2xl bg-[#BBE3C0] text-[#1E824C] flex items-center justify-center shrink-0">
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
                      <div
                        className="flex items-center gap-1 relative"
                        data-tooltip-container="true"
                      >
                        <h3 className="text-base font-extrabold text-[#0B3844]">
                          Health Score
                        </h3>
                        <button
                          type="button"
                          onClick={() => toggleTooltip('health-score')}
                          aria-label="Informasi Health Score"
                          aria-expanded={activeTooltip === 'health-score'}
                          className="min-w-[32px] min-h-[32px] inline-flex items-center justify-center rounded-full text-[#5A7178] hover:text-[#0B3844] hover:bg-black/5 transition cursor-pointer"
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
                            <circle cx="12" cy="12" r="10" />
                            <line x1="12" y1="16" x2="12" y2="12" />
                            <line x1="12" y1="8" x2="12.01" y2="8" />
                          </svg>
                        </button>
                        {activeTooltip === 'health-score' && (
                          <div
                            role="tooltip"
                            className="absolute left-0 top-9 w-64 bg-[#0B3844] text-white text-xs rounded-2xl p-3.5 shadow-xl z-30"
                          >
                            <p className="font-bold mb-1">
                              {TOOLTIP_CONTENT['health-score'].title}
                            </p>
                            <p className="text-white/85 leading-relaxed">
                              {TOOLTIP_CONTENT['health-score'].body}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex items-baseline gap-1.5 mb-3">
                      <span className="text-3xl font-extrabold text-[#0B3844] tracking-tight tabular-nums">
                        {summary.isRated && summary.healthScore !== null
                          ? summary.healthScore.toLocaleString('id-ID')
                          : '--'}
                      </span>
                      <span className="text-sm font-semibold text-[#5A7178]">
                        / 1.000
                      </span>
                    </div>

                    {/* Progress Bar */}
                    <div
                      role="progressbar"
                      aria-label="Health Score"
                      aria-valuenow={summary.healthScore ?? 0}
                      aria-valuemin={0}
                      aria-valuemax={1000}
                      className="w-full h-2.5 bg-[#CBE3CC] rounded-full overflow-hidden mb-3"
                    >
                      <div
                        style={{ width: `${progressPercent}%` }}
                        className="h-full bg-[#1E824C] rounded-full transition-all duration-500"
                      />
                    </div>
                  </div>

                  <p className="text-xs font-medium text-[#0B3844]">
                    {summary.healthScoreDescription}
                  </p>
                </div>

                {/* KPI 2: Grade Kelayakan */}
                <div className="bg-[#E6F5E5] rounded-3xl p-5 border border-[#C6E3C4] shadow-[0_4px_20px_-2px_rgba(11,56,68,0.06)] flex flex-col justify-between relative">
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-11 h-11 rounded-2xl bg-[#BBE3C0] text-[#1E824C] flex items-center justify-center shrink-0">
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
                      <div
                        className="flex items-center gap-1 relative"
                        data-tooltip-container="true"
                      >
                        <h3 className="text-base font-extrabold text-[#0B3844]">
                          Grade Kelayakan
                        </h3>
                        <button
                          type="button"
                          onClick={() => toggleTooltip('grade')}
                          aria-label="Informasi Grade Kelayakan"
                          aria-expanded={activeTooltip === 'grade'}
                          className="min-w-[32px] min-h-[32px] inline-flex items-center justify-center rounded-full text-[#5A7178] hover:text-[#0B3844] hover:bg-black/5 transition cursor-pointer"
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
                            <circle cx="12" cy="12" r="10" />
                            <line x1="12" y1="16" x2="12" y2="12" />
                            <line x1="12" y1="8" x2="12.01" y2="8" />
                          </svg>
                        </button>
                        {activeTooltip === 'grade' && (
                          <div
                            role="tooltip"
                            className="absolute left-0 top-9 w-64 bg-[#0B3844] text-white text-xs rounded-2xl p-3.5 shadow-xl z-30"
                          >
                            <p className="font-bold mb-1">
                              {TOOLTIP_CONTENT.grade.title}
                            </p>
                            <p className="text-white/85 leading-relaxed">
                              {TOOLTIP_CONTENT.grade.body}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>

                    <div
                      className={`text-3xl font-extrabold tracking-tight mb-3 ${gradeColors.text}`}
                    >
                      Grade {summary.gradeCode}
                    </div>
                  </div>

                  <div>
                    <span
                      className={`inline-block text-xs font-extrabold px-4 py-1 rounded-full ${gradeColors.badgeBg} ${gradeColors.badgeText}`}
                    >
                      {summary.gradeLabel}
                    </span>
                  </div>
                </div>

                {/* KPI 3: Data Confidence */}
                <div className="bg-[#E6F5E5] rounded-3xl p-5 border border-[#C6E3C4] shadow-[0_4px_20px_-2px_rgba(11,56,68,0.06)] flex flex-col justify-between relative">
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-11 h-11 rounded-2xl bg-[#BBE3C0] text-[#1E824C] flex items-center justify-center shrink-0">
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
                      <div
                        className="flex items-center gap-1 relative"
                        data-tooltip-container="true"
                      >
                        <h3 className="text-base font-extrabold text-[#0B3844]">
                          Data Confidence
                        </h3>
                        <button
                          type="button"
                          onClick={() => toggleTooltip('confidence')}
                          aria-label="Informasi Data Confidence"
                          aria-expanded={activeTooltip === 'confidence'}
                          className="min-w-[32px] min-h-[32px] inline-flex items-center justify-center rounded-full text-[#5A7178] hover:text-[#0B3844] hover:bg-black/5 transition cursor-pointer"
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
                            <circle cx="12" cy="12" r="10" />
                            <line x1="12" y1="16" x2="12" y2="12" />
                            <line x1="12" y1="8" x2="12.01" y2="8" />
                          </svg>
                        </button>
                        {activeTooltip === 'confidence' && (
                          <div
                            role="tooltip"
                            className="absolute right-0 lg:left-0 top-9 w-64 bg-[#0B3844] text-white text-xs rounded-2xl p-3.5 shadow-xl z-30"
                          >
                            <p className="font-bold mb-1">
                              {TOOLTIP_CONTENT.confidence.title}
                            </p>
                            <p className="text-white/85 leading-relaxed">
                              {TOOLTIP_CONTENT.confidence.body}
                            </p>
                            {summary.confidenceLevel !== 'V3' && (
                              <Link
                                href="/integrasi-data"
                                className="inline-block mt-2 text-[#D8F1C4] font-bold underline"
                              >
                                Tingkatkan ke V3 ›
                              </Link>
                            )}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5 mb-3">
                      <span className="text-3xl font-extrabold text-[#0B3844] tracking-tight">
                        {summary.confidenceLevel}
                      </span>
                      <span
                        className={`text-xs font-bold px-3 py-1 rounded-full ${confidenceBadgeClasses}`}
                      >
                        {summary.confidenceBadge}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs font-medium text-[#0B3844]">
                    {summary.confidenceDescription}
                  </p>
                </div>
              </div>

              {/* ==================== ROW 2: PERKEMBANGAN SKOR (7) & APA ARTI INI? (5) ==================== */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                <ScoreTrendChart
                  points={filteredHistory}
                  period={period}
                  onPeriodChange={setPeriod}
                />

                {/* Right: Apa Arti Ini? Accordion Card (5 Cols) */}
                <div className="lg:col-span-5 bg-white rounded-3xl p-5 sm:p-6 shadow-[0_4px_20px_-2px_rgba(11,56,68,0.06)] border border-[#ECE8D9] flex flex-col justify-between">
                  <div>
                    <button
                      type="button"
                      onClick={() => setIsMeaningOpen((prev) => !prev)}
                      aria-expanded={isMeaningOpen}
                      aria-controls="apa-arti-ini-body"
                      className="w-full min-h-[44px] flex items-center justify-between gap-3 text-left cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-[#D8F1C4] text-[#1E824C] flex items-center justify-center shrink-0">
                          <svg
                            className="w-5 h-5"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            viewBox="0 0 24 24"
                          >
                            <path d="M9 18h6" />
                            <path d="M10 22h4" />
                            <path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14" />
                          </svg>
                        </div>
                        <h3 className="text-lg font-bold text-[#0B3844]">
                          Apa Arti Ini?
                        </h3>
                      </div>
                      <svg
                        className={`w-4 h-4 text-[#0B3844] transition-transform duration-200 ${
                          isMeaningOpen ? '' : 'rotate-180'
                        }`}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        viewBox="0 0 24 24"
                      >
                        <polyline points="18 15 12 9 6 15" />
                      </svg>
                    </button>

                    {isMeaningOpen && (
                      <div id="apa-arti-ini-body" className="space-y-4 mt-5">
                        {/* Item 1 */}
                        <div className="flex items-start gap-3.5">
                          <div className="w-9 h-9 rounded-xl bg-[#E9F5E8] text-[#1E824C] flex items-center justify-center shrink-0 mt-0.5">
                            <svg
                              className="w-5 h-5"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              viewBox="0 0 24 24"
                            >
                              <line x1="18" y1="20" x2="18" y2="10" />
                              <line x1="12" y1="20" x2="12" y2="4" />
                              <line x1="6" y1="20" x2="6" y2="14" />
                            </svg>
                          </div>
                          <div>
                            <h4 className="text-sm font-extrabold text-[#0B3844]">
                              Health Score
                            </h4>
                            <p className="text-xs text-[#5A7178] leading-relaxed mt-0.5">
                              Mengukur kesehatan arus kas usaha Anda berdasarkan
                              pemasukan, pengeluaran, dan kestabilan.
                            </p>
                          </div>
                        </div>

                        {/* Item 2 */}
                        <div className="flex items-start gap-3.5">
                          <div className="w-9 h-9 rounded-xl bg-[#E9F5E8] text-[#1E824C] flex items-center justify-center shrink-0 mt-0.5">
                            <svg
                              className="w-5 h-5"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              viewBox="0 0 24 24"
                            >
                              <circle cx="12" cy="8" r="7" />
                              <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
                            </svg>
                          </div>
                          <div>
                            <h4 className="text-sm font-extrabold text-[#0B3844]">
                              Grade Kelayakan
                            </h4>
                            <p className="text-xs text-[#5A7178] leading-relaxed mt-0.5">
                              Menunjukkan peringkat kelayakan usaha Anda (A
                              hingga E).
                            </p>
                          </div>
                        </div>

                        {/* Item 3 */}
                        <div className="flex items-start gap-3.5">
                          <div className="w-9 h-9 rounded-xl bg-[#E9F5E8] text-[#1E824C] flex items-center justify-center shrink-0 mt-0.5">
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
                            <h4 className="text-sm font-extrabold text-[#0B3844]">
                              Data Confidence
                            </h4>
                            <p className="text-xs text-[#5A7178] leading-relaxed mt-0.5">
                              Menunjukkan seberapa kuat bukti data yang
                              mendukung perhitungan skor (V1 hingga V4).
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* ==================== ROW 3: LAST UPDATED BANNER & BACK BUTTON ==================== */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-1">
                {summary.isRated && summary.lastUpdatedText ? (
                  <div className="flex-1 rounded-2xl bg-[#E8F4E6] border border-[#CBE2C8] px-5 py-3.5 flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-[#1E824C] text-white flex items-center justify-center shrink-0">
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        viewBox="0 0 24 24"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>
                    <p className="text-xs sm:text-sm font-semibold text-[#0B3844]">
                      Data terakhir diperbarui pada {summary.lastUpdatedText}{' '}
                      setelah Daily Closing berhasil disimpan.
                    </p>
                  </div>
                ) : (
                  <div className="flex-1 rounded-2xl bg-[#FEF7E0] border border-[#F2DF9F] px-5 py-3.5 flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-[#B45309] text-white flex items-center justify-center shrink-0 text-xs font-extrabold">
                      i
                    </div>
                    <p className="text-xs sm:text-sm font-semibold text-[#0B3844]">
                      Belum ada riwayat Daily Closing berstatus CLOSED. Catat
                      dan selesaikan tutup buku untuk melihat skor kelayakan
                      usaha.
                    </p>
                  </div>
                )}

                <Link
                  href="/dashboard"
                  className="min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-[#0B3844]/70 bg-white hover:bg-gray-50 text-[#0B3844] text-sm font-bold transition shrink-0"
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
                    <line x1="19" y1="12" x2="5" y2="12" />
                    <polyline points="12 19 5 12 12 5" />
                  </svg>
                  <span>Kembali ke Beranda</span>
                </Link>
              </div>
            </>
          )}
        </div>
      </main>

      {/* Subtle Decorative Bottom Foliage */}
      <div className="h-8 w-full bg-gradient-to-t from-[#9AC798]/20 to-transparent pointer-events-none" />
    </div>
  );
}
