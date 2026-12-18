'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { DashboardMenuKey } from '../../us-05a-dashboard/components/Sidebar';
import { useUserProfile } from '../../../../shared/hooks/useUserProfile';
import { useFiveFactorData } from '../hooks/useFiveFactorData';
import { FactorScoreItem, StatusCategory } from '../types/factorScore';

// ---------------------------------------------------------------------------
// Helpers: warna berdasarkan status
// ---------------------------------------------------------------------------

function getStatusColor(status: StatusCategory): {
  textClass: string;
  barFrom: string;
  barTo: string;
  badgeBg: string;
  badgeText: string;
  badgeLabel: string;
  badgeIconPath: string;
} {
  switch (status) {
    case 'STRONG':
      return {
        textClass: 'text-[#1E7A3E]',
        barFrom: '#2EA44F',
        barTo: '#4EC36B',
        badgeBg: '#DDF2DC',
        badgeText: '#1E7A3E',
        badgeLabel: 'Optimal',
        badgeIconPath: 'M22 11.08V12a10 10 0 1 1-5.93-9.14M22 4 12 14.01l-3-3',
      };
    case 'MODERATE':
      return {
        textClass: 'text-[#9A6700]',
        barFrom: '#EAB308',
        barTo: '#FACC15',
        badgeBg: '#FFF1CC',
        badgeText: '#9A6700',
        badgeLabel: 'Cukup',
        badgeIconPath:
          'M12 9v4M12 17h.01M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z',
      };
    case 'WEAK':
      return {
        textClass: 'text-[#B93829]',
        barFrom: '#EF4444',
        barTo: '#F87171',
        badgeBg: '#FDE8E5',
        badgeText: '#B93829',
        badgeLabel: 'Perlu Perhatian',
        badgeIconPath:
          'M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z',
      };
    default:
      return {
        textClass: 'text-[#5A7178]',
        barFrom: '#B0BEC5',
        barTo: '#CFD8DC',
        badgeBg: '#E8ECEE',
        badgeText: '#5A7178',
        badgeLabel: 'Belum Dinilai',
        badgeIconPath: 'M12 9v4M12 17h.01M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z',
      };
  }
}

// ---------------------------------------------------------------------------
// Ikon faktor — inline SVG sederhana
// ---------------------------------------------------------------------------

function FactorIcon({ name }: { name: string }) {
  const cls = 'w-6 h-6';
  switch (name) {
    case 'coins':
      return (
        <svg className={cls} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
          <circle cx="8" cy="8" r="6" />
          <path d="M18.09 10.37A6 6 0 1 1 10.34 18" />
          <path d="M7 6h1v4" />
          <path d="m16.71 13.88.7.71-2.82 2.82" />
        </svg>
      );
    case 'bar-chart-3':
      return (
        <svg className={cls} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
          <path d="M3 3v18h18" />
          <path d="M18 17V9" />
          <path d="M13 17V5" />
          <path d="M8 17v-3" />
        </svg>
      );
    case 'file-check-2':
      return (
        <svg className={cls} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
          <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
          <polyline points="14 2 14 8 20 8" />
          <path d="m9 15 2 2 4-4" />
        </svg>
      );
    case 'camera':
      return (
        <svg className={cls} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
          <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
          <circle cx="12" cy="13" r="4" />
        </svg>
      );
    case 'trending-up':
      return (
        <svg className={cls} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
          <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
          <polyline points="16 7 22 7 22 13" />
        </svg>
      );
    case 'shield-check':
    default:
      return (
        <svg className={cls} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <polyline points="9 12 11 14 15 10" />
        </svg>
      );
  }
}

// ---------------------------------------------------------------------------
// Kartu Faktor (expandable)
// ---------------------------------------------------------------------------

function FactorCard({
  factor,
  isRated,
  isExpanded,
  onToggle,
}: {
  factor: FactorScoreItem;
  isRated: boolean;
  isExpanded: boolean;
  onToggle: () => void;
}) {
  const color = getStatusColor(factor.statusCategory);
  const displayScore = isRated ? factor.rawScore : 0;
  const barWidth = isRated ? Math.max(0, Math.min(100, factor.rawScore)) : 0;

  return (
    <div className="bg-white rounded-2xl border border-[#ECE8D9] shadow-[0_4px_20px_-2px_rgba(11,56,68,0.06)] overflow-hidden">
      {/* ---- Row utama (klikabel) ---- */}
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isExpanded}
        className="w-full grid grid-cols-1 lg:grid-cols-12 gap-4 items-center px-6 py-4 text-left hover:bg-[#F9F7EF]/60 transition cursor-pointer"
      >
        {/* Kiri: ikon + nama + subtitle (5 cols) */}
        <div className="lg:col-span-5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[#DDF2E5] text-[#23885A] flex items-center justify-center shrink-0">
            <FactorIcon name={factor.iconName} />
          </div>
          <div className="text-left">
            <h2 className="text-base font-extrabold text-[#0B3844] leading-snug">
              {factor.factorName}
            </h2>
            <p className="text-xs text-[#5A7178] mt-0.5 leading-relaxed">
              {factor.factorSubtitle}
            </p>
          </div>
        </div>

        {/* Tengah: bobot + score + progress bar (5 cols) */}
        <div className="lg:col-span-5 flex items-center gap-4 lg:border-l lg:border-gray-200 lg:pl-5">
          <div className="shrink-0 text-left pr-2 border-r border-gray-200">
            <span className="block text-[11px] font-semibold text-[#5A7178] leading-none">
              Bobot
            </span>
            <span className="block text-base font-extrabold text-[#0B3844] mt-1">
              {factor.weightPercentage}%
            </span>
          </div>

          <span className={`text-xl font-extrabold shrink-0 w-14 ${color.textClass}`}>
            {displayScore}%
          </span>

          <div className="flex-1 h-2.5 bg-[#E7ECE8] rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${barWidth}%`,
                background: `linear-gradient(to right, ${color.barFrom}, ${color.barTo})`,
              }}
            />
          </div>
        </div>

        {/* Kanan: badge + chevron (2 cols) */}
        <div className="lg:col-span-2 flex lg:justify-end items-center gap-2">
          <span
            className="inline-flex items-center gap-1.5 text-xs font-extrabold px-3 py-1.5 rounded-full shrink-0"
            style={{
              backgroundColor: color.badgeBg,
              color: color.badgeText,
            }}
          >
            <svg
              className="w-3.5 h-3.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              viewBox="0 0 24 24"
            >
              <path d={color.badgeIconPath} />
            </svg>
            <span>{color.badgeLabel}</span>
          </span>
          <svg
            className={`w-4 h-4 text-[#5A7178] transition-transform shrink-0 ${isExpanded ? 'rotate-180' : ''}`}
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            viewBox="0 0 24 24"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </div>
      </button>

      {/* ---- Panel detail (expandable) ---- */}
      {isExpanded && (
        <div className="border-t border-[#F0EDE1] px-6 py-5 bg-[#FDFCF7] space-y-4">
          {/* Diagnostic note */}
          <div>
            <h3 className="text-sm font-extrabold text-[#0B3844] mb-1">
              Kondisi Saat Ini
            </h3>
            <p className="text-sm text-[#5A7178] leading-relaxed">
              {isRated
                ? factor.diagnosticNote
                : 'Belum ada data Daily Closing untuk faktor ini. Mulai catat harian agar skor faktor terhitung.'}
            </p>
          </div>

          {/* Rekomendasi */}
          <div className="bg-[#E8F4E6] border border-[#C6E2C3] rounded-xl px-4 py-3 flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-[#CCE7C9] text-[#1E824C] flex items-center justify-center shrink-0 mt-0.5">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                viewBox="0 0 24 24"
              >
                <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
                <path d="M9 18h6" />
                <path d="M10 22h4" />
              </svg>
            </div>
            <div>
              <p className="text-xs font-extrabold text-[#0B3844] mb-0.5">
                Rekomendasi
              </p>
              <p className="text-xs text-[#5A7178] leading-relaxed">
                {factor.recommendation}
              </p>
            </div>
          </div>

          {/* Kontribusi poin */}
          {isRated && (
            <p className="text-xs text-[#5A7178]">
              Faktor ini menyumbang{' '}
              <span className="font-extrabold text-[#0B3844]">
                {factor.weightedContribution.toFixed(0)} poin
              </span>{' '}
              dari total Health Score skala 1.000.
            </p>
          )}
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Props
// ---------------------------------------------------------------------------

interface DetailFaktorSkorViewProps {
  onNavigateMenu: (menu: DashboardMenuKey, featureTitle?: string) => void;
  onOpenMobileSidebar: () => void;
  onRequestLogout: () => void;
}

// ---------------------------------------------------------------------------
// Main View
// ---------------------------------------------------------------------------

export function DetailFaktorSkorView({
  onNavigateMenu,
  onOpenMobileSidebar,
  onRequestLogout,
}: DetailFaktorSkorViewProps) {
  const profile = useUserProfile();
  const { data, isLoading, error, retry } = useFiveFactorData();
  const [expandedFactor, setExpandedFactor] = useState<string | null>(null);
  const [showAccountMenu, setShowAccountMenu] = useState(false);
  const [showNotifPopover, setShowNotifPopover] = useState(false);

  function toggleFactor(code: string) {
    setExpandedFactor((prev) => (prev === code ? null : code));
  }

  return (
    <div className="flex-1 flex flex-col min-w-0 bg-[#FAF8EF] text-[#10343E] relative overflow-x-hidden">

      {/* ==================== TOP BAR ==================== */}
      <div className="bg-[#FAF8EF] px-5 sm:px-8 pt-4 pb-2 flex items-center justify-between shrink-0 sticky top-0 z-30 border-b border-[#EAE6D7]/70">
        <div className="flex items-center gap-3">
          {/* Mobile burger */}
          <button
            type="button"
            onClick={onOpenMobileSidebar}
            aria-label="Buka menu navigasi"
            className="lg:hidden min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl border border-[#DCD7C6] text-[#0B3844] hover:bg-black/5 cursor-pointer"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>

          {/* Back pill → /credit-scoring */}
          <Link
            href="/credit-scoring"
            className="min-h-[44px] inline-flex items-center gap-2 bg-white hover:bg-gray-50 border border-[#E5E1D2] text-[#0B3844] text-xs font-bold px-4 py-2 rounded-full shadow-2xs transition"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
            <span>Kembali ke Credit Scoring</span>
          </Link>
        </div>

        <div className="flex items-center gap-4 sm:gap-5">
          {/* Notification Bell */}
          <div className="relative">
            <button
              type="button"
              onClick={() => { setShowNotifPopover((p) => !p); setShowAccountMenu(false); }}
              aria-label="Notifikasi"
              className="relative min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-[#0B3844] hover:bg-black/5 rounded-full transition cursor-pointer"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-[#FAF8EF]" />
            </button>
            {showNotifPopover && (
              <div className="absolute right-0 mt-2 w-72 bg-white rounded-2xl shadow-lg border border-[#F0EDE1] p-4 z-40 text-xs">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-[#0B3844]">Notifikasi</span>
                  <button type="button" onClick={() => setShowNotifPopover(false)} className="text-[#5A7178] hover:text-[#0B3844] cursor-pointer">Tutup</button>
                </div>
                <div className="p-2.5 rounded-xl bg-[#FAF8EF] text-[#5A7178]">
                  <p className="font-semibold text-[#0B3844]">Detail 5 Faktor Skor</p>
                  <p className="mt-0.5">
                    {data.isRated
                      ? `Health Score Anda ${data.overallHealthScore}/1.000 (Grade ${data.gradeCode}). Klik faktor untuk lihat detailnya.`
                      : 'Belum ada data Daily Closing. Mulai catat hari ini untuk membuka penilaian faktor.'}
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="h-6 w-px bg-[#DCD7C6]" />

          {/* Store Selector */}
          <div className="relative">
            <button
              type="button"
              onClick={() => { setShowAccountMenu((p) => !p); setShowNotifPopover(false); }}
              className="min-h-[44px] flex items-center gap-2 text-sm font-semibold text-[#0B3844] hover:opacity-80 transition py-1.5 px-2 rounded-xl cursor-pointer"
            >
              <span className="max-w-[140px] sm:max-w-[180px] truncate">{profile.storeName}</span>
              <svg className={`w-4 h-4 transition-transform ${showAccountMenu ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>
            {showAccountMenu && (
              <div className="absolute right-0 mt-2 w-52 bg-white rounded-2xl shadow-lg border border-[#F0EDE1] p-2 z-40">
                <div className="px-3 py-2.5 border-b border-[#F0EDE1] flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-[#E8E6D9] text-[#0B3844] flex items-center justify-center shrink-0 overflow-hidden">
                    {profile.logoUrl ? (
                      <img src={profile.logoUrl} alt={profile.storeName} className="w-full h-full object-cover" />
                    ) : (
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                        <circle cx="12" cy="7" r="4" />
                      </svg>
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="font-bold text-xs text-[#0B3844] truncate">{profile.storeName}</p>
                    <p className="text-[11px] text-[#5A7178]">UMKM</p>
                  </div>
                </div>
                <div className="py-1 space-y-0.5">
                  {([
                    { key: 'beranda', label: 'Beranda' },
                    { key: 'daily-closing', label: 'Daily Closing' },
                    { key: 'profil-usaha', label: 'Profil Usaha' },
                    { key: 'riwayat', label: 'Riwayat' },
                    { key: 'credit-scoring', label: 'Credit Scoring' },
                  ] as { key: DashboardMenuKey; label: string }[]).map((item) => (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => { setShowAccountMenu(false); onNavigateMenu(item.key); }}
                      className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-[#0B3844] hover:bg-[#FAF8EF] transition cursor-pointer"
                    >
                      {item.label}
                    </button>
                  ))}
                  <div className="border-t border-[#F0EDE1] my-1" />
                  <button
                    type="button"
                    onClick={() => { setShowAccountMenu(false); onRequestLogout(); }}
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
          style={{ background: 'radial-gradient(circle at 85% 90%, rgba(134, 180, 132, 0.35) 0%, transparent 55%)' }}
        />
        <div className="max-w-6xl mx-auto relative flex flex-col md:flex-row items-start md:items-end justify-between">
          <div className="z-10 max-w-2xl">
            <h1 className="text-3xl md:text-[34px] font-extrabold text-[#0B3844] tracking-tight leading-tight">
              Detail 5 Faktor Skor
            </h1>
            <p className="text-[#5A7178] text-sm md:text-base mt-1 font-medium">
              Lihat rincian penilaian dari 5 faktor utama yang membentuk skor kesehatan usaha Anda.
            </p>
          </div>

          {/* Maskot Ciku US-18 */}
          <div className="hidden md:flex items-end justify-end relative z-10 -mb-12 pr-8 pointer-events-none select-none">
            <img
              src="/images/ciku-us-18.png"
              alt="Maskot Ciku SLIKU"
              onError={(e) => {
                const t = e.currentTarget;
                if (!t.src.endsWith('/images/ciku-dashboard.png')) {
                  t.src = '/images/ciku-dashboard.png';
                }
              }}
              className="w-44 h-40 object-contain drop-shadow-sm"
            />
          </div>
        </div>
      </section>

      {/* ==================== MAIN CONTENT ==================== */}
      <main className="px-5 sm:px-8 -mt-5 pb-12 z-20 flex-1">
        <div className="max-w-6xl mx-auto space-y-3.5 pt-2">

          {/* Loading */}
          {isLoading && (
            <div className="bg-white rounded-2xl p-8 border border-[#ECE8D9] shadow-[0_4px_20px_-2px_rgba(11,56,68,0.06)] text-center text-sm font-semibold text-[#5A7178]">
              Memuat data faktor skor...
            </div>
          )}

          {/* Error */}
          {!isLoading && error && (
            <div role="alert" className="bg-white rounded-2xl p-8 border border-[#B93829]/30 shadow-[0_4px_20px_-2px_rgba(11,56,68,0.06)] text-center max-w-xl mx-auto">
              <div className="w-12 h-12 rounded-full bg-[#FDE8E5] text-[#B93829] flex items-center justify-center mx-auto mb-3 text-lg font-extrabold">!</div>
              <h2 className="text-lg font-extrabold text-[#0B3844]">Data belum berhasil dimuat</h2>
              <p className="text-sm text-[#5A7178] mt-1.5 mb-5">{error}</p>
              <button
                type="button"
                onClick={retry}
                className="min-h-[44px] inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-[#0B3844] hover:bg-[#082A33] text-white text-sm font-bold transition cursor-pointer"
              >
                Coba Lagi
              </button>
            </div>
          )}

          {/* Empty state: belum ada data CLOSED */}
          {!isLoading && !error && !data.isRated && (
            <>
              {/* Banner info */}
              <div className="bg-white rounded-2xl border border-[#ECE8D9] shadow-[0_4px_20px_-2px_rgba(11,56,68,0.06)] px-6 py-5 flex items-center gap-4">
                <div className="w-11 h-11 rounded-full bg-[#FFF1CC] text-[#9A6700] flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                    <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                    <line x1="12" y1="9" x2="12" y2="13" />
                    <line x1="12" y1="17" x2="12.01" y2="17" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-extrabold text-[#0B3844]">Belum Ada Data Penilaian</p>
                  <p className="text-xs text-[#5A7178] mt-0.5 leading-relaxed">
                    Semua faktor skor masih <strong>0%</strong> karena belum ada riwayat Daily Closing berstatus CLOSED.
                    Mulai catat sekarang untuk membuka penilaian lengkap.
                  </p>
                </div>
              </div>

              {/* 5 kartu faktor: 0% semua */}
              {data.factors.map((factor) => (
                <FactorCard
                  key={factor.factorCode}
                  factor={factor}
                  isRated={false}
                  isExpanded={expandedFactor === factor.factorCode}
                  onToggle={() => toggleFactor(factor.factorCode)}
                />
              ))}

              {/* CTA mulai daily closing */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-2">
                <div className="flex-1 rounded-2xl bg-[#E8F4E6] border border-[#C6E2C3] px-5 py-3.5 flex items-center gap-3.5">
                  <div className="w-9 h-9 rounded-full bg-[#CCE7C9] text-[#1E824C] flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                      <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
                      <path d="M9 18h6" /><path d="M10 22h4" />
                    </svg>
                  </div>
                  <div className="text-xs sm:text-sm text-[#0B3844] leading-snug">
                    <span className="font-extrabold">Tips:</span>
                    <span className="text-[#5A7178] ml-1">
                      Lakukan Daily Closing pertama Anda hari ini. Semakin banyak data, semakin akurat penilaian faktor skor usaha Anda.
                    </span>
                  </div>
                </div>
                <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 shrink-0">
                  <Link
                    href="/daily-closing"
                    className="w-full sm:w-auto min-h-[44px] bg-[#26786D] hover:bg-[#1D5E55] text-white text-sm font-bold px-6 py-3 rounded-full inline-flex items-center justify-center gap-2 transition shadow-sm"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                      <line x1="16" y1="2" x2="16" y2="6" />
                      <line x1="8" y1="2" x2="8" y2="6" />
                      <line x1="3" y1="10" x2="21" y2="10" />
                      <path d="m9 16 2 2 4-4" />
                    </svg>
                    <span>Mulai Daily Closing</span>
                  </Link>
                  <Link
                    href="/credit-scoring"
                    className="w-full sm:w-auto min-h-[44px] bg-white hover:bg-gray-50 border border-[#0B3844]/70 text-[#0B3844] text-sm font-bold px-6 py-3 rounded-full inline-flex items-center justify-center gap-2 transition"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                      <line x1="19" y1="12" x2="5" y2="12" />
                      <polyline points="12 19 5 12 12 5" />
                    </svg>
                    <span>Kembali ke Credit Scoring</span>
                  </Link>
                </div>
              </div>
            </>
          )}

          {/* Data tersedia */}
          {!isLoading && !error && data.isRated && (
            <>
              {/* 5 kartu faktor */}
              {data.factors.map((factor) => (
                <FactorCard
                  key={factor.factorCode}
                  factor={factor}
                  isRated={true}
                  isExpanded={expandedFactor === factor.factorCode}
                  onToggle={() => toggleFactor(factor.factorCode)}
                />
              ))}

              {/* Bottom row: Tips + tombol aksi */}
              <div className="flex flex-col xl:flex-row items-stretch xl:items-center justify-between gap-4 pt-2">
                {/* Tips Meningkatkan Skor (dinamis) */}
                <div className="flex-1 rounded-2xl bg-[#E8F4E6] border border-[#C6E2C3] px-5 py-3.5 flex items-center gap-3.5">
                  <div className="w-9 h-9 rounded-full bg-[#CCE7C9] text-[#1E824C] flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                      <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
                      <path d="M9 18h6" /><path d="M10 22h4" />
                    </svg>
                  </div>
                  <div className="text-xs sm:text-sm text-[#0B3844] leading-snug">
                    <span className="font-extrabold">Tips Meningkatkan Skor </span>
                    <span className="text-[#5A7178]">{data.dynamicTip}</span>
                  </div>
                </div>

                {/* Tombol aksi */}
                <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 shrink-0">
                  {/* Lihat Jalur Perbaikan → US-19 */}
                  <Link
                    href="/credit-scoring/perbaikan"
                    className="w-full sm:w-auto min-h-[44px] bg-[#26786D] hover:bg-[#1D5E55] text-white text-sm font-bold px-6 py-3.5 rounded-full inline-flex items-center justify-center gap-2 transition shadow-sm"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
                    </svg>
                    <span>Lihat Jalur Perbaikan</span>
                  </Link>

                  <Link
                    href="/credit-scoring"
                    className="w-full sm:w-auto min-h-[44px] bg-white hover:bg-gray-50 border border-[#0B3844]/70 text-[#0B3844] text-sm font-bold px-6 py-3.5 rounded-full inline-flex items-center justify-center gap-2 transition"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                      <line x1="19" y1="12" x2="5" y2="12" />
                      <polyline points="12 19 5 12 12 5" />
                    </svg>
                    <span>Kembali ke Credit Scoring</span>
                  </Link>
                </div>
              </div>
            </>
          )}

        </div>
      </main>

      {/* Dekoratif bawah */}
      <div className="h-8 w-full bg-gradient-to-t from-[#9AC798]/20 to-transparent pointer-events-none" />
    </div>
  );
}
