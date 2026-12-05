'use client';

import React, { useMemo, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { DashboardMenuKey } from '../../us-05a-dashboard/components/Sidebar';
import { useUserProfile } from '../../../../shared/hooks/useUserProfile';
import {
  dispatchDailyClosingsUpdatedEvent,
  formatToJakartaYmd,
  getActiveMerchantId,
  getLocalTodayYmd,
  syncDailyClosingToSupabase,
} from '../../../../shared/utils/dailyClosingStorage';

interface ReconciliationConfirmationProps {
  onNavigateMenu: (menu: DashboardMenuKey, featureTitle?: string) => void;
  onOpenMobileSidebar: () => void;
}

interface DailyClosingRecord {
  id: string;
  closing_id?: string;
  user_id?: string;
  merchant_id?: string;
  tanggal_pencatatan?: string;
  closing_date?: string;
  kas_awal: number;
  pemasukan: number;
  pengeluaran: number;
  kas_akhir_aktual: number;
  selisih?: number;
  catatan?: string | null;
  confidence_level?: 'V1' | 'V2' | 'V3' | 'V4';
  closing_status?: 'DRAFT' | 'CLOSED';
  is_immutable?: boolean;
  theoretical_balance?: number;
  variance_amount?: number;
  is_matched?: boolean;
  locked_at?: string;
  created_at?: string;
}

interface EvidenceReceiptRecord {
  receipt_id: string;
  closing_id: string | null;
  merchant_id?: string;
  file_url: string;
  file_name?: string;
  file_type?: 'JPG' | 'PNG';
  file_size_kb?: number;
  is_user_confirmed: boolean;
  uploaded_at: string;
}

interface OcrExtractionLogRecord {
  ocr_id: string;
  receipt_id: string;
  raw_extracted_amount: number;
  raw_extracted_date: string;
  confirmed_amount: number;
  confirmed_date: string;
  simulation_confidence_score?: number;
  processed_at: string;
}

interface ReconciliationAuditRecord {
  audit_id: string;
  closing_id: string;
  merchant_id: string;
  reconciliation_status: 'MATCH' | 'DISCREPANCY';
  discrepancy_note: string | null;
  is_immutable: boolean;
  confirmed_at: string;
}

const subscribeNoop = () => () => { };

function readStorageItem(key: string): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem(key);
}

function parseJsonArray<T>(raw: string | null): T[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

function findLatestClosingIndex(closings: DailyClosingRecord[]): number {
  if (closings.length === 0) return -1;
  let latestIdx = 0;
  let latestTs = closings[0].created_at ? Date.parse(closings[0].created_at) : 0;

  for (let i = 1; i < closings.length; i += 1) {
    const ts = closings[i].created_at
      ? Date.parse(closings[i].created_at as string)
      : 0;
    if (!Number.isNaN(ts) && ts > latestTs) {
      latestTs = ts;
      latestIdx = i;
    }
  }
  return latestIdx;
}

function resolveJakartaClosingDate(item: DailyClosingRecord): string {
  const raw = item.closing_date || item.tanggal_pencatatan;
  if (item.created_at) {
    const created = new Date(item.created_at);
    if (!Number.isNaN(created.getTime())) {
      const jakartaYmd = formatToJakartaYmd(created);
      const utcYmd = created.toISOString().slice(0, 10);
      if (!raw || (raw === utcYmd && jakartaYmd !== utcYmd)) {
        return jakartaYmd;
      }
    }
  }
  return raw ? raw.slice(0, 10) : getLocalTodayYmd();
}

function formatRupiah(amount: number): string {
  const absFormatted = Math.abs(amount).toLocaleString('id-ID');
  return amount < 0 ? `-Rp ${absFormatted}` : `Rp ${absFormatted}`;
}

function formatFileSizeKb(kb?: number): string {
  if (!kb || kb <= 0) return '-';
  if (kb < 1024) return `${kb} KB`;
  return `${(kb / 1024).toFixed(1).replace('.', ',')} MB`;
}

function formatDateTimeId(iso?: string): string {
  if (!iso) return '-';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '-';
  return date.toLocaleString('id-ID', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function formatYmdLabelId(ymd: string): string {
  const parts = ymd.split('-').map(Number);
  if (parts.length !== 3 || parts.some((n) => Number.isNaN(n))) return ymd;
  const localDate = new Date(parts[0], parts[1] - 1, parts[2]);
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(localDate);
}

export function ReconciliationConfirmation({
  onNavigateMenu,
  onOpenMobileSidebar,
}: ReconciliationConfirmationProps) {
  const router = useRouter();
  const profile = useUserProfile();
  const storeName = profile.storeName || 'Warung Maju';

  const isClient = useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false
  );
  const rawClosings = useSyncExternalStore(
    subscribeNoop,
    () => readStorageItem('sliku_daily_closings'),
    () => null
  );
  const rawReceipts = useSyncExternalStore(
    subscribeNoop,
    () => readStorageItem('sliku_evidence_receipts'),
    () => null
  );
  const rawOcrLogs = useSyncExternalStore(
    subscribeNoop,
    () => readStorageItem('sliku_ocr_logs'),
    () => null
  );

  const closings = useMemo(
    () => parseJsonArray<DailyClosingRecord>(rawClosings),
    [rawClosings]
  );
  const latestIdx = useMemo(() => findLatestClosingIndex(closings), [closings]);
  const latestClosing = latestIdx >= 0 ? closings[latestIdx] : null;

  const receipts = useMemo(
    () => parseJsonArray<EvidenceReceiptRecord>(rawReceipts),
    [rawReceipts]
  );
  const ocrLogs = useMemo(
    () => parseJsonArray<OcrExtractionLogRecord>(rawOcrLogs),
    [rawOcrLogs]
  );

  const matchedReceipt = useMemo(() => {
    if (!latestClosing) return null;
    const byClosingId = receipts.find(
      (r) => r.closing_id === latestClosing.id && r.is_user_confirmed
    );
    if (byClosingId) return byClosingId;
    if (latestClosing.confidence_level === 'V2') {
      return receipts.find((r) => r.is_user_confirmed) || null;
    }
    return null;
  }, [latestClosing, receipts]);

  const matchedOcrLog = useMemo(() => {
    if (!matchedReceipt) return null;
    return (
      ocrLogs.find((log) => log.receipt_id === matchedReceipt.receipt_id) ||
      null
    );
  }, [matchedReceipt, ocrLogs]);

  const [showNotifPopover, setShowNotifPopover] = useState(false);
  const [catatanSelisihDraft, setCatatanSelisihDraft] = useState<string | null>(
    null
  );
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isConfirmDialogOpen, setIsConfirmDialogOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState('');
  const [lockedResult, setLockedResult] = useState<{
    lockedAt: string;
    status: 'MATCH' | 'DISCREPANCY';
    confidenceLevel: 'V1' | 'V2' | 'V3' | 'V4';
  } | null>(null);

  const effectiveNote =
    catatanSelisihDraft !== null
      ? catatanSelisihDraft
      : latestClosing?.catatan || '';

  const kasAwal = latestClosing ? Number(latestClosing.kas_awal || 0) : 0;
  const pemasukan = latestClosing ? Number(latestClosing.pemasukan || 0) : 0;
  const pengeluaran = latestClosing
    ? Number(latestClosing.pengeluaran || 0)
    : 0;
  const kasAkhirAktual = latestClosing
    ? Number(latestClosing.kas_akhir_aktual || 0)
    : 0;

  const saldoTeoritis = kasAwal + pemasukan - pengeluaran;
  const selisihKas = kasAkhirAktual - saldoTeoritis;
  const isMatched = selisihKas === 0;
  const hasProof =
    Boolean(matchedReceipt) || latestClosing?.confidence_level === 'V2';
  const confidenceLevel: 'V1' | 'V2' | 'V3' | 'V4' = hasProof
    ? 'V2'
    : latestClosing?.confidence_level || 'V1';

  const isAlreadyClosed =
    Boolean(lockedResult) ||
    latestClosing?.closing_status === 'CLOSED' ||
    latestClosing?.is_immutable === true;

  const displayClosingDate = latestClosing
    ? resolveJakartaClosingDate(latestClosing)
    : '';

  const handleOpenConfirmDialog = () => {
    if (!latestClosing || isAlreadyClosed || isSaving) return;
    setSaveError('');
    setIsConfirmDialogOpen(true);
  };

  const handleFinalLockAndSave = async () => {
    if (!latestClosing || isSaving || isAlreadyClosed) return;
    setIsSaving(true);
    setSaveError('');

    try {
      const nowIso = new Date().toISOString();
      const resolvedDate = resolveJakartaClosingDate(latestClosing);
      const reconciliationStatus: 'MATCH' | 'DISCREPANCY' = isMatched
        ? 'MATCH'
        : 'DISCREPANCY';
      const finalNote = isMatched
        ? null
        : effectiveNote.trim()
          ? effectiveNote.trim()
          : null;

      // 1. Kirim dan kunci di tabel daily_closing + merchant Supabase terlebih dahulu
      const syncResult = await syncDailyClosingToSupabase({
        closing_id: latestClosing.closing_id || latestClosing.id,
        store_name: storeName,
        closing_date: resolvedDate,
        opening_cash_balance: kasAwal,
        total_cash_income: pemasukan,
        total_cash_expense: pengeluaran,
        theoretical_balance: saldoTeoritis,
        actual_closing_balance: kasAkhirAktual,
        variance_amount: selisihKas,
        is_matched: isMatched,
        confidence_data_achieved: confidenceLevel,
        locked_at: nowIso,
        created_at: latestClosing.created_at || nowIso,
      });

      if (!syncResult.ok) {
        setIsSaving(false);
        setIsConfirmDialogOpen(false);
        setSaveError(
          syncResult.error ||
          'Daily Closing belum berhasil disimpan ke Supabase. Data belum dikunci.'
        );
        return;
      }

      const activeMerchantId = getActiveMerchantId();
      const finalClosingId = syncResult.closingId || latestClosing.id;

      // 2. Simpan catatan audit & metadata lokal
      const auditRecord: ReconciliationAuditRecord = {
        audit_id: `aud-${Date.now()}`,
        closing_id: finalClosingId,
        merchant_id: activeMerchantId,
        reconciliation_status: reconciliationStatus,
        discrepancy_note: finalNote,
        is_immutable: true,
        confirmed_at: nowIso,
      };

      const existingAudits = parseJsonArray<ReconciliationAuditRecord>(
        localStorage.getItem('sliku_reconciliation_audits')
      );
      localStorage.setItem(
        'sliku_reconciliation_audits',
        JSON.stringify([auditRecord, ...existingAudits])
      );

      const currentClosings = parseJsonArray<DailyClosingRecord>(
        localStorage.getItem('sliku_daily_closings')
      );
      const targetIdx = findLatestClosingIndex(currentClosings);
      if (targetIdx >= 0) {
        const receiptPayload = matchedReceipt
          ? {
            receipt_id: matchedReceipt.receipt_id,
            file_url: matchedReceipt.file_url,
            file_name: matchedReceipt.file_name,
            file_type: matchedReceipt.file_type,
            file_size_kb: matchedReceipt.file_size_kb,
            uploaded_at: matchedReceipt.uploaded_at,
          }
          : null;

        const updatedClosings = currentClosings.map((item, idx) => {
          if (idx !== targetIdx) return item;
          return {
            ...item,
            id: finalClosingId,
            closing_id: finalClosingId,
            merchant_id: activeMerchantId,
            tanggal_pencatatan: resolvedDate,
            closing_date: resolvedDate,
            opening_cash_balance: item.kas_awal,
            opening_balance: item.kas_awal,
            total_cash_income: item.pemasukan,
            total_income: item.pemasukan,
            total_cash_expense: item.pengeluaran,
            total_expense: item.pengeluaran,
            actual_closing_balance: item.kas_akhir_aktual,
            theoretical_balance: saldoTeoritis,
            variance_amount: selisihKas,
            selisih: selisihKas,
            reconciliation_status: reconciliationStatus,
            is_matched: isMatched,
            discrepancy_note: finalNote,
            catatan: finalNote,
            confidence_data_achieved: confidenceLevel,
            confidence_level: confidenceLevel,
            closing_status: 'CLOSED' as const,
            receipt_file: receiptPayload,
            is_immutable: true,
            locked_at: nowIso,
          };
        });
        localStorage.setItem(
          'sliku_daily_closings',
          JSON.stringify(updatedClosings)
        );
        dispatchDailyClosingsUpdatedEvent();
      }

      // 3. Sinkronisasi saldo kas berjalan ke profil usaha lokal
      const savedProfileRaw = localStorage.getItem('sliku_business_profile');
      let nextProfile: Record<string, unknown> = {
        business_name: storeName,
        nama_usaha: storeName,
      };
      if (savedProfileRaw) {
        try {
          const parsed: unknown = JSON.parse(savedProfileRaw);
          if (typeof parsed === 'object' && parsed !== null) {
            nextProfile = { ...(parsed as Record<string, unknown>) };
          }
        } catch {
          // Gunakan default jika JSON lama rusak
        }
      }
      nextProfile.current_cash_balance = kasAkhirAktual;
      nextProfile.last_closing_date = resolvedDate;
      nextProfile.last_closing_at = nowIso;
      nextProfile.updated_at = nowIso;
      localStorage.setItem(
        'sliku_business_profile',
        JSON.stringify(nextProfile)
      );

      setIsSaving(false);
      setIsConfirmDialogOpen(false);
      setLockedResult({
        lockedAt: nowIso,
        status: reconciliationStatus,
        confidenceLevel,
      });

      setTimeout(() => {
        router.push('/dashboard');
      }, 1500);
    } catch {
      setIsSaving(false);
      setIsConfirmDialogOpen(false);
      setSaveError(
        'Daily Closing belum berhasil disimpan. Silakan coba kembali. Data belum dikunci.'
      );
    }
  };

  const hasValidPreviewImage =
    Boolean(matchedReceipt?.file_url) &&
    (matchedReceipt!.file_url.startsWith('data:image/') ||
      matchedReceipt!.file_url.startsWith('http') ||
      matchedReceipt!.file_url.startsWith('blob:'));

  return (
    <div className="flex-1 flex flex-col min-w-0 bg-[#FAF8EF] text-[#10343E] relative overflow-x-hidden">
      {/* ==================== TOP HEADER ==================== */}
      <header className="h-20 bg-[#FAF8EF] border-b border-[#EAE6D7] px-5 sm:px-8 flex items-center justify-between shrink-0 sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobileSidebar}
            aria-label="Buka menu navigasi"
            className="lg:hidden p-2 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl border border-[#DCD7C6] text-[#0B3844] hover:bg-black/5 cursor-pointer"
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
            Konfirmasi Rekonsiliasi Kas
          </h1>
        </div>

        <div className="flex items-center gap-5">
          {/* Notification Bell */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowNotifPopover((prev) => !prev)}
              aria-label="Notifikasi"
              className="relative p-2 min-w-[44px] min-h-[44px] flex items-center justify-center text-[#0B3844] hover:bg-black/5 rounded-full transition cursor-pointer"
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
                    Tahap Finalisasi Daily Closing
                  </p>
                  <p className="mt-0.5">
                    Periksa saldo teoritis, selisih kas, dan bukti nota sebelum mengunci data harian.
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="h-6 w-px bg-[#DCD7C6]" />

          {/* Store Selector */}
          <button
            type="button"
            onClick={() =>
              onNavigateMenu('profil-usaha', 'US-05B: Profil Usaha')
            }
            className="flex items-center gap-2 text-sm font-semibold text-[#0B3844] hover:opacity-80 transition cursor-pointer min-h-[44px]"
          >
            <span>{storeName}</span>
            <svg
              className="w-4 h-4"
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
        </div>
      </header>

      {/* ==================== HERO BANNER ==================== */}
      <section className="relative bg-[#F6F4E1] px-5 sm:px-8 pt-6 pb-14 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 85% 90%, rgba(134, 180, 132, 0.35) 0%, transparent 55%)',
          }}
        />

        <div className="max-w-6xl mx-auto relative flex flex-col md:flex-row items-start md:items-end justify-between">
          <div className="z-10 max-w-2xl">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#5A7178] mb-4"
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
              <Link
                href="/daily-closing"
                className="hover:text-[#0B3844] transition-colors"
              >
                Daily Closing
              </Link>
              <span>›</span>
              <span className="font-semibold text-[#0B3844]">
                Konfirmasi Rekonsiliasi
              </span>
            </nav>

            <h2 className="text-3xl md:text-[34px] font-extrabold text-[#0B3844] tracking-tight">
              Rekapitulasi Daily Closing
            </h2>
            <p className="text-[#5A7178] text-sm md:text-base mt-1.5 font-medium">
              Pastikan data berikut sudah sesuai sebelum disimpan secara final.
            </p>

            <div className="inline-flex items-center gap-2.5 bg-white/85 border border-[#E3E4D5] px-3.5 py-1.5 rounded-full mt-4">
              <span className="w-6 h-6 rounded-full bg-[#D8F1C4] flex items-center justify-center text-[#0B3844] text-xs font-extrabold">
                ✓
              </span>
              <span className="text-xs font-bold text-[#0B3844]">
                {isAlreadyClosed
                  ? 'Status: CLOSED / LOCKED'
                  : 'Daily Closing • Langkah 3 (Final)'}
              </span>
            </div>
          </div>

          <div className="hidden md:flex items-end justify-end relative z-10 -mb-14 pr-10 pointer-events-none select-none">
            <img
              src="/images/ciku-dashboard.png"
              alt="Maskot Ciku SLIKU"
              onError={(e) => {
                const target = e.currentTarget;
                if (target.src.endsWith('/images/ciku-dashboard.png')) {
                  target.src = '/images/ciku.png';
                }
              }}
              className="w-48 h-44 object-contain drop-shadow-sm"
            />
          </div>
        </div>
      </section>

      {/* ==================== MAIN CONTENT ==================== */}
      <main className="px-5 sm:px-8 -mt-6 pb-12 z-20 flex-1">
        <div className="max-w-6xl mx-auto space-y-5">
          {!isClient ? (
            <div className="bg-white rounded-3xl p-8 border border-[#F0EDE1] shadow-[0_4px_20px_-2px_rgba(11,56,68,0.06)] text-center text-sm font-semibold text-[#5A7178]">
              Memuat ringkasan rekonsiliasi kas...
            </div>
          ) : !latestClosing ? (
            <div className="bg-white rounded-3xl p-8 border border-[#F0EDE1] shadow-[0_4px_20px_-2px_rgba(11,56,68,0.06)] text-center max-w-xl mx-auto">
              <div className="w-12 h-12 rounded-full bg-[#D8F1C4] text-[#0B3844] flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                🧾
              </div>
              <h3 className="text-xl font-extrabold text-[#0B3844] mb-2">
                Belum Ada Data Daily Closing
              </h3>
              <p className="text-sm text-[#5A7178] leading-relaxed mb-6">
                Silakan isi 4 angka utama pada form Daily Closing terlebih dahulu sebelum melakukan konfirmasi rekonsiliasi kas.
              </p>
              <Link
                href="/daily-closing"
                className="min-h-[44px] inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#0B3844] hover:bg-[#082A33] text-white text-sm font-bold transition"
              >
                Mulai Input Daily Closing ›
              </Link>
            </div>
          ) : (
            <>
              {/* Success / Locked Card */}
              {lockedResult && (
                <section
                  role="status"
                  className="bg-white rounded-3xl p-6 sm:p-8 border border-[#1E824C]/30 shadow-[0_4px_20px_-2px_rgba(11,56,68,0.06)] text-center"
                >
                  <div className="w-14 h-14 rounded-full bg-[#DCF0D4] text-[#1E824C] flex items-center justify-center mx-auto mb-4 text-2xl font-extrabold">
                    ✓
                  </div>
                  <h3 className="text-2xl font-extrabold text-[#0B3844]">
                    Daily Closing Berhasil Disimpan
                  </h3>
                  <p className="text-sm text-[#5A7178] mt-1.5">
                    Pencatatan harian telah dikunci dan tersimpan permanen di Supabase.
                  </p>
                  <div className="mt-4 inline-flex flex-wrap items-center justify-center gap-2">
                    <span className="px-4 py-1.5 rounded-full bg-[#0B3844] text-white text-xs font-extrabold tracking-wide">
                      Status: CLOSED / LOCKED
                    </span>
                    <span className="px-3.5 py-1.5 rounded-full bg-[#DCF0D4] text-[#1E6B38] text-xs font-bold">
                      Data Confidence: {lockedResult.confidenceLevel}
                    </span>
                  </div>
                  <div className="mt-6">
                    <Link
                      href="/dashboard"
                      className="min-h-[44px] inline-flex items-center justify-center px-7 py-3 rounded-full bg-[#0B3844] hover:bg-[#082A33] text-white text-sm font-bold transition"
                    >
                      Kembali ke Dashboard
                    </Link>
                  </div>
                </section>
              )}

              {/* Already Locked Read-Only Notice */}
              {!lockedResult && isAlreadyClosed && (
                <div
                  role="status"
                  className="rounded-2xl bg-[#E8F3F4] border border-[#0B3844]/20 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-sm text-[#0B3844]"
                >
                  <div className="flex items-start sm:items-center gap-3 font-semibold">
                    <span className="px-2.5 py-1 rounded-full bg-[#0B3844] text-white text-[11px] font-extrabold shrink-0">
                      CLOSED / LOCKED
                    </span>
                    <span>
                      Rekap Daily Closing terakhir sudah dikunci dan bersifat permanen (immutable).
                    </span>
                  </div>
                  <Link
                    href="/daily-closing"
                    className="min-h-[44px] inline-flex items-center justify-center px-4 py-2 rounded-full border border-[#0B3844]/40 bg-white hover:bg-[#FAF8EF] text-[#0B3844] text-xs font-bold shrink-0"
                  >
                    Catat Sesi Baru ›
                  </Link>
                </div>
              )}

              {/* Save Error Alert */}
              {saveError && (
                <div
                  role="alert"
                  className="rounded-2xl bg-[#FDE8E5] border border-[#B93829]/30 px-5 py-3.5 flex items-center gap-2.5 text-xs sm:text-sm font-bold text-[#B93829]"
                >
                  <span>⚠️</span>
                  <span>{saveError}</span>
                </div>
              )}

              {/* ==================== MAIN RECONCILIATION CARD ==================== */}
              <section className="bg-white rounded-3xl p-6 sm:p-8 shadow-[0_4px_20px_-2px_rgba(11,56,68,0.06)] border border-[#F0EDE1] space-y-6">
                {/* Status Header: Match vs Discrepancy */}
                {isMatched ? (
                  <div className="flex items-start sm:items-center gap-4">
                    <div className="w-11 h-11 rounded-full bg-[#3AA35C] text-white flex items-center justify-center text-xl font-extrabold shrink-0">
                      ✓
                    </div>
                    <div>
                      <h3 className="text-xl sm:text-2xl font-extrabold text-[#0B3844]">
                        Saldo Sesuai (Match)
                      </h3>
                      <p className="text-xs sm:text-sm text-[#5A7178] mt-0.5">
                        Perhitungan sesuai dengan kas aktual. Data siap untuk dikunci.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-start sm:items-center gap-4">
                    <div className="w-11 h-11 rounded-full bg-[#EA580C] text-white flex items-center justify-center text-xl font-extrabold shrink-0">
                      !
                    </div>
                    <div>
                      <h3 className="text-xl sm:text-2xl font-extrabold text-[#9A3412]">
                        Terdapat Selisih Kas
                      </h3>
                      <p className="text-xs sm:text-sm text-[#9A3412]/85 mt-0.5">
                        Kas akhir aktual belum sesuai dengan saldo teoritis. Periksa kembali data atau tambahkan catatan.
                      </p>
                    </div>
                  </div>
                )}

                {/* 4 Metric Cards (Read-Only) */}
                <div className="rounded-2xl bg-[#F2F8F8] border border-[#E2EFEF] p-4 sm:p-5">
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-2 text-sm font-bold text-[#0B3844]">
                      <span>🧾</span>
                      <span>Ringkasan Angka (Read-Only)</span>
                    </div>
                    {displayClosingDate && (
                      <span className="text-xs font-semibold text-[#5A7178]">
                        Tanggal: {formatYmdLabelId(displayClosingDate)}
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                    {[
                      {
                        label: 'Kas Awal',
                        value: kasAwal,
                        icon: '👛',
                      },
                      {
                        label: 'Pemasukan',
                        value: pemasukan,
                        icon: '📈',
                      },
                      {
                        label: 'Pengeluaran',
                        value: pengeluaran,
                        icon: '🧾',
                      },
                      {
                        label: 'Kas Akhir Aktual',
                        value: kasAkhirAktual,
                        icon: '💵',
                      },
                    ].map((metric) => (
                      <div
                        key={metric.label}
                        className="bg-white rounded-2xl p-4 border border-[#E5EEEC] flex items-center gap-3"
                      >
                        <div className="w-10 h-10 rounded-xl bg-[#D8F1C4]/70 text-[#0B3844] flex items-center justify-center text-lg shrink-0">
                          {metric.icon}
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs text-[#5A7178] font-medium">
                            {metric.label}
                          </p>
                          <p className="text-base font-extrabold text-[#0B3844] truncate mt-0.5">
                            {formatRupiah(metric.value)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Calculation Comparison Bar */}
                <div className="rounded-2xl bg-[#F8FBFA] border border-[#E6EFED] p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                  <div className="flex items-start sm:items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#D8F1C4] text-[#0B3844] flex items-center justify-center text-lg shrink-0">
                      ⚖️
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#5A7178]">
                        Saldo Teoritis
                      </p>
                      <p className="text-xl font-extrabold text-[#0B3844]">
                        {formatRupiah(saldoTeoritis)}
                      </p>
                      <p className="text-xs text-[#5A7178] mt-0.5">
                        (Kas Awal + Pemasukan) − Pengeluaran ={' '}
                        {kasAwal.toLocaleString('id-ID')} +{' '}
                        {pemasukan.toLocaleString('id-ID')} −{' '}
                        {pengeluaran.toLocaleString('id-ID')}
                      </p>
                    </div>
                  </div>

                  <div className="lg:border-x lg:border-[#DCE8E6] lg:px-8 lg:text-center">
                    <p className="text-xs font-semibold text-[#5A7178]">
                      Selisih Kas
                    </p>
                    <p
                      className={`text-xl font-extrabold mt-0.5 ${isMatched ? 'text-[#2C8A4B]' : 'text-[#C2410C]'
                        }`}
                    >
                      {selisihKas > 0
                        ? `+${formatRupiah(selisihKas)}`
                        : formatRupiah(selisihKas)}
                    </p>
                    {!isMatched && (
                      <p className="text-[11px] font-semibold text-[#9A3412] mt-0.5">
                        {selisihKas < 0 ? 'Kas Aktual Kurang' : 'Kas Aktual Lebih'}
                      </p>
                    )}
                  </div>

                  {isMatched ? (
                    <div className="rounded-2xl bg-[#E6F4EA] border border-[#BFE3CB] text-[#2C8A4B] px-5 py-3 flex items-center gap-3 self-start lg:self-auto">
                      <span className="font-extrabold text-base">✓</span>
                      <div>
                        <p className="text-[11px] font-semibold opacity-85">
                          Status
                        </p>
                        <p className="text-base font-extrabold leading-tight">
                          Match
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="rounded-2xl bg-[#FFF4E5] border border-[#FDBA74] text-[#C2410C] px-5 py-3 flex items-center gap-3 self-start lg:self-auto">
                      <span className="font-extrabold text-base">!</span>
                      <div>
                        <p className="text-[11px] font-semibold opacity-85">
                          Status
                        </p>
                        <p className="text-base font-extrabold leading-tight">
                          Discrepancy
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Discrepancy Note Input */}
                {!isMatched && (
                  <div className="rounded-2xl bg-[#FFF4E5] border border-[#D97706]/35 p-4 sm:p-5 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <label
                        htmlFor="catatan-selisih-final"
                        className="text-sm font-extrabold text-[#9A3412]"
                      >
                        Catatan Selisih (Opsional / Keterangan Audit)
                      </label>
                      <span className="text-xs font-semibold text-[#9A3412]">
                        Selisih: {formatRupiah(selisihKas)}
                      </span>
                    </div>
                    <textarea
                      id="catatan-selisih-final"
                      rows={2}
                      value={effectiveNote}
                      disabled={isAlreadyClosed || isSaving}
                      onChange={(e) => setCatatanSelisihDraft(e.target.value)}
                      placeholder="Contoh: Uang kembalian kurang atau ada pembelian kecil yang belum tercatat..."
                      className="w-full rounded-xl border border-[#F5CBA7] bg-white px-4 py-2.5 text-xs sm:text-sm text-[#10343E] outline-none focus:border-[#0B3844] disabled:bg-gray-100"
                    />
                  </div>
                )}

                {/* Bukti Nota Section */}
                <div className="rounded-2xl border border-[#E4ECEA] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  {hasProof ? (
                    <>
                      <div className="flex flex-wrap items-center gap-4 min-w-0">
                        <div className="w-20 h-14 rounded-xl bg-[#EFECE6] border border-gray-200 overflow-hidden shrink-0 flex items-center justify-center">
                          {hasValidPreviewImage ? (
                            <img
                              src={matchedReceipt!.file_url}
                              alt="Thumbnail Bukti Nota"
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <span className="text-[11px] font-bold text-[#0B3844]">
                              NOTA
                            </span>
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-[#0B3844]">
                            Bukti Nota
                          </p>
                          <p className="text-xs font-semibold text-[#0B3844] truncate mt-0.5">
                            {matchedReceipt?.file_name || 'nota-transaksi.jpg'}
                          </p>
                          <p className="text-xs text-[#5A7178] mt-0.5">
                            {formatFileSizeKb(matchedReceipt?.file_size_kb)} •{' '}
                            {formatDateTimeId(matchedReceipt?.uploaded_at)}
                          </p>
                        </div>
                        <span className="bg-[#DCF0D4] border border-[#BFE3CB] text-[#1E6B38] text-xs font-bold px-3.5 py-1.5 rounded-full whitespace-nowrap">
                          ✓ V2 • Dengan Bukti
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => setIsDetailModalOpen(true)}
                        className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-[#C6D8D5] bg-white hover:bg-[#F4F9F8] text-[#0B3844] text-xs sm:text-sm font-bold transition cursor-pointer shrink-0"
                      >
                        <span>👁 Lihat Detail</span>
                      </button>
                    </>
                  ) : (
                    <>
                      <div className="flex flex-wrap items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-[#F2F1EA] text-[#5A7178] flex items-center justify-center text-lg shrink-0">
                          📄
                        </div>
                        <div>
                          <p className="text-sm font-bold text-[#0B3844]">
                            Bukti Nota
                          </p>
                          <p className="text-xs text-[#5A7178] mt-0.5">
                            Pencatatan dilakukan tanpa lampiran foto nota.
                          </p>
                        </div>
                        <span className="bg-[#E5E8E6] text-[#0B3844] text-xs font-bold px-3.5 py-1.5 rounded-full whitespace-nowrap">
                          V1 • Catatan Mandiri
                        </span>
                      </div>

                      {!isAlreadyClosed && (
                        <Link
                          href="/daily-closing/unggah-bukti"
                          className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-[#C6D8D5] bg-white hover:bg-[#F4F9F8] text-[#0B3844] text-xs font-bold transition shrink-0"
                        >
                          <span>+ Unggah Bukti Nota</span>
                        </Link>
                      )}
                    </>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    disabled={isAlreadyClosed || isSaving}
                    onClick={() => router.push('/daily-closing?mode=edit')}
                    className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-[#C6D8D5] bg-white hover:bg-[#F4F9F8] disabled:opacity-45 disabled:cursor-not-allowed text-[#0B3844] text-xs sm:text-sm font-bold transition cursor-pointer"
                  >
                    <span>✎ Ubah Data</span>
                  </button>

                  <button
                    type="button"
                    disabled={isSaving}
                    onClick={() => router.back()}
                    className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-[#C6D8D5] bg-white hover:bg-[#F4F9F8] disabled:opacity-45 text-[#0B3844] text-xs sm:text-sm font-bold transition cursor-pointer"
                  >
                    <span>← Kembali</span>
                  </button>

                  <button
                    type="button"
                    disabled={isAlreadyClosed || isSaving}
                    onClick={handleOpenConfirmDialog}
                    className="min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#0B3844] hover:bg-[#082A33] disabled:opacity-45 disabled:cursor-not-allowed text-white text-xs sm:text-sm font-bold transition shadow-sm cursor-pointer"
                  >
                    <span>
                      {isAlreadyClosed
                        ? '🔒 Data Sudah Dikunci'
                        : '🔒 Kunci & Simpan Final →'}
                    </span>
                  </button>
                </div>
              </section>
            </>
          )}
        </div>
      </main>

      {/* ==================== MODAL DETAIL BUKTI NOTA ==================== */}
      {isDetailModalOpen && matchedReceipt && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-[#F0EDE1] shadow-xl max-w-lg w-full p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-lg font-extrabold text-[#0B3844]">
                Detail Bukti Nota
              </h4>
              <button
                type="button"
                onClick={() => setIsDetailModalOpen(false)}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full text-[#5A7178] hover:text-[#0B3844] hover:bg-black/5 cursor-pointer"
                aria-label="Tutup detail bukti"
              >
                ✕
              </button>
            </div>

            {hasValidPreviewImage ? (
              <div className="rounded-2xl overflow-hidden border border-gray-200 bg-[#FAF8EF] max-h-80 flex items-center justify-center">
                <img
                  src={matchedReceipt.file_url}
                  alt="Detail Foto Nota"
                  className="max-h-80 w-auto object-contain"
                />
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-gray-300 bg-[#FAF8EF] p-6 text-center text-xs text-[#5A7178]">
                Pratinjau gambar tidak tersedia di penyimpanan lokal, namun metadata bukti telah terverifikasi.
              </div>
            )}

            <div className="rounded-2xl bg-[#FAF8EF] p-4 text-xs space-y-1.5 text-[#0B3844]">
              <p>
                <span className="text-[#5A7178]">Nama File:</span>{' '}
                <strong>{matchedReceipt.file_name || 'nota-transaksi.jpg'}</strong>
              </p>
              <p>
                <span className="text-[#5A7178]">Ukuran &amp; Waktu:</span>{' '}
                <strong>
                  {formatFileSizeKb(matchedReceipt.file_size_kb)} •{' '}
                  {formatDateTimeId(matchedReceipt.uploaded_at)}
                </strong>
              </p>
              {matchedOcrLog && (
                <>
                  <p>
                    <span className="text-[#5A7178]">Nominal Terkonfirmasi (OCR):</span>{' '}
                    <strong>{formatRupiah(matchedOcrLog.confirmed_amount)}</strong>
                  </p>
                  <p>
                    <span className="text-[#5A7178]">Tanggal Nota (OCR):</span>{' '}
                    <strong>{matchedOcrLog.confirmed_date}</strong>
                  </p>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={() => setIsDetailModalOpen(false)}
              className="w-full min-h-[44px] py-2.5 px-5 rounded-full bg-[#0B3844] hover:bg-[#082A33] text-white text-sm font-bold transition cursor-pointer"
            >
              Tutup
            </button>
          </div>
        </div>
      )}

      {/* ==================== DIALOG KONFIRMASI PENGUNCIAN FINAL ==================== */}
      {isConfirmDialogOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-lock-title"
          className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-3xl border border-[#F0EDE1] shadow-xl max-w-md w-full p-6 sm:p-7 text-center">
            <div className="w-12 h-12 rounded-full bg-[#D8F1C4] text-[#0B3844] flex items-center justify-center mx-auto mb-4 text-xl">
              🔒
            </div>
            <h4
              id="confirm-lock-title"
              className="text-xl font-extrabold text-[#0B3844] mb-2"
            >
              Simpan Daily Closing Final?
            </h4>
            <p className="text-sm text-[#5A7178] leading-relaxed mb-6">
              Pastikan seluruh angka dan hasil rekonsiliasi sudah benar. Setelah disimpan, pencatatan harian akan dikunci.
            </p>

            <div className="flex flex-col-reverse sm:flex-row items-center gap-3">
              <button
                type="button"
                disabled={isSaving}
                onClick={() => setIsConfirmDialogOpen(false)}
                className="w-full sm:flex-1 min-h-[44px] py-3 px-5 rounded-full border border-[#0B3844]/40 bg-white hover:bg-[#FAF8EF] text-[#0B3844] text-sm font-bold transition cursor-pointer"
              >
                Periksa Kembali
              </button>
              <button
                type="button"
                disabled={isSaving}
                onClick={handleFinalLockAndSave}
                className="w-full sm:flex-1 min-h-[44px] py-3 px-5 rounded-full bg-[#0B3844] hover:bg-[#082A33] disabled:opacity-60 text-white text-sm font-bold transition cursor-pointer"
              >
                {isSaving ? 'Mengunci...' : 'Ya, Kunci & Simpan'}
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="h-8 w-full bg-gradient-to-t from-[#9AC798]/20 to-transparent pointer-events-none" />
    </div>
  );
}