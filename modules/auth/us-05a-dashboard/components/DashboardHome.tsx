'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  formatRupiah,
  getAccountCategoryLabel,
  getAccountFlowType,
  getPaymentMethodLabel,
} from '@/lib/accounting/journalMapper';
import type { DashboardHomeData } from '../types/dashboard';

const INDONESIAN_DAYS = [
  'Minggu',
  'Senin',
  'Selasa',
  'Rabu',
  'Kamis',
  'Jumat',
  'Sabtu',
];

const INDONESIAN_MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'Mei',
  'Jun',
  'Jul',
  'Agu',
  'Sep',
  'Okt',
  'Nov',
  'Des',
];

function formatFullIndonesianDate(isoDate: string): string {
  const parsed = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  const dayName = INDONESIAN_DAYS[parsed.getUTCDay()] ?? '';
  const dayNum = parsed.getUTCDate();
  const monthName = INDONESIAN_MONTHS[parsed.getUTCMonth()] ?? '';
  const yearNum = parsed.getUTCFullYear();
  return `${dayName}, ${dayNum} ${monthName} ${yearNum}`;
}

function formatShortDate(isoDate: string): string {
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  const [year, month, day] = parts;
  const monthIdx = Number(month) - 1;
  return `${Number(day)} ${INDONESIAN_MONTHS[monthIdx] ?? month} ${year}`;
}

type IconName =
  | 'home'
  | 'pencil-square'
  | 'store'
  | 'history'
  | 'scoring'
  | 'user'
  | 'logout'
  | 'bell'
  | 'menu'
  | 'close'
  | 'chevron-down'
  | 'wallet'
  | 'receipt-debt'
  | 'calendar-check'
  | 'alert'
  | 'arrow-right'
  | 'chart'
  | 'clock'
  | 'banknote'
  | 'cart'
  | 'refresh'
  | 'sparkles';

function SvgIcon({
  name,
  className = 'w-4 h-4',
}: {
  name: IconName;
  className?: string;
}) {
  const common = {
    className,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };

  switch (name) {
    case 'home':
      return (
        <svg {...common}>
          <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
      );
    case 'pencil-square':
      return (
        <svg {...common}>
          <path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
          <path d="M18.375 2.625a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4Z" />
        </svg>
      );
    case 'store':
      return (
        <svg {...common}>
          <path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7" />
          <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
          <path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4" />
          <path d="M2 7h20" />
        </svg>
      );
    case 'history':
      return (
        <svg {...common}>
          <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
          <path d="M3 3v5h5" />
          <path d="M12 7v5l4 2" />
        </svg>
      );
    case 'scoring':
      return (
        <svg {...common}>
          <path d="M3 3v18h18" />
          <path d="m19 9-5 5-4-4-3 3" />
        </svg>
      );
    case 'user':
      return (
        <svg {...common}>
          <circle cx="12" cy="8" r="4" />
          <path d="M20 21a8 8 0 0 0-16 0" />
        </svg>
      );
    case 'logout':
      return (
        <svg {...common}>
          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
          <polyline points="16 17 21 12 16 7" />
          <line x1="21" y1="12" x2="9" y2="12" />
        </svg>
      );
    case 'bell':
      return (
        <svg {...common}>
          <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
          <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
        </svg>
      );
    case 'menu':
      return (
        <svg {...common}>
          <line x1="3" y1="6" x2="21" y2="6" />
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="3" y1="18" x2="21" y2="18" />
        </svg>
      );
    case 'close':
      return (
        <svg {...common}>
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      );
    case 'chevron-down':
      return (
        <svg {...common}>
          <path d="m6 9 6 6 6-6" />
        </svg>
      );
    case 'wallet':
      return (
        <svg {...common}>
          <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" />
          <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />
        </svg>
      );
    case 'receipt-debt':
      return (
        <svg {...common}>
          <path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z" />
          <path d="M8 7h8M8 11h8M8 15h5" />
        </svg>
      );
    case 'calendar-check':
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="18" rx="2" />
          <path d="M16 2v4M8 2v4M3 10h18" />
          <path d="m9 16 2 2 4-4" />
        </svg>
      );
    case 'alert':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="8" x2="12" y2="12" />
          <line x1="12" y1="16" x2="12.01" y2="16" />
        </svg>
      );
    case 'arrow-right':
      return (
        <svg {...common}>
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      );
    case 'chart':
      return (
        <svg {...common}>
          <path d="M18 20V10M12 20V4M6 20v-6" />
        </svg>
      );
    case 'clock':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="10" />
          <path d="M12 6v6l4 2" />
        </svg>
      );
    case 'banknote':
      return (
        <svg {...common}>
          <rect x="2" y="6" width="20" height="12" rx="2" />
          <circle cx="12" cy="12" r="2" />
          <path d="M6 12h.01M18 12h.01" />
        </svg>
      );
    case 'cart':
      return (
        <svg {...common}>
          <circle cx="8" cy="21" r="1" />
          <circle cx="19" cy="21" r="1" />
          <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
        </svg>
      );
    case 'refresh':
      return (
        <svg {...common}>
          <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
          <path d="M21 3v5h-5" />
          <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
          <path d="M8 16H3v5" />
        </svg>
      );
    case 'sparkles':
      return (
        <svg {...common}>
          <path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z" />
        </svg>
      );
  }
}

function SlikuLogoMark() {
  return (
    <svg
      className="w-9 h-9 text-white shrink-0"
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
    >
      <circle cx="20" cy="20" r="16" strokeOpacity="0.35" />
      <path d="M13 15c2-4 10-5 13-1 3 4-2 8-7 7-5-1-9 3-6 7 3 4 11 3 14-1" />
      <path d="M11 22c3 3 9 3 12 0" />
    </svg>
  );
}

const CIKU_CANDIDATES = [
  '/images/ciku-register.png',
  '/images/ciku-register.webp',
  '/images/ciku-register.svg',
  '/images/ciku-register.jpg',
];

function SikuMascotBanner() {
  const [srcIndex, setSrcIndex] = useState(0);

  if (srcIndex >= CIKU_CANDIDATES.length) {
    return null;
  }

  return (
    <div className="hidden md:flex items-end justify-end relative select-none pointer-events-none pr-4">
      <div className="absolute -top-6 right-0 w-72 h-44 bg-gradient-to-bl from-[#CDEEE0]/80 via-[#E2F5EC]/50 to-transparent rounded-full blur-xl" />
      <img
        src={CIKU_CANDIDATES[srcIndex]}
        alt="Maskot Ciku SLIKU"
        onError={() => setSrcIndex((prev) => prev + 1)}
        className="relative z-10 h-32 lg:h-36 w-auto object-contain drop-shadow-xs"
      />
    </div>
  );
}

const NAV_ITEMS: Array<{
  label: string;
  href: string;
  icon: IconName;
  active?: boolean;
}> = [
  { label: 'Beranda', href: '/dashboard', icon: 'home', active: true },
  { label: 'Catat Transaksi', href: '/daily-closing', icon: 'pencil-square' },
  { label: 'Profil Usaha', href: '/profil-usaha', icon: 'store' },
  { label: 'Riwayat', href: '/riwayat', icon: 'history' },
  { label: 'Credit Scoring', href: '/credit-scoring', icon: 'scoring' },
];

const QUICK_ACTIONS: Array<{
  title: string;
  subtitle: string;
  href: string;
  icon: IconName;
  accentBg: string;
  accentText: string;
}> = [
  {
    title: 'Catat Transaksi',
    subtitle: 'Input manual atau scan foto nota',
    href: '/daily-closing',
    icon: 'pencil-square',
    accentBg: 'bg-[#0A434A]',
    accentText: 'text-white',
  },
  {
    title: 'Profil Usaha',
    subtitle: 'Kelola identitas & legalitas NIB/SKU',
    href: '/profil-usaha',
    icon: 'store',
    accentBg: 'bg-[#DCF1E7]',
    accentText: 'text-[#0F7A6A]',
  },
  {
    title: 'Riwayat',
    subtitle: 'Lihat rekap & jurnal transaksi',
    href: '/riwayat',
    icon: 'history',
    accentBg: 'bg-[#DCF1E7]',
    accentText: 'text-[#0F7A6A]',
  },
  {
    title: 'Credit Scoring',
    subtitle: 'Cek skor kesehatan & kelayakan usaha',
    href: '/credit-scoring',
    icon: 'scoring',
    accentBg: 'bg-[#DCF1E7]',
    accentText: 'text-[#0F7A6A]',
  },
];

export default function DashboardHome({
  initialData,
}: {
  initialData: DashboardHomeData;
}) {
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [data, setData] = useState<DashboardHomeData>(initialData);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [selectedBarIndex, setSelectedBarIndex] = useState<number>(
    Math.max(0, initialData.weeklyActivity.length - 1)
  );

  const refreshSummary = useCallback(async () => {
    setIsRefreshing(true);
    try {
      const response = await fetch('/api/dashboard/summary', {
        cache: 'no-store',
      });
      if (response.ok) {
        const freshData = (await response.json()) as DashboardHomeData;
        setData(freshData);
      }
    } catch {
      // Pertahankan data terakhir jika jaringan sedang offline
    } finally {
      setIsRefreshing(false);
    }
  }, []);

  // Sinkronisasi otomatis saat kembali dari US-09, US-11, atau US-05B
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        refreshSummary();
      }
    };
    const handleWindowFocus = () => {
      refreshSummary();
    };

    window.addEventListener('focus', handleWindowFocus);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      window.removeEventListener('focus', handleWindowFocus);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [refreshSummary]);

  const maxWeeklyVolume = useMemo(() => {
    const maxVal = data.weeklyActivity.reduce(
      (max, item) => Math.max(max, item.income, item.expense),
      0
    );
    return maxVal > 0 ? maxVal : 1;
  }, [data.weeklyActivity]);

  const activeDayPoint =
    data.weeklyActivity[selectedBarIndex] ??
    data.weeklyActivity[data.weeklyActivity.length - 1];

  async function handleLogout() {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
    } catch {
      // Lanjutkan redirect ke /login
    }
    router.push('/login');
  }

  const SidebarContent = (
    <div className="flex flex-col justify-between h-full relative overflow-hidden">
      <div className="pt-6 px-4">
        <Link href="/dashboard" className="flex items-center gap-3 px-2">
          <SlikuLogoMark />
          <span className="text-2xl font-extrabold tracking-tight text-white">
            SLIKU
          </span>
        </Link>

        <nav className="mt-8 space-y-1.5" aria-label="Navigasi Utama">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className={`min-h-[44px] flex items-center gap-3.5 px-3.5 py-2.5 rounded-xl text-sm transition ${
                item.active
                  ? 'bg-white/15 text-white font-extrabold shadow-xs'
                  : 'text-white/85 hover:text-white hover:bg-white/10 font-semibold'
              }`}
            >
              <SvgIcon name={item.icon} className="w-5 h-5 shrink-0" />
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>
      </div>

      <div className="px-4 pb-6 pt-4 border-t border-white/15 relative z-10">
        <Link
          href="/profil-usaha"
          className="flex items-center gap-3 px-2 py-2 rounded-xl hover:bg-white/10 transition"
        >
          <div className="w-9 h-9 rounded-full bg-white/15 border border-white/25 flex items-center justify-center shrink-0">
            <SvgIcon name="user" className="w-4 h-4 text-white" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1">
              <p className="text-sm font-bold text-white truncate">
                {data.merchantName}
              </p>
              <SvgIcon
                name="chevron-down"
                className="w-3.5 h-3.5 text-white/80 shrink-0"
              />
            </div>
            <p className="text-xs text-white/75 font-medium">UMKM</p>
          </div>
        </Link>

        <button
          type="button"
          onClick={handleLogout}
          className="mt-3 min-h-[44px] w-full flex items-center gap-3.5 px-3 py-2 rounded-xl text-sm font-semibold text-white/90 hover:text-white hover:bg-white/10 transition"
        >
          <SvgIcon name="logout" className="w-5 h-5 shrink-0" />
          <span>Keluar</span>
        </button>
      </div>

      <div className="pointer-events-none absolute -bottom-10 -left-10 w-48 h-48 rounded-full bg-[#1C7C76]/35 blur-2xl" />
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#FAF8EF]">
      {/* SIDEBAR DESKTOP */}
      <aside className="hidden lg:block w-[236px] shrink-0 bg-[#0A434A] text-white sticky top-0 h-screen">
        {SidebarContent}
      </aside>

      {/* HEADER MOBILE (< 1024px) */}
      <header className="lg:hidden sticky top-0 z-40 bg-[#0A434A] text-white px-4 py-3 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Buka menu navigasi"
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl hover:bg-white/10"
          >
            <SvgIcon name="menu" className="w-5 h-5" />
          </button>
          <Link href="/dashboard" className="flex items-center gap-2">
            <SlikuLogoMark />
            <span className="text-lg font-extrabold tracking-tight">SLIKU</span>
          </Link>
        </div>

        <span className="text-xs font-bold bg-white/15 px-3 py-1.5 rounded-full truncate max-w-[140px]">
          {data.merchantName}
        </span>
      </header>

      {/* DRAWER SIDEBAR MOBILE */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/40"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative w-64 max-w-[80vw] bg-[#0A434A] text-white h-full shadow-xl">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Tutup menu navigasi"
              className="absolute top-4 right-3 z-20 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-white/80 hover:text-white"
            >
              <SvgIcon name="close" className="w-5 h-5" />
            </button>
            {SidebarContent}
          </div>
        </div>
      )}

      {/* KONTEN UTAMA KANAN */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Utility Bar Desktop */}
        <div className="hidden lg:flex items-center justify-end gap-4 px-8 pt-4">
          <button
            type="button"
            onClick={refreshSummary}
            disabled={isRefreshing}
            title="Perbarui ringkasan dashboard"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F7A6A] hover:text-[#0A434A] px-3 py-1.5 rounded-full hover:bg-black/5 transition disabled:opacity-50"
          >
            <SvgIcon
              name="refresh"
              className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`}
            />
            <span>{isRefreshing ? 'Menyinkronkan...' : 'Segarkan'}</span>
          </button>

          <button
            type="button"
            aria-label="Notifikasi"
            className="relative p-2 rounded-full text-[#0A434A] hover:bg-black/5 transition"
          >
            <SvgIcon name="bell" className="w-5 h-5" />
            <span className="w-2 h-2 rounded-full bg-red-500 absolute top-2 right-2" />
          </button>

          <span className="h-5 w-[1px] bg-[#D4E2DC]" />

          <Link
            href="/profil-usaha"
            className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#0A434A] hover:opacity-80 transition"
          >
            <span>{data.merchantName}</span>
            <SvgIcon name="chevron-down" className="w-4 h-4 text-[#577378]" />
          </Link>
        </div>

        {/* Workspace Container */}
        <div className="w-full max-w-[1160px] mx-auto px-4 sm:px-8 pt-4 lg:pt-1 pb-10 space-y-5">
          {/* Header Sapaan + Tanggal + Maskot Ciku */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 bg-white border border-[#D4E2DC] px-3.5 py-1 rounded-full text-xs font-bold text-[#0F7A6A]">
                <SvgIcon name="sparkles" className="w-3.5 h-3.5" />
                <span>{formatFullIndonesianDate(data.todayDate)}</span>
              </div>
              <h1 className="text-[26px] sm:text-[34px] font-extrabold text-[#0A434A] tracking-tight leading-tight">
                Halo, {data.merchantName}
              </h1>
              <p className="text-sm sm:text-[15px] text-[#0E3940]/85 font-medium">
                Pantau saldo kas, utang berjalan, dan aktivitas pencatatan usaha
                Anda hari ini.
              </p>
            </div>

            <SikuMascotBanner />
          </div>

          {/* Banner Pengingat Kelengkapan Profil Usaha (US-05B) */}
          {!data.profileCompletion.isComplete && (
            <div className="rounded-[22px] bg-gradient-to-r from-[#FFFBEB] via-[#FEF3C7]/70 to-white border border-amber-300 p-4 sm:p-5 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-2 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 bg-amber-100 text-amber-900 text-xs font-extrabold px-3 py-1 rounded-full">
                    <SvgIcon name="alert" className="w-3.5 h-3.5" />
                    <span>
                      Profil Usaha {data.profileCompletion.percentage}% Lengkap
                    </span>
                  </span>
                  <span className="text-xs font-bold text-amber-900/80">
                    Lengkapi data usaha & legalitas (NIB/SKU) untuk meningkatkan
                    skor kredit.
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="w-full max-w-md h-2 bg-amber-200/80 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#0A434A] rounded-full transition-all duration-300"
                    style={{ width: `${data.profileCompletion.percentage}%` }}
                  />
                </div>

                {data.profileCompletion.missingFields.length > 0 && (
                  <p className="text-[11px] sm:text-xs text-amber-900/85 font-medium">
                    Belum diisi:{' '}
                    <strong>
                      {data.profileCompletion.missingFields.join(', ')}
                    </strong>
                  </p>
                )}
              </div>

              <Link
                href="/profil-usaha"
                className="min-h-[42px] inline-flex items-center justify-center gap-2 bg-[#0A434A] hover:bg-[#073339] text-white text-xs sm:text-sm font-bold px-5 py-2.5 rounded-full transition shrink-0"
              >
                <span>Lengkapi Profil</span>
                <SvgIcon name="arrow-right" className="w-4 h-4" />
              </Link>
            </div>
          )}

          {/* 3 Kartu Ringkasan Utama (Saldo Kas, Utang Berjalan, Status Harian) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {/* Kartu 1: Saldo Sisa Kas Usaha */}
            <div className="bg-white rounded-[24px] p-5 sm:p-6 shadow-[0_6px_24px_-4px_rgba(10,67,74,0.06)] border border-[#E1EAE5] flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-full bg-[#DCF1E7] text-[#0F7A6A] flex items-center justify-center shrink-0">
                      <SvgIcon name="wallet" className="w-5 h-5" />
                    </div>
                    <h2 className="text-sm sm:text-base font-extrabold text-[#0A434A]">
                      Saldo Sisa Kas
                    </h2>
                  </div>
                </div>

                <p className="text-2xl sm:text-[26px] font-extrabold text-[#0A434A] tracking-tight">
                  {formatRupiah(data.cashSummary.remainingCash)}
                </p>

                <div className="text-[11px] sm:text-xs text-[#577378] space-y-0.5 bg-[#F7FBF9] rounded-xl p-2.5 border border-[#E4ECE8]">
                  <div className="flex justify-between">
                    <span>Kas Awal Hari Ini</span>
                    <span className="font-bold text-[#0A434A]">
                      {formatRupiah(data.cashSummary.openingCash)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Kas Masuk / Keluar</span>
                    <span className="font-bold text-[#0F7A6A]">
                      +{formatRupiah(data.cashSummary.todayCashIn)} / -
                      {formatRupiah(data.cashSummary.todayCashOut)}
                    </span>
                  </div>
                </div>
              </div>

              <Link
                href="/daily-closing?tab=tutup-buku"
                className="min-h-[38px] inline-flex items-center justify-between text-xs font-extrabold text-[#0F7A6A] hover:text-[#0A434A] pt-2 border-t border-[#E9F0EC] transition"
              >
                <span>Tutup Buku Harian (US-11)</span>
                <SvgIcon name="arrow-right" className="w-4 h-4" />
              </Link>
            </div>

            {/* Kartu 2: Utang Usaha Berjalan */}
            <div className="bg-white rounded-[24px] p-5 sm:p-6 shadow-[0_6px_24px_-4px_rgba(10,67,74,0.06)] border border-[#E1EAE5] flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-full bg-[#FCE4E8] text-[#9E1936] flex items-center justify-center shrink-0">
                      <SvgIcon name="receipt-debt" className="w-5 h-5" />
                    </div>
                    <h2 className="text-sm sm:text-base font-extrabold text-[#0A434A]">
                      Utang Berjalan
                    </h2>
                  </div>

                  <span
                    className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full ${
                      data.debtSummary.outstandingDebt === 0
                        ? 'bg-[#DCF1E7] text-[#0F7A6A]'
                        : 'bg-[#FCE4E8] text-[#9E1936]'
                    }`}
                  >
                    {data.debtSummary.outstandingDebt === 0
                      ? 'Lunas'
                      : 'Aktif'}
                  </span>
                </div>

                <p className="text-2xl sm:text-[26px] font-extrabold text-[#0A434A] tracking-tight">
                  {formatRupiah(data.debtSummary.outstandingDebt)}
                </p>

                <div className="text-[11px] sm:text-xs text-[#577378] space-y-0.5 bg-[#FAF8F8] rounded-xl p-2.5 border border-[#EFE4E6]">
                  <div className="flex justify-between">
                    <span>Total Belanja Tempo</span>
                    <span className="font-bold text-[#0A434A]">
                      {formatRupiah(data.debtSummary.totalTempoPurchases)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sudah Dibayar</span>
                    <span className="font-bold text-[#0F7A6A]">
                      {formatRupiah(data.debtSummary.totalDebtPayments)}
                    </span>
                  </div>
                </div>
              </div>

              <Link
                href="/daily-closing"
                className="min-h-[38px] inline-flex items-center justify-between text-xs font-extrabold text-[#0F7A6A] hover:text-[#0A434A] pt-2 border-t border-[#E9F0EC] transition"
              >
                <span>Catat Pembayaran Utang</span>
                <SvgIcon name="arrow-right" className="w-4 h-4" />
              </Link>
            </div>

            {/* Kartu 3: Status Daily Closing Hari Ini */}
            <div className="bg-white rounded-[24px] p-5 sm:p-6 shadow-[0_6px_24px_-4px_rgba(10,67,74,0.06)] border border-[#E1EAE5] flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-full bg-[#DCF1E7] text-[#0F7A6A] flex items-center justify-center shrink-0">
                      <SvgIcon name="calendar-check" className="w-5 h-5" />
                    </div>
                    <h2 className="text-sm sm:text-base font-extrabold text-[#0A434A]">
                      Status Harian
                    </h2>
                  </div>

                  <span
                    className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full ${
                      data.todayClosing.dataConfidence === 'V2'
                        ? 'bg-[#DCF1E7] text-[#0F7A6A]'
                        : 'bg-[#E5E8E6] text-[#0A434A]'
                    }`}
                  >
                    {data.todayClosing.dataConfidence}
                  </span>
                </div>

                <div className="space-y-1">
                  <p className="text-lg sm:text-xl font-extrabold text-[#0A434A]">
                    {data.todayClosing.status === 'CLOSED'
                      ? 'Sudah Tutup Buku'
                      : 'Belum Tutup Buku'}
                  </p>
                  <p className="text-xs text-[#577378] font-medium">
                    {data.todayClosing.transactionCount} transaksi tercatat hari
                    ini &bull;{' '}
                    {data.todayClosing.dataConfidence === 'V2'
                      ? 'Dengan Bukti Nota'
                      : 'Catatan Mandiri'}
                  </p>
                </div>
              </div>

              <Link
                href="/daily-closing"
                className="min-h-[40px] inline-flex items-center justify-center gap-2 bg-[#0A434A] hover:bg-[#073339] text-white text-xs font-bold px-4 py-2 rounded-full transition"
              >
                <span>Catat Transaksi</span>
                <SvgIcon name="arrow-right" className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Akses Cepat (Quick Actions) */}
          <div className="space-y-3">
            <h2 className="text-base sm:text-lg font-extrabold text-[#0A434A] tracking-tight">
              Akses Cepat
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {QUICK_ACTIONS.map((action) => (
                <Link
                  key={action.href}
                  href={action.href}
                  className="group bg-white hover:bg-[#F6FBF8] rounded-[20px] p-4 border border-[#E1EAE5] shadow-2xs flex items-center gap-3.5 transition"
                >
                  <div
                    className={`w-11 h-11 rounded-2xl ${action.accentBg} ${action.accentText} flex items-center justify-center shrink-0 group-hover:scale-105 transition`}
                  >
                    <SvgIcon name={action.icon} className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-extrabold text-[#0A434A] truncate">
                      {action.title}
                    </p>
                    <p className="text-[11px] text-[#577378] line-clamp-1 mt-0.5">
                      {action.subtitle}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Grid Bawah: Grafik Aktivitas 7 Hari + Transaksi Terbaru */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Grafik Batang Ringkasan Aktivitas Mingguan (7 Kolom) */}
            <div className="lg:col-span-7 bg-white rounded-[24px] p-5 sm:p-6 shadow-[0_6px_24px_-4px_rgba(10,67,74,0.06)] border border-[#E1EAE5] space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#DCF1E7] text-[#0F7A6A] flex items-center justify-center shrink-0">
                    <SvgIcon name="chart" className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-base sm:text-lg font-extrabold text-[#0A434A] tracking-tight">
                      Aktivitas 7 Hari Terakhir
                    </h2>
                    <p className="text-xs text-[#577378]">
                      Klik batang hari untuk melihat rincian pemasukan &amp;
                      pengeluaran
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-[11px] font-bold">
                  <span className="inline-flex items-center gap-1.5 text-[#0F7A6A]">
                    <span className="w-2.5 h-2.5 rounded-xs bg-[#219A82]" />
                    Pemasukan
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[#9E1936]">
                    <span className="w-2.5 h-2.5 rounded-xs bg-[#E06D82]" />
                    Pengeluaran
                  </span>
                </div>
              </div>

              {/* Chart Bars */}
              <div className="grid grid-cols-7 gap-2 sm:gap-3 items-end h-44 pt-4 px-1 border-b border-[#E6EEEA]">
                {data.weeklyActivity.map((point, idx) => {
                  const incomeHeightPct = Math.max(
                    point.income > 0 ? 12 : 4,
                    Math.round((point.income / maxWeeklyVolume) * 100)
                  );
                  const expenseHeightPct = Math.max(
                    point.expense > 0 ? 12 : 4,
                    Math.round((point.expense / maxWeeklyVolume) * 100)
                  );
                  const isSelected = idx === selectedBarIndex;

                  return (
                    <button
                      key={point.date}
                      type="button"
                      onClick={() => setSelectedBarIndex(idx)}
                      className={`h-full flex flex-col justify-end items-center gap-1.5 pb-2 rounded-t-xl transition ${
                        isSelected ? 'bg-[#F2F8F5]' : 'hover:bg-[#FAFDFB]'
                      }`}
                    >
                      <div className="w-full flex items-end justify-center gap-1 h-28 px-1">
                        <div
                          style={{ height: `${incomeHeightPct}%` }}
                          className="w-2.5 sm:w-3.5 rounded-t-md bg-[#219A82] transition-all duration-300"
                          title={`Pemasukan: ${formatRupiah(point.income)}`}
                        />
                        <div
                          style={{ height: `${expenseHeightPct}%` }}
                          className="w-2.5 sm:w-3.5 rounded-t-md bg-[#E06D82] transition-all duration-300"
                          title={`Pengeluaran: ${formatRupiah(point.expense)}`}
                        />
                      </div>
                      <span
                        className={`text-[11px] font-extrabold ${
                          isSelected ? 'text-[#0A434A]' : 'text-[#577378]'
                        }`}
                      >
                        {point.dayLabel}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Detail Hari Terpilih */}
              {activeDayPoint && (
                <div className="rounded-2xl bg-[#F7FBF9] border border-[#E1EAE5] p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs">
                  <div>
                    <p className="font-extrabold text-[#0A434A]">
                      {activeDayPoint.dayLabel}, {activeDayPoint.shortDateLabel}{' '}
                      ({activeDayPoint.transactionCount} transaksi)
                    </p>
                    <p className="text-[11px] text-[#577378] mt-0.5">
                      Status:{' '}
                      <strong>
                        {activeDayPoint.closingStatus === 'CLOSED'
                          ? 'Sudah Tutup Buku'
                          : 'Belum Tutup Buku'}
                      </strong>
                    </p>
                  </div>

                  <div className="flex items-center gap-4">
                    <div>
                      <span className="text-[11px] text-[#577378] block">
                        Pemasukan
                      </span>
                      <span className="font-extrabold text-[#0F7A6A]">
                        {formatRupiah(activeDayPoint.income)}
                      </span>
                    </div>
                    <div>
                      <span className="text-[11px] text-[#577378] block">
                        Pengeluaran
                      </span>
                      <span className="font-extrabold text-[#9E1936]">
                        {formatRupiah(activeDayPoint.expense)}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Transaksi Terbaru (5 Kolom) */}
            <div className="lg:col-span-5 bg-white rounded-[24px] p-5 sm:p-6 shadow-[0_6px_24px_-4px_rgba(10,67,74,0.06)] border border-[#E1EAE5]">
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#DCF1E7] text-[#0F7A6A] flex items-center justify-center shrink-0">
                    <SvgIcon name="clock" className="w-5 h-5" />
                  </div>
                  <h2 className="text-base sm:text-lg font-extrabold text-[#0A434A] tracking-tight">
                    Transaksi Terbaru
                  </h2>
                </div>

                <Link
                  href="/riwayat"
                  className="min-h-[38px] inline-flex items-center gap-1 text-xs font-extrabold text-[#0F7A6A] hover:text-[#0A434A] transition"
                >
                  <span>Lihat Semua</span>
                  <SvgIcon name="arrow-right" className="w-3.5 h-3.5" />
                </Link>
              </div>

              {data.recentTransactions.length === 0 ? (
                <div className="py-8 text-center space-y-2">
                  <p className="text-xs sm:text-sm font-bold text-[#0A434A]">
                    Belum ada transaksi tercatat
                  </p>
                  <p className="text-xs text-[#577378]">
                    Mulai catat pemasukan atau pengeluaran usaha Anda lewat
                    menu Catat Transaksi.
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-[#E9F0EC]">
                  {data.recentTransactions.map((tx) => {
                    const isIncome =
                      getAccountFlowType(tx.account_category) === 'income';
                    return (
                      <div
                        key={tx.id}
                        className="py-3 first:pt-1 last:pb-1 flex items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-9 h-9 rounded-full bg-[#DCF1E7] text-[#0F7A6A] flex items-center justify-center shrink-0">
                            <SvgIcon
                              name={isIncome ? 'banknote' : 'cart'}
                              className="w-4 h-4"
                            />
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs sm:text-sm font-extrabold text-[#0A434A] truncate">
                              {tx.item_name}
                            </p>
                            <p className="text-[11px] text-[#577378] truncate mt-0.5">
                              {getAccountCategoryLabel(tx.account_category)}{' '}
                              &bull; {getPaymentMethodLabel(tx.payment_method)}
                            </p>
                          </div>
                        </div>

                        <div className="text-right shrink-0">
                          <p
                            className={`text-xs sm:text-sm font-extrabold ${
                              isIncome ? 'text-[#0F7A6A]' : 'text-[#0A434A]'
                            }`}
                          >
                            {isIncome ? '+' : '-'}
                            {formatRupiah(tx.amount)}
                          </p>
                          <p className="text-[11px] text-[#577378] mt-0.5">
                            {formatShortDate(tx.transaction_date)}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}