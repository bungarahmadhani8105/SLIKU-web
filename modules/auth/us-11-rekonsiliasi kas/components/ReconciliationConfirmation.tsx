'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { DashboardMenuKey } from '../../us-05a-dashboard/components/Sidebar';

interface ReconciliationConfirmationProps {
  storeName: string;
  onStoreNameResolved?: (name: string) => void;
  onNavigateMenu: (menu: DashboardMenuKey, featureTitle?: string) => void;
  onOpenMobileSidebar: () => void;
}

interface ReconcileTransactionItem {
  id: string;
  transaction_date: string;
  account_category: string;
  payment_method: string;
  item_name: string;
  amount: number;
  receipt_image_url: string | null;
  receipt_upload_id: string | null;
  has_receipt: boolean;
  daily_closing_id: string | null;
  created_at: string;
}

interface ReconcilePayload {
  closing_date: string;
  status: 'OPEN' | 'CLOSED' | 'EMPTY';
  opening_cash: number;
  prev_closed_date: string | null;
  totals: {
    total_sales: number;
    total_inventory_purchase: number;
    total_operational_expense: number;
    total_debt_created: number;
    total_debt_paid: number;
    total_owner_capital: number;
    total_prive: number;
    total_cash_in: number;
    total_cash_out: number;
  };
  expected_cash_balance: number;
  actual_cash_balance: number | null;
  cash_difference: number | null;
  difference_reason: string | null;
  has_receipt_evidence: boolean;
  data_confidence: 'V1' | 'V2' | 'V3' | 'V4';
  closed_at: string | null;
  closing_id: string | null;
  store_name: string | null;
  receipt_summary: {
    total_transactions: number;
    with_receipt_count: number;
    manual_count: number;
    receipt_uploads_count: number;
    primary_image_url: string | null;
    latest_uploaded_at: string | null;
  };
  transactions: ReconcileTransactionItem[];
}

interface CloseResultPayload {
  closing_id: string;
  closing_date: string;
  status: 'CLOSED';
  opening_cash: number;
  expected_cash_balance: number;
  actual_cash_balance: number;
  cash_difference: number;
  difference_reason: string | null;
  has_receipt_evidence: boolean;
  data_confidence: 'V1' | 'V2' | 'V3' | 'V4';
  closed_at: string;
  locked_transaction_count: number;
}

function getJakartaTodayYmd(): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Jakarta',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());
}

function isValidYmd(value: string | null): value is string {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [y, m, d] = value.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return (
    dt.getUTCFullYear() === y &&
    dt.getUTCMonth() === m - 1 &&
    dt.getUTCDate() === d
  );
}

function formatDots(value: number): string {
  return Math.abs(Math.trunc(value))
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

function formatRupiah(amount: number): string {
  return amount < 0 ? `−Rp ${formatDots(amount)}` : `Rp ${formatDots(amount)}`;
}

function formatSignedRupiah(amount: number): string {
  if (amount === 0) return 'Rp 0';
  return amount < 0 ? `−Rp ${formatDots(amount)}` : `+Rp ${formatDots(amount)}`;
}

function formatDateLabelId(ymd: string): string {
  if (!isValidYmd(ymd)) return ymd;
  const [y, m, d] = ymd.split('-').map(Number);
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(y, m - 1, d));
}

function formatDateSlashId(ymd: string): string {
  if (!isValidYmd(ymd)) return ymd;
  const [y, m, d] = ymd.split('-');
  return `${d}/${m}/${y}`;
}

function formatDateTimeId(iso?: string | null): string {
  if (!iso) return '-';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '-';
  return d.toLocaleString('id-ID', {
    timeZone: 'Asia/Jakarta',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function getCategoryLabel(category: string, paymentMethod: string): string {
  if (paymentMethod === 'TEMPO_UTANG') {
    if (category === 'PERSEDIAAN_STOK') return 'Utang Tempo • Stok';
    if (category === 'BEBAN_OPERASIONAL') return 'Utang Tempo • Beban';
    return 'Utang Tempo';
  }
  switch (category) {
    case 'PENDAPATAN_PENJUALAN':
      return 'Penjualan';
    case 'PERSEDIAAN_STOK':
      return 'Belanja Stok';
    case 'BEBAN_OPERASIONAL':
      return 'Beban Operasional';
    case 'PEMBAYARAN_UTANG':
      return 'Pembayaran Utang';
    case 'MODAL_PEMILIK':
      return 'Modal Pemilik';
    case 'PRIVE':
      return 'Prive / Tarik Pribadi';
    default:
      return category;
  }
}

function getPaymentLabel(paymentMethod: string): string {
  if (paymentMethod === 'TUNAI') return 'Tunai';
  if (paymentMethod === 'BANK_EWALLET') return 'QRIS/Bank';
  if (paymentMethod === 'TEMPO_UTANG') return 'Tempo';
  return paymentMethod;
}

function isInflowTx(tx: ReconcileTransactionItem): boolean {
  if (tx.payment_method === 'TEMPO_UTANG') return false;
  return (
    tx.account_category === 'PENDAPATAN_PENJUALAN' ||
    tx.account_category === 'MODAL_PEMILIK'
  );
}

function isSafeImageUrl(url: string | null | undefined): boolean {
  if (!url) return false;
  const trimmed = url.trim();
  return (
    /^https?:\/\//i.test(trimmed) ||
    /^data:image\/(png|jpe?g|webp|gif);base64,/i.test(trimmed)
  );
}

export function ReconciliationConfirmation({
  storeName,
  onStoreNameResolved,
  onNavigateMenu,
  onOpenMobileSidebar,
}: ReconciliationConfirmationProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const paramDate = searchParams.get('date');

  const [selectedDate, setSelectedDate] = useState<string>(() =>
    isValidYmd(paramDate) ? paramDate : getJakartaTodayYmd()
  );
  const [data, setData] = useState<ReconcilePayload | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  const [actualCashText, setActualCashText] = useState('');
  const [actualCashNum, setActualCashNum] = useState(0);
  const [discrepancyNote, setDiscrepancyNote] = useState('');

  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);
  const [isLocking, setIsLocking] = useState(false);
  const [saveError, setSaveError] = useState('');
  const [closeResult, setCloseResult] = useState<CloseResultPayload | null>(
    null
  );
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const loadReconciliation = useCallback(
    async (dateYmd: string, signal?: AbortSignal) => {
      setIsLoading(true);
      setLoadError('');
      setSaveError('');

      try {
        const res = await fetch(
          `/api/daily-closings/reconcile?date=${encodeURIComponent(dateYmd)}`,
          { cache: 'no-store', signal }
        );

        if (res.status === 401) {
          router.replace(
            `/login?redirectTo=${encodeURIComponent(
              '/daily-closing/konfirmasi-rekonsiliasi'
            )}`
          );
          return;
        }

        const json: unknown = await res.json();
        if (!res.ok) {
          const errMsg =
            typeof json === 'object' &&
            json !== null &&
            'error' in json &&
            typeof (json as { error?: unknown }).error === 'string'
              ? (json as { error: string }).error
              : 'Gagal memuat data rekonsiliasi.';
          setData(null);
          setLoadError(errMsg);
          return;
        }

        const payload = json as ReconcilePayload;
        setData(payload);

        if (payload.store_name && onStoreNameResolved) {
          onStoreNameResolved(payload.store_name);
        }

        const initialActual =
          payload.actual_cash_balance ?? payload.expected_cash_balance;

        const safeInitial = Math.max(0, Math.trunc(initialActual));
        setActualCashNum(safeInitial);
        setActualCashText(formatDots(safeInitial));
        setDiscrepancyNote(payload.difference_reason || '');
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setData(null);
        setLoadError('Tidak dapat terhubung ke server. Periksa koneksi internetmu.');
      } finally {
        setIsLoading(false);
      }
    },
    [onStoreNameResolved, router]
  );

  useEffect(() => {
    const controller = new AbortController();
    void loadReconciliation(selectedDate, controller.signal);
    return () => controller.abort();
  }, [selectedDate, loadReconciliation]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (previewUrl) {
        setPreviewUrl(null);
        return;
      }
      if (isDetailOpen) setIsDetailOpen(false);
      if (isConfirmOpen && !isLocking) setIsConfirmOpen(false);
      if (isSuccessOpen) setIsSuccessOpen(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isConfirmOpen, isDetailOpen, isLocking, isSuccessOpen, previewUrl]);

  const handleDateChange = (nextDate: string) => {
    if (!isValidYmd(nextDate)) return;
    setSelectedDate(nextDate);
    router.replace(
      `/daily-closing/konfirmasi-rekonsiliasi?date=${encodeURIComponent(
        nextDate
      )}`,
      { scroll: false }
    );
  };

  const handleActualInputChange = (raw: string) => {
    const digits = raw.replace(/\D/g, '');
    if (!digits) {
      setActualCashNum(0);
      setActualCashText('');
      return;
    }
    const parsed = Number(digits);
    if (!Number.isSafeInteger(parsed)) return;
    setActualCashNum(parsed);
    setActualCashText(formatDots(parsed));
  };

  const isClosed = data?.status === 'CLOSED';
  const isEmpty = data?.status === 'EMPTY';
  const expectedCash = data?.expected_cash_balance ?? 0;
  const effectiveActual = isClosed
    ? (data?.actual_cash_balance ?? actualCashNum)
    : actualCashNum;
  const cashDiff = isClosed
    ? (data?.cash_difference ?? effectiveActual - expectedCash)
    : effectiveActual - expectedCash;
  const isMatch = cashDiff === 0;

  const metricCards = useMemo(() => {
    if (!data) return [];
    const t = data.totals;
    return [
      {
        label: 'Kas Awal',
        value: data.opening_cash,
        sub: data.prev_closed_date
          ? `Dari CLOSED ${formatDateLabelId(data.prev_closed_date)}`
          : 'Belum ada CLOSED sebelumnya',
        subClass: 'text-[#5F7C82]',
      },
      {
        label: 'Penjualan',
        value: t.total_sales,
        sub: '+Kas • Tunai/Bank',
        subClass: 'text-[#2C8A4B]',
      },
      {
        label: 'Belanja Stok',
        value: t.total_inventory_purchase,
        sub: '−Kas • Tunai/Bank',
        subClass: 'text-[#9A554A]',
      },
      {
        label: 'Beban Operasional',
        value: t.total_operational_expense,
        sub: '−Kas • Tunai/Bank',
        subClass: 'text-[#9A554A]',
      },
      {
        label: 'Utang Baru (Tempo)',
        value: t.total_debt_created,
        sub: 'Non-Kas • Kewajiban',
        subClass: 'text-[#A66E12]',
      },
      {
        label: 'Pembayaran Utang',
        value: t.total_debt_paid,
        sub: '−Kas • Tunai/Bank',
        subClass: 'text-[#9A554A]',
      },
      {
        label: 'Modal Pemilik',
        value: t.total_owner_capital,
        sub: '+Kas • Tunai/Bank',
        subClass: 'text-[#2C8A4B]',
      },
      {
        label: 'Prive / Tarik Pribadi',
        value: t.total_prive,
        sub: '−Kas • Tunai/Bank',
        subClass: 'text-[#9A554A]',
      },
    ];
  }, [data]);

  const handleConfirmLock = async () => {
    if (!data || isClosed || isEmpty || isLocking) return;
    setIsLocking(true);
    setSaveError('');

    try {
      const res = await fetch('/api/daily-closings/reconcile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          closing_date: data.closing_date,
          actual_cash_balance: actualCashNum,
          difference_reason: isMatch ? null : discrepancyNote.trim() || null,
        }),
      });

      if (res.status === 401) {
        setIsLocking(false);
        setIsConfirmOpen(false);
        router.replace(
          `/login?redirectTo=${encodeURIComponent(
            '/daily-closing/konfirmasi-rekonsiliasi'
          )}`
        );
        return;
      }

      const json: unknown = await res.json();
      if (!res.ok) {
        const errMsg =
          typeof json === 'object' &&
          json !== null &&
          'error' in json &&
          typeof (json as { error?: unknown }).error === 'string'
            ? (json as { error: string }).error
            : 'Gagal mengunci Daily Closing.';
        setIsLocking(false);
        setIsConfirmOpen(false);
        setSaveError(errMsg);
        if (res.status === 409) {
          void loadReconciliation(data.closing_date);
        }
        return;
      }

      const parsedResult =
        typeof json === 'object' &&
        json !== null &&
        'result' in json &&
        typeof (json as { result?: unknown }).result === 'object'
          ? ((json as { result: CloseResultPayload }).result)
          : null;

      if (parsedResult) {
        setCloseResult(parsedResult);
        setData((prev) =>
          prev
            ? {
                ...prev,
                status: 'CLOSED',
                closing_id: parsedResult.closing_id,
                expected_cash_balance: parsedResult.expected_cash_balance,
                actual_cash_balance: parsedResult.actual_cash_balance,
                cash_difference: parsedResult.cash_difference,
                difference_reason: parsedResult.difference_reason,
                has_receipt_evidence: parsedResult.has_receipt_evidence,
                data_confidence: parsedResult.data_confidence,
                closed_at: parsedResult.closed_at,
                transactions: prev.transactions.map((tx) => ({
                  ...tx,
                  daily_closing_id:
                    tx.daily_closing_id || parsedResult.closing_id,
                })),
              }
            : prev
        );
        setActualCashNum(parsedResult.actual_cash_balance);
        setActualCashText(formatDots(parsedResult.actual_cash_balance));
        setDiscrepancyNote(parsedResult.difference_reason || '');

        window.dispatchEvent(
          new CustomEvent('sliku:us11-closed', {
            detail: {
              closing_date: parsedResult.closing_date,
              expected_cash: parsedResult.expected_cash_balance,
              actual_cash: parsedResult.actual_cash_balance,
              discrepancy_amount: parsedResult.cash_difference,
              status: 'CLOSED',
            },
          })
        );
        window.dispatchEvent(new Event('sliku:daily-closings-updated'));
      } else {
        void loadReconciliation(data.closing_date);
      }

      setIsLocking(false);
      setIsConfirmOpen(false);
      setIsSuccessOpen(true);
    } catch {
      setIsLocking(false);
      setIsConfirmOpen(false);
      setSaveError(
        'Gagal terhubung ke server saat mengunci Daily Closing. Data belum dikunci.'
      );
    }
  };

  const hasValidHeroReceipt = isSafeImageUrl(
    data?.receipt_summary.primary_image_url
  );

  return (
    <div
      className="flex-1 flex flex-col min-w-0 text-[#0F3E46] relative overflow-x-hidden"
      style={{
        background:
          'radial-gradient(circle at 88% 12%, rgba(202, 233, 218, 0.55) 0%, rgba(235, 245, 239, 0.15) 36%, transparent 60%), linear-gradient(125deg, #FBFBF6 0%, #F4F8F2 50%, #EAF3EE 100%)',
      }}
    >
      {/* Topbar */}
      <header className="h-16 bg-white/60 backdrop-blur-sm border-b border-[#0F4C54]/10 px-4 sm:px-8 flex items-center justify-between shrink-0 sticky top-0 z-30">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onOpenMobileSidebar}
            aria-label="Buka menu navigasi"
            className="lg:hidden p-2 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl border border-[#C6D8D5] text-[#0F4C54] hover:bg-white/80 cursor-pointer"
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
          <h1 className="text-lg sm:text-[19px] font-bold text-[#0F4C54] truncate">
            Konfirmasi Rekonsiliasi Kas
          </h1>
        </div>

        <button
          type="button"
          onClick={() => onNavigateMenu('profil-usaha', 'Profil Usaha')}
          className="text-xs sm:text-[13.5px] font-bold text-[#0F3E46] hover:opacity-80 transition cursor-pointer shrink-0 max-w-[160px] sm:max-w-[220px] truncate"
        >
          {storeName}
        </button>
      </header>

      <main className="px-4 sm:px-8 py-5 sm:py-6 max-w-[1120px] w-full flex-1">
        {/* Breadcrumb + Date Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs text-[#355860]"
          >
            <Link
              href="/dashboard"
              className="hover:text-[#0F3E46] transition-colors"
            >
              Beranda
            </Link>
            <span>›</span>
            <Link
              href={`/daily-closing?date=${encodeURIComponent(selectedDate)}`}
              className="hover:text-[#0F3E46] transition-colors"
            >
              Daily Closing
            </Link>
            <span>›</span>
            <strong className="text-[#0F3E46]">Konfirmasi Rekonsiliasi</strong>
          </nav>

          <label className="inline-flex items-center gap-2 bg-white/90 border border-[#CFE0DD] rounded-full px-3.5 py-1.5 text-xs font-semibold text-[#0F3E46]">
            <span className="text-[#5F7C82]">Tanggal:</span>
            <input
              type="date"
              value={selectedDate}
              max={getJakartaTodayYmd()}
              onChange={(e) => handleDateChange(e.target.value)}
              className="bg-transparent font-bold text-[#0F3E46] outline-none cursor-pointer"
            />
          </label>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="bg-white rounded-[22px] p-10 border border-[#DCE9E7] shadow-[0_14px_36px_rgba(15,70,78,0.07)] text-center text-sm font-semibold text-[#5F7C82]">
            Memuat data transaksi dan perhitungan rekonsiliasi...
          </div>
        )}

        {/* Load Error State */}
        {!isLoading && loadError && (
          <div
            role="alert"
            className="bg-white rounded-[22px] p-8 border border-[#F2C6C1] shadow-[0_14px_36px_rgba(15,70,78,0.07)] text-center max-w-xl mx-auto"
          >
            <h2 className="text-lg font-extrabold text-[#9A3412] mb-2">
              Gagal Memuat Rekonsiliasi
            </h2>
            <p className="text-sm text-[#355860] mb-5">{loadError}</p>
            <button
              type="button"
              onClick={() => void loadReconciliation(selectedDate)}
              className="px-6 py-2.5 rounded-full bg-[#0F4C54] hover:bg-[#0B363E] text-white text-sm font-bold transition cursor-pointer"
            >
              Coba Lagi
            </button>
          </div>
        )}

        {/* Empty State */}
        {!isLoading && !loadError && data && isEmpty && (
          <div className="bg-white rounded-[22px] p-8 sm:p-10 border border-[#DCE9E7] shadow-[0_14px_36px_rgba(15,70,78,0.07)] text-center max-w-xl mx-auto">
            <img
              src="/images/ciku-dashboard.png"
              alt="Maskot Ciku SLIKU"
              onError={(e) => {
                const target = e.currentTarget;
                if (target.src.endsWith('/images/ciku-dashboard.png')) {
                  target.src = '/images/ciku.png';
                }
              }}
              className="w-28 h-28 object-contain mx-auto mb-3"
            />
            <h2 className="text-xl font-extrabold text-[#0F474E] mb-2">
              Belum Ada Transaksi ({formatDateLabelId(data.closing_date)})
            </h2>
            <p className="text-sm text-[#355860] leading-relaxed mb-6">
              Catat transaksi harian (US-09) atau unggah foto nota OCR (US-10)
              terlebih dahulu sebelum melakukan konfirmasi rekonsiliasi kas.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link
                href={`/daily-closing?date=${encodeURIComponent(data.closing_date)}`}
                className="px-6 py-2.5 rounded-full bg-gradient-to-b from-[#135A63] to-[#0D444C] text-white text-sm font-bold transition"
              >
                Input Transaksi (US-09)
              </Link>
              <Link
                href={`/daily-closing?tab=ocr&date=${encodeURIComponent(
                  data.closing_date
                )}`}
                className="px-5 py-2.5 rounded-full border border-[#96B2B6] bg-white text-[#0F3E46] text-sm font-semibold transition hover:bg-[#F4F8F7]"
              >
                Upload Nota OCR (US-10)
              </Link>
            </div>
          </div>
        )}

        {/* Active / Closed Reconciliation */}
        {!isLoading && !loadError && data && !isEmpty && (
          <>
            {/* Hero Status Row */}
            <div className="flex items-end justify-between gap-4 mb-3.5">
              <div className="flex items-start gap-3.5">
                <div
                  className={`w-11 h-11 rounded-full text-white flex items-center justify-center font-extrabold text-xl shrink-0 ${
                    isClosed
                      ? 'bg-[#1D4F8A]'
                      : isMatch
                        ? 'bg-[#339B56]'
                        : 'bg-[#B45309]'
                  }`}
                >
                  {isClosed ? '🔒' : isMatch ? '✓' : '!'}
                </div>
                <div>
                  <h2 className="text-2xl sm:text-[30px] font-extrabold text-[#0F474E] leading-tight">
                    {isClosed
                      ? 'Buku Harian Dikunci (CLOSED)'
                      : isMatch
                        ? 'Saldo Sesuai (Match)'
                        : 'Terdapat Selisih Kas'}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#355860] mt-1">
                    {isClosed
                      ? `Rekapitulasi dan ${data.receipt_summary.total_transactions} transaksi tanggal ${formatDateLabelId(data.closing_date)} sudah terkunci${data.closed_at ? ` (${formatDateTimeId(data.closed_at)} WIB)` : ''}.`
                      : isMatch
                        ? 'Perhitungan sesuai dengan kas aktual. Data siap untuk ditutup dan dikunci.'
                        : 'Kas akhir aktual belum sesuai dengan perkiraan sistem. Periksa kembali atau tambahkan catatan.'}
                  </p>
                </div>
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
                className="hidden md:block h-[88px] w-auto object-contain shrink-0 select-none pointer-events-none"
              />
            </div>

            {saveError && (
              <div
                role="alert"
                className="mb-3.5 rounded-2xl bg-[#FDE8E5] border border-[#E6B8B3] px-4 py-3 text-xs sm:text-sm font-bold text-[#9A3412]"
              >
                {saveError}
              </div>
            )}

            {/* Main Card */}
            <section className="bg-white rounded-[22px] p-4 sm:p-5 border border-[#DCE9E7] shadow-[0_14px_36px_rgba(15,70,78,0.07)] flex flex-col gap-3.5">
              {/* 8 Account Group Metrics */}
              <div className="bg-[#EEF6F5] border border-[#DFECEA] rounded-2xl p-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div className="text-sm font-bold text-[#0F3E46]">
                    Rekap Transaksi per Kelompok Akun
                  </div>
                  <span className="text-xs font-semibold text-[#5F7C82]">
                    {data.receipt_summary.total_transactions} transaksi •{' '}
                    {formatDateLabelId(data.closing_date)}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                  {metricCards.map((item) => (
                    <div
                      key={item.label}
                      className="bg-white border border-[#E3ECEB] rounded-[13px] px-3 py-2.5"
                    >
                      <span className="block text-[11.5px] font-semibold text-[#355860]">
                        {item.label}
                      </span>
                      <strong className="block text-base font-extrabold text-[#0F3E46] mt-0.5 tabular-nums">
                        {formatRupiah(item.value)}
                      </strong>
                      <span
                        className={`block text-[10.5px] font-semibold mt-0.5 ${item.subClass}`}
                      >
                        {item.sub}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Calculation Strip */}
              <div
                className={`rounded-[15px] px-4 py-3.5 border ${
                  !isClosed && !isMatch
                    ? 'bg-[#FFFBF3] border-[#F5C98E]'
                    : 'bg-[#F6FAF8] border-[#E1ECEA]'
                }`}
              >
                <div className="grid grid-cols-1 md:grid-cols-[1fr_1.15fr_0.75fr_auto] gap-4 items-center">
                  <div>
                    <span className="block text-[11.5px] font-semibold text-[#355860]">
                      Perkiraan Kas Akhir
                    </span>
                    <strong className="text-xl font-extrabold text-[#0F3E46] tabular-nums">
                      {formatRupiah(expectedCash)}
                    </strong>
                  </div>

                  <div>
                    <label
                      htmlFor="actualCashInput"
                      className="block text-xs font-bold text-[#0F3E46]"
                    >
                      Kas Akhir Aktual *
                    </label>
                    <div className="flex items-center bg-white border-[1.5px] border-[#B6CFCF] rounded-[10px] h-[38px] overflow-hidden mt-1">
                      <span className="px-2.5 bg-[#F4F8F7] border-r border-[#E1ECEA] text-[13px] font-semibold text-[#5F7C82] h-full flex items-center">
                        Rp
                      </span>
                      <input
                        id="actualCashInput"
                        type="text"
                        inputMode="numeric"
                        value={isClosed ? formatDots(effectiveActual) : actualCashText}
                        disabled={isClosed || isLocking}
                        placeholder="0"
                        onChange={(e) => handleActualInputChange(e.target.value)}
                        className="w-full h-full border-none outline-none px-2.5 text-base font-bold text-[#0F3E46] tabular-nums disabled:bg-[#F4F8F7] disabled:text-[#5F7C82]"
                      />
                    </div>
                  </div>

                  <div>
                    <span className="block text-[11.5px] font-semibold text-[#355860]">
                      Selisih Kas
                    </span>
                    <strong
                      className={`text-lg font-extrabold tabular-nums ${
                        isMatch ? 'text-[#1F7A3E]' : 'text-[#B45309]'
                      }`}
                    >
                      {formatSignedRupiah(cashDiff)}
                    </strong>
                  </div>

                  <span
                    className={`inline-flex items-center justify-center px-4 py-2 rounded-full text-[13px] font-bold whitespace-nowrap border ${
                      isClosed
                        ? 'bg-[#E6EEF8] border-[#C1D4EB] text-[#1D4F8A]'
                        : isMatch
                          ? 'bg-[#E1F3E6] border-[#C4E6CE] text-[#1F7A3E]'
                          : 'bg-[#FFF4E6] border-[#F5C98E] text-[#B45309]'
                    }`}
                  >
                    {isClosed
                      ? 'Terkunci (CLOSED)'
                      : isMatch
                        ? 'Status Match'
                        : 'Ada Selisih'}
                  </span>
                </div>

                <div className="mt-2 text-[11px] text-[#5F7C82] tabular-nums">
                  (Kas Awal + Masuk) − Keluar = {formatDots(data.opening_cash)} +{' '}
                  {formatDots(data.totals.total_cash_in)} −{' '}
                  {formatDots(data.totals.total_cash_out)} ={' '}
                  {formatDots(expectedCash)}
                </div>
              </div>

              {/* Discrepancy Note */}
              {(!isClosed && !isMatch) || (isClosed && Boolean(data.difference_reason)) ? (
                <div className="bg-[#FFF4E6] border border-[#F5C98E] rounded-[14px] px-4 py-3.5">
                  <label
                    htmlFor="discrepancyNote"
                    className="block text-[13px] font-bold text-[#92400E]"
                  >
                    Catatan Penjelasan Selisih (opsional)
                  </label>
                  <textarea
                    id="discrepancyNote"
                    value={discrepancyNote}
                    disabled={isClosed || isLocking}
                    maxLength={500}
                    onChange={(e) => setDiscrepancyNote(e.target.value)}
                    placeholder="Contoh: Selisih uang receh kembalian pelanggan sore hari..."
                    className="w-full min-h-[64px] mt-1.5 p-2.5 rounded-[10px] border border-[#EBC182] bg-white text-[13px] text-[#0F3E46] outline-none disabled:bg-[#FFF9F0]"
                  />
                </div>
              ) : null}

              {/* Proof Summary Box */}
              <div className="bg-white border border-[#E1ECEA] rounded-[15px] px-4 py-3 flex items-center justify-between gap-3 flex-wrap">
                <div className="flex items-center gap-3 flex-wrap">
                  <div className="w-[84px] h-[54px] rounded-lg bg-[#EAE4D7] border border-[#D3CCBA] flex items-center justify-center text-[10px] font-bold text-[#4A463E] overflow-hidden shrink-0">
                    {hasValidHeroReceipt ? (
                      <img
                        src={data.receipt_summary.primary_image_url as string}
                        alt="Pratinjau nota"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span>{data.has_receipt_evidence ? 'NOTA OCR' : 'MANDIRI'}</span>
                    )}
                  </div>

                  <div>
                    <div className="text-sm font-bold text-[#0F3E46]">
                      Ringkasan Bukti Transaksi Hari Ini
                    </div>
                    <div className="text-[12.5px] text-[#355860]">
                      {data.receipt_summary.with_receipt_count} dari{' '}
                      {data.receipt_summary.total_transactions} transaksi dengan
                      foto nota ({data.has_receipt_evidence ? 'V2' : 'V1'}) •{' '}
                      {data.receipt_summary.manual_count} catatan mandiri (V1)
                    </div>
                    <div className="text-[11px] text-[#5F7C82]">
                      {data.receipt_summary.receipt_uploads_count} unggahan nota OCR •{' '}
                      {formatDateSlashId(data.closing_date)}
                    </div>
                  </div>

                  <span
                    className={`px-3 py-1 rounded-full text-[11.5px] font-bold border ${
                      data.has_receipt_evidence
                        ? 'bg-[#E1F3E6] border-[#C4E6CE] text-[#1F7A3E]'
                        : 'bg-[#EEF2F1] border-[#D3DFDC] text-[#496165]'
                    }`}
                  >
                    {data.has_receipt_evidence
                      ? `${data.data_confidence} • Dengan Bukti`
                      : `${data.data_confidence} • Catatan Mandiri`}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setIsDetailOpen(true)}
                  className="bg-white border-[1.25px] border-[#96B2B6] text-[#0F3E46] px-4 py-2 rounded-full text-[13px] font-semibold hover:bg-[#F4F8F7] transition cursor-pointer"
                >
                  Lihat Detail
                </button>
              </div>

              {/* Actions Row */}
              <div className="flex justify-end gap-2.5 flex-wrap pt-1">
                {!isClosed && (
                  <Link
                    href={`/daily-closing?mode=edit&step=us-09&date=${encodeURIComponent(
                      data.closing_date
                    )}`}
                    className="bg-white border-[1.25px] border-[#96B2B6] text-[#0F3E46] px-[18px] py-2 rounded-full text-[13px] font-semibold inline-flex items-center hover:bg-[#F4F8F7] transition"
                  >
                    Ubah Data
                  </Link>
                )}

                <Link
                  href={`/daily-closing?date=${encodeURIComponent(
                    data.closing_date
                  )}`}
                  className="bg-white border-[1.25px] border-[#96B2B6] text-[#0F3E46] px-[18px] py-2 rounded-full text-[13px] font-semibold inline-flex items-center hover:bg-[#F4F8F7] transition"
                >
                  Kembali
                </Link>

                <button
                  type="button"
                  disabled={isClosed || isLocking}
                  onClick={() => setIsConfirmOpen(true)}
                  className="bg-gradient-to-b from-[#135A63] to-[#0D444C] text-white px-5 py-2.5 rounded-full text-[13px] font-bold inline-flex items-center gap-1.5 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer transition"
                >
                  <span>
                    {isClosed
                      ? 'Sudah Dikunci (CLOSED)'
                      : 'Tutup Buku & Kunci Hari Ini →'}
                  </span>
                </button>
              </div>
            </section>
          </>
        )}
      </main>

      {/* Modal Detail Transaksi */}
      {isDetailOpen && data && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setIsDetailOpen(false)}
          className="fixed inset-0 bg-[#0B363E]/50 z-50 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-[20px] max-w-lg w-full p-5 sm:p-6 shadow-2xl max-h-[85vh] flex flex-col"
          >
            <h3 className="text-lg font-extrabold text-[#0F3E46] mb-1">
              Detail {data.receipt_summary.total_transactions} Transaksi (
              {formatDateLabelId(data.closing_date)})
            </h3>
            <p className="text-[12.5px] text-[#355860] mb-3">
              {data.receipt_summary.with_receipt_count} transaksi berbukti
              nota/OCR (V2, US-10) • {data.receipt_summary.manual_count} catatan
              mandiri (V1, US-09).
            </p>

            <div className="bg-[#F4F9F8] border border-[#DFECEA] rounded-xl p-3 space-y-2 overflow-y-auto flex-1 text-[12.5px]">
              {data.transactions.map((tx) => {
                const inflow = isInflowTx(tx);
                const isTempo = tx.payment_method === 'TEMPO_UTANG';
                return (
                  <div
                    key={tx.id}
                    className="flex items-start justify-between gap-3 border-b border-[#E3ECEB] pb-2 last:border-b-0 last:pb-0"
                  >
                    <div className="min-w-0">
                      <div className="font-bold text-[#0F3E46] truncate">
                        {tx.item_name}
                      </div>
                      <div className="text-[11px] text-[#5F7C82] mt-0.5 flex flex-wrap items-center gap-1.5">
                        <span>
                          {getCategoryLabel(
                            tx.account_category,
                            tx.payment_method
                          )}
                        </span>
                        <span>•</span>
                        <span>{getPaymentLabel(tx.payment_method)}</span>
                        <span>•</span>
                        <span
                          className={
                            tx.has_receipt
                              ? 'text-[#1F7A3E] font-bold'
                              : 'font-semibold'
                          }
                        >
                          {tx.has_receipt ? 'V2' : 'V1'}
                        </span>
                        {tx.receipt_image_url && (
                          <button
                            type="button"
                            onClick={() => setPreviewUrl(tx.receipt_image_url)}
                            className="underline text-[#0F4C54] font-semibold cursor-pointer"
                          >
                            Lihat Nota
                          </button>
                        )}
                      </div>
                    </div>
                    <strong
                      className={`shrink-0 tabular-nums ${
                        isTempo
                          ? 'text-[#A66E12]'
                          : inflow
                            ? 'text-[#2C8A4B]'
                            : 'text-[#9A554A]'
                      }`}
                    >
                      {isTempo
                        ? formatRupiah(tx.amount)
                        : inflow
                          ? `+${formatRupiah(tx.amount)}`
                          : `−${formatRupiah(tx.amount)}`}
                    </strong>
                  </div>
                );
              })}
            </div>

            <div className="flex items-center justify-between gap-2 flex-wrap mt-4">
              <Link
                href={`/daily-closing?tab=ocr&date=${encodeURIComponent(
                  data.closing_date
                )}`}
                className="bg-white border-[1.25px] border-[#96B2B6] text-[#0F3E46] px-4 py-2 rounded-full text-[13px] font-semibold hover:bg-[#F4F8F7] transition"
              >
                Buka Upload OCR (US-10)
              </Link>
              <button
                type="button"
                onClick={() => setIsDetailOpen(false)}
                className="bg-gradient-to-b from-[#135A63] to-[#0D444C] text-white px-5 py-2 rounded-full text-[13px] font-bold cursor-pointer"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Pratinjau Foto Nota */}
      {previewUrl && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setPreviewUrl(null)}
          className="fixed inset-0 bg-black/70 z-[60] flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl p-4 max-w-xl w-full space-y-3"
          >
            <img
              src={previewUrl}
              alt="Foto bukti nota"
              className="w-full max-h-[70vh] object-contain rounded-xl bg-[#F4F8F7]"
            />
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setPreviewUrl(null)}
                className="px-5 py-2 rounded-full bg-[#0F4C54] text-white text-xs font-bold cursor-pointer"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Konfirmasi Kunci */}
      {isConfirmOpen && data && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => {
            if (!isLocking) setIsConfirmOpen(false);
          }}
          className="fixed inset-0 bg-[#0B363E]/50 z-50 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-[20px] max-w-[480px] w-full p-6 shadow-2xl"
          >
            <h3 className="text-lg font-extrabold text-[#0F3E46] mb-1.5">
              Tutup Buku &amp; Kunci Hari Ini?
            </h3>
            <p className="text-[12.5px] text-[#355860]">
              Status berubah menjadi <strong>CLOSED</strong> dan seluruh{' '}
              {data.receipt_summary.total_transactions} transaksi tanggal{' '}
              {formatDateLabelId(data.closing_date)} terkunci untuk Riwayat &amp;
              Credit Scoring.
            </p>

            <div className="bg-[#F4F9F8] border border-[#DFECEA] rounded-xl p-3 my-4 text-[12.5px] space-y-1.5">
              <div className="flex justify-between gap-2">
                <span>Perkiraan Kas Akhir</span>
                <strong className="tabular-nums">
                  {formatRupiah(expectedCash)}
                </strong>
              </div>
              <div className="flex justify-between gap-2">
                <span>Kas Akhir Aktual</span>
                <strong className="tabular-nums">
                  {formatRupiah(actualCashNum)}
                </strong>
              </div>
              <div className="flex justify-between gap-2">
                <span>Selisih Kas</span>
                <strong
                  className={`tabular-nums ${
                    isMatch ? 'text-[#1F7A3E]' : 'text-[#B45309]'
                  }`}
                >
                  {formatSignedRupiah(cashDiff)}
                </strong>
              </div>
              {!isMatch && (
                <div className="flex justify-between gap-2">
                  <span>Catatan</span>
                  <strong className="text-right max-w-[60%] break-words">
                    {discrepancyNote.trim() || '(tidak diisi)'}
                  </strong>
                </div>
              )}
            </div>

            <div className="flex justify-end gap-2">
              <button
                type="button"
                disabled={isLocking}
                onClick={() => setIsConfirmOpen(false)}
                className="bg-white border-[1.25px] border-[#96B2B6] text-[#0F3E46] px-4 py-2 rounded-full text-[13px] font-semibold cursor-pointer disabled:opacity-50"
              >
                Periksa Kembali
              </button>
              <button
                type="button"
                disabled={isLocking}
                onClick={() => void handleConfirmLock()}
                className="bg-gradient-to-b from-[#135A63] to-[#0D444C] text-white px-5 py-2 rounded-full text-[13px] font-bold cursor-pointer disabled:opacity-60"
              >
                {isLocking ? 'Mengunci...' : 'Ya, Tutup Buku & Kunci'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Sukses */}
      {isSuccessOpen && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setIsSuccessOpen(false)}
          className="fixed inset-0 bg-[#0B363E]/50 z-50 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-[20px] max-w-[480px] w-full p-6 shadow-2xl"
          >
            <h3 className="text-lg font-extrabold text-[#1F7A3E] mb-1.5">
              Tutup Buku Berhasil Dikunci
            </h3>
            <p className="text-[12.5px] text-[#355860]">
              Tersimpan sebagai <strong>CLOSED</strong> di Supabase
              {closeResult
                ? ` (${closeResult.locked_transaction_count} transaksi dikunci • ${closeResult.data_confidence}).`
                : '.'}
            </p>
            <div className="flex justify-end gap-2 flex-wrap mt-4">
              <button
                type="button"
                onClick={() => setIsSuccessOpen(false)}
                className="bg-white border-[1.25px] border-[#96B2B6] text-[#0F3E46] px-4 py-2 rounded-full text-[13px] font-semibold cursor-pointer"
              >
                Tutup
              </button>
              <Link
                href="/riwayat"
                className="bg-white border-[1.25px] border-[#96B2B6] text-[#0F3E46] px-4 py-2 rounded-full text-[13px] font-semibold"
              >
                Lihat Riwayat
              </Link>
              <Link
                href="/credit-scoring"
                className="bg-gradient-to-b from-[#135A63] to-[#0D444C] text-white px-5 py-2 rounded-full text-[13px] font-bold"
              >
                Ke Credit Scoring →
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}