'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { DashboardMenuKey } from './Sidebar';
import { LogoutModal, clearUserSession } from '../../us-04-logout';
import { ConsentWalletModal } from '../../us-24-consent-wallet';
import { useUserProfile } from '../../../../shared/hooks/useUserProfile';
import { useDigitalIntegrations } from '../../../../shared/hooks/useDigitalIntegrations';
import { useCashBalanceSummary } from '../../../../shared/hooks/useCashBalanceSummary';
import { calculateProfileCompletion } from '../../../../shared/utils/profileStorage';

function formatRupiahCash(amount: number): string {
  const absFormatted = Math.abs(amount).toLocaleString('id-ID');
  return amount < 0 ? `-Rp ${absFormatted}` : `Rp ${absFormatted}`;
}

function formatYmdToIndonesian(ymd: string): string {
  if (!ymd) return '-';
  const parts = ymd.split('-').map(Number);
  if (parts.length !== 3 || parts.some((n) => Number.isNaN(n))) return ymd;
  const date = new Date(parts[0], parts[1] - 1, parts[2]);
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

function formatUpdatedTimeWib(iso: string | null): string | null {
  if (!iso) return null;
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) return null;
  const timeStr = new Intl.DateTimeFormat('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone: 'Asia/Jakarta',
  })
    .format(parsed)
    .replace(':', '.');
  return `${timeStr} WIB`;
}

interface DashboardHomeProps {
  onNavigateMenu: (menu: DashboardMenuKey, featureTitle?: string) => void;
  onOpenMobileSidebar: () => void;
}

const WEEKLY_BARS: Record<
  'minggu-ini' | 'minggu-lalu',
  { day: string; percent: number; nominal: string }[]
> = {
  'minggu-ini': [
    { day: 'Sen', percent: 54, nominal: 'Rp1.080.000' },
    { day: 'Sel', percent: 68, nominal: 'Rp1.360.000' },
    { day: 'Rab', percent: 72, nominal: 'Rp1.440.000' },
    { day: 'Kam', percent: 78, nominal: 'Rp1.560.000' },
    { day: 'Jum', percent: 98, nominal: 'Rp1.960.000' },
    { day: 'Sab', percent: 76, nominal: 'Rp1.520.000' },
    { day: 'Min', percent: 72, nominal: 'Rp1.440.000' },
  ],
  'minggu-lalu': [
    { day: 'Sen', percent: 48, nominal: 'Rp960.000' },
    { day: 'Sel', percent: 60, nominal: 'Rp1.200.000' },
    { day: 'Rab', percent: 55, nominal: 'Rp1.100.000' },
    { day: 'Kam', percent: 70, nominal: 'Rp1.400.000' },
    { day: 'Jum', percent: 85, nominal: 'Rp1.700.000' },
    { day: 'Sab', percent: 88, nominal: 'Rp1.760.000' },
    { day: 'Min', percent: 62, nominal: 'Rp1.240.000' },
  ],
};

export function DashboardHome({
  onNavigateMenu,
  onOpenMobileSidebar,
}: DashboardHomeProps) {
  const router = useRouter();
  const [activityFilter, setActivityFilter] = useState<
    'minggu-ini' | 'minggu-lalu'
  >('minggu-ini');
  const [showNotifPopover, setShowNotifPopover] = useState(false);
  const [showAccountMenu, setShowAccountMenu] = useState(false);
  const [isConsentWalletOpen, setIsConsentWalletOpen] = useState(false);
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  const [isBalanceHidden, setIsBalanceHidden] = useState(false);
  const accountMenuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!showAccountMenu) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        accountMenuRef.current &&
        !accountMenuRef.current.contains(event.target as Node)
      ) {
        setShowAccountMenu(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setShowAccountMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [showAccountMenu]);

  const handleConfirmLogout = () => {
    clearUserSession();
    setIsLogoutModalOpen(false);
    router.replace('/login');
  };
  const profile = useUserProfile();
  const integrationStore = useDigitalIntegrations();
  const cashSummary = useCashBalanceSummary();
  const isClosedToday = cashSummary.todayClosingStatus === 'CLOSED_TODAY';
  const formattedToday = cashSummary.todayYmd
    ? formatYmdToIndonesian(cashSummary.todayYmd)
    : 'Hari Ini';
  const updatedTimeWib = formatUpdatedTimeWib(cashSummary.lastUpdatedAt);
  const cashSubLabel = isClosedToday
    ? updatedTimeWib
      ? `Diperbarui hari ini, ${updatedTimeWib}`
      : 'Diperbarui hari ini'
    : cashSummary.todayClosingStatus === 'PENDING_TODAY' &&
      cashSummary.lastClosingDate
    ? `Saldo terakhir (${formatYmdToIndonesian(cashSummary.lastClosingDate)})`
    : 'Belum ada riwayat tutup buku';
  const activeDigitalSources = integrationStore.sources.filter(
    (s) => s.connection_status === 'ACTIVE'
  );
  const isV3Verified = activeDigitalSources.length > 0;
  const activeSourceNames = activeDigitalSources
    .map((s) =>
      s.provider_type === 'QRIS'
        ? 'QRIS'
        : s.provider_type === 'POS'
        ? 'POS'
        : 'Rekening Bank'
    )
    .join(' & ');
  const profileCompletion = calculateProfileCompletion(profile);
  const isProfileComplete = profileCompletion === 100;

  const profileCardDescription =
    profileCompletion === 0
      ? 'Profil usahamu belum dilengkapi. Yuk, isi identitas, legalitas, dan tujuan penggunaan agar fitur SLIKU optimal.'
      : isProfileComplete
      ? 'Profil usahamu sudah lengkap! Analisis kesehatan usaha dan rekomendasi fitur kini lebih akurat.'
      : 'Sedikit lagi! Lengkapi data usaha agar analisis kesehatan usahamu lebih akurat.';

  const profileCardActionLabel = isProfileComplete
    ? 'Lihat Profil'
    : 'Lengkapi Profil';

  const bars = WEEKLY_BARS[activityFilter];

  return (
    <div className="flex-1 flex flex-col min-w-0 bg-[#FAF8EF] text-[#10343E]">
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
            Dashboard
          </h1>
        </div>

        <div className="flex items-center gap-5">
          {/* Notification Bell with Red Dot */}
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
                <div className="space-y-2 text-[#5A7178]">
                  <div className="p-2.5 rounded-xl bg-[#FAF8EF]">
                    <p className="font-semibold text-[#0B3844]">
                      Daily Closing Hari Ini
                    </p>
                    <p className="mt-0.5">
                      {isClosedToday
                        ? `Tutup buku hari ini (${formattedToday}) sudah selesai dan terkunci.`
                        : `Status masih belum diselesaikan untuk tanggal ${formattedToday}.`}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="h-6 w-px bg-[#DCD7C6]" />

          {/* Store Selector & Account Dropdown Menu (US-24) */}
          <div ref={accountMenuRef} className="relative">
            <button
              type="button"
              onClick={() => {
                setShowAccountMenu((prev) => !prev);
                setShowNotifPopover(false);
              }}
              aria-expanded={showAccountMenu}
              aria-haspopup="menu"
              className={`inline-flex items-center gap-2.5 text-[#0B3844] text-sm font-bold px-4 py-2 rounded-full transition cursor-pointer ${
                showAccountMenu
                  ? 'bg-[#DFECE3]'
                  : 'bg-[#DFECE3]/75 hover:bg-[#DFECE3]'
              }`}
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
                strokeWidth="2.2"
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
                aria-label="Menu akun usaha"
                className="absolute right-0 mt-2.5 w-64 bg-white rounded-3xl shadow-[0_18px_40px_-10px_rgba(11,56,68,0.18)] border border-[#E4E9E3] p-3.5 z-50 origin-top-right"
              >
                {/* 1. Identitas Akun */}
                <div className="flex items-center gap-3 px-2 py-1.5 mb-2">
                  <div className="w-10 h-10 rounded-full bg-[#DCF0E4] text-[#177A57] flex items-center justify-center shrink-0 overflow-hidden">
                    {profile.logoUrl ? (
                      <img
                        src={profile.logoUrl}
                        alt={`Logo ${profile.storeName}`}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        viewBox="0 0 24 24"
                      >
                        <path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7" />
                        <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
                        <path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4" />
                        <path d="M2 7h20" />
                      </svg>
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-extrabold text-[#0B3844] leading-tight truncate">
                      {profile.storeName}
                    </p>
                    <p className="text-xs font-medium text-[#2A7E64] mt-0.5">
                      Akun UMKM
                    </p>
                  </div>
                </div>

                <div className="h-px bg-[#EBF0EC] my-2" />

                {/* Menu List */}
                <div className="space-y-1">
                  {/* 2. Profil Akun */}
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setShowAccountMenu(false);
                      onNavigateMenu('profil-usaha', 'US-05B: Profil Usaha');
                    }}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-[#0B3844] hover:bg-gray-50 transition text-left cursor-pointer"
                  >
                    <svg
                      className="w-4 h-4 text-[#0B3844] shrink-0"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      viewBox="0 0 24 24"
                    >
                      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                    <span>Profil Akun</span>
                  </button>

                  {/* 3. Izin Akses Data (Highlight mint lembut, tanpa badge Baru) */}
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setShowAccountMenu(false);
                      setIsConsentWalletOpen(true);
                    }}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl bg-[#E5F4EC] hover:bg-[#D7EFE2] text-sm font-extrabold text-[#0B3844] transition text-left cursor-pointer"
                  >
                    <svg
                      className="w-4 h-4 text-[#0B3844] shrink-0"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.1"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                      <polyline points="9 12 11 14 15 10" />
                    </svg>
                    <span>Izin Akses Data</span>
                  </button>

                  {/* 4. Pengaturan */}
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setShowAccountMenu(false);
                      router.push('/profil-usaha/edit');
                    }}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-[#0B3844] hover:bg-gray-50 transition text-left cursor-pointer"
                  >
                    <svg
                      className="w-4 h-4 text-[#0B3844] shrink-0"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      viewBox="0 0 24 24"
                    >
                      <circle cx="12" cy="12" r="3" />
                      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
                    </svg>
                    <span>Pengaturan</span>
                  </button>
                </div>

                <div className="h-px bg-[#EBF0EC] my-2" />

                {/* 5. Keluar */}
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setShowAccountMenu(false);
                    setIsLogoutModalOpen(true);
                  }}
                  className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-semibold text-[#0B3844] hover:bg-red-50 hover:text-red-700 transition text-left cursor-pointer"
                >
                  <svg
                    className="w-4 h-4 shrink-0"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    viewBox="0 0 24 24"
                  >
                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                    <polyline points="16 17 21 12 16 7" />
                    <line x1="21" y1="12" x2="9" y2="12" />
                  </svg>
                  <span>Keluar</span>
                </button>

                {/* 6. Keterangan Bawah */}
                <div className="mt-2 pt-1.5 px-2 text-center">
                  <button
                    type="button"
                    onClick={() => {
                      setShowAccountMenu(false);
                      setIsConsentWalletOpen(true);
                    }}
                    className="text-[11px] font-semibold text-[#1B6B58] hover:underline cursor-pointer"
                  >
                    Kelola izin berbagi Paspor SLIKU Anda.
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* ==================== HERO GREETING BANNER ==================== */}
      <section className="relative bg-[#F6F4E1] px-5 sm:px-8 pt-8 pb-16 overflow-hidden">
        {/* Subtle Foliage Shapes */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 20% 100%, rgba(134, 180, 132, 0.35) 0%, transparent 60%)',
          }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 85% 95%, rgba(134, 180, 132, 0.4) 0%, transparent 55%)',
          }}
        />

        <div className="max-w-6xl mx-auto relative flex flex-col md:flex-row items-start md:items-center justify-between">
          <div className="z-10 max-w-xl">
            <h2 className="text-3xl md:text-[34px] font-extrabold text-[#0B3844] tracking-tight">
              Selamat pagi, {profile.ownerName}!
            </h2>
            <p className="text-[#5A7178] text-base mt-2 font-medium">
              Yuk, pantau perkembangan usahamu hari ini.
            </p>
          </div>

          {/* Mascot Ciku */}
          <div className="hidden md:flex items-end justify-end relative z-10 -mb-16 pr-12 pointer-events-none select-none">
            <img
              src="/images/ciku-dashboard.png"
              alt="Maskot Ciku SLIKU"
              onError={(e) => {
                const target = e.currentTarget;
                if (target.src.endsWith('/images/ciku-dashboard.png')) {
                  target.src = '/image/ciku-dashboard.png';
                } else if (target.src.endsWith('/image/ciku-dashboard.png')) {
                  target.src = '/images/ciku-login.png';
                }
              }}
              className="w-48 h-44 object-contain drop-shadow-sm"
            />
          </div>
        </div>
      </section>

      {/* ==================== DASHBOARD GRID CARDS ==================== */}
      <main className="px-5 sm:px-8 -mt-8 pb-12 z-20">
        <div className="max-w-6xl mx-auto space-y-6">
          {/* ROW 1: Kelengkapan Profil (5 Cols) & Daily Closing Hari Ini (7 Cols) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Card 1: Kelengkapan Profil Usaha (5 Cols) */}
            <div className="lg:col-span-5 bg-white rounded-3xl p-6 shadow-[0_4px_20px_-2px_rgba(11,56,68,0.06)] border border-[#F0EDE1] relative overflow-hidden flex flex-col justify-between">
              <div>
                {/* Card Header */}
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-9 h-9 rounded-full bg-[#D8F1C4] flex items-center justify-center text-[#0B3844] shrink-0">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      viewBox="0 0 24 24"
                    >
                      <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
                      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
                      <path d="m9 14 2 2 4-4" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-bold text-[#0B3844]">
                    Kelengkapan Profil Usaha
                  </h3>
                </div>

                {/* Progress Bar Dinamis */}
                <div className="flex items-center gap-3 mb-4 pr-16">
                  <div
                    role="progressbar"
                    aria-label="Kelengkapan Profil Usaha"
                    aria-valuenow={profileCompletion}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    className="flex-1 h-3 bg-[#EFECE0] rounded-full overflow-hidden"
                  >
                    <div
                      style={{ width: `${profileCompletion}%` }}
                      className="h-full rounded-full bg-gradient-to-r from-[#5D8768] to-[#98C592] transition-all duration-500"
                    />
                  </div>
                  <span className="text-sm font-extrabold text-[#0B3844] tabular-nums">
                    {profileCompletion}%
                  </span>
                </div>

                {/* Description */}
                <p className="text-sm text-[#5A7178] leading-relaxed pr-28 mb-6 relative z-10">
                  {profileCardDescription}
                </p>
              </div>

              {/* CTA Button */}
              <div className="z-10">
                <button
                  type="button"
                  onClick={() =>
                    onNavigateMenu(
                      'profil-usaha',
                      'US-05B: Input Identitas & Legalitas Usaha'
                    )
                  }
                  className="inline-flex items-center gap-2 bg-[#0B3844] hover:bg-[#082A33] text-white text-sm font-semibold px-6 py-3 rounded-full transition shadow-sm cursor-pointer"
                >
                  <span>{profileCardActionLabel}</span>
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

              {/* Decorative Illustration / Mascot Right */}
              <div className="absolute right-4 bottom-4 w-28 h-32 pointer-events-none select-none flex items-center justify-center">
                {isProfileComplete ? (
                  <img
                    src="/images/ciku-register-Success.png"
                    alt="Maskot Ciku Profil Lengkap 100%"
                    onError={(e) => {
                      const target = e.currentTarget;
                      if (
                        target.dataset.fallbackStep !== '1' &&
                        target.src.includes('ciku-register-Success.png')
                      ) {
                        target.dataset.fallbackStep = '1';
                        target.src = '/images/ciku-register-success.png';
                      } else if (target.dataset.fallbackStep !== '2') {
                        target.dataset.fallbackStep = '2';
                        target.src = '/images/ciku-dashboard.png';
                      }
                    }}
                    className="w-28 h-28 object-contain drop-shadow-sm [mask-image:radial-gradient(ellipse_at_center,black_70%,transparent_100%)]"
                  />
                ) : (
                  <div className="w-20 h-24 bg-[#F4F6F0] border-2 border-[#C8D6C5] rounded-xl p-2.5 flex flex-col items-center justify-between relative shadow-sm">
                    <div className="w-8 h-2 bg-[#7EA384] rounded-full -mt-3.5" />
                    <div className="w-10 h-9 bg-[#E6EFE4] rounded-lg flex items-center justify-center text-[#D97736]">
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        viewBox="0 0 24 24"
                      >
                        <path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7" />
                        <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
                        <path d="M2 7h20" />
                      </svg>
                    </div>
                    <div className="w-full space-y-1.5">
                      <div className="h-1.5 bg-[#CBD8C8] rounded w-full" />
                      <div className="h-1.5 bg-[#CBD8C8] rounded w-3/4" />
                    </div>
                    {/* Green Check Badge */}
                    <div className="absolute -bottom-2 -right-2 w-7 h-7 rounded-full bg-[#87B67D] text-white flex items-center justify-center ring-2 ring-white">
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
                  </div>
                )}
              </div>
            </div>

            {/* Card 2: Saldo Sisa Kas & Daily Closing Hari Ini (7 Cols, US-14) */}
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 shadow-[0_4px_20px_-2px_rgba(11,56,68,0.06)] border border-[#F0EDE1] flex flex-col justify-between">
              <div>
                {/* Card Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-[#D8F1C4] flex items-center justify-center text-[#0B3844] shrink-0">
                      <svg
                        className="w-5 h-5"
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
                    </div>
                    <h3 className="text-lg font-bold text-[#0B3844]">
                      Saldo Sisa Kas
                    </h3>
                  </div>

                  {/* Date & Status Pill */}
                  <div className="flex flex-wrap items-center gap-2.5">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-[#0B3844]">
                      <svg
                        className="w-4 h-4 text-[#5A7178]"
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
                      <span>{formattedToday}</span>
                    </div>
                    <div className="h-4 w-px bg-gray-200 hidden sm:block" />
                    {isClosedToday ? (
                      <span className="inline-flex items-center gap-1.5 bg-[#D8F0D2] text-[#1E6B38] text-xs font-semibold px-3 py-1 rounded-full">
                        <svg
                          className="w-3.5 h-3.5"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          viewBox="0 0 24 24"
                        >
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                        <span>{cashSummary.statusLabel}</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 bg-[#FDE8E5] text-[#B93829] text-xs font-semibold px-3 py-1 rounded-full">
                        <svg
                          className="w-3.5 h-3.5"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          viewBox="0 0 24 24"
                        >
                          <circle cx="12" cy="12" r="10" />
                          <line x1="12" y1="8" x2="12" y2="12" />
                          <line x1="12" y1="16" x2="12.01" y2="16" />
                        </svg>
                        <span>{cashSummary.statusLabel}</span>
                      </span>
                    )}
                  </div>
                </div>

                {/* Financial Metrics Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center mb-6">
                  {/* Saldo Sisa Kas + Toggle Mata */}
                  <div className="sm:col-span-6">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="text-xs font-semibold text-[#5A7178]">
                        Saldo Sisa Kas Usaha
                      </p>
                      <button
                        type="button"
                        onClick={() => setIsBalanceHidden((prev) => !prev)}
                        aria-label={
                          isBalanceHidden
                            ? 'Tampilkan saldo kas'
                            : 'Sembunyikan saldo kas'
                        }
                        aria-pressed={isBalanceHidden}
                        title={
                          isBalanceHidden
                            ? 'Tampilkan nominal'
                            : 'Sembunyikan nominal'
                        }
                        className="p-1 rounded-lg text-[#5A7178] hover:text-[#0B3844] hover:bg-[#F4F6F0] transition cursor-pointer"
                      >
                        {isBalanceHidden ? (
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            viewBox="0 0 24 24"
                          >
                            <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                            <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                            <line x1="1" y1="1" x2="23" y2="23" />
                          </svg>
                        ) : (
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            viewBox="0 0 24 24"
                          >
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                            <circle cx="12" cy="12" r="3" />
                          </svg>
                        )}
                      </button>
                    </div>
                    <p className="text-3xl font-extrabold text-[#0B3844] tracking-tight tabular-nums">
                      {isBalanceHidden
                        ? 'Rp •••••••'
                        : formatRupiahCash(cashSummary.currentCashBalance)}
                    </p>
                    <p className="text-[11px] font-medium text-[#5A7178] mt-1">
                      {cashSubLabel}
                    </p>
                  </div>

                  {/* Pemasukan */}
                  <div className="sm:col-span-3 sm:border-l sm:border-gray-200 sm:pl-4">
                    <p className="text-xs font-semibold text-[#5A7178] mb-1">
                      Pemasukan
                    </p>
                    <p className="text-lg font-extrabold text-[#0B3844] tabular-nums">
                      {isBalanceHidden
                        ? 'Rp •••••••'
                        : formatRupiahCash(cashSummary.totalIncome)}
                    </p>
                  </div>

                  {/* Pengeluaran */}
                  <div className="sm:col-span-3 sm:border-l sm:border-gray-200 sm:pl-4">
                    <p className="text-xs font-semibold text-[#5A7178] mb-1">
                      Pengeluaran
                    </p>
                    <p className="text-lg font-extrabold text-[#0B3844] tabular-nums">
                      {isBalanceHidden
                        ? 'Rp •••••••'
                        : formatRupiahCash(cashSummary.totalExpense)}
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Row: Daily Closing (US-09) & Pintasan Buku Kas / Riwayat (US-12) */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    onNavigateMenu(
                      'daily-closing',
                      'US-09: Ringkasan & Pencatatan Daily Closing'
                    )
                  }
                  className="flex-1 bg-[#0B3844] hover:bg-[#082A33] text-white font-semibold text-sm py-3.5 px-6 rounded-full flex items-center justify-center gap-2 transition shadow-sm cursor-pointer"
                >
                  <span>
                    {isClosedToday
                      ? 'Catat Daily Closing Baru'
                      : 'Mulai Daily Closing'}
                  </span>
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    viewBox="0 0 24 24"
                  >
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </button>

                <Link
                  href="/riwayat"
                  className="inline-flex items-center justify-center gap-1.5 py-3.5 px-5 rounded-full border border-[#0B3844]/35 bg-[#FAF8EF] hover:bg-[#EFECE0] text-[#0B3844] text-sm font-bold transition shrink-0"
                >
                  <span>Lihat Buku Kas</span>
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
                </Link>
              </div>
            </div>
          </div>

          {/* ROW 2: Integrasi Data (4 Cols), Ringkasan Aktivitas (4 Cols) & Akses Cepat (4 Cols) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* Card 3: Integrasi Data (4 Cols) */}
            <div
              className={`lg:col-span-4 rounded-3xl p-5 shadow-[0_4px_20px_-2px_rgba(11,56,68,0.06)] relative overflow-hidden flex flex-col justify-between transition ${
                isV3Verified
                  ? 'bg-[#E6F5E3] border-2 border-[#57B876]'
                  : 'bg-white border border-[#F0EDE1]'
              }`}
            >
              {/* Header + Badge */}
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-full bg-[#D8F1C4] flex items-center justify-center text-[#0B3844] shrink-0">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      viewBox="0 0 24 24"
                    >
                      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                    </svg>
                  </div>
                  <h3 className="text-base font-extrabold text-[#0B3844] truncate">
                    Integrasi Data
                  </h3>
                </div>

                {isV3Verified ? (
                  <span className="inline-flex items-center gap-1 bg-[#D3EFCF] text-[#1E6B38] text-[11px] font-bold px-2.5 py-1 rounded-full shrink-0">
                    <svg
                      className="w-3.5 h-3.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      viewBox="0 0 24 24"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="9 12 11 14 15 10" />
                    </svg>
                    <span>V3 – Terverifikasi</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center bg-[#EBF0F2] text-[#49636C] text-[11px] font-bold px-2.5 py-1 rounded-full shrink-0">
                    {integrationStore.highest_confidence_level} • Belum V3
                  </span>
                )}
              </div>

              {/* Body: Text + Button on Left, Mini QRIS Centered Vertically on Right */}
              <div className="flex items-center justify-between gap-3 flex-1">
                <div className="min-w-0 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <p className="text-sm font-extrabold text-[#0B3844] leading-snug mb-1.5">
                      {isV3Verified
                        ? 'Sumber data digital Anda sudah terhubung!'
                        : 'Tingkatkan ke level V3 (Terverifikasi)'}
                    </p>
                    <p className="text-xs text-[#5A7178] leading-relaxed">
                      {isV3Verified
                        ? `Data transaksi dari ${activeSourceNames} kini mendukung akurasi laporan usaha.`
                        : 'Hubungkan QRIS, POS, atau rekening bank untuk menaikkan kepercayaan data.'}
                    </p>
                  </div>

                  {/* CTA Button -> /integrasi-data */}
                  <div>
                    <Link
                      href="/integrasi-data"
                      className={`inline-flex items-center gap-1.5 text-xs font-bold px-5 py-2.5 rounded-full transition ${
                        isV3Verified
                          ? 'bg-[#D4ECD0] hover:bg-[#C5E4C0] border border-[#84C488] text-[#0B3844]'
                          : 'bg-[#0B3844] hover:bg-[#082A33] text-white shadow-sm'
                      }`}
                    >
                      <span>
                        {isV3Verified ? 'Kelola Integrasi' : 'Hubungkan Data'}
                      </span>
                      <svg
                        className="w-3.5 h-3.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        viewBox="0 0 24 24"
                      >
                        <polyline points="9 18 15 12 9 6" />
                      </svg>
                    </Link>
                  </div>
                </div>

                {/* Decorative QRIS Card Graphic Centered Vertically */}
                <div
                  className={`relative shrink-0 w-20 h-24 bg-white rounded-xl border p-2 shadow-sm flex flex-col items-center justify-between pointer-events-none select-none ${
                    isV3Verified ? 'border-[#B5D7B4]' : 'border-[#DCD7C6]'
                  }`}
                >
                  <div className="w-full flex items-center justify-center text-[10px] font-extrabold tracking-wide text-[#0B3844]">
                    <span>QRIS</span>
                  </div>
                  <div className="w-11 h-11 bg-[#0B3844]/90 rounded-md flex items-center justify-center text-white">
                    <svg
                      className="w-7 h-7"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      viewBox="0 0 24 24"
                    >
                      <rect x="3" y="3" width="7" height="7" />
                      <rect x="14" y="3" width="7" height="7" />
                      <rect x="3" y="14" width="7" height="7" />
                      <path d="M14 14h3v3h-3zM19 14h2v2h-2zM14 19h2v2h-2zM19 19h2v2h-2z" />
                    </svg>
                  </div>
                  <div className="w-8 h-1 bg-gray-200 rounded-full" />

                  {isV3Verified && (
                    <div className="absolute -bottom-1.5 -right-1.5 w-6 h-6 rounded-full bg-[#1E824C] text-white flex items-center justify-center ring-2 ring-[#E6F5E3] text-xs font-bold">
                      ✓
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Card 4: Ringkasan Aktivitas (4 Cols) */}
            <div
              role="link"
              tabIndex={0}
              aria-label="Buka Ringkasan Aktivitas dan Tren Arus Kas"
              onClick={() => router.push('/ringkasan-aktivitas')}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  router.push('/ringkasan-aktivitas');
                }
              }}
              className="lg:col-span-4 bg-white rounded-3xl p-5 shadow-[0_4px_20px_-2px_rgba(11,56,68,0.06)] border border-[#F0EDE1] hover:border-[#9AC798] transition flex flex-col justify-between cursor-pointer"
            >
              {/* Header */}
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-full bg-[#D8F1C4] flex items-center justify-center text-[#0B3844] shrink-0">
                    <svg
                      className="w-4 h-4"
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
                  <h3 className="text-base font-bold text-[#0B3844] truncate">
                    Ringkasan Aktivitas
                  </h3>
                </div>

                {/* Filter Dropdown */}
                <select
                  aria-label="Filter periode aktivitas"
                  value={activityFilter}
                  onClick={(e) => e.stopPropagation()}
                  onKeyDown={(e) => e.stopPropagation()}
                  onChange={(e) =>
                    setActivityFilter(
                      e.target.value as 'minggu-ini' | 'minggu-lalu'
                    )
                  }
                  className="text-[11px] font-semibold text-[#0B3844] border border-gray-200 rounded-full px-3 py-1 bg-white hover:bg-gray-50 transition outline-none cursor-pointer shrink-0"
                >
                  <option value="minggu-ini">Minggu Ini</option>
                  <option value="minggu-lalu">Minggu Lalu</option>
                </select>
              </div>

              {/* Custom Bar Chart */}
              <div className="relative pt-1">
                <div className="flex items-end gap-2 h-32">
                  {/* Y-Axis Labels */}
                  <div className="flex flex-col justify-between h-full text-[10px] font-semibold text-[#5A7178] pb-5 pr-0.5 select-none">
                    <span>2 jt</span>
                    <span>1 jt</span>
                    <span>0 jt</span>
                  </div>

                  {/* Chart Area */}
                  <div className="flex-1 h-full flex flex-col justify-end relative">
                    {/* Horizontal Grid Lines */}
                    <div className="absolute inset-x-0 top-1 border-t border-gray-100" />
                    <div className="absolute inset-x-0 top-1/2 -translate-y-2.5 border-t border-gray-100" />
                    <div className="absolute inset-x-0 bottom-5 border-t border-gray-200" />

                    {/* Bars (Sen - Min) */}
                    <div className="grid grid-cols-7 gap-1.5 items-end h-[100px] px-0.5 z-10">
                      {bars.map((bar) => (
                        <div
                          key={bar.day}
                          className="flex flex-col items-center h-full justify-end group relative"
                        >
                          <span className="opacity-0 group-hover:opacity-100 transition-opacity absolute -top-7 bg-[#0B3844] text-white text-[10px] font-bold px-2 py-0.5 rounded-md whitespace-nowrap pointer-events-none z-20">
                            {bar.nominal}
                          </span>
                          <div
                            style={{ height: `${bar.percent}%` }}
                            className="w-full max-w-[20px] bg-[#9AC798] rounded-t-md transition-all hover:opacity-85"
                          />
                        </div>
                      ))}
                    </div>

                    {/* X-Axis Labels */}
                    <div className="grid grid-cols-7 gap-1.5 text-center text-[10px] font-semibold text-[#0B3844] pt-1.5 px-0.5">
                      {bars.map((bar) => (
                        <span key={bar.day}>{bar.day}</span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom Caption with Lines */}
                <div className="flex items-center gap-2.5 mt-3">
                  <div className="h-px bg-gray-200 flex-1" />
                  <span className="text-[11px] font-semibold text-[#0B3844]">
                    Pencatatan{' '}
                    {activityFilter === 'minggu-ini'
                      ? 'minggu ini'
                      : 'minggu lalu'}
                  </span>
                  <div className="h-px bg-gray-200 flex-1" />
                </div>
              </div>
            </div>

            {/* Card 5: Akses Cepat (4 Cols - 2x2 Grid) */}
            <div className="lg:col-span-4 bg-white rounded-3xl p-5 shadow-[0_4px_20px_-2px_rgba(11,56,68,0.06)] border border-[#F0EDE1] flex flex-col justify-between">
              {/* Header */}
              <div className="flex items-center gap-2.5 mb-3.5">
                <div className="w-8 h-8 rounded-full bg-[#D8F1C4] flex items-center justify-center text-[#0B3844] shrink-0">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    viewBox="0 0 24 24"
                  >
                    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                  </svg>
                </div>
                <h3 className="text-base font-bold text-[#0B3844]">
                  Akses Cepat
                </h3>
              </div>

              {/* 4 Quick Access Sub-Cards (2x2 Grid) */}
              <div className="grid grid-cols-2 gap-2.5 flex-1">
                {/* Item 1: Daily Closing */}
                <button
                  type="button"
                  onClick={() =>
                    onNavigateMenu(
                      'daily-closing',
                      'US-09: Ringkasan & Pencatatan Daily Closing'
                    )
                  }
                  className="group bg-[#FDFCF7] hover:bg-[#F6F4E8] border border-[#ECE8D9] rounded-2xl p-3 flex items-center justify-between gap-2 text-left transition cursor-pointer"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-9 h-9 rounded-full bg-[#D8F1C4] text-[#0B3844] flex items-center justify-center shrink-0">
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
                        <path d="m9 16 2 2 4-4" />
                      </svg>
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#0B3844] truncate">
                        Daily Closing
                      </p>
                      <p className="text-[10px] text-[#5A7178] truncate mt-0.5">
                        Catat transaksi harian
                      </p>
                    </div>
                  </div>
                  <svg
                    className="w-3.5 h-3.5 text-[#0B3844] shrink-0"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </button>

                {/* Item 2: Profil Usaha */}
                <button
                  type="button"
                  onClick={() =>
                    onNavigateMenu(
                      'profil-usaha',
                      'US-05B: Input Identitas & Legalitas Usaha'
                    )
                  }
                  className="group bg-[#FDFCF7] hover:bg-[#F6F4E8] border border-[#ECE8D9] rounded-2xl p-3 flex items-center justify-between gap-2 text-left transition cursor-pointer"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-9 h-9 rounded-full bg-[#D8F1C4] text-[#0B3844] flex items-center justify-center shrink-0">
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        viewBox="0 0 24 24"
                      >
                        <path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7" />
                        <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
                        <path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4" />
                        <path d="M2 7h20" />
                      </svg>
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#0B3844] truncate">
                        Profil Usaha
                      </p>
                      <p className="text-[10px] text-[#5A7178] truncate mt-0.5">
                        Kelola data usaha
                      </p>
                    </div>
                  </div>
                  <svg
                    className="w-3.5 h-3.5 text-[#0B3844] shrink-0"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </button>

                {/* Item 3: Riwayat */}
                <button
                  type="button"
                  onClick={() =>
                    onNavigateMenu('riwayat', 'Riwayat Pencatatan & Transaksi')
                  }
                  className="group bg-[#FDFCF7] hover:bg-[#F6F4E8] border border-[#ECE8D9] rounded-2xl p-3 flex items-center justify-between gap-2 text-left transition cursor-pointer"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-9 h-9 rounded-full bg-[#D8F1C4] text-[#0B3844] flex items-center justify-center shrink-0">
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        viewBox="0 0 24 24"
                      >
                        <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                        <path d="M3 3v5h5" />
                        <path d="M12 7v5l4 2" />
                      </svg>
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#0B3844] truncate">
                        Riwayat
                      </p>
                      <p className="text-[10px] text-[#5A7178] truncate mt-0.5">
                        Lihat catatan sebelumnya
                      </p>
                    </div>
                  </div>
                  <svg
                    className="w-3.5 h-3.5 text-[#0B3844] shrink-0"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </button>

                {/* Item 4: Credit Scoring */}
                <button
                  type="button"
                  onClick={() =>
                    onNavigateMenu(
                      'credit-scoring',
                      'Modul Analisis Credit Scoring UMKM'
                    )
                  }
                  className="group bg-[#FDFCF7] hover:bg-[#F6F4E8] border border-[#ECE8D9] rounded-2xl p-3 flex items-center justify-between gap-2 text-left transition cursor-pointer"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-9 h-9 rounded-full bg-[#D8F1C4] text-[#0B3844] flex items-center justify-center shrink-0">
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        viewBox="0 0 24 24"
                      >
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                        <line x1="9" y1="14" x2="9" y2="11" />
                        <line x1="12" y1="14" x2="12" y2="9" />
                        <line x1="15" y1="14" x2="15" y2="12" />
                      </svg>
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#0B3844] truncate">
                        Credit Scoring
                      </p>
                      <p className="text-[10px] text-[#5A7178] truncate mt-0.5">
                        Pantau kesehatan usaha
                      </p>
                    </div>
                  </div>
                  <svg
                    className="w-3.5 h-3.5 text-[#0B3844] shrink-0"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Modal US-24: Izin Akses Data (Consent Wallet) */}
      <ConsentWalletModal
        isOpen={isConsentWalletOpen}
        onClose={() => setIsConsentWalletOpen(false)}
      />

      {/* Modal US-04: Konfirmasi Logout dari Dropdown Akun */}
      <LogoutModal
        isOpen={isLogoutModalOpen}
        onConfirm={handleConfirmLogout}
        onCancel={() => setIsLogoutModalOpen(false)}
      />
    </div>
  );
}