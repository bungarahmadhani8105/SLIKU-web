'use client';

import React, { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { DashboardMenuKey } from '../../us-05a-dashboard/components/Sidebar';

const subscribeNoop = () => () => {};

function readStoreName(): string {
  if (typeof window === 'undefined') return 'Warung Maju';
  const savedProfile = localStorage.getItem('sliku_business_profile');
  if (!savedProfile) return 'Warung Maju';
  try {
    const parsed: unknown = JSON.parse(savedProfile);
    if (
      typeof parsed === 'object' &&
      parsed !== null &&
      'nama_usaha' in parsed &&
      typeof (parsed as { nama_usaha?: unknown }).nama_usaha === 'string' &&
      (parsed as { nama_usaha: string }).nama_usaha.trim() !== ''
    ) {
      return (parsed as { nama_usaha: string }).nama_usaha;
    }
  } catch {
    // Abaikan jika JSON tidak valid
  }
  return 'Warung Maju';
}

interface UploadReceiptOcrProps {
  onNavigateMenu: (menu: DashboardMenuKey, featureTitle?: string) => void;
  onOpenMobileSidebar: () => void;
}

interface DailyClosingRecord {
  id: string;
  user_id?: string;
  tanggal_pencatatan?: string;
  kas_awal?: number;
  pemasukan?: number;
  pengeluaran?: number;
  kas_akhir_aktual?: number;
  selisih?: number;
  catatan?: string | null;
  confidence_level?: 'V1' | 'V2' | 'V3' | 'V4';
  created_at?: string;
}

interface EvidenceReceiptRecord {
  receipt_id: string;
  closing_id: string | null;
  merchant_id: string;
  file_url: string;
  file_name: string;
  file_type: 'JPG' | 'PNG';
  file_size_kb: number;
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
  is_edited_by_user: boolean;
  simulation_confidence_score: number;
  processed_at: string;
}

interface SelectedReceiptFile {
  name: string;
  sizeBytes: number;
  sizeLabel: string;
  fileType: 'JPG' | 'PNG';
  previewDataUrl: string;
}

interface OcrRawResult {
  rawAmount: number;
  rawDate: string;
  confidenceScore: number;
}

type OcrStatus = 'idle' | 'processing' | 'success' | 'failed';

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024;
const ALLOWED_EXTENSIONS = ['.jpg', '.jpeg', '.png'];
const ALLOWED_MIMES = ['image/jpeg', 'image/jpg', 'image/png'];
const UNREADABLE_KEYWORDS = ['buram', 'blur', 'gelap', 'rusak'];

function formatFileSize(bytes: number): string {
  if (bytes < 1024 * 1024) {
    return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(1).replace('.', ',')} MB`;
}

function formatRupiahDigits(rawDigits: string): string {
  if (!rawDigits) return '';
  const num = Number(rawDigits);
  if (Number.isNaN(num)) return '';
  return num.toLocaleString('id-ID');
}

function getTodayIsoDate(): string {
  return new Date().toISOString().split('T')[0];
}

function simulateRuleBasedOcr(fileName: string): OcrRawResult {
  const lower = fileName.toLowerCase();

  // Ekstraksi tanggal dari nama file jika berpola YYYY-MM-DD atau DD-MM-YYYY
  let rawDate = getTodayIsoDate();
  const isoMatch = lower.match(/(20\d{2})[-_](\d{2})[-_](\d{2})/);
  const dmyMatch = lower.match(/(\d{2})[-_](\d{2})[-_](20\d{2})/);
  if (isoMatch) {
    const [, y, m, d] = isoMatch;
    if (Number(m) >= 1 && Number(m) <= 12 && Number(d) >= 1 && Number(d) <= 31) {
      rawDate = `${y}-${m}-${d}`;
    }
  } else if (dmyMatch) {
    const [, d, m, y] = dmyMatch;
    if (Number(m) >= 1 && Number(m) <= 12 && Number(d) >= 1 && Number(d) <= 31) {
      rawDate = `${y}-${m}-${d}`;
    }
  }

  // Ekstraksi nominal dari nama file jika mengandung angka nominal (>= 1000 dan bukan tahun)
  let rawAmount = 125000;
  const amountMatch = lower.replace(/20\d{2}[-_]\d{2}[-_]\d{2}|\d{2}[-_]\d{2}[-_]20\d{2}/g, '').match(/(\d{4,9})/);
  if (amountMatch) {
    const parsed = Number(amountMatch[1]);
    if (!Number.isNaN(parsed) && parsed >= 1000) {
      rawAmount = parsed;
    }
  }

  return {
    rawAmount,
    rawDate,
    confidenceScore: 0.92,
  };
}

function readJsonArray<T>(key: string): T[] {
  if (typeof window === 'undefined') return [];
  const raw = localStorage.getItem(key);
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
    const ts = closings[i].created_at ? Date.parse(closings[i].created_at as string) : 0;
    if (!Number.isNaN(ts) && ts > latestTs) {
      latestTs = ts;
      latestIdx = i;
    }
  }

  return latestIdx;
}

export function UploadReceiptOcr({
  onNavigateMenu,
  onOpenMobileSidebar,
}: UploadReceiptOcrProps) {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const ocrTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const storeName = useSyncExternalStore(
    subscribeNoop,
    readStoreName,
    () => 'Warung Maju'
  );
  const [showNotifPopover, setShowNotifPopover] = useState(false);

  const [isDragging, setIsDragging] = useState(false);
  const [selectedFile, setSelectedFile] = useState<SelectedReceiptFile | null>(null);
  const [fileError, setFileError] = useState('');

  const [ocrStatus, setOcrStatus] = useState<OcrStatus>('idle');
  const [ocrRaw, setOcrRaw] = useState<OcrRawResult | null>(null);

  const [nominalDigits, setNominalDigits] = useState('');
  const [tanggalNota, setTanggalNota] = useState('');
  const [confirmError, setConfirmError] = useState('');

  const [isSaving, setIsSaving] = useState(false);
  const [saveFeedback, setSaveFeedback] = useState<{
    type: 'v2' | 'v1';
    message: string;
  } | null>(null);

  useEffect(() => {
    return () => {
      if (ocrTimerRef.current) {
        clearTimeout(ocrTimerRef.current);
      }
    };
  }, []);

  const openFilePicker = () => {
    if (ocrStatus === 'processing' || isSaving || saveFeedback) return;
    fileInputRef.current?.click();
  };

  const resetOcrState = () => {
    setOcrStatus('idle');
    setOcrRaw(null);
    setNominalDigits('');
    setTanggalNota('');
    setConfirmError('');
  };

  const validateAndLoadFile = (file: File | undefined) => {
    if (!file) return;

    setFileError('');
    setSaveFeedback(null);

    const lowerName = file.name.toLowerCase();
    const hasValidExt = ALLOWED_EXTENSIONS.some((ext) => lowerName.endsWith(ext));
    const hasValidMime = file.type
      ? ALLOWED_MIMES.includes(file.type.toLowerCase())
      : true;

    if (!hasValidExt || !hasValidMime) {
      setSelectedFile(null);
      resetOcrState();
      setFileError('Format file tidak sesuai. Gunakan JPG, JPEG, atau PNG.');
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      setSelectedFile(null);
      resetOcrState();
      setFileError('Ukuran foto nota maksimal 5 MB. Silakan pilih file lain.');
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    const fileType: 'JPG' | 'PNG' = lowerName.endsWith('.png') ? 'PNG' : 'JPG';
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      setSelectedFile({
        name: file.name,
        sizeBytes: file.size,
        sizeLabel: formatFileSize(file.size),
        fileType,
        previewDataUrl: result,
      });
      resetOcrState();
    };
    reader.onerror = () => {
      setSelectedFile(null);
      resetOcrState();
      setFileError('Gagal membaca file gambar. Silakan pilih file lain.');
    };
    reader.readAsDataURL(file);

    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleClearFile = () => {
    if (ocrStatus === 'processing' || isSaving) return;
    setSelectedFile(null);
    setFileError('');
    resetOcrState();
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (ocrStatus !== 'processing' && !isSaving) {
      setIsDragging(true);
    }
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (ocrStatus === 'processing' || isSaving || saveFeedback) return;
    const droppedFile = e.dataTransfer.files?.[0];
    validateAndLoadFile(droppedFile);
  };

  const handleProcessOcr = () => {
    if (!selectedFile || ocrStatus === 'processing' || isSaving || saveFeedback) {
      return;
    }

    setFileError('');
    setConfirmError('');
    setOcrStatus('processing');

    if (ocrTimerRef.current) {
      clearTimeout(ocrTimerRef.current);
    }

    ocrTimerRef.current = setTimeout(() => {
      const lowerName = selectedFile.name.toLowerCase();
      const isUnreadable = UNREADABLE_KEYWORDS.some((kw) =>
        lowerName.includes(kw)
      );

      if (isUnreadable) {
        setOcrRaw(null);
        setOcrStatus('failed');
        return;
      }

      const extracted = simulateRuleBasedOcr(selectedFile.name);
      setOcrRaw(extracted);
      setNominalDigits(String(extracted.rawAmount));
      setTanggalNota(extracted.rawDate);
      setOcrStatus('success');
    }, 900);
  };

  const handleNominalChange = (value: string) => {
    const digitsOnly = value.replace(/\D/g, '').replace(/^0+(?=\d)/, '');
    setNominalDigits(digitsOnly);
    if (confirmError) setConfirmError('');
  };

  const handleConfirmAndSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFile || !ocrRaw || isSaving || saveFeedback) return;

    setConfirmError('');
    const confirmedAmount = Number(nominalDigits);
    if (!nominalDigits || Number.isNaN(confirmedAmount) || confirmedAmount <= 0) {
      setConfirmError('Nominal transaksi harus diisi dengan angka lebih dari 0.');
      return;
    }

    if (!tanggalNota) {
      setConfirmError('Tanggal nota wajib diisi sebelum menyimpan bukti.');
      return;
    }

    setIsSaving(true);

    setTimeout(() => {
      try {
        const nowIso = new Date().toISOString();
        const receiptId = `rcp-${Date.now()}`;
        const ocrId = `ocr-${Date.now()}`;

        const closings = readJsonArray<DailyClosingRecord>('sliku_daily_closings');
        const latestIdx = findLatestClosingIndex(closings);
        const latestClosingId =
          latestIdx >= 0 ? closings[latestIdx].id : null;

        const existingReceipts = readJsonArray<EvidenceReceiptRecord>(
          'sliku_evidence_receipts'
        );
        const existingOcrLogs = readJsonArray<OcrExtractionLogRecord>(
          'sliku_ocr_logs'
        );

        const newReceipt: EvidenceReceiptRecord = {
          receipt_id: receiptId,
          closing_id: latestClosingId,
          merchant_id: 'umkm-warung-maju',
          file_url: selectedFile.previewDataUrl,
          file_name: selectedFile.name,
          file_type: selectedFile.fileType,
          file_size_kb: Math.max(1, Math.round(selectedFile.sizeBytes / 1024)),
          is_user_confirmed: true,
          uploaded_at: nowIso,
        };

        const newOcrLog: OcrExtractionLogRecord = {
          ocr_id: ocrId,
          receipt_id: receiptId,
          raw_extracted_amount: ocrRaw.rawAmount,
          raw_extracted_date: ocrRaw.rawDate,
          confirmed_amount: confirmedAmount,
          confirmed_date: tanggalNota,
          is_edited_by_user:
            confirmedAmount !== ocrRaw.rawAmount ||
            tanggalNota !== ocrRaw.rawDate,
          simulation_confidence_score: ocrRaw.confidenceScore,
          processed_at: nowIso,
        };

        try {
          localStorage.setItem(
            'sliku_evidence_receipts',
            JSON.stringify([newReceipt, ...existingReceipts])
          );
        } catch {
          // Fallback jika data URL gambar melebihi kuota localStorage
          const compactReceipt: EvidenceReceiptRecord = {
            ...newReceipt,
            file_url: `local://${selectedFile.name}`,
          };
          localStorage.setItem(
            'sliku_evidence_receipts',
            JSON.stringify([compactReceipt, ...existingReceipts])
          );
        }

        localStorage.setItem(
          'sliku_ocr_logs',
          JSON.stringify([newOcrLog, ...existingOcrLogs])
        );

        if (latestIdx >= 0) {
          const updatedClosings = closings.map((item, idx) =>
            idx === latestIdx ? { ...item, confidence_level: 'V2' as const } : item
          );
          localStorage.setItem(
            'sliku_daily_closings',
            JSON.stringify(updatedClosings)
          );
        }

        setIsSaving(false);
        setSaveFeedback({
          type: 'v2',
          message:
            'Bukti berhasil disimpan. Data Confidence meningkat menjadi V2 (Dengan Bukti). Mengarahkan ke konfirmasi rekonsiliasi...',
        });

        setTimeout(() => {
          router.push('/daily-closing/konfirmasi-rekonsiliasi');
        }, 1200);
      } catch {
        setIsSaving(false);
        setConfirmError(
          'Gagal menyimpan bukti ke penyimpanan lokal. Silakan coba lagi.'
        );
      }
    }, 350);
  };

  const handleContinueWithoutProof = () => {
    if (isSaving || saveFeedback) return;
    setSaveFeedback({
      type: 'v1',
      message:
        'Melanjutkan pencatatan tanpa bukti. Data Confidence tetap berada pada level V1 (Catatan Mandiri). Mengarahkan ke konfirmasi rekonsiliasi...',
    });
    setTimeout(() => {
      router.push('/daily-closing/konfirmasi-rekonsiliasi');
    }, 1000);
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

          <h1 className="text-2xl font-extrabold text-[#0B3844] tracking-tight">
            Daily Closing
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
                    Unggah Bukti Transaksi (V2)
                  </p>
                  <p className="mt-0.5">
                    Lampirkan foto nota agar catatan Daily Closing memiliki bukti pendukung.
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
              className="flex items-center gap-2 text-xs font-medium text-[#5A7178] mb-4"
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
              <span className="font-semibold text-[#0B3844]">Unggah Bukti</span>
            </nav>

            <h2 className="text-3xl md:text-[34px] font-extrabold text-[#0B3844] tracking-tight">
              Unggah Bukti Transaksi
            </h2>
            <p className="text-[#5A7178] text-sm md:text-base mt-1.5 font-medium">
              Lampirkan foto nota agar catatan keuanganmu memiliki bukti pendukung.
            </p>

            <div className="inline-flex items-center gap-2.5 bg-white/85 border border-[#E3E4D5] px-3.5 py-1.5 rounded-full mt-4">
              <span className="w-6 h-6 rounded-full bg-[#D8F1C4] flex items-center justify-center text-[#0B3844]">
                <svg
                  className="w-3.5 h-3.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  viewBox="0 0 24 24"
                >
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="16" y1="13" x2="8" y2="13" />
                  <line x1="16" y1="17" x2="8" y2="17" />
                </svg>
              </span>
              <span className="text-xs font-bold text-[#0B3844]">
                Daily Closing • Langkah 2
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
          <input
            ref={fileInputRef}
            type="file"
            accept=".jpg,.jpeg,.png,image/jpeg,image/png"
            onChange={(e) => validateAndLoadFile(e.target.files?.[0])}
            className="hidden"
          />

          {/* Feedback Simpan V2 atau Lanjut V1 */}
          {saveFeedback && (
            <div
              role="status"
              className={`rounded-2xl px-5 py-4 flex items-center gap-3 text-sm font-bold border ${
                saveFeedback.type === 'v2'
                  ? 'bg-[#DCF0D4] border-[#1E824C]/30 text-[#1E6B38]'
                  : 'bg-[#FFF4E5] border-[#D97706]/35 text-[#9A3412]'
              }`}
            >
              <span
                className={`w-6 h-6 rounded-full text-white flex items-center justify-center text-xs shrink-0 ${
                  saveFeedback.type === 'v2' ? 'bg-[#1E824C]' : 'bg-[#D97706]'
                }`}
              >
                {saveFeedback.type === 'v2' ? '✓' : 'i'}
              </span>
              <span>{saveFeedback.message}</span>
            </div>
          )}

          {/* ==================== CARD 1: BUKTI TRANSAKSI ==================== */}
          <section className="bg-white rounded-3xl p-6 sm:p-7 shadow-[0_4px_20px_-2px_rgba(11,56,68,0.06)] border border-[#F0EDE1]">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-full bg-[#D8F1C4] flex items-center justify-center text-[#0B3844] shrink-0">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  viewBox="0 0 24 24"
                >
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <polyline points="21 15 16 10 5 21" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-[#0B3844]">
                Bukti Transaksi
              </h3>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
              {/* Dropzone */}
              <div
                role="button"
                tabIndex={0}
                onClick={openFilePicker}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openFilePicker();
                  }
                }}
                onDragOver={handleDragOver}
                onDragEnter={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                aria-label="Area unggah foto nota transaksi"
                className={`lg:col-span-7 border-2 border-dashed rounded-2xl px-6 py-5 min-h-[96px] flex items-center justify-center gap-4 cursor-pointer transition ${
                  isDragging
                    ? 'border-[#0B3844] bg-[#E8F3F7]'
                    : 'border-[#7BA9B7] bg-[#F9FBFD] hover:bg-[#F1F7FA]'
                }`}
              >
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-[#0B3844] shrink-0">
                  <svg
                    className="w-7 h-7"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    viewBox="0 0 24 24"
                  >
                    <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
                    <path d="M12 12v9" />
                    <path d="m16 16-4-4-4 4" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-bold text-[#0B3844]">
                    Seret foto nota ke sini atau{' '}
                    <span className="underline">pilih file</span>
                  </p>
                  <p className="text-xs text-[#5A7178] mt-0.5">
                    JPG, JPEG, PNG • Maks. 5 MB
                  </p>
                </div>
              </div>

              {/* Selected File Card */}
              <div
                className={`lg:col-span-5 border border-gray-200 bg-white rounded-2xl px-4 py-3.5 flex items-center justify-between gap-3 ${
                  selectedFile ? '' : 'opacity-65'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-12 h-12 rounded-xl bg-[#EFECE6] border border-gray-200 overflow-hidden shrink-0 flex items-center justify-center text-[#5A7178]">
                    {selectedFile?.previewDataUrl ? (
                      <img
                        src={selectedFile.previewDataUrl}
                        alt="Thumbnail Nota"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-[10px] font-bold">NOTA</span>
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[#0B3844] truncate">
                      {selectedFile ? selectedFile.name : 'Belum ada file'}
                    </p>
                    <p className="text-xs text-[#5A7178] mt-0.5">
                      {selectedFile ? selectedFile.sizeLabel : '-'}
                    </p>
                  </div>
                </div>

                {selectedFile ? (
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="w-5 h-5 rounded-full bg-[#1E824C] text-white flex items-center justify-center">
                      <svg
                        className="w-3 h-3"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        viewBox="0 0 24 24"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </span>
                    <span className="bg-[#DCF0D4] text-[#1E6B38] text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap">
                      Siap diproses
                    </span>
                    <button
                      type="button"
                      onClick={handleClearFile}
                      disabled={ocrStatus === 'processing' || isSaving}
                      title="Hapus file"
                      aria-label="Hapus file terpilih"
                      className="min-w-[44px] min-h-[44px] flex items-center justify-center text-gray-500 hover:text-red-600 transition cursor-pointer disabled:opacity-40"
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
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                      </svg>
                    </button>
                  </div>
                ) : (
                  <span className="bg-[#F2F1EA] text-[#5A7178] text-xs font-semibold px-3 py-1 rounded-full shrink-0">
                    Menunggu file
                  </span>
                )}
              </div>
            </div>

            {/* File Validation Error */}
            {fileError && (
              <div
                role="alert"
                className="mt-4 rounded-2xl bg-[#FDE8E5] border border-[#B93829]/30 px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-sm text-[#B93829]"
              >
                <div className="flex items-start sm:items-center gap-2.5 font-semibold">
                  <span className="shrink-0 font-extrabold">!</span>
                  <div>
                    <p className="font-extrabold">Format/Ukuran Tidak Sesuai</p>
                    <p className="mt-0.5">{fileError}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={openFilePicker}
                  className="min-h-[44px] px-4 py-2 rounded-full border border-[#B93829]/40 bg-white hover:bg-[#FFF5F4] text-[#B93829] text-xs font-bold transition cursor-pointer shrink-0"
                >
                  Pilih File Ulang
                </button>
              </div>
            )}

            {/* Process OCR Button */}
            <div className="mt-5 flex justify-center">
              <button
                type="button"
                onClick={handleProcessOcr}
                disabled={
                  !selectedFile ||
                  ocrStatus === 'processing' ||
                  isSaving ||
                  Boolean(saveFeedback)
                }
                className="min-h-[44px] bg-[#0B3844] hover:bg-[#082A33] disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-bold px-7 py-3 rounded-full inline-flex items-center gap-2.5 transition shadow-sm cursor-pointer"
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
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                <span>
                  {ocrStatus === 'processing'
                    ? 'Memproses OCR...'
                    : 'Proses dengan OCR'}
                </span>
              </button>
            </div>
          </section>

          {/* ==================== PROCESSING STATE ==================== */}
          {ocrStatus === 'processing' && selectedFile && (
            <section
              aria-live="polite"
              className="bg-white rounded-3xl p-6 sm:p-8 shadow-[0_4px_20px_-2px_rgba(11,56,68,0.06)] border border-[#F0EDE1] text-center"
            >
              <div className="max-w-md mx-auto space-y-4">
                <div className="w-20 h-20 mx-auto rounded-2xl overflow-hidden border border-gray-200 bg-[#EFECE6]">
                  <img
                    src={selectedFile.previewDataUrl}
                    alt="Thumbnail Sedang Diproses"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-lg font-extrabold text-[#0B3844]">
                    Sedang membaca nota...
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5A7178] mt-1">
                    Mengekstrak nominal dan tanggal dengan simulasi OCR
                  </p>
                </div>
                <div className="w-full h-2.5 bg-[#EFECE0] rounded-full overflow-hidden">
                  <div className="h-full w-2/3 bg-gradient-to-r from-[#0B3844] to-[#86B484] rounded-full animate-pulse" />
                </div>
                <p className="text-xs text-[#5A7178]">
                  Mohon tunggu sebentar, jangan tutup halaman ini.
                </p>
              </div>
            </section>
          )}

          {/* ==================== OCR FAILED FALLBACK STATE ==================== */}
          {ocrStatus === 'failed' && (
            <section
              role="alert"
              className="bg-white rounded-3xl p-6 sm:p-7 shadow-[0_4px_20px_-2px_rgba(11,56,68,0.06)] border border-[#B93829]/30"
            >
              <div className="rounded-2xl bg-[#FDE8E5] border border-[#B93829]/25 p-5 sm:p-6">
                <div className="flex items-start gap-3">
                  <span className="w-8 h-8 rounded-full bg-[#B93829] text-white flex items-center justify-center font-extrabold text-sm shrink-0">
                    !
                  </span>
                  <div className="flex-1">
                    <h3 className="text-base sm:text-lg font-extrabold text-[#8E281C]">
                      Foto Nota Tidak Dapat Dibaca
                    </h3>
                    <p className="text-xs sm:text-sm text-[#8E281C]/90 mt-1 leading-relaxed">
                      Foto nota tidak dapat dibaca. Sistem belum dapat membaca
                      nominal dan tanggal dari foto ini. Pastikan foto tidak
                      buram, terpotong, atau terlalu gelap.
                    </p>

                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={openFilePicker}
                        className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-[#0B3844]/60 bg-white hover:bg-[#FAF8EF] text-[#0B3844] text-xs sm:text-sm font-bold transition cursor-pointer"
                      >
                        <span>Unggah Foto Lain</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleContinueWithoutProof}
                        className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#0B3844] hover:bg-[#082A33] text-white text-xs sm:text-sm font-bold transition shadow-sm cursor-pointer"
                      >
                        <span>Lanjutkan Tanpa Bukti (V1)</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* ==================== CARD 2: KONFIRMASI HASIL PEMBACAAN OCR ==================== */}
          {ocrStatus === 'success' && selectedFile && ocrRaw && (
            <form
              onSubmit={handleConfirmAndSave}
              className="bg-white rounded-3xl p-6 sm:p-7 shadow-[0_4px_20px_-2px_rgba(11,56,68,0.06)] border border-[#F0EDE1]"
              noValidate
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-[#D8F1C4] flex items-center justify-center text-[#0B3844] shrink-0">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    viewBox="0 0 24 24"
                  >
                    <path d="M3 7V5a2 2 0 0 1 2-2h2" />
                    <path d="M17 3h2a2 2 0 0 1 2 2v2" />
                    <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
                    <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
                    <line x1="7" y1="12" x2="17" y2="12" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-[#0B3844]">
                  Konfirmasi Hasil Pembacaan OCR
                </h3>
              </div>

              {confirmError && (
                <div
                  role="alert"
                  className="mb-5 rounded-2xl bg-[#FDE8E5] border border-[#B93829]/30 px-4 py-3 text-xs sm:text-sm font-bold text-[#B93829]"
                >
                  {confirmError}
                </div>
              )}

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left Column: Preview + Editable OCR Fields */}
                <div className="lg:col-span-7 flex flex-col sm:flex-row items-start gap-6">
                  <div className="w-full sm:w-52 shrink-0 rounded-2xl overflow-hidden border border-gray-200 bg-[#D7CFC3] p-2.5 shadow-inner">
                    <img
                      src={selectedFile.previewDataUrl}
                      alt="Preview Nota"
                      className="w-full h-56 object-cover rounded-xl bg-white"
                    />
                  </div>

                  <div className="flex-1 w-full space-y-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-block bg-[#DCF0D4] text-[#1E6B38] text-xs font-bold px-3.5 py-1 rounded-full">
                        Hasil simulasi OCR
                      </span>
                      <span className="text-xs font-semibold text-[#5A7178]">
                        Skor akurasi simulasi:{' '}
                        {Math.round(ocrRaw.confidenceScore * 100)}%
                      </span>
                    </div>

                    {/* Nominal Transaksi */}
                    <div>
                      <label
                        htmlFor="nominal-ocr"
                        className="block text-sm font-bold text-[#0B3844] mb-1.5"
                      >
                        Nominal Transaksi
                      </label>
                      <div className="relative flex items-center">
                        <span className="absolute left-4 text-sm font-bold text-[#0B3844] select-none">
                          Rp
                        </span>
                        <input
                          id="nominal-ocr"
                          type="text"
                          inputMode="numeric"
                          value={formatRupiahDigits(nominalDigits)}
                          onChange={(e) => handleNominalChange(e.target.value)}
                          placeholder="0"
                          className="w-full min-h-[44px] rounded-xl border border-[#D4D7D2] pl-11 pr-4 py-2.5 text-sm font-bold text-[#0B3844] focus:outline-none focus:border-[#0B3844] focus:ring-2 focus:ring-[#0B3844]/10 transition"
                        />
                      </div>
                    </div>

                    {/* Tanggal Nota */}
                    <div>
                      <label
                        htmlFor="tanggal-nota"
                        className="block text-sm font-bold text-[#0B3844] mb-1.5"
                      >
                        Tanggal Nota
                      </label>
                      <input
                        id="tanggal-nota"
                        type="date"
                        value={tanggalNota}
                        onChange={(e) => {
                          setTanggalNota(e.target.value);
                          if (confirmError) setConfirmError('');
                        }}
                        className="w-full min-h-[44px] rounded-xl border border-[#D4D7D2] px-4 py-2.5 text-sm font-bold text-[#0B3844] focus:outline-none focus:border-[#0B3844] focus:ring-2 focus:ring-[#0B3844]/10 transition"
                      />
                    </div>
                  </div>
                </div>

                {/* Right Column: Notice, V1 -> V2 Indicator & Actions */}
                <div className="lg:col-span-5 lg:border-l lg:border-gray-200 lg:pl-7 flex flex-col justify-between space-y-6">
                  <div className="flex items-start gap-2.5 text-xs sm:text-sm text-[#0B3844] leading-relaxed">
                    <span className="w-4 h-4 rounded-full border border-[#0B3844] text-[#0B3844] inline-flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                      i
                    </span>
                    <p>
                      Periksa kembali data sebelum disimpan. Kamu bisa mengubah
                      hasil pembacaan jika kurang tepat.
                    </p>
                  </div>

                  {/* V1 -> V2 Confidence Indicator */}
                  <div className="text-center">
                    <div className="flex flex-wrap items-center justify-center gap-2.5">
                      <span className="bg-[#E5E8E6] text-[#0B3844] text-xs font-bold px-3.5 py-1.5 rounded-full">
                        V1 • Catatan Mandiri
                      </span>
                      <span className="text-[#0B3844] font-bold">→</span>
                      <span className="bg-[#DCF0D4] text-[#1E6B38] text-xs font-bold px-3.5 py-1.5 rounded-full">
                        V2 • Dengan Bukti
                      </span>
                    </div>
                    <p className="text-xs text-[#5A7178] mt-2.5">
                      Data Confidence akan menjadi{' '}
                      <span className="font-bold text-[#0B3844]">V2</span>{' '}
                      setelah konfirmasi.
                    </p>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={openFilePicker}
                      disabled={isSaving || Boolean(saveFeedback)}
                      className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full border border-[#0B3844]/70 hover:bg-black/5 disabled:opacity-50 text-[#0B3844] text-xs font-bold transition whitespace-nowrap cursor-pointer"
                    >
                      <span>↻ Unggah Ulang</span>
                    </button>

                    <button
                      type="submit"
                      disabled={isSaving || Boolean(saveFeedback)}
                      className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-[#0B3844] hover:bg-[#082A33] disabled:opacity-50 text-white text-xs font-bold transition shadow-sm whitespace-nowrap cursor-pointer"
                    >
                      <span>
                        {isSaving
                          ? 'Menyimpan...'
                          : '✓ Konfirmasi & Simpan Bukti'}
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </form>
          )}

          {/* ==================== BOTTOM INFO BAR ==================== */}
          <div className="rounded-2xl bg-[#EFF4E3] border border-[#DCE3CE] px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-sm text-[#0B3844]">
            <div className="flex items-start sm:items-center gap-3">
              <span className="w-4 h-4 rounded-full border border-[#0B3844] text-[#0B3844] inline-flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5 sm:mt-0">
                i
              </span>
              <p>
                Jika gambar tidak dapat dibaca, kamu bisa mengunggah foto lain
                atau melanjutkan pencatatan tanpa bukti (V1).
              </p>
            </div>
            <button
              type="button"
              onClick={handleContinueWithoutProof}
              disabled={isSaving || Boolean(saveFeedback)}
              className="min-h-[44px] px-4 py-2 rounded-full border border-[#0B3844]/35 bg-white hover:bg-[#FAF8EF] text-[#0B3844] text-xs font-bold transition shrink-0 cursor-pointer whitespace-nowrap"
            >
              Lanjut Tanpa Bukti (V1)
            </button>
          </div>
        </div>
      </main>

      <div className="h-8 w-full bg-gradient-to-t from-[#9AC798]/20 to-transparent pointer-events-none" />
    </div>
  );
}
