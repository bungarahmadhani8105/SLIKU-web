'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { DashboardMenuKey } from '../../us-05a-dashboard/components/Sidebar';
import { useUserProfile } from '../../../../shared/hooks/useUserProfile';
import { useCashflowTrend } from '../hooks/useCashflowTrend';
import { CashflowPeriod } from '../types/cashflow';
import { formatRupiahId } from '../utils/cashflowCalculator';
import { SurplusTrendChart } from './SurplusTrendChart';

interface RingkasanAktivitasViewProps {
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

function ChangeBadge({
  percent,
  invertGoodDirection = false,
}: {
  percent: number | null;
  invertGoodDirection?: boolean;
}) {
  if (percent === null) return null;

  const isPositive = percent > 0;
  const isZero = percent === 0;
  const isGood = isZero ? true : invertGoodDirection ? !isPositive : isPositive;

  const colorClass = isZero
    ? 'text-[#5A7178]'
    : isGood
    ? 'text-[#1E824C]'
    : 'text-[#B93829]';

  const prefix = isPositive ? '+' : '';

  return (
    <p
      className={`inline-flex items-center gap-1 text-xs font-extrabold mt-1 ${colorClass}`}
    >
      {!isZero && (
        <svg
          className={`w-3.5 h-3.5 ${isPositive ? '' : 'rotate-180'}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          viewBox="0 0 24 24"
        >
          <line x1="12" y1="19" x2="12" y2="5" />
          <polyline points="5 12 12 5 19 12" />
        </svg>
      )}
      <span>
        {prefix}
        {percent}%
      </span>
    </p>
  );
}

export function RingkasanAktivitasView({
  onNavigateMenu,
  onOpenMobileSidebar,
  onRequestLogout,
}: RingkasanAktivitasViewProps) {
  const profile = useUserProfile();
  const [period, setPeriod] = useState<CashflowPeriod>('30d');
  const { data, isLoading, error, retry } = useCashflowTrend(period);

  const [showNotifPopover, setShowNotifPopover] = useState(false);
  const [showAccountMenu, setShowAccountMenu] = useState(false);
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

  const periodDaysLabel =
    period === '7d' ? '7 hari terakhir' : '30 hari terakhir';

  const renderInsightSummaryText = () => {
    const { insight } = data;
    if (data.totalClosedCount < 2 || data.periodPoints.length === 0) {
      return 'Insight tren arus kas belum tersedia karena data Daily Closing pada periode ini belum mencukupi.';
    }

    if (insight.changePercent !== null) {
      if (insight.trendDirection === 'UPWARD') {
        return (
          <>
            Tren arus kas Anda dalam {periodDaysLabel} menunjukkan{' '}
            <strong className="font-extrabold">
              peningkatan sebesar {insight.changePercent}%
            </strong>{' '}
            dibandingkan periode sebelumnya.
          </>
        );
      }
      if (insight.trendDirection === 'DOWNWARD') {
        return (
          <>
            Tren arus kas Anda dalam {periodDaysLabel} menunjukkan{' '}
            <strong className="font-extrabold">
              penurunan sebesar {Math.abs(insight.changePercent)}%
            </strong>{' '}
            dibandingkan periode sebelumnya.
          </>
        );
      }
      return (
        <>
          Tren arus kas Anda dalam {periodDaysLabel} terpantau{' '}
          <strong className="font-extrabold">relatif stabil (0%)</strong>{' '}
          dibandingkan periode sebelumnya.
        </>
      );
    }

    if (insight.averageDailySurplus !== null) {
      return (
        <>
          Rata-rata surplus kas Anda dalam {periodDaysLabel} adalah{' '}
          <strong className="font-extrabold">
            {formatRupiahId(insight.averageDailySurplus)}
          </strong>{' '}
          per hari. Data periode sebelumnya belum tersedia untuk perbandingan.
        </>
      );
    }

    return 'Insight tren perbandingan belum tersedia untuk periode ini.';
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

          <Link
            href="/dashboard"
            className="min-h-[44px] inline-flex items-center gap-2.5 text-base sm:text-lg font-extrabold text-[#0B3844] hover:opacity-80 transition"
          >
            <svg
              className="w-5 h-5"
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
                    Tren Arus Kas ({period === '7d' ? '7 Hari' : '30 Hari'})
                  </p>
                  <p className="mt-0.5">
                    {data.periodPoints.length > 0
                      ? `Tercatat ${data.periodPoints.length} hari Daily Closing dengan total surplus ${formatRupiahId(data.summary.totalSurplus)}.`
                      : 'Belum ada catatan Daily Closing pada periode ini.'}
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

      {/* ==================== MAIN CONTENT ==================== */}
      <main className="px-5 sm:px-8 py-6 flex-1">
        <div className="max-w-6xl mx-auto space-y-5">
          {/* Title Row + Segmented Period Selector */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start sm:items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#DDF0D8] text-[#1E824C] flex items-center justify-center shrink-0">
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
              <div>
                <h1 className="text-2xl sm:text-[28px] font-extrabold text-[#0B3844] tracking-tight leading-tight">
                  Ringkasan Aktivitas
                </h1>
                <p className="text-sm text-[#5A7178] font-medium mt-0.5">
                  Pantau tren arus kas usaha Anda dalam {periodDaysLabel}.
                </p>
              </div>
            </div>

            {/* Segmented Switch: 7 Hari | 30 Hari */}
            <div
              role="group"
              aria-label="Filter periode arus kas"
              className="inline-flex items-center rounded-full border border-[#D8DDD7] bg-white p-1 self-start sm:self-auto shadow-2xs"
            >
              <button
                type="button"
                aria-pressed={period === '7d'}
                onClick={() => setPeriod('7d')}
                className={`min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition cursor-pointer ${
                  period === '7d'
                    ? 'bg-[#0B3844] text-white'
                    : 'text-[#0B3844] hover:bg-gray-50'
                }`}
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
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
                <span>7 Hari</span>
              </button>

              <button
                type="button"
                aria-pressed={period === '30d'}
                onClick={() => setPeriod('30d')}
                className={`min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition cursor-pointer ${
                  period === '30d'
                    ? 'bg-[#0B3844] text-white'
                    : 'text-[#0B3844] hover:bg-gray-50'
                }`}
              >
                <span>30 Hari</span>
              </button>
            </div>
          </div>

          {isLoading ? (
            /* Loading Skeleton State */
            <div className="space-y-5 animate-pulse" aria-busy="true">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {[0, 1, 2].map((idx) => (
                  <div
                    key={idx}
                    className="bg-white rounded-3xl p-5 border border-[#ECE8D9] h-28 flex items-center gap-4"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-[#E8EFE7] shrink-0" />
                    <div className="flex-1 space-y-2">
                      <div className="h-3 bg-[#E8EFE7] rounded w-24" />
                      <div className="h-6 bg-[#DCE7DC] rounded w-36" />
                    </div>
                  </div>
                ))}
              </div>
              <div className="bg-white rounded-3xl p-6 border border-[#ECE8D9] h-72" />
              <div className="bg-[#E7F3E6] rounded-3xl p-6 border border-[#C7E2C5] h-28" />
            </div>
          ) : error ? (
            /* Error State */
            <div
              role="alert"
              className="bg-white rounded-3xl p-8 border border-[#B93829]/30 shadow-[0_4px_20px_-2px_rgba(11,56,68,0.06)] text-center max-w-xl mx-auto"
            >
              <div className="w-12 h-12 rounded-full bg-[#FDE8E5] text-[#B93829] flex items-center justify-center mx-auto mb-3 text-lg font-extrabold">
                !
              </div>
              <h2 className="text-lg font-extrabold text-[#0B3844]">
                Data gagal dimuat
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
              {/* ==================== ROW 1: 3 CASH FLOW KPI CARDS ==================== */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {/* KPI 1: Total Pemasukan */}
                <div className="bg-white rounded-3xl p-5 shadow-[0_4px_20px_-2px_rgba(11,56,68,0.06)] border border-[#ECE8D9] flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-[#DDF0D8] text-[#1E824C] flex items-center justify-center shrink-0">
                    <svg
                      className="w-7 h-7"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.1"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      viewBox="0 0 24 24"
                    >
                      <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4" />
                      <path d="M3 5v14a2 2 0 0 0 2 2h16v-5" />
                      <path d="M18 12a2 2 0 0 0 0 4h4v-4Z" />
                    </svg>
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs sm:text-sm font-semibold text-[#5A7178]">
                      Total Pemasukan
                    </p>
                    <p className="text-2xl sm:text-[26px] font-extrabold text-[#0B3844] tracking-tight mt-0.5 tabular-nums truncate">
                      {formatRupiahId(data.summary.totalIncome)}
                    </p>
                    <ChangeBadge percent={data.summary.incomeChangePct} />
                  </div>
                </div>

                {/* KPI 2: Total Pengeluaran */}
                <div className="bg-white rounded-3xl p-5 shadow-[0_4px_20px_-2px_rgba(11,56,68,0.06)] border border-[#ECE8D9] flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-[#DDF0D8] text-[#1E824C] flex items-center justify-center shrink-0">
                    <svg
                      className="w-7 h-7"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.1"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      viewBox="0 0 24 24"
                    >
                      <rect x="2" y="5" width="20" height="14" rx="2" />
                      <line x1="2" y1="10" x2="22" y2="10" />
                    </svg>
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs sm:text-sm font-semibold text-[#5A7178]">
                      Total Pengeluaran
                    </p>
                    <p className="text-2xl sm:text-[26px] font-extrabold text-[#0B3844] tracking-tight mt-0.5 tabular-nums truncate">
                      {formatRupiahId(data.summary.totalExpense)}
                    </p>
                    <ChangeBadge
                      percent={data.summary.expenseChangePct}
                      invertGoodDirection
                    />
                  </div>
                </div>

                {/* KPI 3: Surplus Kas */}
                <div className="bg-white rounded-3xl p-5 shadow-[0_4px_20px_-2px_rgba(11,56,68,0.06)] border border-[#ECE8D9] flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-[#DDF0D8] text-[#1E824C] flex items-center justify-center shrink-0">
                    <svg
                      className="w-7 h-7"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.1"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      viewBox="0 0 24 24"
                    >
                      <path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
                      <path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
                      <path d="M7 21h10" />
                      <path d="M12 3v18" />
                      <path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2" />
                    </svg>
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs sm:text-sm font-semibold text-[#5A7178]">
                      Surplus Kas
                    </p>
                    <p
                      className={`text-2xl sm:text-[26px] font-extrabold tracking-tight mt-0.5 tabular-nums truncate ${
                        data.summary.totalSurplus >= 0
                          ? 'text-[#0B3844]'
                          : 'text-[#B93829]'
                      }`}
                    >
                      {formatRupiahId(data.summary.totalSurplus)}
                    </p>
                    <ChangeBadge percent={data.summary.surplusChangePct} />
                  </div>
                </div>
              </div>

              {/* ==================== ROW 2: TREN SURPLUS KAS LINE CHART ==================== */}
              <SurplusTrendChart
                period={period}
                totalClosedCount={data.totalClosedCount}
                points={data.periodPoints}
                canRenderChart={data.canRenderChart}
                onSwitchTo30d={() => setPeriod('30d')}
              />

              {/* ==================== ROW 3: INSIGHT HARI INI BANNER ==================== */}
              <div className="rounded-3xl bg-[#E7F3E6] border border-[#C7E2C5] px-6 py-5 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5">
                <div className="flex items-start sm:items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#CDE7C8] text-[#1E824C] flex items-center justify-center shrink-0">
                    <svg
                      className="w-6 h-6"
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
                  <div>
                    <h3 className="text-base font-extrabold text-[#0B3844]">
                      Insight Hari Ini
                    </h3>
                    <p className="text-xs sm:text-sm text-[#0B3844] mt-0.5 leading-relaxed">
                      {renderInsightSummaryText()}
                    </p>
                  </div>
                </div>

                {/* Surplus Tertinggi & Terendah */}
                <div className="flex flex-wrap items-center gap-6 lg:border-l lg:border-[#C2DEC0] lg:pl-7 shrink-0">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#0B3844]">
                      <svg
                        className="w-4 h-4 text-[#1E824C]"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        viewBox="0 0 24 24"
                      >
                        <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
                        <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
                        <path d="M4 22h16" />
                        <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
                        <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
                        <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
                      </svg>
                      <span>Surplus Tertinggi</span>
                    </div>
                    <p className="text-lg font-extrabold text-[#0B3844] mt-0.5 tabular-nums">
                      {data.insight.highestSurplus
                        ? formatRupiahId(data.insight.highestSurplus.dailySurplus)
                        : '--'}
                    </p>
                    <p className="text-[11px] font-medium text-[#5A7178]">
                      {data.insight.highestSurplus
                        ? `(${data.insight.highestSurplus.compactDateLabel})`
                        : '(Belum ada data)'}
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#0B3844]">
                      <svg
                        className="w-4 h-4 text-[#1E824C]"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        viewBox="0 0 24 24"
                      >
                        <path d="M12 17V3" />
                        <path d="m6 11 6 6 6-6" />
                        <path d="M19 21H5" />
                      </svg>
                      <span>Surplus Terendah</span>
                    </div>
                    <p className="text-lg font-extrabold text-[#0B3844] mt-0.5 tabular-nums">
                      {data.insight.lowestSurplus
                        ? formatRupiahId(data.insight.lowestSurplus.dailySurplus)
                        : '--'}
                    </p>
                    <p className="text-[11px] font-medium text-[#5A7178]">
                      {data.insight.lowestSurplus
                        ? `(${data.insight.lowestSurplus.compactDateLabel})`
                        : '(Belum ada data)'}
                    </p>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
