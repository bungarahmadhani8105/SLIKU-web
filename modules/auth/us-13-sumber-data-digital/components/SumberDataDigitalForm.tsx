'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { DashboardMenuKey } from '../../us-05a-dashboard/components/Sidebar';
import { useUserProfile } from '../../../../shared/hooks/useUserProfile';
import { useDigitalIntegrations } from '../../../../shared/hooks/useDigitalIntegrations';
import {
  DigitalDataSourceRecord,
  DigitalProviderType,
  connectDigitalSource,
  disconnectDigitalSource,
  formatIntegrationTimestampWib,
} from '../../../../shared/utils/digitalIntegrationStorage';

interface SumberDataDigitalFormProps {
  onNavigateMenu: (menu: DashboardMenuKey, featureTitle?: string) => void;
  onOpenMobileSidebar: () => void;
  onRequestLogout: () => void;
}

type ModalPhase = 'consent' | 'processing' | 'failed';

const COMPACT_NAV_ITEMS: { key: DashboardMenuKey; label: string }[] = [
  { key: 'beranda', label: 'Beranda' },
  { key: 'daily-closing', label: 'Daily Closing' },
  { key: 'profil-usaha', label: 'Profil Usaha' },
  { key: 'riwayat', label: 'Riwayat' },
  { key: 'credit-scoring', label: 'Credit Scoring' },
];

function getShortProviderLabel(providerType: DigitalProviderType): string {
  if (providerType === 'QRIS') return 'QRIS';
  if (providerType === 'POS') return 'Aplikasi Kasir / POS';
  return 'Mutasi Rekening';
}

function ProviderIcon({ providerType }: { providerType: DigitalProviderType }) {
  if (providerType === 'QRIS') {
    return (
      <div className="inline-flex items-center gap-1.5 text-[#0B3844] font-extrabold text-xl tracking-tight">
        <span className="border-2 border-[#0B3844] px-1.5 py-0.5 rounded-md text-xs leading-none">
          QR
        </span>
        <span>QRIS</span>
        <span className="font-bold text-lg ml-0.5">Merchant</span>
      </div>
    );
  }

  if (providerType === 'POS') {
    return (
      <div className="w-11 h-11 rounded-2xl bg-[#E9F1F4] text-[#0B3844] flex items-center justify-center shrink-0">
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          viewBox="0 0 24 24"
        >
          <rect x="4" y="2" width="16" height="20" rx="2" />
          <line x1="8" y1="6" x2="16" y2="6" />
          <line x1="16" y1="14" x2="16" y2="18" />
          <path d="M16 10h.01" />
          <path d="M12 10h.01" />
          <path d="M8 10h.01" />
          <path d="M12 14h.01" />
          <path d="M8 14h.01" />
          <path d="M12 18h.01" />
          <path d="M8 18h.01" />
        </svg>
      </div>
    );
  }

  return (
    <div className="w-11 h-11 rounded-2xl bg-[#E9F1F4] text-[#0B3844] flex items-center justify-center shrink-0">
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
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
    </div>
  );
}

export function SumberDataDigitalForm({
  onNavigateMenu,
  onOpenMobileSidebar,
  onRequestLogout,
}: SumberDataDigitalFormProps) {
  const accountDropdownRef = useRef<HTMLDivElement | null>(null);
  const profile = useUserProfile();
  const integrationStore = useDigitalIntegrations();

  const [consentTarget, setConsentTarget] =
    useState<DigitalDataSourceRecord | null>(null);
  const [modalPhase, setModalPhase] = useState<ModalPhase>('consent');
  const [disconnectTarget, setDisconnectTarget] =
    useState<DigitalDataSourceRecord | null>(null);
  const [statusFeedback, setStatusFeedback] = useState<{
    type: 'success' | 'neutral';
    message: string;
  } | null>(null);
  const [showNotifPopover, setShowNotifPopover] = useState(false);
  const [showAccountMenu, setShowAccountMenu] = useState(false);

  const hasAnyActiveSource = integrationStore.sources.some(
    (s) => s.connection_status === 'ACTIVE'
  );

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

  const handleOpenConsentModal = (source: DigitalDataSourceRecord) => {
    setStatusFeedback(null);
    setModalPhase('consent');
    setConsentTarget(source);
  };

  const handleCloseConsentModal = () => {
    if (modalPhase === 'processing') return;
    setConsentTarget(null);
    setModalPhase('consent');
  };

  const handleApproveAndConnect = () => {
    if (!consentTarget || modalPhase === 'processing') return;
    const target = consentTarget;
    setModalPhase('processing');

    setTimeout(() => {
      try {
        connectDigitalSource(target.provider_type);
        setConsentTarget(null);
        setModalPhase('consent');
        const shortName = getShortProviderLabel(target.provider_type);
        setStatusFeedback({
          type: 'success',
          message:
            target.provider_type === 'QRIS'
              ? 'QRIS berhasil terhubung! Data Confidence kini berada pada level V3 (Terverifikasi).'
              : `${shortName} berhasil terhubung! Data Confidence kini berada pada level V3 (Terverifikasi).`,
        });
      } catch {
        setModalPhase('failed');
      }
    }, 650);
  };

  const handleConfirmDisconnect = () => {
    if (!disconnectTarget) return;
    const target = disconnectTarget;
    const updated = disconnectDigitalSource(target.provider_type);
    setDisconnectTarget(null);
    setStatusFeedback({
      type: 'neutral',
      message: `Koneksi ${target.provider_name} telah diputuskan. Level Data Confidence saat ini: ${updated.highest_confidence_level}.`,
    });
  };

  return (
    <div className="flex-1 flex flex-col min-w-0 bg-[#FAF8EF] text-[#10343E] relative overflow-x-hidden">
      {/* Dekorasi bawah lembut */}
      <div className="h-24 w-full bg-gradient-to-t from-[#9AC798]/20 to-transparent pointer-events-none absolute bottom-0 inset-x-0 z-0" />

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
            Integrasi Sumber Data Digital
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
                    {hasAnyActiveSource
                      ? 'Sumber Data Digital Aktif (V3)'
                      : 'Naikkan Kepercayaan Data ke V3'}
                  </p>
                  <p className="mt-0.5">
                    {hasAnyActiveSource
                      ? 'Sinkronisasi transaksi digital Anda aktif dan mendukung akurasi laporan.'
                      : 'Hubungkan QRIS Merchant untuk menyimulasikan peningkatan level kepercayaan data ke V3.'}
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
                      onNavigateMenu('profil-usaha');
                    }}
                    className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-[#0B3844] hover:bg-[#FAF8EF] transition cursor-pointer"
                  >
                    Profil Usaha
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setShowAccountMenu(false);
                      onNavigateMenu('riwayat');
                    }}
                    className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-[#0B3844] hover:bg-[#FAF8EF] transition cursor-pointer"
                  >
                    Riwayat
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
          const active = item.key === 'beranda';
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => onNavigateMenu(item.key)}
              className={`shrink-0 px-3.5 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
                active
                  ? 'bg-[#528070] text-white'
                  : 'text-white/80 hover:bg-white/10 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* ==================== HERO BANNER ==================== */}
      <section className="relative bg-[#F6F4E1] px-5 sm:px-8 pt-6 pb-10 overflow-hidden z-10">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 85% 90%, rgba(134, 180, 132, 0.35) 0%, transparent 55%)',
          }}
        />

        <div className="max-w-6xl mx-auto relative flex flex-col md:flex-row items-start md:items-end justify-between gap-4">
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
              <span className="text-[#0B3844]">Integrasi Data Digital</span>
            </nav>

            <h2 className="text-2xl sm:text-3xl md:text-[34px] font-extrabold text-[#0B3844] tracking-tight">
              Hubungkan Sumber Data Digital
            </h2>
            <p className="text-[#5A7178] text-sm sm:text-base mt-1.5 font-medium leading-relaxed">
              Tingkatkan kepercayaan data usaha Anda hingga V3 dengan menghubungkan QRIS, POS, atau rekening bank.
            </p>
          </div>

          {/* Maskot SLIKU */}
          <div className="hidden md:flex items-end justify-end relative z-10 -mb-8 pr-2 pointer-events-none select-none shrink-0">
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
      </section>

      {/* ==================== MAIN CONTENT ==================== */}
      <main className="px-5 sm:px-8 pt-4 pb-12 z-20 flex-1">
        <div className="max-w-6xl mx-auto space-y-5">
          {/* Top Info Banner: Informasi Manfaat V3 */}
          <div className="rounded-2xl bg-[#E9F2E4] border border-[#CBE0C3] px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-7 h-7 rounded-full bg-[#1E824C] text-white flex items-center justify-center shrink-0">
                <svg
                  className="w-4 h-4"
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
              <p className="text-xs sm:text-sm font-medium text-[#0B3844]">
                Setelah terhubung,{' '}
                <span className="font-bold">Data Confidence</span> usaha Anda dapat meningkat ke level{' '}
                <span className="font-extrabold">V3 (Terverifikasi)</span>.
              </p>
            </div>

            <span
              className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full shrink-0 ${
                hasAnyActiveSource
                  ? 'bg-[#D8F0D2] text-[#1E6B38]'
                  : 'bg-white/80 border border-[#C6D5C0] text-[#49636C]'
              }`}
            >
              {hasAnyActiveSource
                ? 'Level Aktif: V3 – Terverifikasi'
                : `Level Saat Ini: ${integrationStore.highest_confidence_level} (Belum V3)`}
            </span>
          </div>

          {/* Feedback Notifikasi Koneksi / Pemutusan */}
          {statusFeedback && (
            <div
              role="status"
              className={`rounded-2xl px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm font-bold border ${
                statusFeedback.type === 'success'
                  ? 'bg-[#E6F4E4] border-[#57B876] text-[#1E6B38]'
                  : 'bg-[#EBF0F2] border-[#C9D6DA] text-[#0B3844]'
              }`}
            >
              <span>
                {statusFeedback.type === 'success' ? '✓ ' : 'ⓘ '}
                {statusFeedback.message}
              </span>
              <Link
                href="/dashboard"
                className="text-xs font-extrabold underline hover:opacity-80 shrink-0"
              >
                Kembali ke Beranda →
              </Link>
            </div>
          )}

          {/* Heading Section */}
          <div className="flex items-center justify-between gap-3 pt-1">
            <h3 className="text-lg font-extrabold text-[#0B3844]">
              Daftar Sumber Data Digital
            </h3>
            <Link
              href="/dashboard"
              className="text-xs sm:text-sm font-bold text-[#0B3844] hover:underline"
            >
              ← Kembali ke Beranda
            </Link>
          </div>

          {/* 3 Integration Cards Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
            {integrationStore.sources.map((source) => {
              const isActive = source.connection_status === 'ACTIVE';

              return (
                <div
                  key={source.provider_type}
                  className={`bg-white rounded-3xl p-6 shadow-[0_4px_20px_-2px_rgba(11,56,68,0.06)] flex flex-col justify-between transition ${
                    isActive
                      ? 'border-2 border-[#3B9E63]'
                      : 'border border-[#ECE8D9]'
                  }`}
                >
                  <div>
                    {source.provider_type === 'QRIS' ? (
                      <>
                        <div className="flex items-start justify-between gap-3 mb-2">
                          <ProviderIcon providerType="QRIS" />
                          {isActive ? (
                            <span className="inline-flex items-center gap-1 bg-[#1E824C] text-white text-xs font-bold px-3 py-1 rounded-full shrink-0">
                              <svg
                                className="w-3.5 h-3.5"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="3"
                                viewBox="0 0 24 24"
                              >
                                <polyline points="20 6 9 17 4 12" />
                              </svg>
                              <span>Aktif</span>
                            </span>
                          ) : (
                            <span className="inline-flex items-center bg-[#EBF0F2] text-[#49636C] text-xs font-bold px-3 py-1 rounded-full shrink-0">
                              Belum terhubung
                            </span>
                          )}
                        </div>

                        <p className="text-xs text-[#5A7178] font-medium mb-4">
                          {source.description}
                        </p>
                      </>
                    ) : (
                      <div className="flex items-start justify-between gap-3 mb-4">
                        <div className="flex items-start gap-3.5 min-w-0">
                          <ProviderIcon providerType={source.provider_type} />
                          <div className="min-w-0">
                            <h4 className="text-base font-extrabold text-[#0B3844] leading-snug">
                              {source.provider_name}
                            </h4>
                            <p className="text-xs text-[#5A7178] mt-0.5 leading-relaxed">
                              {source.description}
                            </p>
                          </div>
                        </div>

                        {isActive && (
                          <span className="inline-flex items-center gap-1 bg-[#1E824C] text-white text-xs font-bold px-3 py-1 rounded-full shrink-0">
                            <svg
                              className="w-3.5 h-3.5"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="3"
                              viewBox="0 0 24 24"
                            >
                              <polyline points="20 6 9 17 4 12" />
                            </svg>
                            <span>Aktif</span>
                          </span>
                        )}
                      </div>
                    )}

                    {/* Status Box */}
                    {isActive ? (
                      <div className="rounded-2xl bg-[#E6F4E4] border border-[#B8DFB6] p-3.5 flex items-start gap-3 mb-5">
                        <div className="w-6 h-6 rounded-full bg-[#1E824C] text-white flex items-center justify-center shrink-0 mt-0.5">
                          <svg
                            className="w-3.5 h-3.5"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="3"
                            viewBox="0 0 24 24"
                          >
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs sm:text-sm font-extrabold text-[#0B3844] leading-snug">
                            Terhubung dengan sukses!
                          </p>
                          <p className="text-xs text-[#5A7178] mt-0.5">
                            Aktif sejak{' '}
                            {formatIntegrationTimestampWib(source.connected_at)}
                          </p>
                          {source.dummy_merchant_nmid && (
                            <p className="text-[11px] font-mono text-[#3A534B] mt-1">
                              ID Simulasi: {source.dummy_merchant_nmid}
                            </p>
                          )}
                        </div>
                      </div>
                    ) : (
                      <div className="w-full rounded-2xl bg-[#EBF0F2] text-[#49636C] py-3 px-4 flex items-center justify-center gap-2 text-xs sm:text-sm font-semibold mb-5">
                        <span className="w-4 h-4 rounded-full border border-[#49636C] inline-flex items-center justify-center text-[10px] font-bold shrink-0">
                          i
                        </span>
                        <span>Belum terhubung</span>
                      </div>
                    )}
                  </div>

                  {/* Footer Card */}
                  <div className="space-y-4">
                    {isActive && (
                      <div className="flex items-center justify-between gap-2 pt-1">
                        <span className="text-xs font-bold text-[#0B3844]">
                          Data Confidence
                        </span>
                        <div className="flex-1 h-px bg-gray-200 mx-1" />
                        <span className="inline-flex items-center gap-1 bg-[#D8F0D2] text-[#1E6B38] text-xs font-bold px-3 py-1 rounded-full shrink-0">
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
                      </div>
                    )}

                    {isActive ? (
                      <button
                        type="button"
                        onClick={() => setDisconnectTarget(source)}
                        className="w-full rounded-full border border-[#0B3844]/70 hover:bg-black/5 text-[#0B3844] text-sm font-bold py-2.5 px-5 inline-flex items-center justify-center gap-2 transition cursor-pointer"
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
                        <span>Putuskan Koneksi</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleOpenConsentModal(source)}
                        className="w-full rounded-full border border-[#0B3844]/70 hover:bg-[#0B3844] hover:text-white text-[#0B3844] text-sm font-bold py-2.5 px-5 inline-flex items-center justify-center gap-2 transition cursor-pointer"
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
                          <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                          <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                        </svg>
                        <span>Hubungkan</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* ==================== BOTTOM BENEFIT BANNER ==================== */}
          <div className="rounded-3xl bg-[#E4F1DF] border border-[#C6E0BE] px-6 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative overflow-hidden">
            <div className="flex items-start sm:items-center gap-4 z-10">
              <div className="w-14 h-14 rounded-2xl bg-[#CCE5C4] text-[#1E824C] flex items-center justify-center shrink-0">
                <svg
                  className="w-7 h-7"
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
                <h4 className="text-base font-extrabold text-[#0B3844] mb-1.5">
                  Manfaat Integrasi Data Digital
                </h4>
                <ul className="space-y-1 text-xs sm:text-sm font-medium text-[#0B3844]">
                  <li className="flex items-center gap-2">
                    <span className="text-[#1E824C] font-bold">✓</span>
                    <span>Naik ke level V3 (Terverifikasi)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-[#1E824C] font-bold">✓</span>
                    <span>Data lebih akurat dan terpercaya</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-[#1E824C] font-bold">✓</span>
                    <span>Mendukung penilaian kelayakan pembiayaan</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="hidden sm:flex items-center gap-2.5 bg-white/85 border border-[#B8D7B0] rounded-2xl px-4 py-2.5 shadow-2xs z-10">
              <div className="text-right">
                <span className="block text-[10px] font-extrabold tracking-wider text-[#0B3844] border border-[#0B3844] px-1 rounded">
                  QRIS
                </span>
                <span className="block text-[10px] text-[#5A7178] mt-0.5">
                  Auto-Sync
                </span>
              </div>
              <div className="w-7 h-7 rounded-full bg-[#1E824C] text-white flex items-center justify-center text-xs font-bold">
                ✓
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* ==================== MODAL PERSETUJUAN OTORISASI SIMULASI ==================== */}
      {consentTarget && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="consent-modal-title"
          className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-3xl border border-[#ECE8D9] shadow-2xl max-w-md w-full p-6 sm:p-7">
            {modalPhase === 'consent' && (
              <>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <h3
                    id="consent-modal-title"
                    className="text-lg sm:text-xl font-extrabold text-[#0B3844]"
                  >
                    Hubungkan {consentTarget.provider_name}
                  </h3>
                  <button
                    type="button"
                    onClick={handleCloseConsentModal}
                    aria-label="Tutup dialog"
                    className="w-8 h-8 rounded-full hover:bg-gray-100 text-[#5A7178] flex items-center justify-center cursor-pointer"
                  >
                    ✕
                  </button>
                </div>

                <p className="text-sm text-[#5A7178] leading-relaxed mb-4">
                  Anda akan menghubungkan sumber data{' '}
                  <strong className="text-[#0B3844]">
                    {getShortProviderLabel(consentTarget.provider_type)}
                  </strong>{' '}
                  untuk simulasi sinkronisasi transaksi usaha.
                </p>

                <div className="rounded-2xl bg-[#FAF8EF] border border-[#ECE8D9] p-4 space-y-2 text-xs sm:text-sm mb-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#5A7178]">Sumber data</span>
                    <span className="font-bold text-[#0B3844]">
                      {consentTarget.provider_name}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#5A7178]">Jenis akses</span>
                    <span className="font-bold text-[#0B3844]">
                      Simulasi / Dummy (Read-Only)
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#5A7178]">Pratinjau level</span>
                    <span className="font-bold text-[#1E6B38]">
                      V3 (Terverifikasi)
                    </span>
                  </div>
                </div>

                <p className="text-xs text-[#5A7178] mb-6">
                  Dengan melanjutkan, Anda menyetujui simulasi otorisasi izin baca nominal dan waktu transaksi masuk secara read-only.
                </p>

                <div className="flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={handleCloseConsentModal}
                    className="px-5 py-2.5 rounded-full border border-[#D8DDD7] bg-white hover:bg-gray-50 text-[#0B3844] text-sm font-bold transition cursor-pointer"
                  >
                    Batal
                  </button>
                  <button
                    type="button"
                    onClick={handleApproveAndConnect}
                    className="px-6 py-2.5 rounded-full bg-[#0B3844] hover:bg-[#082A33] text-white text-sm font-bold transition shadow-sm cursor-pointer"
                  >
                    Setujui &amp; Hubungkan
                  </button>
                </div>
              </>
            )}

            {modalPhase === 'processing' && (
              <div className="py-6 text-center">
                <div className="w-12 h-12 rounded-full border-4 border-[#D8F1C4] border-t-[#0B3844] animate-spin mx-auto mb-4" />
                <h3
                  id="consent-modal-title"
                  className="text-lg font-extrabold text-[#0B3844]"
                >
                  Menghubungkan{' '}
                  {getShortProviderLabel(consentTarget.provider_type)}...
                </h3>
                <p className="text-sm text-[#5A7178] mt-2">
                  Sistem sedang memproses simulasi otorisasi sumber data{' '}
                  {getShortProviderLabel(consentTarget.provider_type)}.
                </p>
              </div>
            )}

            {modalPhase === 'failed' && (
              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-[#FDE8E5] text-[#B93829] flex items-center justify-center mx-auto mb-4 text-lg font-bold">
                  !
                </div>
                <h3
                  id="consent-modal-title"
                  className="text-lg font-extrabold text-[#0B3844]"
                >
                  Koneksi belum berhasil
                </h3>
                <p className="text-sm text-[#5A7178] mt-2 mb-6">
                  Simulasi otorisasi gagal atau tertunda. Silakan coba kembali.
                </p>
                <div className="flex items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={handleCloseConsentModal}
                    className="px-5 py-2.5 rounded-full border border-[#D8DDD7] bg-white hover:bg-gray-50 text-[#0B3844] text-sm font-bold transition cursor-pointer"
                  >
                    Kembali ke Daftar
                  </button>
                  <button
                    type="button"
                    onClick={handleApproveAndConnect}
                    className="px-6 py-2.5 rounded-full bg-[#0B3844] hover:bg-[#082A33] text-white text-sm font-bold transition cursor-pointer"
                  >
                    Coba Lagi
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ==================== DIALOG KONFIRMASI PUTUSKAN KONEKSI ==================== */}
      {disconnectTarget && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="disconnect-modal-title"
          className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-3xl border border-[#ECE8D9] shadow-2xl max-w-md w-full p-6 sm:p-7">
            <h3
              id="disconnect-modal-title"
              className="text-lg font-extrabold text-[#0B3844]"
            >
              Putuskan Koneksi {disconnectTarget.provider_name}?
            </h3>
            <p className="text-sm text-[#5A7178] mt-2 leading-relaxed mb-6">
              Status kanal akan kembali menjadi tidak aktif dan perhitungan tingkat kepercayaan data (Data Confidence) akan disesuaikan kembali ke V1 atau V2 sesuai bukti yang tersisa.
            </p>
            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setDisconnectTarget(null)}
                className="px-5 py-2.5 rounded-full border border-[#D8DDD7] bg-white hover:bg-gray-50 text-[#0B3844] text-sm font-bold transition cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleConfirmDisconnect}
                className="px-6 py-2.5 rounded-full bg-[#B93829] hover:bg-[#992B1E] text-white text-sm font-bold transition cursor-pointer"
              >
                Ya, Putuskan Koneksi
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
