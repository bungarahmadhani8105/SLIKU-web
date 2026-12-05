'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { DashboardMenuKey } from '../../us-05a-dashboard/components/Sidebar';
import { RiwayatDetailView } from './RiwayatDetailView';
import { useUserProfile } from '../../../../shared/hooks/useUserProfile';
import {
  ClosedDailyClosingRecord,
  DAILY_CLOSINGS_STORAGE_KEY,
  DAILY_CLOSINGS_UPDATED_EVENT,
  EVIDENCE_RECEIPTS_STORAGE_KEY,
  RECONCILIATION_AUDITS_STORAGE_KEY,
  getActiveMerchantId,
  getLoggedInUserIdForClosing,
  hydrateDailyClosingsFromServer,
  readClosedDailyClosings,
} from '../../../../shared/utils/dailyClosingStorage';

export type DatePresetKey = 'last_7_days' | 'last_30_days' | 'custom_range';
export type EvidenceFilterKey = 'ALL' | 'V1' | 'V2';

interface FilterCriteria {
  preset: DatePresetKey;
  startDate: string;
  endDate: string;
  evidenceStatus: EvidenceFilterKey;
}

interface RiwayatBukuKasProps {
  onNavigateMenu: (menu: DashboardMenuKey, featureTitle?: string) => void;
  onOpenMobileSidebar: () => void;
  onRequestLogout: () => void;
}

const ITEMS_PER_PAGE = 20;

const COMPACT_NAV_ITEMS: { key: DashboardMenuKey; label: string }[] = [
  { key: 'beranda', label: 'Beranda' },
  { key: 'daily-closing', label: 'Daily Closing' },
  { key: 'profil-usaha', label: 'Profil Usaha' },
  { key: 'riwayat', label: 'Riwayat' },
  { key: 'credit-scoring', label: 'Credit Scoring' },
];

function toYmd(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function buildPresetRange(preset: 'last_7_days' | 'last_30_days'): {
  startDate: string;
  endDate: string;
} {
  const today = new Date();
  const start = new Date(today);
  start.setDate(today.getDate() - (preset === 'last_7_days' ? 6 : 29));
  return {
    startDate: toYmd(start),
    endDate: toYmd(today),
  };
}

function formatRupiah(amount: number): string {
  return `Rp ${Math.abs(amount).toLocaleString('id-ID')}`;
}

function formatDateCard(dateStr: string): {
  fullDate: string;
  dayName: string;
} {
  const parts = dateStr.split('-').map(Number);
  if (parts.length === 3 && parts.every((n) => !Number.isNaN(n))) {
    const localDate = new Date(parts[0], parts[1] - 1, parts[2]);
    return {
      fullDate: new Intl.DateTimeFormat('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }).format(localDate),
      dayName: new Intl.DateTimeFormat('id-ID', {
        weekday: 'long',
      }).format(localDate),
    };
  }
  return { fullDate: dateStr, dayName: '-' };
}

export function RiwayatBukuKas({
  onNavigateMenu,
  onOpenMobileSidebar,
  onRequestLogout,
}: RiwayatBukuKasProps) {
  const router = useRouter();
  const accountDropdownRef = useRef<HTMLDivElement | null>(null);
  const profile = useUserProfile();

  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [allClosedRecords, setAllClosedRecords] = useState<
    ClosedDailyClosingRecord[]
  >([]);

  const [draftFilter, setDraftFilter] = useState<FilterCriteria>({
    preset: 'last_7_days',
    startDate: '',
    endDate: '',
    evidenceStatus: 'ALL',
  });
  const [appliedFilter, setAppliedFilter] = useState<FilterCriteria>({
    preset: 'last_7_days',
    startDate: '',
    endDate: '',
    evidenceStatus: 'ALL',
  });

  const [currentPage, setCurrentPage] = useState(1);
  const [selectedClosingId, setSelectedClosingId] = useState<string | null>(
    null
  );
  const [showNotifPopover, setShowNotifPopover] = useState(false);
  const [showAccountMenu, setShowAccountMenu] = useState(false);

  const loadHistoryFromStorage = useCallback(() => {
    try {
      const merchantId = getActiveMerchantId();
      const records = readClosedDailyClosings(merchantId);
      setAllClosedRecords(records);
      setLoadError('');
    } catch (err) {
      setLoadError(
        err instanceof Error
          ? err.message
          : 'Gagal memuat riwayat transaksi dari penyimpanan lokal.'
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  const syncHistoryFromSupabase = useCallback(async () => {
    const userId = getLoggedInUserIdForClosing();
    if (!userId) {
      loadHistoryFromStorage();
      return;
    }

    try {
      const res = await fetch(
        `/api/daily-closing?user_id=${encodeURIComponent(userId)}`
      );
      if (res.ok) {
        const data = await res.json();
        hydrateDailyClosingsFromServer(data);
        const merchantId =
          data?.merchant?.merchant_id || getActiveMerchantId();
        const records = readClosedDailyClosings(merchantId);
        setAllClosedRecords(records);
        setLoadError('');
        setIsLoading(false);
        return;
      }
    } catch {
      // Fallback ke data lokal bila jaringan sedang offline
    }

    loadHistoryFromStorage();
  }, [loadHistoryFromStorage]);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const initialRange = buildPresetRange('last_7_days');
    const initialFilter: FilterCriteria = {
      preset: 'last_7_days',
      startDate: initialRange.startDate,
      endDate: initialRange.endDate,
      evidenceStatus: 'ALL',
    };

    const timer = setTimeout(() => {
      setDraftFilter(initialFilter);
      setAppliedFilter(initialFilter);
      loadHistoryFromStorage();
      void syncHistoryFromSupabase();
    }, 60);

    const handleRefresh = () => {
      loadHistoryFromStorage();
    };

    const handleStorage = (event: StorageEvent) => {
      if (
        event.key === null ||
        event.key === DAILY_CLOSINGS_STORAGE_KEY ||
        event.key === EVIDENCE_RECEIPTS_STORAGE_KEY ||
        event.key === RECONCILIATION_AUDITS_STORAGE_KEY
      ) {
        loadHistoryFromStorage();
      }
    };

    window.addEventListener(DAILY_CLOSINGS_UPDATED_EVENT, handleRefresh);
    window.addEventListener('storage', handleStorage);

    return () => {
      clearTimeout(timer);
      window.removeEventListener(DAILY_CLOSINGS_UPDATED_EVENT, handleRefresh);
      window.removeEventListener('storage', handleStorage);
    };
  }, [loadHistoryFromStorage, syncHistoryFromSupabase]);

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
      if (event.key === 'Escape') setShowAccountMenu(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [showAccountMenu]);

  const handlePresetChange = (nextPreset: DatePresetKey) => {
    if (nextPreset === 'custom_range') {
      setDraftFilter((prev) => ({ ...prev, preset: 'custom_range' }));
      return;
    }
    const range = buildPresetRange(nextPreset);
    setDraftFilter((prev) => ({
      ...prev,
      preset: nextPreset,
      startDate: range.startDate,
      endDate: range.endDate,
    }));
  };

  const handleApplyFilter = () => {
    let normalizedStart = draftFilter.startDate;
    let normalizedEnd = draftFilter.endDate;
    if (normalizedStart && normalizedEnd && normalizedStart > normalizedEnd) {
      normalizedStart = draftFilter.endDate;
      normalizedEnd = draftFilter.startDate;
      setDraftFilter((prev) => ({
        ...prev,
        startDate: normalizedStart,
        endDate: normalizedEnd,
      }));
    }

    setAppliedFilter({
      ...draftFilter,
      startDate: normalizedStart,
      endDate: normalizedEnd,
    });
    setCurrentPage(1);
  };

  const handleResetFilter = () => {
    const defaultRange = buildPresetRange('last_30_days');
    let nextPreset: DatePresetKey = 'last_30_days';
    let nextStart = defaultRange.startDate;
    let nextEnd = defaultRange.endDate;

    if (allClosedRecords.length > 0) {
      const oldestDate =
        allClosedRecords[allClosedRecords.length - 1].closing_date;
      const newestDate = allClosedRecords[0].closing_date;
      if (
        oldestDate < defaultRange.startDate ||
        newestDate > defaultRange.endDate
      ) {
        nextPreset = 'custom_range';
        nextStart =
          oldestDate < defaultRange.startDate
            ? oldestDate
            : defaultRange.startDate;
        nextEnd =
          newestDate > defaultRange.endDate ? newestDate : defaultRange.endDate;
      }
    }

    const resetState: FilterCriteria = {
      preset: nextPreset,
      startDate: nextStart,
      endDate: nextEnd,
      evidenceStatus: 'ALL',
    };
    setDraftFilter(resetState);
    setAppliedFilter(resetState);
    setCurrentPage(1);
  };

  const handleRetryLoad = () => {
    setIsLoading(true);
    setLoadError('');
    setTimeout(() => {
      void syncHistoryFromSupabase();
    }, 100);
  };

  const filteredRecords = useMemo(() => {
    return allClosedRecords.filter((item) => {
      if (
        appliedFilter.startDate &&
        item.closing_date < appliedFilter.startDate
      ) {
        return false;
      }
      if (appliedFilter.endDate && item.closing_date > appliedFilter.endDate) {
        return false;
      }
      if (
        appliedFilter.evidenceStatus !== 'ALL' &&
        item.confidence_level !== appliedFilter.evidenceStatus
      ) {
        return false;
      }
      return true;
    });
  }, [allClosedRecords, appliedFilter]);

  const totalFiltered = filteredRecords.length;
  const totalPages = Math.max(1, Math.ceil(totalFiltered / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedRecords = useMemo(() => {
    const startIdx = (safePage - 1) * ITEMS_PER_PAGE;
    return filteredRecords.slice(startIdx, startIdx + ITEMS_PER_PAGE);
  }, [filteredRecords, safePage]);

  const selectedRecord = useMemo(() => {
    if (!selectedClosingId) return null;
    return (
      allClosedRecords.find((item) => item.closing_id === selectedClosingId) ??
      null
    );
  }, [allClosedRecords, selectedClosingId]);

  const isDetailView = selectedClosingId !== null;

  return (
    <div className="flex-1 flex flex-col min-w-0 bg-[#FFF9E6] text-[#10343E] relative overflow-x-hidden">
      {/* Dekorasi daun lembut bawah */}
      <div className="h-24 w-full bg-gradient-to-t from-[#9AC798]/15 to-transparent pointer-events-none absolute bottom-0 inset-x-0 z-0" />

      {/* ==================== HEADER ATAS ==================== */}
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
            {isDetailView ? 'Detail Riwayat Transaksi' : 'Riwayat Transaksi'}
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
                    Buku Kas Digital SLIKU
                  </p>
                  <p className="mt-0.5">
                    Menampilkan catatan Daily Closing yang telah berstatus CLOSED &amp; terkunci.
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="h-6 w-px bg-[#DCD7C6]" />

          {/* Store Account Dropdown */}
          <div className="relative" ref={accountDropdownRef}>
            <button
              type="button"
              onClick={() => {
                setShowAccountMenu((prev) => !prev);
                setShowNotifPopover(false);
              }}
              aria-expanded={showAccountMenu}
              aria-haspopup="menu"
              className="flex items-center gap-2 text-sm font-semibold text-[#0B3844] hover:opacity-80 transition py-1.5 px-2 rounded-xl cursor-pointer"
            >
              <span className="max-w-[140px] sm:max-w-[180px] truncate">
                {profile.storeName}
              </span>
              <svg
                className={`w-4 h-4 transition-transform ${showAccountMenu ? 'rotate-180' : ''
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
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setShowAccountMenu(false);
                      onNavigateMenu('beranda');
                    }}
                    className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-[#0B3844] hover:bg-[#FAF8EF] transition cursor-pointer"
                  >
                    Beranda
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setShowAccountMenu(false);
                      onNavigateMenu('daily-closing');
                    }}
                    className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-[#0B3844] hover:bg-[#FAF8EF] transition cursor-pointer"
                  >
                    Daily Closing
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setShowAccountMenu(false);
                      onNavigateMenu('profil-usaha');
                    }}
                    className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-[#0B3844] hover:bg-[#FAF8EF] transition cursor-pointer"
                  >
                    Profil Usaha
                  </button>
                </div>

                <div className="pt-1 border-t border-[#F0EDE1]">
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setShowAccountMenu(false);
                      onRequestLogout();
                    }}
                    className="w-full text-left px-3 py-2 rounded-xl text-xs font-bold text-[#B93829] hover:bg-[#FDE8E5]/60 transition cursor-pointer"
                  >
                    Keluar
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Navigasi Ringkas Layar Kecil (< lg) */}
      <nav
        aria-label="Navigasi ringkas"
        className="lg:hidden bg-[#0B3844] text-white px-4 py-2 overflow-x-auto flex items-center gap-2 border-b border-white/10"
      >
        {COMPACT_NAV_ITEMS.map((item) => {
          const active = item.key === 'riwayat';
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => onNavigateMenu(item.key)}
              className={`shrink-0 px-3.5 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${active
                  ? 'bg-[#528070] text-white'
                  : 'text-white/80 hover:bg-white/10 hover:text-white'
                }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* ==================== KONTEN DETAIL ATAU BUKU KAS ==================== */}
      {isDetailView ? (
        <main className="px-5 sm:px-8 pt-6 pb-12 z-20 flex-1">
          <RiwayatDetailView
            record={selectedRecord}
            onBackToList={() => setSelectedClosingId(null)}
          />
        </main>
      ) : (
        <>
          {/* Hero Banner & Filter Bar */}
          <section className="relative bg-[#F6F4E1] px-5 sm:px-8 pt-6 pb-8 overflow-hidden z-10">
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'radial-gradient(circle at 85% 90%, rgba(134, 180, 132, 0.35) 0%, transparent 55%)',
              }}
            />

            <div className="max-w-6xl mx-auto relative">
              <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4">
                <div className="z-10 max-w-2xl">
                  {/* Breadcrumb */}
                  <nav
                    aria-label="Breadcrumb"
                    className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#5A7178] mb-3"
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
                    <span>Riwayat</span>
                    <span>›</span>
                    <span className="text-[#0B3844]">Buku Kas</span>
                  </nav>

                  <h2 className="text-2xl sm:text-3xl md:text-[34px] font-extrabold text-[#0B3844] tracking-tight">
                    Buku Kas
                  </h2>
                  <p className="text-[#5A7178] text-sm sm:text-base mt-1 font-medium">
                    Pantau riwayat pemasukan dan pengeluaran usahamu.
                  </p>
                </div>

                {/* Maskot SLIKU sisi kanan atas */}
                <div className="hidden md:flex items-end justify-end relative z-10 -mb-6 pr-2 pointer-events-none select-none shrink-0">
                  <img
                    src="/images/ciku-dashboard.png"
                    alt="Maskot Tupai Ciku SLIKU"
                    onError={(e) => {
                      const target = e.currentTarget;
                      if (target.src.endsWith('/images/ciku-dashboard.png')) {
                        target.src = '/images/ciku.png';
                      }
                    }}
                    className="w-40 lg:w-48 h-36 lg:h-40 object-contain [mask-image:radial-gradient(ellipse_at_center,black_68%,transparent_100%)]"
                  />
                </div>
              </div>

              {/* Filter Bar */}
              {!isLoading && !loadError && allClosedRecords.length > 0 && (
                <div className="mt-6 bg-white rounded-2xl p-3.5 shadow-[0_4px_20px_-2px_rgba(11,56,68,0.06)] border border-[#ECE8D9] z-20 relative">
                  <div className="flex flex-col xl:flex-row items-stretch xl:items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-3">
                      {/* Preset Rentang Waktu */}
                      <div className="relative flex items-center border border-[#D8DDD7] rounded-xl bg-white px-3.5 py-2.5 gap-2">
                        <svg
                          className="w-4 h-4 text-[#0B3844] shrink-0"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          viewBox="0 0 24 24"
                        >
                          <rect x="3" y="4" width="18" height="18" rx="2" />
                          <line x1="16" y1="2" x2="16" y2="6" />
                          <line x1="8" y1="2" x2="8" y2="6" />
                          <line x1="3" y1="10" x2="21" y2="10" />
                        </svg>
                        <select
                          aria-label="Preset rentang waktu"
                          value={draftFilter.preset}
                          onChange={(e) =>
                            handlePresetChange(e.target.value as DatePresetKey)
                          }
                          className="appearance-none bg-transparent text-xs sm:text-sm font-bold text-[#0B3844] pr-6 focus:outline-none cursor-pointer"
                        >
                          <option value="last_7_days">7 Hari Terakhir</option>
                          <option value="last_30_days">30 Hari Terakhir</option>
                          <option value="custom_range">Rentang Kustom</option>
                        </select>
                        <svg
                          className="w-4 h-4 text-[#0B3844] pointer-events-none -ml-5"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          viewBox="0 0 24 24"
                        >
                          <polyline points="6 9 12 15 18 9" />
                        </svg>
                      </div>

                      {/* Pemilih Rentang Tanggal */}
                      <div className="flex flex-wrap sm:flex-nowrap items-center border border-[#D8DDD7] rounded-xl bg-white px-3 py-2 gap-2">
                        <input
                          type="date"
                          aria-label="Tanggal mulai"
                          value={draftFilter.startDate}
                          onChange={(e) =>
                            setDraftFilter((prev) => ({
                              ...prev,
                              preset: 'custom_range',
                              startDate: e.target.value,
                            }))
                          }
                          className="bg-transparent text-xs sm:text-sm font-bold text-[#0B3844] outline-none cursor-pointer"
                        />
                        <span className="text-[#5A7178] font-bold">–</span>
                        <input
                          type="date"
                          aria-label="Tanggal akhir"
                          value={draftFilter.endDate}
                          onChange={(e) =>
                            setDraftFilter((prev) => ({
                              ...prev,
                              preset: 'custom_range',
                              endDate: e.target.value,
                            }))
                          }
                          className="bg-transparent text-xs sm:text-sm font-bold text-[#0B3844] outline-none cursor-pointer"
                        />
                      </div>

                      {/* Filter Status Bukti */}
                      <div className="relative flex items-center border border-[#D8DDD7] rounded-xl bg-white px-3.5 py-2.5 gap-2">
                        <svg
                          className="w-4 h-4 text-[#0B3844] shrink-0"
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
                        <select
                          aria-label="Filter status bukti"
                          value={draftFilter.evidenceStatus}
                          onChange={(e) =>
                            setDraftFilter((prev) => ({
                              ...prev,
                              evidenceStatus: e.target.value as EvidenceFilterKey,
                            }))
                          }
                          className="appearance-none bg-transparent text-xs sm:text-sm font-bold text-[#0B3844] pr-6 focus:outline-none cursor-pointer"
                        >
                          <option value="ALL">Semua Bukti (V1 / V2)</option>
                          <option value="V1">V1 • Tanpa Bukti</option>
                          <option value="V2">V2 • Dengan Bukti</option>
                        </select>
                        <svg
                          className="w-4 h-4 text-[#0B3844] pointer-events-none -ml-5"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          viewBox="0 0 24 24"
                        >
                          <polyline points="6 9 12 15 18 9" />
                        </svg>
                      </div>
                    </div>

                    {/* Tombol Terapkan Filter */}
                    <button
                      type="button"
                      onClick={handleApplyFilter}
                      className="bg-[#0D3243] hover:bg-[#082A33] text-white text-sm font-bold px-6 py-3 rounded-full inline-flex items-center justify-center gap-2 transition shadow-sm shrink-0 cursor-pointer"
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
                        <polyline points="23 4 23 10 17 10" />
                        <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
                      </svg>
                      <span>Terapkan Filter</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* Main Transaction List / States */}
          <main className="px-5 sm:px-8 pt-4 pb-12 z-20 flex-1">
            <div className="max-w-6xl mx-auto">
              {isLoading && (
                <div
                  aria-label="Memuat riwayat transaksi"
                  className="space-y-3"
                >
                  {[1, 2, 3, 4].map((skeleton) => (
                    <div
                      key={skeleton}
                      className="bg-white rounded-2xl px-5 py-4 border border-[#ECE8D9] shadow-2xs animate-pulse flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-3.5">
                        <div className="w-11 h-11 rounded-xl bg-[#EFECE0]" />
                        <div className="space-y-2">
                          <div className="h-4 w-36 bg-[#EFECE0] rounded" />
                          <div className="h-3 w-20 bg-[#F4F2E8] rounded" />
                        </div>
                      </div>
                      <div className="h-4 w-28 bg-[#EFECE0] rounded" />
                      <div className="h-4 w-28 bg-[#EFECE0] rounded" />
                      <div className="h-7 w-32 bg-[#EFECE0] rounded-full" />
                    </div>
                  ))}
                </div>
              )}

              {!isLoading && loadError && (
                <div
                  role="alert"
                  className="bg-white rounded-3xl p-8 border border-[#F2C6C1] shadow-[0_4px_20px_-2px_rgba(11,56,68,0.06)] text-center max-w-lg mx-auto my-6"
                >
                  <div className="w-14 h-14 rounded-full bg-[#FDE8E5] text-[#B93829] flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                    !
                  </div>
                  <h3 className="text-xl font-extrabold text-[#0B3844]">
                    Gagal Memuat Riwayat Transaksi
                  </h3>
                  <p className="text-sm text-[#5A7178] mt-2">{loadError}</p>
                  <button
                    type="button"
                    onClick={handleRetryLoad}
                    className="mt-6 px-7 py-3 rounded-full bg-[#0D3243] hover:bg-[#082A33] text-white text-sm font-bold transition cursor-pointer"
                  >
                    Coba Lagi
                  </button>
                </div>
              )}

              {!isLoading && !loadError && allClosedRecords.length === 0 && (
                <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#ECE8D9] shadow-[0_4px_20px_-2px_rgba(11,56,68,0.06)] text-center max-w-lg mx-auto my-4">
                  <div className="w-32 h-32 mx-auto mb-4 flex items-center justify-center">
                    <img
                      src="/images/ciku-dashboard.png"
                      alt="Maskot SLIKU"
                      onError={(e) => {
                        const target = e.currentTarget;
                        if (target.src.endsWith('/images/ciku-dashboard.png')) {
                          target.src = '/images/ciku.png';
                        }
                      }}
                      className="w-32 h-32 object-contain [mask-image:radial-gradient(ellipse_at_center,black_68%,transparent_100%)]"
                    />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#0B3844]">
                    Belum Ada Riwayat Pencatatan
                  </h3>
                  <p className="text-sm text-[#5A7178] mt-2 leading-relaxed max-w-md mx-auto">
                    Kamu belum memiliki catatan Daily Closing. Mulai catat kas harian usahamu sekarang.
                  </p>
                  <button
                    type="button"
                    onClick={() => router.push('/daily-closing')}
                    className="mt-6 inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-[#0D3243] hover:bg-[#082A33] text-white text-sm font-bold transition shadow-sm cursor-pointer"
                  >
                    <span>Mulai Daily Closing</span>
                  </button>
                </div>
              )}

              {!isLoading &&
                !loadError &&
                allClosedRecords.length > 0 &&
                totalFiltered === 0 && (
                  <div className="bg-white rounded-3xl p-8 border border-[#ECE8D9] shadow-[0_4px_20px_-2px_rgba(11,56,68,0.06)] text-center max-w-lg mx-auto my-4">
                    <div className="w-12 h-12 rounded-full bg-[#FAF8EF] border border-[#DCD7C6] text-[#0B3844] flex items-center justify-center mx-auto mb-4">
                      <svg
                        className="w-6 h-6"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        viewBox="0 0 24 24"
                      >
                        <circle cx="11" cy="11" r="8" />
                        <line x1="21" y1="21" x2="16.65" y2="16.65" />
                      </svg>
                    </div>
                    <h3 className="text-lg sm:text-xl font-extrabold text-[#0B3844]">
                      Tidak ada transaksi pada rentang/filter ini
                    </h3>
                    <p className="text-sm text-[#5A7178] mt-2">
                      Ubah rentang tanggal atau status bukti, atau atur ulang filter untuk menampilkan kembali semua transaksi tersimpan.
                    </p>
                    <button
                      type="button"
                      onClick={handleResetFilter}
                      className="mt-6 px-7 py-3 rounded-full bg-[#0D3243] hover:bg-[#082A33] text-white text-sm font-bold transition cursor-pointer"
                    >
                      Reset Filter
                    </button>
                  </div>
                )}

              {!isLoading && !loadError && totalFiltered > 0 && (
                <>
                  <p className="text-xs sm:text-sm font-semibold text-[#5A7178] mb-3.5">
                    Menampilkan {paginatedRecords.length} dari {totalFiltered}{' '}
                    transaksi
                  </p>

                  <div className="space-y-3">
                    {paginatedRecords.map((item) => {
                      const { fullDate, dayName } = formatDateCard(
                        item.closing_date
                      );
                      const isV2 = item.confidence_level === 'V2';
                      return (
                        <div
                          key={item.closing_id}
                          role="button"
                          tabIndex={0}
                          onClick={() => setSelectedClosingId(item.closing_id)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              setSelectedClosingId(item.closing_id);
                            }
                          }}
                          className="bg-white rounded-2xl px-5 py-4 shadow-[0_2px_10px_-2px_rgba(11,56,68,0.05)] border border-[#ECE8D9] flex flex-col xl:flex-row items-start xl:items-center justify-between gap-4 hover:border-[#0B3844]/35 transition cursor-pointer"
                        >
                          <div className="flex items-center gap-3.5 min-w-[195px]">
                            <div className="w-11 h-11 rounded-xl bg-[#EBF4E7] flex items-center justify-center text-[#2E7D32] shrink-0">
                              <svg
                                className="w-5 h-5"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                viewBox="0 0 24 24"
                              >
                                <rect x="3" y="4" width="18" height="18" rx="2" />
                                <line x1="16" y1="2" x2="16" y2="6" />
                                <line x1="8" y1="2" x2="8" y2="6" />
                                <line x1="3" y1="10" x2="21" y2="10" />
                                <path d="m9 16 2 2 4-4" />
                              </svg>
                            </div>
                            <div>
                              <p className="text-sm font-extrabold text-[#0B3844] leading-tight">
                                {fullDate}
                              </p>
                              <p className="text-xs font-medium text-[#5A7178] mt-0.5">
                                {dayName}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-2.5 xl:border-l xl:border-gray-200 xl:pl-6 min-w-[165px]">
                            <svg
                              className="w-4 h-4 text-[#2E7D32] shrink-0"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              viewBox="0 0 24 24"
                            >
                              <line x1="12" y1="19" x2="12" y2="5" />
                              <polyline points="5 12 12 5 19 12" />
                            </svg>
                            <div>
                              <p className="text-xs font-medium text-[#5A7178] leading-tight">
                                Pemasukan
                              </p>
                              <p className="text-sm font-extrabold text-[#0B3844] mt-0.5">
                                {formatRupiah(item.total_income)}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-2.5 xl:border-l xl:border-gray-200 xl:pl-6 min-w-[165px]">
                            <svg
                              className="w-4 h-4 text-[#C62828] shrink-0"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              viewBox="0 0 24 24"
                            >
                              <line x1="12" y1="5" x2="12" y2="19" />
                              <polyline points="19 12 12 19 5 12" />
                            </svg>
                            <div>
                              <p className="text-xs font-medium text-[#5A7178] leading-tight">
                                Pengeluaran
                              </p>
                              <p className="text-sm font-extrabold text-[#0B3844] mt-0.5">
                                {formatRupiah(item.total_expense)}
                              </p>
                            </div>
                          </div>

                          <div className="xl:border-l xl:border-gray-200 xl:pl-6 min-w-[165px]">
                            <p className="text-xs font-medium text-[#5A7178] leading-tight">
                              Saldo Akhir Aktual
                            </p>
                            <p className="text-base font-extrabold text-[#0B3844] mt-0.5">
                              {formatRupiah(item.actual_closing_balance)}
                            </p>
                          </div>

                          <div className="flex items-center justify-between xl:justify-end gap-4 w-full xl:w-auto xl:border-l xl:border-gray-200 xl:pl-6">
                            <span
                              className={`inline-flex items-center gap-1.5 text-xs font-bold px-3.5 py-1.5 rounded-full ${isV2
                                  ? 'bg-[#D8F0D2] text-[#1E6B38]'
                                  : 'bg-[#E6ECE9] text-[#3A534B]'
                                }`}
                            >
                              <svg
                                className="w-3.5 h-3.5"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                viewBox="0 0 24 24"
                              >
                                <circle cx="12" cy="12" r="10" />
                                <polyline points="9 12 11 14 15 10" />
                              </svg>
                              <span>
                                {isV2
                                  ? 'V2 • Dengan Bukti'
                                  : 'V1 • Tanpa Bukti'}
                              </span>
                            </span>

                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedClosingId(item.closing_id);
                              }}
                              className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-[#0B3844] hover:opacity-75 transition whitespace-nowrap cursor-pointer min-h-[36px]"
                            >
                              <span>Lihat Detail</span>
                              <svg
                                className="w-4 h-4"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                viewBox="0 0 24 24"
                              >
                                <polyline points="9 18 15 12 9 6" />
                              </svg>
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-8 flex flex-wrap items-center justify-end gap-2.5">
                    <button
                      type="button"
                      disabled={safePage <= 1}
                      onClick={() =>
                        setCurrentPage((prev) => Math.max(1, prev - 1))
                      }
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-[#D8DDD7] bg-white hover:bg-gray-50 disabled:opacity-45 text-xs sm:text-sm font-bold text-[#0B3844] transition cursor-pointer disabled:cursor-not-allowed"
                    >
                      <span>‹</span>
                      <span>Sebelumnya</span>
                    </button>

                    {Array.from({ length: totalPages }, (_, idx) => idx + 1).map(
                      (pageNum) => (
                        <button
                          key={pageNum}
                          type="button"
                          onClick={() => setCurrentPage(pageNum)}
                          aria-current={
                            pageNum === safePage ? 'page' : undefined
                          }
                          className={`w-10 h-10 rounded-full text-sm font-bold transition cursor-pointer ${pageNum === safePage
                              ? 'bg-[#0D3243] text-white'
                              : 'border border-[#D8DDD7] bg-white hover:bg-gray-50 text-[#0B3844]'
                            }`}
                        >
                          {pageNum}
                        </button>
                      )
                    )}

                    <button
                      type="button"
                      disabled={safePage >= totalPages}
                      onClick={() =>
                        setCurrentPage((prev) => Math.min(totalPages, prev + 1))
                      }
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-[#D8DDD7] bg-white hover:bg-gray-50 disabled:opacity-45 text-xs sm:text-sm font-bold text-[#0B3844] transition cursor-pointer disabled:cursor-not-allowed"
                    >
                      <span>Selanjutnya</span>
                      <span>›</span>
                    </button>
                  </div>
                </>
              )}
            </div>
          </main>
        </>
      )}
    </div>
  );
}