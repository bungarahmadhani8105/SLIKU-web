'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { DashboardMenuKey } from '../../us-05a-dashboard/components/Sidebar';
import { useUserProfile } from '../../../../shared/hooks/useUserProfile';
import {
  ACCOUNT_CATEGORY_OPTIONS,
  formatRupiah,
  getAccountCategoryLabel,
  getAccountFlowType,
  getPaymentMethodLabel,
  type AccountCategory,
  type PaymentMethod,
} from '@/lib/accounting/journalMapper';

type ActiveTab = 'buku-kas' | 'jurnal';

interface RiwayatTransaction {
  id: string;
  transaction_date: string;
  account_category: AccountCategory;
  payment_method: PaymentMethod;
  item_name: string;
  amount: number;
  receipt_image_url: string | null;
  receipt_upload_id: string | null;
  created_at: string;
  closing_status: 'OPEN' | 'CLOSED' | string;
  debit_account: string | null;
  credit_account: string | null;
  receipt_url: string | null;
  has_receipt: boolean;
}

interface RiwayatJournal {
  id: string;
  transaction_id: string;
  debit_account: string;
  credit_account: string;
  amount: number;
  entry_date: string;
  created_at: string;
  item_name: string;
  account_category: AccountCategory | null;
  payment_method: PaymentMethod | null;
  closing_status: 'OPEN' | 'CLOSED' | string;
}

interface RiwayatSummary {
  totalTransactions: number;
  totalIncome: number;
  totalExpense: number;
  totalDebtTempo: number;
  totalDebtPaid: number;
  netDebtBalance: number;
}

interface RiwayatPagination {
  page: number;
  limit: number;
  totalRecords: number;
  totalPages: number;
}

interface FilterState {
  q: string;
  startDate: string;
  endDate: string;
  category: string;
  paymentMethod: string;
}

interface RiwayatBukuKasProps {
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

function getCategoryBadgeClass(cat: string): string {
  switch (cat) {
    case 'PENDAPATAN_PENJUALAN':
      return 'bg-[#D8F0D2] text-[#1E6B38]';
    case 'PERSEDIAAN_STOK':
      return 'bg-[#FEF3C7] text-[#92400E]';
    case 'BEBAN_OPERASIONAL':
      return 'bg-[#FEE2E2] text-[#991B1B]';
    case 'PEMBAYARAN_UTANG':
      return 'bg-[#E0F2FE] text-[#075985]';
    case 'MODAL_PEMILIK':
      return 'bg-[#EDE9FE] text-[#5B21B6]';
    case 'PRIVE':
      return 'bg-[#FCE7F3] text-[#9D174D]';
    default:
      return 'bg-[#E6ECE9] text-[#3A534B]';
  }
}

function getPaymentBadgeClass(method: string): string {
  switch (method) {
    case 'TEMPO_UTANG':
      return 'bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]';
    case 'BANK_EWALLET':
      return 'bg-[#E0F2FE] text-[#075985] border-[#BAE6FD]';
    default:
      return 'bg-[#F1F5F9] text-[#334155] border-[#E2E8F0]';
  }
}

function formatDateShort(dateStr: string): string {
  const parts = dateStr.split('-').map(Number);
  if (parts.length === 3 && parts.every((n) => !Number.isNaN(n))) {
    const d = new Date(parts[0], parts[1] - 1, parts[2]);
    return new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(d);
  }
  return dateStr;
}

function formatTimeWib(isoStr: string): string {
  try {
    const d = new Date(isoStr);
    return new Intl.DateTimeFormat('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZone: 'Asia/Jakarta',
    }).format(d);
  } catch {
    return '';
  }
}

const DEFAULT_FILTER: FilterState = {
  q: '',
  startDate: '',
  endDate: '',
  category: 'ALL',
  paymentMethod: 'ALL',
};

export function RiwayatBukuKas({
  onNavigateMenu,
  onOpenMobileSidebar,
  onRequestLogout,
}: RiwayatBukuKasProps) {
  const router = useRouter();
  const profile = useUserProfile();
  const accountDropdownRef = useRef<HTMLDivElement | null>(null);

  const [activeTab, setActiveTab] = useState<ActiveTab>('buku-kas');
  const [draftFilter, setDraftFilter] = useState<FilterState>(DEFAULT_FILTER);
  const [appliedFilter, setAppliedFilter] = useState<FilterState>(DEFAULT_FILTER);
  const [page, setPage] = useState(1);

  const [isLoading, setIsLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [hasAnyData, setHasAnyData] = useState(false);

  const [transactions, setTransactions] = useState<RiwayatTransaction[]>([]);
  const [journals, setJournals] = useState<RiwayatJournal[]>([]);
  const [summary, setSummary] = useState<RiwayatSummary>({
    totalTransactions: 0,
    totalIncome: 0,
    totalExpense: 0,
    totalDebtTempo: 0,
    totalDebtPaid: 0,
    netDebtBalance: 0,
  });
  const [pagination, setPagination] = useState<RiwayatPagination>({
    page: 1,
    limit: 20,
    totalRecords: 0,
    totalPages: 1,
  });

  const [selectedTx, setSelectedTx] = useState<RiwayatTransaction | null>(null);
  const [showNotifPopover, setShowNotifPopover] = useState(false);
  const [showAccountMenu, setShowAccountMenu] = useState(false);

  const fetchRiwayat = useCallback(
    async (tab: ActiveTab, filter: FilterState, pageNum: number) => {
      setIsLoading(true);
      setErrorMsg('');
      try {
        const params = new URLSearchParams();
        params.set('tab', tab);
        params.set('page', String(pageNum));
        params.set('limit', '20');
        if (filter.q.trim()) params.set('q', filter.q.trim());
        if (filter.startDate) params.set('startDate', filter.startDate);
        if (filter.endDate) params.set('endDate', filter.endDate);
        if (filter.category && filter.category !== 'ALL') {
          params.set('category', filter.category);
        }
        if (filter.paymentMethod && filter.paymentMethod !== 'ALL') {
          params.set('paymentMethod', filter.paymentMethod);
        }

        const res = await fetch(`/api/riwayat?${params.toString()}`, {
          cache: 'no-store',
        });
        const data = await res.json();

        if (!res.ok) {
          throw new Error(data?.error || 'Gagal memuat riwayat transaksi.');
        }

        setHasAnyData(Boolean(data.hasAnyData));
        setTransactions(Array.isArray(data.transactions) ? data.transactions : []);
        setJournals(Array.isArray(data.journals) ? data.journals : []);
        if (data.summary) setSummary(data.summary);
        if (data.pagination) setPagination(data.pagination);
      } catch (err) {
        setErrorMsg(
          err instanceof Error
            ? err.message
            : 'Terjadi kesalahan saat memuat riwayat.'
        );
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  useEffect(() => {
    void fetchRiwayat(activeTab, appliedFilter, page);
  }, [activeTab, appliedFilter, page, fetchRiwayat]);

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

  const handleApplyFilter = () => {
    let { startDate, endDate } = draftFilter;
    if (startDate && endDate && startDate > endDate) {
      const tmp = startDate;
      startDate = endDate;
      endDate = tmp;
    }
    const nextFilter = { ...draftFilter, startDate, endDate };
    setDraftFilter(nextFilter);
    setAppliedFilter(nextFilter);
    setPage(1);
  };

  const handleResetFilter = () => {
    setDraftFilter(DEFAULT_FILTER);
    setAppliedFilter(DEFAULT_FILTER);
    setPage(1);
  };

  const handleSwitchTab = (tab: ActiveTab) => {
    if (tab === activeTab) return;
    setActiveTab(tab);
    setPage(1);
  };

  const isFilterEmptyResult =
    hasAnyData &&
    !isLoading &&
    !errorMsg &&
    ((activeTab === 'buku-kas' && transactions.length === 0) ||
      (activeTab === 'jurnal' && journals.length === 0));

  return (
    <div className="flex-1 flex flex-col min-w-0 bg-[#FAF8EF] text-[#10343E] relative overflow-x-hidden">
      {/* Dekorasi lembut bawah */}
      <div className="h-20 w-full bg-gradient-to-t from-[#9AC798]/15 to-transparent pointer-events-none absolute bottom-0 inset-x-0 z-0" />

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

          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-semibold text-[#5A7178]"
          >
            <Link
              href="/dashboard"
              className="hover:text-[#0B3844] transition-colors"
            >
              Beranda
            </Link>
            <span>›</span>
            <span>Riwayat</span>
            <span>›</span>
            <span className="text-[#0B3844]">
              {activeTab === 'jurnal' ? 'Jurnal Harian' : 'Buku Kas'}
            </span>
          </nav>
        </div>

        <div className="flex items-center gap-4 sm:gap-5">
          {/* Notifikasi */}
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
                    Buku Kas &amp; Jurnal Harian
                  </p>
                  <p className="mt-0.5">
                    Menampilkan transaksi satuan dan jurnal berpasangan (Debit/Kredit) langsung dari database.
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="h-6 w-px bg-[#DCD7C6]" />

          {/* Account Dropdown */}
          <div className="relative" ref={accountDropdownRef}>
            <button
              type="button"
              onClick={() => {
                setShowAccountMenu((prev) => !prev);
                setShowNotifPopover(false);
              }}
              aria-expanded={showAccountMenu}
              className="flex items-center gap-2 text-sm font-semibold text-[#0B3844] hover:opacity-80 transition py-1.5 px-2 rounded-xl cursor-pointer"
            >
              <span className="max-w-[140px] sm:max-w-[180px] truncate">
                {profile.storeName}
              </span>
              <svg
                className={`w-4 h-4 transition-transform ${showAccountMenu ? 'rotate-180' : ''}`}
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>

            {showAccountMenu && (
              <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-lg border border-[#F0EDE1] p-2 z-40 text-sm">
                <div className="px-3 py-2 border-b border-[#F0EDE1]">
                  <p className="font-bold text-[#0B3844] truncate">{profile.storeName}</p>
                  <p className="text-xs text-[#5A7178]">UMKM</p>
                </div>
                <div className="py-1 space-y-0.5">
                  <button
                    type="button"
                    onClick={() => {
                      setShowAccountMenu(false);
                      onNavigateMenu('beranda');
                    }}
                    className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-[#0B3844] hover:bg-[#FAF8EF] cursor-pointer"
                  >
                    Beranda
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowAccountMenu(false);
                      onNavigateMenu('daily-closing');
                    }}
                    className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-[#0B3844] hover:bg-[#FAF8EF] cursor-pointer"
                  >
                    Daily Closing
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowAccountMenu(false);
                      onNavigateMenu('profil-usaha');
                    }}
                    className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-[#0B3844] hover:bg-[#FAF8EF] cursor-pointer"
                  >
                    Profil Usaha
                  </button>
                </div>
                <div className="pt-1 border-t border-[#F0EDE1]">
                  <button
                    type="button"
                    onClick={() => {
                      setShowAccountMenu(false);
                      onRequestLogout();
                    }}
                    className="w-full text-left px-3 py-2 rounded-xl text-xs font-bold text-[#B93829] hover:bg-[#FDE8E5]/60 cursor-pointer"
                  >
                    Keluar
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Navigasi Ringkas Mobile */}
      <nav
        aria-label="Navigasi ringkas"
        className="lg:hidden bg-[#0B3844] text-white px-4 py-2 overflow-x-auto flex items-center gap-2 border-b border-white/10"
      >
        {COMPACT_NAV_ITEMS.map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => onNavigateMenu(item.key)}
            className={`shrink-0 px-3.5 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
              item.key === 'riwayat'
                ? 'bg-[#528070] text-white'
                : 'text-white/80 hover:bg-white/10 hover:text-white'
            }`}
          >
            {item.label}
          </button>
        ))}
      </nav>

      {/* ==================== KONTEN UTAMA ==================== */}
      <main className="px-5 sm:px-8 pt-6 pb-12 z-10 flex-1">
        <div className="max-w-6xl mx-auto">
          {/* Header Judul + Maskot Ciku */}
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4 mb-6">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B3844] tracking-tight">
                Riwayat Transaksi &amp; Buku Kas
              </h1>
              <p className="text-sm sm:text-base text-[#5A7178] mt-1 font-medium">
                Pantau transaksi satuan, status pembayaran, dan pencatatan Jurnal Harian otomatis.
              </p>
            </div>

            <div className="hidden md:flex items-center gap-2 shrink-0 select-none pointer-events-none">
              <div className="bg-white border border-[#ECE8D9] shadow-sm rounded-2xl px-3 py-1.5 text-xs font-bold text-[#0B3844]">
                Pantau Buku Kas!
              </div>
              <img
                src="/images/ciku-dashboard.png"
                alt="Maskot Ciku SLIKU"
                onError={(e) => {
                  const target = e.currentTarget;
                  if (target.src.endsWith('/images/ciku-dashboard.png')) {
                    target.src = '/images/ciku.png';
                  }
                }}
                className="w-24 h-24 object-contain [mask-image:radial-gradient(ellipse_at_center,black_70%,transparent_100%)]"
              />
            </div>
          </div>

          {/* 4 Kartu Ringkasan */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
            <div className="bg-white rounded-2xl p-5 border border-[#ECE8D9] shadow-[0_4px_20px_-2px_rgba(11,56,68,0.05)]">
              <p className="text-xs font-semibold text-[#5A7178]">Total Transaksi</p>
              <p className="text-2xl font-extrabold text-[#0B3844] mt-1.5">
                {summary.totalTransactions} Transaksi
              </p>
              <p className="text-xs text-[#5A7178] mt-1">Sesuai filter aktif</p>
            </div>

            <div className="bg-white rounded-2xl p-5 border border-[#ECE8D9] shadow-[0_4px_20px_-2px_rgba(11,56,68,0.05)]">
              <p className="text-xs font-semibold text-[#5A7178]">Total Pemasukan</p>
              <p className="text-2xl font-extrabold text-[#0B3844] mt-1.5">
                {formatRupiah(summary.totalIncome)}
              </p>
              <p className="text-xs font-semibold text-[#1E6B38] mt-1">
                ↗ Penjualan &amp; Modal
              </p>
            </div>

            <div className="bg-white rounded-2xl p-5 border border-[#ECE8D9] shadow-[0_4px_20px_-2px_rgba(11,56,68,0.05)]">
              <p className="text-xs font-semibold text-[#5A7178]">Total Pengeluaran</p>
              <p className="text-2xl font-extrabold text-[#0B3844] mt-1.5">
                {formatRupiah(summary.totalExpense)}
              </p>
              <p className="text-xs font-semibold text-[#C62828] mt-1">
                ↘ Stok, Beban, Prive &amp; Utang
              </p>
            </div>

            <div className="bg-white rounded-2xl p-5 border border-[#ECE8D9] shadow-[0_4px_20px_-2px_rgba(11,56,68,0.05)]">
              <p className="text-xs font-semibold text-[#5A7178]">Utang Usaha (Tempo)</p>
              <p className="text-2xl font-extrabold text-[#0B3844] mt-1.5">
                {formatRupiah(summary.netDebtBalance)}
              </p>
              <p className="text-xs font-semibold text-[#92400E] mt-1">
                {summary.netDebtBalance > 0 ? '⚠ Belum Lunas' : '✓ Tidak ada saldo utang'}
              </p>
            </div>
          </div>

          {/* 2 Tab Utama */}
          <div className="flex flex-wrap items-center gap-6 border-b border-[#E5E0CE] mb-5">
            <button
              type="button"
              onClick={() => handleSwitchTab('buku-kas')}
              className={`pb-3 text-sm font-bold inline-flex items-center gap-2 border-b-2 transition cursor-pointer ${
                activeTab === 'buku-kas'
                  ? 'border-[#0B3844] text-[#0B3844]'
                  : 'border-transparent text-[#5A7178] hover:text-[#0B3844]'
              }`}
            >
              <span>Buku Kas (Transaksi Satuan)</span>
              <span
                className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                  activeTab === 'buku-kas'
                    ? 'bg-[#1E6B38] text-white'
                    : 'bg-[#E6ECE9] text-[#3A534B]'
                }`}
              >
                {summary.totalTransactions}
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleSwitchTab('jurnal')}
              className={`pb-3 text-sm font-bold inline-flex items-center gap-2 border-b-2 transition cursor-pointer ${
                activeTab === 'jurnal'
                  ? 'border-[#0B3844] text-[#0B3844]'
                  : 'border-transparent text-[#5A7178] hover:text-[#0B3844]'
              }`}
            >
              <span>Jurnal Harian (Debit / Kredit)</span>
            </button>
          </div>

          {/* Filter Bar */}
          {hasAnyData && (
            <div className="bg-white rounded-2xl p-3.5 shadow-[0_4px_20px_-2px_rgba(11,56,68,0.05)] border border-[#ECE8D9] mb-5">
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-[1.2fr_1.4fr_1fr_1fr_auto] gap-3 items-center">
                {/* Cari nama item */}
                <div className="flex items-center gap-2 border border-[#D8DDD7] rounded-xl px-3.5 py-2.5 bg-white">
                  <svg
                    className="w-4 h-4 text-[#5A7178] shrink-0"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  </svg>
                  <input
                    type="text"
                    value={draftFilter.q}
                    onChange={(e) =>
                      setDraftFilter((prev) => ({ ...prev, q: e.target.value }))
                    }
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleApplyFilter();
                    }}
                    placeholder="Cari item atau keterangan..."
                    className="w-full text-xs sm:text-sm font-medium text-[#0B3844] placeholder:text-[#8FA0A5] outline-none bg-transparent"
                  />
                </div>

                {/* Rentang tanggal */}
                <div className="flex items-center gap-2 border border-[#D8DDD7] rounded-xl px-3 py-2 bg-white">
                  <input
                    type="date"
                    aria-label="Tanggal mulai"
                    value={draftFilter.startDate}
                    onChange={(e) =>
                      setDraftFilter((prev) => ({ ...prev, startDate: e.target.value }))
                    }
                    className="w-full text-xs sm:text-sm font-semibold text-[#0B3844] outline-none bg-transparent cursor-pointer"
                  />
                  <span className="text-[#5A7178] font-bold">–</span>
                  <input
                    type="date"
                    aria-label="Tanggal akhir"
                    value={draftFilter.endDate}
                    onChange={(e) =>
                      setDraftFilter((prev) => ({ ...prev, endDate: e.target.value }))
                    }
                    className="w-full text-xs sm:text-sm font-semibold text-[#0B3844] outline-none bg-transparent cursor-pointer"
                  />
                </div>

                {/* Kategori 6 CoA */}
                <select
                  aria-label="Filter kategori akun"
                  value={draftFilter.category}
                  onChange={(e) =>
                    setDraftFilter((prev) => ({ ...prev, category: e.target.value }))
                  }
                  disabled={activeTab === 'jurnal'}
                  className="border border-[#D8DDD7] rounded-xl px-3 py-2.5 text-xs sm:text-sm font-semibold text-[#0B3844] bg-white outline-none cursor-pointer disabled:opacity-50"
                >
                  <option value="ALL">Semua Kategori (6 CoA)</option>
                  {ACCOUNT_CATEGORY_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>

                {/* Status / Metode Pembayaran */}
                <select
                  aria-label="Filter metode pembayaran"
                  value={draftFilter.paymentMethod}
                  onChange={(e) =>
                    setDraftFilter((prev) => ({
                      ...prev,
                      paymentMethod: e.target.value,
                    }))
                  }
                  disabled={activeTab === 'jurnal'}
                  className="border border-[#D8DDD7] rounded-xl px-3 py-2.5 text-xs sm:text-sm font-semibold text-[#0B3844] bg-white outline-none cursor-pointer disabled:opacity-50"
                >
                  <option value="ALL">Semua Pembayaran</option>
                  <option value="TUNAI">Tunai</option>
                  <option value="BANK_EWALLET">Bank / E-Wallet</option>
                  <option value="TEMPO_UTANG">Tempo / Utang</option>
                  <option value="UTANG">Daftar Utang &amp; Pelunasan</option>
                </select>

                {/* Tombol Terapkan Filter */}
                <button
                  type="button"
                  onClick={handleApplyFilter}
                  className="bg-[#0B3844] hover:bg-[#082A33] text-white text-xs sm:text-sm font-bold px-5 py-2.5 rounded-xl inline-flex items-center justify-center gap-2 transition cursor-pointer shrink-0"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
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

          {/* Loading State */}
          {isLoading && (
            <div className="bg-white rounded-2xl border border-[#ECE8D9] p-6 space-y-3 animate-pulse">
              {[1, 2, 3, 4].map((n) => (
                <div key={n} className="h-12 bg-[#F4F2E8] rounded-xl" />
              ))}
            </div>
          )}

          {/* Error State */}
          {!isLoading && errorMsg && (
            <div className="bg-white rounded-3xl p-8 border border-[#F2C6C1] text-center max-w-lg mx-auto my-6">
              <div className="w-12 h-12 rounded-full bg-[#FDE8E5] text-[#B93829] flex items-center justify-center mx-auto mb-3 font-bold text-lg">
                !
              </div>
              <h3 className="text-lg font-extrabold text-[#0B3844]">
                Gagal Memuat Data
              </h3>
              <p className="text-sm text-[#5A7178] mt-1">{errorMsg}</p>
              <button
                type="button"
                onClick={() => void fetchRiwayat(activeTab, appliedFilter, page)}
                className="mt-5 px-6 py-2.5 rounded-full bg-[#0B3844] text-white text-sm font-bold hover:bg-[#082A33] cursor-pointer"
              >
                Coba Lagi
              </button>
            </div>
          )}

          {/* Empty State Awal (Belum ada transaksi sama sekali) */}
          {!isLoading && !errorMsg && !hasAnyData && (
            <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#ECE8D9] shadow-[0_4px_20px_-2px_rgba(11,56,68,0.05)] text-center max-w-lg mx-auto my-6">
              <img
                src="/images/ciku-dashboard.png"
                alt="Maskot Ciku SLIKU"
                onError={(e) => {
                  const target = e.currentTarget;
                  if (target.src.endsWith('/images/ciku-dashboard.png')) {
                    target.src = '/images/ciku.png';
                  }
                }}
                className="w-32 h-32 object-contain mx-auto mb-4 [mask-image:radial-gradient(ellipse_at_center,black_68%,transparent_100%)]"
              />
              <h3 className="text-xl sm:text-2xl font-extrabold text-[#0B3844]">
                Belum Ada Riwayat Transaksi
              </h3>
              <p className="text-sm text-[#5A7178] mt-2 leading-relaxed">
                Mulai catat pemasukan dan pengeluaran harianmu di halaman Catat Transaksi agar Buku Kas dan Jurnal Harian terisi otomatis.
              </p>
              <button
                type="button"
                onClick={() => router.push('/daily-closing')}
                className="mt-6 px-7 py-3 rounded-full bg-[#0B3844] hover:bg-[#082A33] text-white text-sm font-bold transition cursor-pointer"
              >
                Catat Transaksi Sekarang
              </button>
            </div>
          )}

          {/* Empty State Filter */}
          {isFilterEmptyResult && (
            <div className="bg-white rounded-3xl p-8 border border-[#ECE8D9] text-center max-w-lg mx-auto my-6">
              <h3 className="text-lg font-extrabold text-[#0B3844]">
                Tidak ada data yang cocok dengan filter
              </h3>
              <p className="text-sm text-[#5A7178] mt-1">
                Coba ubah kata kunci pencarian, rentang tanggal, atau reset filter.
              </p>
              <button
                type="button"
                onClick={handleResetFilter}
                className="mt-5 px-6 py-2.5 rounded-full bg-[#0B3844] text-white text-sm font-bold hover:bg-[#082A33] cursor-pointer"
              >
                Reset Filter
              </button>
            </div>
          )}

          {/* ==================== TAB 1: TABEL BUKU KAS ==================== */}
          {!isLoading &&
            !errorMsg &&
            hasAnyData &&
            activeTab === 'buku-kas' &&
            transactions.length > 0 && (
              <div className="bg-white rounded-2xl border border-[#ECE8D9] shadow-[0_4px_20px_-2px_rgba(11,56,68,0.05)] overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[820px]">
                    <thead>
                      <tr className="bg-[#FAF8EF] border-b border-[#ECE8D9] text-[11px] font-extrabold uppercase tracking-wider text-[#5A7178]">
                        <th className="py-3.5 px-5">Tanggal &amp; Waktu</th>
                        <th className="py-3.5 px-4">Nama Item / Keterangan</th>
                        <th className="py-3.5 px-4">Kategori Akun (CoA)</th>
                        <th className="py-3.5 px-4">Metode</th>
                        <th className="py-3.5 px-4 text-right">Nominal</th>
                        <th className="py-3.5 px-4">Bukti Nota</th>
                        <th className="py-3.5 px-5 text-right">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F0EDE1] text-sm">
                      {transactions.map((tx) => {
                        const isIncome = getAccountFlowType(tx.account_category) === 'income';
                        return (
                          <tr
                            key={tx.id}
                            onClick={() => setSelectedTx(tx)}
                            className="hover:bg-[#FAF8EF]/60 transition cursor-pointer"
                          >
                            <td className="py-3.5 px-5 whitespace-nowrap">
                              <span className="font-semibold text-[#0B3844]">
                                {formatDateShort(tx.transaction_date)}
                              </span>
                              <span className="text-xs text-[#5A7178] ml-1.5">
                                • {formatTimeWib(tx.created_at)}
                              </span>
                            </td>
                            <td className="py-3.5 px-4 font-bold text-[#0B3844] max-w-[240px] truncate">
                              {tx.item_name}
                            </td>
                            <td className="py-3.5 px-4 whitespace-nowrap">
                              <span
                                className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold ${getCategoryBadgeClass(
                                  tx.account_category
                                )}`}
                              >
                                {getAccountCategoryLabel(tx.account_category)}
                              </span>
                            </td>
                            <td className="py-3.5 px-4 whitespace-nowrap">
                              <span
                                className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold border ${getPaymentBadgeClass(
                                  tx.payment_method
                                )}`}
                              >
                                {getPaymentMethodLabel(tx.payment_method)}
                              </span>
                            </td>
                            <td
                              className={`py-3.5 px-4 text-right font-extrabold whitespace-nowrap ${
                                isIncome ? 'text-[#1E6B38]' : 'text-[#C62828]'
                              }`}
                            >
                              {isIncome ? '' : '-'}
                              {formatRupiah(tx.amount)}
                            </td>
                            <td className="py-3.5 px-4 whitespace-nowrap">
                              {tx.has_receipt ? (
                                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#D8F0D2] text-[#1E6B38]">
                                  ✓ V2 • Nota OCR
                                </span>
                              ) : (
                                <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#E6ECE9] text-[#3A534B]">
                                  V1 • Mandiri
                                </span>
                              )}
                            </td>
                            <td className="py-3.5 px-5 text-right whitespace-nowrap">
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSelectedTx(tx);
                                }}
                                className="text-xs font-bold text-[#0B3844] hover:underline cursor-pointer"
                              >
                                Lihat Detail →
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

          {/* ==================== TAB 2: TABEL JURNAL HARIAN ==================== */}
          {!isLoading &&
            !errorMsg &&
            hasAnyData &&
            activeTab === 'jurnal' &&
            journals.length > 0 && (
              <div className="bg-white rounded-2xl border border-[#ECE8D9] shadow-[0_4px_20px_-2px_rgba(11,56,68,0.05)] overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[780px]">
                    <thead>
                      <tr className="bg-[#FAF8EF] border-b border-[#ECE8D9] text-[11px] font-extrabold uppercase tracking-wider text-[#5A7178]">
                        <th className="py-3.5 px-5">Tanggal</th>
                        <th className="py-3.5 px-4">Keterangan Transaksi</th>
                        <th className="py-3.5 px-4">Akun Debit</th>
                        <th className="py-3.5 px-4">Akun Kredit</th>
                        <th className="py-3.5 px-4 text-right">Nominal</th>
                        <th className="py-3.5 px-5 text-right">Status Buku</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F0EDE1] text-sm">
                      {journals.map((j) => {
                        const isClosed = j.closing_status === 'CLOSED';
                        return (
                          <tr key={j.id} className="hover:bg-[#FAF8EF]/50 transition">
                            <td className="py-3.5 px-5 font-semibold text-[#0B3844] whitespace-nowrap">
                              {formatDateShort(j.entry_date)}
                            </td>
                            <td className="py-3.5 px-4 font-bold text-[#0B3844]">
                              {j.item_name}
                            </td>
                            <td className="py-3.5 px-4 font-semibold text-[#1E6B38]">
                              {j.debit_account}
                            </td>
                            <td className="py-3.5 px-4 font-semibold text-[#075985]">
                              {j.credit_account}
                            </td>
                            <td className="py-3.5 px-4 text-right font-extrabold text-[#0B3844] whitespace-nowrap">
                              {formatRupiah(j.amount)}
                            </td>
                            <td className="py-3.5 px-5 text-right whitespace-nowrap">
                              <span
                                className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold ${
                                  isClosed
                                    ? 'bg-[#D8F0D2] text-[#1E6B38]'
                                    : 'bg-[#FEF3C7] text-[#92400E]'
                                }`}
                              >
                                {isClosed ? 'CLOSED' : 'OPEN'}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

          {/* Pagination */}
          {!isLoading && !errorMsg && hasAnyData && pagination.totalRecords > 0 && (
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs sm:text-sm font-semibold text-[#5A7178]">
                Menampilkan{' '}
                {activeTab === 'jurnal' ? journals.length : transactions.length}{' '}
                dari {pagination.totalRecords} data
              </p>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={pagination.page <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="px-4 py-2 rounded-full border border-[#D8DDD7] bg-white hover:bg-gray-50 disabled:opacity-45 text-xs font-bold text-[#0B3844] cursor-pointer disabled:cursor-not-allowed"
                >
                  ‹ Sebelumnya
                </button>
                <span className="text-xs font-bold text-[#0B3844] px-2">
                  {pagination.page} / {pagination.totalPages}
                </span>
                <button
                  type="button"
                  disabled={pagination.page >= pagination.totalPages}
                  onClick={() =>
                    setPage((p) => Math.min(pagination.totalPages, p + 1))
                  }
                  className="px-4 py-2 rounded-full border border-[#D8DDD7] bg-white hover:bg-gray-50 disabled:opacity-45 text-xs font-bold text-[#0B3844] cursor-pointer disabled:cursor-not-allowed"
                >
                  Selanjutnya ›
                </button>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* ==================== MODAL DETAIL TRANSAKSI ==================== */}
      {selectedTx && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Detail Transaksi"
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
          onClick={() => setSelectedTx(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-[#ECE8D9] max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 mb-4">
              <div>
                <p className="text-xs font-bold text-[#5A7178] uppercase tracking-wider">
                  Detail Transaksi
                </p>
                <h3 className="text-xl font-extrabold text-[#0B3844] mt-0.5">
                  {selectedTx.item_name}
                </h3>
                <p className="text-xs text-[#5A7178] mt-1">
                  {formatDateShort(selectedTx.transaction_date)} •{' '}
                  {formatTimeWib(selectedTx.created_at)} WIB
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedTx(null)}
                className="px-3.5 py-1.5 rounded-full border border-[#DCD7C6] text-xs font-bold text-[#0B3844] hover:bg-[#FAF8EF] cursor-pointer"
              >
                Tutup
              </button>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between py-2 border-b border-[#F0EDE1]">
                <span className="text-[#5A7178] font-medium">Nominal</span>
                <span className="font-extrabold text-[#0B3844] text-base">
                  {formatRupiah(selectedTx.amount)}
                </span>
              </div>

              <div className="flex items-center justify-between py-2 border-b border-[#F0EDE1]">
                <span className="text-[#5A7178] font-medium">Kategori Akun</span>
                <span
                  className={`px-2.5 py-1 rounded-full text-xs font-bold ${getCategoryBadgeClass(
                    selectedTx.account_category
                  )}`}
                >
                  {getAccountCategoryLabel(selectedTx.account_category)}
                </span>
              </div>

              <div className="flex items-center justify-between py-2 border-b border-[#F0EDE1]">
                <span className="text-[#5A7178] font-medium">Metode Pembayaran</span>
                <span
                  className={`px-2.5 py-1 rounded-full text-xs font-bold border ${getPaymentBadgeClass(
                    selectedTx.payment_method
                  )}`}
                >
                  {getPaymentMethodLabel(selectedTx.payment_method)}
                </span>
              </div>

              <div className="flex items-center justify-between py-2 border-b border-[#F0EDE1]">
                <span className="text-[#5A7178] font-medium">Status Tutup Buku</span>
                <span
                  className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                    selectedTx.closing_status === 'CLOSED'
                      ? 'bg-[#D8F0D2] text-[#1E6B38]'
                      : 'bg-[#FEF3C7] text-[#92400E]'
                  }`}
                >
                  {selectedTx.closing_status}
                </span>
              </div>

              {/* Jurnal Otomatis */}
              <div className="bg-[#FAF8EF] rounded-2xl p-4 border border-[#ECE8D9] mt-3">
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#5A7178] mb-2">
                  Jurnal Harian Otomatis
                </p>
                <div className="flex items-center justify-between text-xs py-1">
                  <span className="font-semibold text-[#1E6B38]">
                    Debit: {selectedTx.debit_account ?? '-'}
                  </span>
                  <span className="font-bold text-[#0B3844]">
                    {formatRupiah(selectedTx.amount)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs py-1">
                  <span className="font-semibold text-[#075985]">
                    Kredit: {selectedTx.credit_account ?? '-'}
                  </span>
                  <span className="font-bold text-[#0B3844]">
                    {formatRupiah(selectedTx.amount)}
                  </span>
                </div>
              </div>

              {/* Bukti Nota */}
              <div className="bg-[#FAF8EF] rounded-2xl p-4 border border-[#ECE8D9]">
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#5A7178] mb-2">
                  Bukti Nota OCR
                </p>
                {selectedTx.receipt_url &&
                selectedTx.receipt_url.startsWith('http') ? (
                  <img
                    src={selectedTx.receipt_url}
                    alt={`Bukti nota ${selectedTx.item_name}`}
                    className="w-full max-h-64 object-contain rounded-xl bg-white border border-[#DCD7C6]"
                  />
                ) : (
                  <p className="text-xs text-[#5A7178] italic">
                    {selectedTx.has_receipt
                      ? 'Bukti nota tersimpan (pratinjau URL publik tidak tersedia).'
                      : 'Tidak ada bukti nota (pencatatan mandiri V1).'}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}