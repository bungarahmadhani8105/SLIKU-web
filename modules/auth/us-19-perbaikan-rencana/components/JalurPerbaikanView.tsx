'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { DashboardMenuKey } from '../../us-05a-dashboard/components/Sidebar';
import { useUserProfile } from '../../../../shared/hooks/useUserProfile';
import { useImprovementPlan } from '../hooks/useImprovementPlan';
import {
  MissionItem,
  MissionStatus,
  PlanStatus,
} from '../types/improvementPlan';
import { readReceiptTarget } from '../utils/improvementPlanCalculator';

// ---------------------------------------------------------------------------
// Helpers: label & warna
// ---------------------------------------------------------------------------

function missionStatusStyle(status: MissionStatus): {
  bg: string;
  text: string;
  label: string;
  iconPath: string;
} {
  switch (status) {
    case 'COMPLETED':
      return {
        bg: '#DDF2DC',
        text: '#1E7A3E',
        label: 'Target tercapai',
        iconPath: 'M22 11.08V12a10 10 0 1 1-5.93-9.14M22 4 12 14.01l-3-3',
      };
    case 'IN_PROGRESS':
      return {
        bg: '#FFF1CC',
        text: '#9A6700',
        label: 'Dalam proses',
        iconPath:
          'M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z',
      };
    default:
      return {
        bg: '#FFF1CC',
        text: '#9A6700',
        label: 'Belum dimulai',
        iconPath: 'M12 8v4l3 3M12 2a10 10 0 1 0 0 20A10 10 0 0 0 12 2z',
      };
  }
}

function overallStatusStyle(status: PlanStatus): {
  bg: string;
  text: string;
  label: string;
} {
  switch (status) {
    case 'COMPLETED':
      return { bg: '#DDF2DC', text: '#1E7A3E', label: 'Semua Misi Selesai' };
    case 'IN_PROGRESS':
      return { bg: '#FFF1CC', text: '#9A6700', label: 'Dalam proses' };
    default:
      return { bg: '#FFF1CC', text: '#9A6700', label: 'Belum dimulai' };
  }
}

// ---------------------------------------------------------------------------
// Inline SVG ikon misi
// ---------------------------------------------------------------------------

function MissionIcon({ name }: { name: string }) {
  const cls = 'w-8 h-8 stroke-[2]';
  switch (name) {
    case 'list-checks':
      return (
        <svg className={cls} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
          <path d="m3 5 2 2 4-4" /><path d="m3 12 2 2 4-4" /><path d="m3 19 2 2 4-4" />
          <line x1="11" y1="6" x2="21" y2="6" /><line x1="11" y1="12" x2="21" y2="12" /><line x1="11" y1="18" x2="21" y2="18" />
        </svg>
      );
    case 'calendar-days':
      return (
        <svg className={cls} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
          <line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
          <path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01" />
        </svg>
      );
    case 'qr-code':
    default:
      return (
        <svg className={cls} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
          <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" />
          <rect x="3" y="14" width="7" height="7" />
          <path d="M14 14h3v3h-3zM17 17h3v3h-3zM14 20h3M20 14h.01M17 14h.01" />
        </svg>
      );
  }
}

// ---------------------------------------------------------------------------
// Kartu Misi tunggal
// ---------------------------------------------------------------------------

function MissionCard({
  mission,
  missionNumber,
  onSetTarget,
}: {
  mission: MissionItem;
  missionNumber: number;
  onSetTarget?: () => void;
}) {
  const style = missionStatusStyle(mission.status);
  const barPct = mission.targetCount > 0
    ? Math.min(100, Math.round((mission.currentCount / mission.targetCount) * 100))
    : 0;

  return (
    <div className="bg-white rounded-3xl p-5 border border-[#ECE8D9] shadow-[0_4px_20px_-2px_rgba(11,56,68,0.06)] flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-5">
      {/* Kiri: ikon + konten */}
      <div className="flex items-start sm:items-center gap-4 flex-1 min-w-0">
        {/* Ikon dengan nomor misi kecil di sudut */}
        <div className="w-16 h-16 rounded-2xl bg-[#E4F2E7] text-[#26786D] flex items-center justify-center relative shrink-0">
          <MissionIcon name={mission.iconName} />
          <span className="absolute bottom-1.5 right-1.5 w-5 h-5 rounded-full bg-[#26786D] text-white flex items-center justify-center ring-2 ring-[#E4F2E7] text-[10px] font-extrabold">
            {missionNumber}
          </span>
        </div>

        {/* Teks + progress */}
        <div className="flex-1 min-w-0 space-y-1.5">
          <h3 className="text-base font-extrabold text-[#0B3844]">
            {mission.title}
          </h3>
          <p className="text-xs sm:text-sm text-[#5A7178]">
            {mission.description}
          </p>

          {/* Target + progress teks */}
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#0B3844] pt-0.5">
            <span>
              Target:{' '}
              {mission.code === 'UPLOAD_RECEIPT'
                ? `${mission.targetCount} ${mission.unit} dalam 30 hari`
                : mission.code === 'STREAK_CLOSING'
                ? `${mission.targetCount} ${mission.unit}`
                : `${mission.targetCount} ${mission.unit} aktif`}
            </span>
            <span className="text-[#5A7178]">•</span>
            <span>
              Progress:{' '}
              <span className={mission.currentCount >= mission.targetCount ? 'text-[#1E7A3E]' : ''}>
                {mission.currentCount} / {mission.targetCount}
              </span>
              {/* Tampilkan angka aktual jika melampaui target */}
              {mission.currentCount > mission.targetCount && (
                <span className="text-[#1E7A3E] ml-1 text-[11px]">
                  ✓ melampaui target!
                </span>
              )}
            </span>

            {/* Tombol Atur target — hanya Misi 1 */}
            {mission.code === 'UPLOAD_RECEIPT' && onSetTarget && (
              <button
                type="button"
                onClick={onSetTarget}
                className="text-[#26786D] underline underline-offset-2 cursor-pointer hover:text-[#1D5E55] transition text-[11px] font-semibold"
              >
                Atur target
              </button>
            )}
          </div>

          {/* Progress bar */}
          <div className="w-full h-2 bg-[#E6EBE7] rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${barPct}%`,
                background: mission.isCompleted
                  ? 'linear-gradient(to right, #1E824C, #4EC36B)'
                  : 'linear-gradient(to right, #26786D, #3A9E8E)',
              }}
            />
          </div>
        </div>
      </div>

      {/* Kanan: badge + tombol CTA */}
      <div className="flex flex-row lg:flex-col items-center lg:items-end justify-between lg:justify-center gap-2.5 shrink-0">
        {/* Badge status */}
        <span
          className="inline-flex items-center gap-1.5 text-xs font-bold px-3.5 py-1 rounded-full"
          style={{ backgroundColor: style.bg, color: style.text }}
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
            <path d={style.iconPath} />
          </svg>
          <span>{style.label}</span>
        </span>

        {/* Tombol CTA */}
        {mission.isCompleted ? (
          <span className="inline-flex items-center gap-2 bg-[#DDF2DC] text-[#1E7A3E] text-xs sm:text-sm font-bold px-5 py-2.5 rounded-full cursor-default select-none">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
              <polyline points="20 6 9 17 4 12" />
            </svg>
            <span>Selesai</span>
          </span>
        ) : (
          <Link
            href={mission.ctaHref}
            className="inline-flex items-center gap-2 bg-[#26786D] hover:bg-[#1C5E55] text-white text-xs sm:text-sm font-bold px-5 py-2.5 rounded-full transition"
          >
            <span>Kerjakan Sekarang</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </Link>
        )}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Modal Atur Target
// ---------------------------------------------------------------------------

function SetTargetModal({
  currentTarget,
  onSave,
  onClose,
}: {
  currentTarget: number;
  onSave: (val: number) => void;
  onClose: () => void;
}) {
  const [inputVal, setInputVal] = useState(String(currentTarget));
  const parsed = parseInt(inputVal, 10);
  const isValid = Number.isFinite(parsed) && parsed >= 1;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#2A3C37]/45 backdrop-blur-[1px] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white w-full max-w-sm rounded-[28px] p-6 shadow-[0_25px_50px_-12px_rgba(10,45,57,0.3)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 mb-4">
          <h2 className="text-base font-extrabold text-[#0B3844]">
            Atur Target Bukti Nota
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup"
            className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-full text-[#5A7178] hover:bg-gray-100 cursor-pointer"
          >
            ✕
          </button>
        </div>

        <p className="text-xs text-[#5A7178] mb-4 leading-relaxed">
          Tentukan jumlah nota transaksi yang ingin Anda capai dalam 30 hari.
          Progress aktual akan tetap ditampilkan meski melampaui target.
        </p>

        <label className="block mb-1 text-xs font-bold text-[#0B3844]">
          Target nota
        </label>
        <input
          type="number"
          min={1}
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          className="w-full border border-[#DCD7C6] rounded-xl px-4 py-3 text-sm font-semibold text-[#0B3844] focus:outline-none focus:ring-2 focus:ring-[#26786D] mb-4"
          placeholder="mis. 50"
        />

        <div className="flex gap-3">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 min-h-[44px] border border-[#DCD7C6] rounded-xl text-sm font-bold text-[#0B3844] hover:bg-gray-50 transition cursor-pointer"
          >
            Batal
          </button>
          <button
            type="button"
            disabled={!isValid}
            onClick={() => {
              if (isValid) { onSave(parsed); onClose(); }
            }}
            className="flex-1 min-h-[44px] bg-[#26786D] hover:bg-[#1C5E55] text-white rounded-xl text-sm font-bold transition cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Simpan
          </button>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Props
// ---------------------------------------------------------------------------

interface JalurPerbaikanViewProps {
  onNavigateMenu: (menu: DashboardMenuKey) => void;
  onOpenMobileSidebar: () => void;
  onRequestLogout: () => void;
}

// ---------------------------------------------------------------------------
// Main View
// ---------------------------------------------------------------------------

export function JalurPerbaikanView({
  onNavigateMenu,
  onOpenMobileSidebar,
  onRequestLogout,
}: JalurPerbaikanViewProps) {
  const profile = useUserProfile();
  const { data, isLoading, error, retry, updateReceiptTarget } =
    useImprovementPlan();

  const [showAccountMenu, setShowAccountMenu] = useState(false);
  const [showNotifPopover, setShowNotifPopover] = useState(false);
  const [showTargetModal, setShowTargetModal] = useState(false);

  const overall = data
    ? overallStatusStyle(data.overallStatus)
    : overallStatusStyle('NOT_STARTED');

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

          {/* Back pill → /credit-scoring/faktor (US-18) */}
          <Link
            href="/credit-scoring/faktor"
            className="min-h-[44px] inline-flex items-center gap-2 bg-white hover:bg-gray-50 border border-[#E5E1D2] text-[#0B3844] text-xs font-bold px-4 py-2 rounded-full shadow-2xs transition"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
            <span>Kembali ke Detail Skor</span>
          </Link>
        </div>

        {/* Header controls kanan */}
        <div className="flex items-center gap-4 sm:gap-5">
          {/* Bell */}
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
                  <p className="font-semibold text-[#0B3844]">Jalur Perbaikan 30 Hari</p>
                  <p className="mt-0.5">
                    {data
                      ? `${data.completedCount}/3 misi selesai. ${data.daysRemaining} hari tersisa.`
                      : 'Memuat data rencana perbaikan...'}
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
      <section className="relative bg-[#F6F4E1] px-5 sm:px-8 pt-5 pb-10 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(circle at 85% 90%, rgba(134, 180, 132, 0.35) 0%, transparent 55%)' }}
        />
        <div className="max-w-6xl mx-auto relative flex flex-col md:flex-row items-start md:items-end justify-between">
          <div className="z-10 max-w-2xl">
            <h1 className="text-3xl md:text-[34px] font-extrabold text-[#0B3844] tracking-tight leading-tight">
              Jalur Perbaikan (Rencana 30 Hari)
            </h1>
            <p className="text-[#5A7178] text-sm md:text-base mt-1 font-medium">
              Ikuti langkah berikut untuk meningkatkan kesehatan usaha dan kualitas data Anda.
            </p>

            {/* Timeline pill */}
            {data && (
              <div className="mt-4 inline-flex flex-wrap items-center gap-5 rounded-2xl bg-[#E8F3E6] border border-[#C8E1C4] px-5 py-2.5">
                <div className="flex items-center gap-2.5">
                  <svg className="w-5 h-5 text-[#1E824C] shrink-0" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                    <line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                    <path d="M8 14h.01M12 14h.01" />
                  </svg>
                  <div className="text-xs leading-snug">
                    <p className="font-extrabold text-[#0B3844]">Rencana 30 Hari</p>
                    <p className="font-semibold text-[#5A7178]">
                      Hari ke-{data.currentDay} dari 30
                    </p>
                  </div>
                </div>

                <div className="h-7 w-px bg-[#C4DEC1]" />

                <div className="flex items-center gap-2.5">
                  <svg className="w-5 h-5 text-[#1E824C] shrink-0" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                  <span className="text-xs sm:text-sm font-extrabold text-[#0B3844]">
                    {data.daysRemaining} hari tersisa
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Maskot Ciku — 1 ilustrasi */}
          <div className="hidden md:flex items-end justify-end relative z-10 -mb-10 pr-8 pointer-events-none select-none">
            <img
              src="/images/ciku-dashboard.png"
              alt="Maskot Ciku SLIKU"
              onError={(e) => {
                const t = e.currentTarget;
                if (!t.src.endsWith('/images/ciku.png')) t.src = '/images/ciku.png';
              }}
              className="w-40 h-36 object-contain drop-shadow-sm"
            />
          </div>
        </div>
      </section>

      {/* ==================== MAIN CONTENT ==================== */}
      <main className="px-5 sm:px-8 -mt-5 pb-12 z-20 flex-1">
        <div className="max-w-6xl mx-auto space-y-5 pt-2">

          {/* Loading */}
          {isLoading && (
            <div className="bg-white rounded-3xl p-8 border border-[#ECE8D9] shadow-[0_4px_20px_-2px_rgba(11,56,68,0.06)] text-center text-sm font-semibold text-[#5A7178]">
              Memuat Jalur Perbaikan...
            </div>
          )}

          {/* Error */}
          {!isLoading && error && (
            <div role="alert" className="bg-white rounded-3xl p-8 border border-[#B93829]/30 text-center max-w-xl mx-auto">
              <div className="w-12 h-12 rounded-full bg-[#FDE8E5] text-[#B93829] flex items-center justify-center mx-auto mb-3 text-lg font-extrabold">!</div>
              <h2 className="text-lg font-extrabold text-[#0B3844]">Gagal memuat data</h2>
              <p className="text-sm text-[#5A7178] mt-1.5 mb-5">{error}</p>
              <button type="button" onClick={retry} className="min-h-[44px] inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-[#0B3844] hover:bg-[#082A33] text-white text-sm font-bold transition cursor-pointer">
                Coba Lagi
              </button>
            </div>
          )}

          {/* Data tersedia */}
          {!isLoading && !error && data && (
            <>
              {/* ======== OVERALL PROGRESS CARD ======== */}
              <div className="bg-white rounded-3xl p-6 border border-[#ECE8D9] shadow-[0_4px_20px_-2px_rgba(11,56,68,0.06)] space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-[#E3F3E6] text-[#26786D] flex items-center justify-center shrink-0">
                      <svg className="w-8 h-8 stroke-[2.2]" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                        <circle cx="12" cy="12" r="10" />
                        <path d="M12 8a4 4 0 0 1 0 8" />
                        <line x1="12" y1="2" x2="12" y2="4" />
                        <line x1="12" y1="20" x2="12" y2="22" />
                        <line x1="4.93" y1="4.93" x2="6.34" y2="6.34" />
                        <line x1="17.66" y1="17.66" x2="19.07" y2="19.07" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs sm:text-sm font-bold text-[#0B3844]">Progress Keseluruhan</p>
                      <p className="text-2xl sm:text-3xl font-extrabold text-[#0B3844] tracking-tight mt-0.5">
                        {data.completedCount} / 3 Misi
                      </p>
                    </div>
                  </div>

                  {/* Badge overall */}
                  <span
                    className="inline-flex items-center gap-1.5 text-xs font-bold px-3.5 py-1.5 rounded-full shrink-0"
                    style={{ backgroundColor: overall.bg, color: overall.text }}
                  >
                    {data.overallStatus === 'COMPLETED' ? (
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14M22 4 12 14.01l-3-3" />
                      </svg>
                    ) : (
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                        <circle cx="12" cy="12" r="10" />
                        <polyline points="12 6 12 12 16 14" />
                      </svg>
                    )}
                    <span>{overall.label}</span>
                  </span>
                </div>

                {/* Progress bar keseluruhan */}
                <div className="w-full h-2.5 bg-[#E6EBE7] rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${data.overallProgressPct}%`,
                      background: 'linear-gradient(to right, #26786D, #3A9E8E)',
                    }}
                  />
                </div>
              </div>

              {/* ======== 3 MISI ======== */}
              <div className="space-y-3.5">
                <div>
                  <h2 className="text-lg font-extrabold text-[#0B3844]">
                    Rekomendasi Tindakan Utama
                  </h2>
                  <p className="text-xs sm:text-sm text-[#5A7178] font-medium">
                    Selesaikan ketiga misi ini untuk meningkatkan skor kredit usaha Anda.
                  </p>
                </div>

                {data.missions.map((mission, idx) => (
                  <MissionCard
                    key={mission.code}
                    mission={mission}
                    missionNumber={idx + 1}
                    onSetTarget={
                      mission.code === 'UPLOAD_RECEIPT'
                        ? () => setShowTargetModal(true)
                        : undefined
                    }
                  />
                ))}
              </div>

              {/* ======== BOTTOM CTA ======== */}
              <div className="flex flex-col sm:flex-row items-center justify-end gap-3 pt-2">
                <Link
                  href="/credit-scoring/faktor"
                  className="w-full sm:w-auto min-h-[44px] bg-white hover:bg-gray-50 border border-[#0B3844]/70 text-[#0B3844] text-sm font-bold px-6 py-3 rounded-full inline-flex items-center justify-center gap-2 transition"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                    <line x1="19" y1="12" x2="5" y2="12" />
                    <polyline points="12 19 5 12 12 5" />
                  </svg>
                  <span>Kembali ke Detail Skor</span>
                </Link>
              </div>
            </>
          )}

        </div>
      </main>

      {/* Dekoratif bawah */}
      <div className="h-8 w-full bg-gradient-to-t from-[#9AC798]/20 to-transparent pointer-events-none" />

      {/* Modal atur target nota */}
      {showTargetModal && (
        <SetTargetModal
          currentTarget={readReceiptTarget()}
          onSave={(val) => updateReceiptTarget(val)}
          onClose={() => setShowTargetModal(false)}
        />
      )}
    </div>
  );
}
