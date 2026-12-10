'use client';

import React, { useCallback, useRef, useState } from 'react';
import Link from 'next/link';
import { DashboardMenuKey } from '../../us-05a-dashboard/components/Sidebar';
import { useUserProfile } from '../../../../shared/hooks/useUserProfile';
import { usePassport } from '../hooks/usePassport';
import { PassportViewModel, TrendPoint } from '../types/passport';
import { BagikanPasporModal } from '../../us-21-ruang-lingkup-berbagi';

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function formatDateId(date: Date): string {
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

function formatRupiah(amount: number): string {
  const abs = Math.abs(Math.round(amount)).toLocaleString('id-ID');
  return amount < 0 ? `-Rp${abs}` : `Rp${abs}`;
}

function formatRupiahCompact(amount: number): string {
  const abs = Math.abs(amount);
  const sign = amount < 0 ? '-' : '';
  if (abs >= 1_000_000) {
    const jt = abs / 1_000_000;
    return `${sign}Rp${Number.isInteger(jt) ? jt : jt.toFixed(1).replace('.', ',')} jt`;
  }
  if (abs >= 1_000) {
    return `${sign}Rp${Math.round(abs / 1_000)} rb`;
  }
  return `${sign}Rp${Math.round(abs)}`;
}

function clamp(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v));
}

// ---------------------------------------------------------------------------
// Tren chart SVG (dinamis dari trendPoints)
// ---------------------------------------------------------------------------

function TrendChart({ points }: { points: TrendPoint[] }) {
  if (points.length === 0) {
    return (
      <div className="flex items-center justify-center h-28 text-xs text-[#5A7178] font-medium">
        Belum ada data tren
      </div>
    );
  }

  const W = 320;
  const H = 110;
  const PAD_LEFT = 32;
  const PAD_RIGHT = 8;
  const PAD_TOP = 10;
  const PAD_BOT = 20;
  const chartW = W - PAD_LEFT - PAD_RIGHT;
  const chartH = H - PAD_TOP - PAD_BOT;

  const surpluses = points.map(p => p.surplus);
  const minS = Math.min(0, ...surpluses);
  const maxS = Math.max(1, ...surpluses);
  const range = maxS - minS || 1;

  function xOf(i: number) {
    return PAD_LEFT + (i / Math.max(points.length - 1, 1)) * chartW;
  }
  function yOf(s: number) {
    return PAD_TOP + chartH - ((s - minS) / range) * chartH;
  }

  const polylinePoints = points.map((p, i) => `${xOf(i).toFixed(1)},${yOf(p.surplus).toFixed(1)}`).join(' ');
  const areaPath =
    `M ${xOf(0).toFixed(1)} ${yOf(points[0].surplus).toFixed(1)} ` +
    points.slice(1).map((p, i) => `L ${xOf(i + 1).toFixed(1)} ${yOf(p.surplus).toFixed(1)}`).join(' ') +
    ` L ${xOf(points.length - 1).toFixed(1)} ${(PAD_TOP + chartH).toFixed(1)} L ${xOf(0).toFixed(1)} ${(PAD_TOP + chartH).toFixed(1)} Z`;

  // Y-axis labels
  const ySteps = [maxS, (maxS + minS) / 2, minS];
  // X-axis: show first, middle, last labels
  const xLabels: { label: string; x: number }[] = [];
  if (points.length === 1) {
    xLabels.push({ label: points[0].shortLabel, x: xOf(0) });
  } else {
    xLabels.push({ label: points[0].shortLabel, x: xOf(0) });
    const mid = Math.floor((points.length - 1) / 2);
    if (mid > 0 && mid < points.length - 1) {
      xLabels.push({ label: points[mid].shortLabel, x: xOf(mid) });
    }
    xLabels.push({ label: points[points.length - 1].shortLabel, x: xOf(points.length - 1) });
  }

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-28 overflow-visible">
      <defs>
        <linearGradient id="pasporTrendGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1E824C" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#1E824C" stopOpacity="0.02" />
        </linearGradient>
      </defs>

      {/* Y-axis labels */}
      <g className="text-[9px] font-bold" fill="#10343E" fontSize="9">
        {ySteps.map((s, i) => (
          <text key={i} x={PAD_LEFT - 3} y={yOf(s) + 3} textAnchor="end" fontSize="9" fill="#5A7178">
            {formatRupiahCompact(s)}
          </text>
        ))}
      </g>

      {/* Grid lines */}
      <g stroke="#E9EFEA" strokeWidth="1">
        {ySteps.map((s, i) => (
          <line key={i} x1={PAD_LEFT} y1={yOf(s)} x2={W - PAD_RIGHT} y2={yOf(s)} />
        ))}
      </g>

      {/* Zero line */}
      {minS < 0 && (
        <line
          x1={PAD_LEFT} y1={yOf(0)} x2={W - PAD_RIGHT} y2={yOf(0)}
          stroke="#DCE2DC" strokeWidth="1.2"
        />
      )}

      {/* Area fill */}
      <path d={areaPath} fill="url(#pasporTrendGrad)" />

      {/* Trend line */}
      <polyline
        fill="none"
        stroke="#1E7E48"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={polylinePoints}
      />

      {/* Data nodes */}
      {points.map((p, i) => (
        <circle key={i} cx={xOf(i)} cy={yOf(p.surplus)} r="2.5" fill="#1E7E48" stroke="#FFFFFF" strokeWidth="1.2" />
      ))}

      {/* X-axis labels */}
      <g fontSize="8" textAnchor="middle" fill="#5A7178">
        {xLabels.map((item, i) => (
          <text key={i} x={item.x} y={H - 2}>{item.label}</text>
        ))}
      </g>
    </svg>
  );
}

// ---------------------------------------------------------------------------
// Kartu preview dokumen Paspor SLIKU (konten PDF)
// ---------------------------------------------------------------------------

function PassportDocumentCard({
  data,
  zoom,
  cardRef,
}: {
  data: PassportViewModel;
  zoom: number;
  cardRef?: React.RefObject<HTMLDivElement | null>;
}) {
  const issuedStr = formatDateId(data.generatedAt);
  const expiresStr = formatDateId(data.expiresAt);

  // Warna badge confidence
  const confColor =
    data.confidenceCode === 'V3' ? '#1E7A3E' :
      data.confidenceCode === 'V2' ? '#B45309' : '#5A7178';
  const confBg =
    data.confidenceCode === 'V3' ? '#C8EFC8' :
      data.confidenceCode === 'V2' ? '#FEF3C7' : '#E8EDF0';

  return (
    <div
      ref={cardRef}
      id="passportSheet"
      style={{ transform: `scale(${zoom / 100})`, transformOrigin: 'top center', transition: 'transform 0.2s' }}
      className="bg-white rounded-2xl border border-[#E5E8E3] shadow-[0_6px_24px_-4px_rgba(11,56,68,0.08)] p-6 sm:p-8 relative overflow-hidden"
    >
      {/* Corner accents */}
      <div className="absolute -top-8 -left-8 w-36 h-36 rounded-full bg-[#DCF0E4]/65 pointer-events-none" />
      <div className="absolute -bottom-10 -right-10 w-44 h-44 rounded-full bg-[#DCF0E4]/65 pointer-events-none" />

      {/* ===== Document Header ===== */}
      <div className="relative z-10 flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-[#DCE4DF]">
        {/* Left: Logo + Title */}
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl border-2 border-[#1B7A56] text-[#1B7A56] flex items-center justify-center shrink-0 bg-white">
            <span className="font-extrabold text-2xl tracking-tighter">S</span>
          </div>
          <div>
            <p className="text-[11px] font-extrabold tracking-widest text-[#0B3844] uppercase">SLIKU</p>
            <h2 className="text-2xl sm:text-[26px] font-extrabold text-[#0B3844] tracking-tight leading-none mt-0.5">
              PASPOR SLIKU
            </h2>
            <p className="text-xs sm:text-sm font-bold text-[#0B3844] mt-0.5">Resume Finansial Usaha</p>
          </div>
        </div>

        {/* Right: Nomor paspor + QR */}
        <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2">
          <p className="text-[11px] font-bold text-[#0B3844]">
            Nomor Paspor: <span className="font-extrabold">{data.passportSerial}</span>
          </p>
          {/* QR Code SVG (representasi visual) */}
          <div className="w-14 h-14 p-1.5 bg-white border border-gray-200 rounded-lg flex items-center justify-center">
            <svg viewBox="0 0 36 36" className="w-full h-full fill-[#0B3844]">
              <path d="M2 2h10v10H2V2zm2 2v6h6V4H4zm2 2h2v2H6V6zm18-4h10v10H24V2zm2 2v6h6V4h-6zm2 2h2v2h-2V6zM2 24h10v10H2V24zm2 2v6h6v-6H4zm2 2h2v2H6v-2zm10-24h2v4h-2V4zm4 2h2v6h-2V6zm-4 6h4v2h-4v-2zm-2 4h6v2h-6v-2zm8 0h4v4h-4v-4zm6 2h4v2h-4v-2zM4 16h6v2H4v-2zm8 2h4v4h-4v-4zm-6 2h4v2H6v-2zm14 2h6v2h-6v-2zm8 2h6v4h-6v-4zm-12 4h4v6h-4v-6zm6 2h4v4h-4v-4zm6 2h6v2h-6v-2z" />
            </svg>
          </div>
        </div>
      </div>

      {/* ===== Business Info Row ===== */}
      <div className="relative z-10 flex items-center gap-3.5 py-4">
        <div className="w-11 h-11 rounded-full bg-[#DCF0E4] text-[#177A57] flex items-center justify-center shrink-0">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
            <polyline points="9 22 9 12 15 12 15 22" />
          </svg>
        </div>
        <div>
          <h3 className="text-base sm:text-lg font-extrabold text-[#0B3844] leading-tight">{data.storeName}</h3>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] sm:text-xs font-medium text-[#5A7178] mt-1">
            <span className="inline-flex items-center gap-1.5">
              <svg className="w-3.5 h-3.5 text-[#177A57]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
              <span>Diterbitkan: <strong className="text-[#0B3844]">{issuedStr}</strong></span>
            </span>
            <span className="text-gray-300">|</span>
            <span className="inline-flex items-center gap-1.5">
              <svg className="w-3.5 h-3.5 text-[#177A57]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
              <span>Berlaku hingga: <strong className="text-[#0B3844]">{expiresStr}</strong></span>
            </span>
          </div>
        </div>
      </div>

      {/* ===== 4-Column Summary Strip ===== */}
      <div className="relative z-10 rounded-2xl bg-[#E4F3EA] px-4 py-4 grid grid-cols-2 sm:grid-cols-4 gap-4 items-center text-center">
        {/* Skor Kesehatan */}
        <div className="sm:border-r sm:border-[#C9E2D3] sm:pr-3">
          <p className="text-[11px] font-bold text-[#0B3844] mb-1">Skor Kesehatan</p>
          <p className="text-2xl font-extrabold text-[#0B3844] tracking-tight">
            {data.healthScore.toLocaleString('id-ID')}{' '}
            <span className="text-xs font-semibold text-[#5A7178]">/ 1.000</span>
          </p>
        </div>
        {/* Kategori */}
        <div className="sm:border-r sm:border-[#C9E2D3] sm:pr-3">
          <p className="text-[11px] font-bold text-[#0B3844] mb-1.5">Kategori</p>
          <span className="inline-block bg-[#C8EFC8] text-[#156A3C] text-xs sm:text-sm font-extrabold px-4 py-1 rounded-full">
            {data.gradeLabel}
          </span>
        </div>
        {/* Data Confidence */}
        <div className="sm:border-r sm:border-[#C9E2D3] sm:pr-3">
          <p className="text-[11px] font-bold text-[#0B3844] mb-1.5">Data Confidence</p>
          <span
            className="inline-block text-xs sm:text-sm font-extrabold px-3 py-1 rounded-full"
            style={{ backgroundColor: confBg, color: confColor }}
          >
            {data.confidenceCode} — {data.confidenceBadge}
          </span>
        </div>
        {/* Grade */}
        <div>
          <p className="text-[11px] font-bold text-[#0B3844] mb-0.5">Grade</p>
          <p className="text-2xl font-extrabold text-[#0B3844]">{data.gradeCode}</p>
        </div>
      </div>

      {/* ===== Bottom 2-col: 5 Faktor + Tren ===== */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-6 pt-5 items-start">
        {/* 5 Faktor */}
        <div className="md:col-span-6 space-y-3">
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 text-[#177A57]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
              <line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" />
            </svg>
            <h4 className="text-xs sm:text-sm font-extrabold text-[#0B3844]">5 Faktor Penilaian</h4>
          </div>
          <div className="space-y-2.5 text-[11px] sm:text-xs">
            {data.factors.map((f) => {
              const pct = clamp(f.score, 0, 100);
              const barColor =
                pct >= 75 ? 'from-[#1E824C] to-[#4EC36B]' :
                  pct >= 50 ? 'from-[#B45309] to-[#F59E0B]' :
                    'from-[#B91C1C] to-[#F87171]';
              return (
                <div key={f.name} className="flex items-center justify-between gap-2.5">
                  <span className="font-medium text-[#0B3844] w-36 shrink-0 leading-tight">{f.name}</span>
                  <div className="flex-1 h-2 bg-[#E6ECE8] rounded-full overflow-hidden">
                    <div
                      className={`h-full bg-gradient-to-r ${barColor} rounded-full`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="font-bold text-[#0B3844] w-14 text-right shrink-0">{pct} / 100</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Tren 30 Hari */}
        <div className="md:col-span-6 space-y-2">
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 text-[#177A57]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
              <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" /><polyline points="17 6 23 6 23 12" />
            </svg>
            <h4 className="text-xs sm:text-sm font-extrabold text-[#0B3844]">Tren Surplus 30 Hari</h4>
          </div>
          <TrendChart points={data.trendPoints} />
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-[10px] sm:text-[11px] font-medium text-[#5A7178]">
            <span>Pemasukan: <strong className="text-[#0B3844]">{formatRupiah(data.totalIncome30d)}</strong></span>
            <span>Pengeluaran: <strong className="text-[#0B3844]">{formatRupiah(data.totalExpense30d)}</strong></span>
            <span>Rata-rata Surplus: <strong className={data.avgDailySurplus >= 0 ? 'text-[#1E7A3E]' : 'text-[#B91C1C]'}>
              {formatRupiah(data.avgDailySurplus)}/hari
            </strong></span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Props
// ---------------------------------------------------------------------------

interface PassportViewProps {
  onNavigateMenu: (menu: DashboardMenuKey) => void;
  onOpenMobileSidebar: () => void;
  onRequestLogout: () => void;
}

// ---------------------------------------------------------------------------
// Main View
// ---------------------------------------------------------------------------

export function PassportView({
  onNavigateMenu,
  onOpenMobileSidebar,
  onRequestLogout,
}: PassportViewProps) {
  const profile = useUserProfile();
  const { data, isLoading, error, retry } = usePassport();

  const [zoom, setZoom] = useState(100);
  const [showNotifPopover, setShowNotifPopover] = useState(false);
  const [showAccountMenu, setShowAccountMenu] = useState(false);
  const [shareToast, setShareToast] = useState(false);
  const [downloadToast, setDownloadToast] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);

  const cardRef = useRef<HTMLDivElement | null>(null);

  const adjustZoom = (delta: number) => setZoom(prev => clamp(prev + delta, 70, 130));
  const resetZoom = () => setZoom(100);

  // Unduh PDF — gunakan window.print() dengan style @media print yang menyembunyikan UI
  const handleDownload = useCallback(() => {
    if (!data?.isEligible) return;
    setDownloadToast(true);
    setTimeout(() => {
      setDownloadToast(false);
      window.print();
    }, 250);
  }, [data]);

  // Bagikan Paspor — buka modal US-21
  const handleShare = useCallback(() => {
    if (!data?.isEligible) return;
    setIsShareModalOpen(true);
  }, [data]);

  const COMPACT_NAV: { key: DashboardMenuKey; label: string }[] = [
    { key: 'beranda', label: 'Beranda' },
    { key: 'daily-closing', label: 'Daily Closing' },
    { key: 'profil-usaha', label: 'Profil Usaha' },
    { key: 'riwayat', label: 'Riwayat' },
    { key: 'credit-scoring', label: 'Credit Scoring' },
  ];

  const pdfFilename = data?.pdfFilename ?? 'Paspor_SLIKU.pdf';

  return (
    <div className="flex-1 flex flex-col min-w-0 bg-[#FAF8EF] text-[#10343E] relative overflow-x-hidden">

      {/* Print style: sembunyikan elemen non-paspor pakai visibility agar descendant tetap tampil */}
      <style>{`
        @media print {
          body * {
            visibility: hidden !important;
          }
          #passport-print-area,
          #passport-print-area * {
            visibility: visible !important;
          }
          #passport-print-area {
            display: block !important;
            position: absolute !important;
            top: 0 !important;
            left: 0 !important;
            width: 100% !important;
            padding: 0 !important;
            margin: 0 !important;
            background: #ffffff !important;
            z-index: 99999 !important;
          }
          #passportSheet {
            box-shadow: none !important;
            border: 1px solid #DCE4DF !important;
            transform: scale(1) !important;
            border-radius: 16px !important;
            width: 100% !important;
            max-width: 100% !important;
          }
        }
        @media screen {
          #passport-print-area {
            display: block;
          }
        }
      `}</style>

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
              <line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>

          {/* Back pill → /credit-scoring */}
          <Link
            href="/credit-scoring"
            className="min-h-[44px] inline-flex items-center gap-2 bg-white hover:bg-gray-50 border border-[#E5E1D2] text-[#0B3844] text-xs font-bold px-4 py-2 rounded-full shadow-sm transition"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
              <line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" />
            </svg>
            <span>Kembali ke Credit Scoring</span>
          </Link>
        </div>

        {/* Header controls kanan */}
        <div className="flex items-center gap-4 sm:gap-5">
          {/* Bell */}
          <div className="relative">
            <button
              type="button"
              onClick={() => { setShowNotifPopover(p => !p); setShowAccountMenu(false); }}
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
                  <p className="font-semibold text-[#0B3844]">Paspor SLIKU</p>
                  <p className="mt-0.5">
                    {data?.isEligible
                      ? `Paspor ${data.storeName} (${data.passportSerial}) siap diunduh.`
                      : 'Belum memenuhi syarat hari Closing.'}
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
              onClick={() => { setShowAccountMenu(p => !p); setShowNotifPopover(false); }}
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
                        <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
                      </svg>
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="font-bold text-xs text-[#0B3844] truncate">{profile.storeName}</p>
                    <p className="text-[11px] text-[#5A7178]">UMKM</p>
                  </div>
                </div>
                <div className="py-1 space-y-0.5">
                  {COMPACT_NAV.map(item => (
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
      <section className="relative bg-[#F6F4E1] px-5 sm:px-8 pt-4 pb-10 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(circle at 85% 90%, rgba(134, 180, 132, 0.35) 0%, transparent 55%)' }}
        />
        <div className="max-w-6xl mx-auto relative flex flex-col md:flex-row items-start md:items-end justify-between">
          <div className="z-10 max-w-2xl">
            <h1 className="text-3xl md:text-[36px] font-extrabold text-[#0B3844] tracking-tight leading-tight">
              Paspor SLIKU
            </h1>
            <p className="text-[#5A7178] text-sm md:text-base mt-1 font-medium">
              Resume finansial usaha Anda berdasarkan data terbaru.
            </p>

            {/* Success banner */}
            {data?.isEligible && !isLoading && !error && (
              <div className="mt-4 rounded-2xl bg-[#E7F4E6] border border-[#C6E2C3] px-4 py-3 flex items-center gap-3.5 max-w-xl">
                <div className="w-8 h-8 rounded-full bg-[#1E824C] text-white flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs sm:text-sm font-extrabold text-[#0B3844] leading-snug">
                    Paspor SLIKU berhasil dibuat
                  </p>
                  <p className="text-xs text-[#5A7178] mt-0.5">
                    Data usaha memenuhi syarat hari Closing aktif.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Maskot Ciku US-20 */}
          <div className="hidden md:flex items-end justify-end relative z-10 -mb-10 pr-8 pointer-events-none select-none">
            <img
              src="/images/ciku-us-20.jpeg"
              alt="Maskot Ciku SLIKU"
              onError={e => {
                const t = e.currentTarget;
                if (!t.src.endsWith('/images/ciku.png')) t.src = '/images/ciku.png';
              }}
              className="w-40 h-36 object-contain drop-shadow-sm rounded-2xl"
            />
          </div>
        </div>
      </section>

      {/* ==================== MAIN CONTENT ==================== */}
      <main className="px-5 sm:px-8 -mt-5 pb-12 z-20 flex-1">
        <div className="max-w-6xl mx-auto pt-2">

          {/* Loading */}
          {isLoading && (
            <div className="bg-white rounded-3xl p-8 border border-[#ECE8D9] shadow-sm text-center text-sm font-semibold text-[#5A7178]">
              Memuat Paspor SLIKU...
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
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">

              {/* ===== LEFT (8 cols): PDF Document Preview ===== */}
              <div className="lg:col-span-8 bg-[#F4F6F4] rounded-3xl border border-[#DFDFD5] shadow-sm overflow-hidden flex flex-col">

                {/* PDF Viewer Toolbar */}
                <div className="bg-[#F9FAF8] border-b border-[#E3E5DF] px-5 py-3 flex flex-wrap items-center justify-between gap-3">
                  {/* Filename */}
                  <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-[#0B3844]">
                    <svg className="w-4 h-4 text-[#0B3844]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" />
                    </svg>
                    <span className="truncate max-w-[180px] sm:max-w-xs">{pdfFilename}</span>
                  </div>

                  {/* Page & Zoom */}
                  <div className="flex items-center gap-3 text-xs font-bold text-[#0B3844]">
                    <span className="px-2.5 py-1 rounded-md border border-gray-200 bg-white">1 / 1</span>
                    <div className="h-4 w-px bg-gray-200" />
                    <button type="button" onClick={() => adjustZoom(-10)} title="Perkecil" className="p-1 hover:bg-gray-200/70 rounded transition cursor-pointer">
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12" /></svg>
                    </button>
                    <button type="button" onClick={() => adjustZoom(10)} title="Perbesar" className="p-1 hover:bg-gray-200/70 rounded transition cursor-pointer">
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12" /><line x1="12" y1="5" x2="12" y2="19" /></svg>
                    </button>
                    <button type="button" onClick={resetZoom} className="inline-flex items-center gap-1.5 bg-[#EBEEF0] hover:bg-gray-200 px-2.5 py-1 rounded-md text-xs font-bold transition cursor-pointer">
                      <span>{zoom}%</span>
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9" /></svg>
                    </button>
                  </div>

                  {/* Fullscreen + Quick download */}
                  <div className="flex items-center gap-2 text-[#0B3844]">
                    <button
                      type="button"
                      title="Unduh PDF"
                      onClick={handleDownload}
                      disabled={!data.isEligible}
                      className="p-1.5 hover:bg-gray-200/70 rounded-lg transition cursor-pointer disabled:opacity-40"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
                      </svg>
                    </button>
                  </div>
                </div>

                {/* Document canvas */}
                <div className="p-3 sm:p-4 overflow-auto" id="passport-print-area">
                  {data.isEligible ? (
                    <PassportDocumentCard data={data} zoom={zoom} cardRef={cardRef} />
                  ) : (
                    /* Syarat belum terpenuhi — pesan dalam area preview */
                    <div className="bg-white rounded-2xl border border-[#E5E8E3] p-8 text-center space-y-4">
                      <div className="w-16 h-16 rounded-full bg-[#FFF1CC] text-[#9A6700] flex items-center justify-center mx-auto">
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                          <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                        </svg>
                      </div>
                      <h3 className="text-lg font-extrabold text-[#0B3844]">Syarat Belum Terpenuhi</h3>
                      <p className="text-sm text-[#5A7178] max-w-sm mx-auto leading-relaxed">
                        Minimal {data.minDaysRequired} hari Daily Closing aktif diperlukan untuk membuat Paspor SLIKU.
                        Saat ini Anda sudah mencatat <strong className="text-[#0B3844]">{data.closedDaysCount}</strong> hari.
                      </p>
                      <p className="text-sm font-bold text-[#0B3844]">
                        Lengkapi <span className="text-[#B93829]">{Math.max(0, data.minDaysRequired - data.closedDaysCount)} hari</span> lagi.
                      </p>
                      <Link
                        href="/daily-closing"
                        className="inline-flex items-center gap-2 bg-[#0B3844] hover:bg-[#082A33] text-white text-sm font-bold px-6 py-3 rounded-full transition"
                      >
                        Mulai Daily Closing
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                          <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
                        </svg>
                      </Link>
                    </div>
                  )}
                </div>
              </div>

              {/* ===== RIGHT (4 cols): Simpan Dokumen Panel ===== */}
              <div className="lg:col-span-4 bg-white rounded-3xl p-6 shadow-sm border border-[#ECE8D9] space-y-5">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-[#DCF0E4] text-[#177A57] flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                    </svg>
                  </div>
                  <h2 className="text-lg font-extrabold text-[#0B3844]">Simpan Dokumen</h2>
                </div>

                <p className="text-xs sm:text-sm text-[#5A7178] leading-relaxed">
                  Simpan dokumen atau bagikan kepada mitra keuangan.
                </p>

                {data.isEligible && (
                  <div className="rounded-xl bg-[#F6F4E1] border border-[#EAE6D7] p-3 space-y-1 text-[11px] font-medium text-[#5A7178]">
                    <p><span className="font-bold text-[#0B3844]">Nomor:</span> {data.passportSerial}</p>
                    <p><span className="font-bold text-[#0B3844]">Berlaku:</span> {formatDateId(data.expiresAt)}</p>
                    <p><span className="font-bold text-[#0B3844]">Skor:</span> {data.healthScore.toLocaleString('id-ID')} / 1.000 (Grade {data.gradeCode})</p>
                  </div>
                )}

                <div className="space-y-3 pt-1">
                  {/* Unduh PDF */}
                  <button
                    type="button"
                    onClick={handleDownload}
                    disabled={!data.isEligible}
                    className="w-full bg-[#177A57] hover:bg-[#115E43] disabled:bg-[#A3B9B2] text-white text-sm font-bold py-3.5 px-6 rounded-full inline-flex items-center justify-center gap-2.5 transition shadow-sm cursor-pointer disabled:cursor-not-allowed"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
                    </svg>
                    <span>Unduh PDF</span>
                  </button>

                  {/* Bagikan Paspor */}
                  <button
                    type="button"
                    onClick={handleShare}
                    disabled={!data.isEligible}
                    className="w-full bg-white hover:bg-gray-50 disabled:opacity-50 border border-[#0B3844]/70 text-[#0B3844] text-sm font-bold py-3.5 px-6 rounded-full inline-flex items-center justify-center gap-2.5 transition cursor-pointer disabled:cursor-not-allowed"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                      <circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" />
                      <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" /><line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
                    </svg>
                    <span>Bagikan Paspor</span>
                  </button>
                </div>

                {/* Keterangan jika belum memenuhi syarat */}
                {!data.isEligible && (
                  <div className="rounded-xl bg-[#FFF1CC] border border-[#F5D57A] p-3 text-xs text-[#9A6700] font-medium leading-relaxed">
                    Lengkapi minimal {data.minDaysRequired} hari Daily Closing untuk membuka fitur ini.
                    Saat ini: <strong>{data.closedDaysCount}</strong> hari.
                  </div>
                )}
              </div>

            </div>
          )}

        </div>
      </main>

      {/* Dekoratif bawah */}
      <div className="h-8 w-full bg-gradient-to-t from-[#9AC798]/20 to-transparent pointer-events-none" />

      {/* Toast: Download */}
      {downloadToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#0B3844] text-white text-xs sm:text-sm font-semibold px-5 py-3 rounded-2xl shadow-lg flex items-center gap-2.5 animate-in slide-in-from-bottom-2">
          <svg className="w-4 h-4 text-[#6EE7B7]" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
            <polyline points="20 6 9 17 4 12" />
          </svg>
          <span>Menyiapkan {pdfFilename}...</span>
        </div>
      )}

      {/* Toast: Share */}
      {shareToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#0B3844] text-white text-xs sm:text-sm font-semibold px-5 py-3 rounded-2xl shadow-lg flex items-center gap-2.5 animate-in slide-in-from-bottom-2">
          <svg className="w-4 h-4 text-[#6EE7B7]" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
            <polyline points="20 6 9 17 4 12" />
          </svg>
          <span>Nomor Paspor &amp; Skor disalin ke clipboard!</span>
        </div>
      )}

      {/* Modal US-21: Bagikan Paspor */}
      <BagikanPasporModal
        isOpen={isShareModalOpen}
        passportId={data?.passportSerial ?? ''}
        passportSerial={data?.passportSerial ?? ''}
        storeName={data?.storeName ?? ''}
        onClose={() => setIsShareModalOpen(false)}
      />
    </div>
  );
}