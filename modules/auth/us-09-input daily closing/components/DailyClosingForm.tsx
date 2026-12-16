'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ACCOUNT_CATEGORY_OPTIONS,
  PAYMENT_METHOD_OPTIONS,
  formatRupiah,
  getAccountCategoryLabel,
  getAccountFlowType,
  getPaymentMethodLabel,
  isTempoAllowed,
  type AccountCategory,
  type PaymentMethod,
} from '@/lib/accounting/journalMapper';
import type {
  DailyClosingFormProps,
  DailySummaryMetrics,
  TransactionRecord,
} from '../types/transaction';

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

function formatDisplayDate(isoDate: string): string {
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  const [year, month, day] = parts;
  const monthIdx = Number(month) - 1;
  return `${Number(day)} ${INDONESIAN_MONTHS[monthIdx] ?? month} ${year}`;
}

function formatDisplayTime(isoTimestamp: string): string {
  const dateObj = new Date(isoTimestamp);
  if (Number.isNaN(dateObj.getTime())) return '';
  const hours = String(dateObj.getHours()).padStart(2, '0');
  const minutes = String(dateObj.getMinutes()).padStart(2, '0');
  return `${hours}.${minutes}`;
}

function calculateDailySummary(
  transactions: TransactionRecord[]
): DailySummaryMetrics {
  return transactions.reduce<DailySummaryMetrics>(
    (acc, item) => {
      const flowType = getAccountFlowType(item.account_category);
      if (flowType === 'income') {
        acc.totalIncome += Number(item.amount);
      } else if (flowType === 'expense') {
        acc.totalExpense += Number(item.amount);
      }
      acc.totalCount += 1;
      return acc;
    },
    { totalIncome: 0, totalExpense: 0, totalCount: 0 }
  );
}

type IconName =
  | 'home'
  | 'calendar'
  | 'store'
  | 'history'
  | 'scoring'
  | 'user'
  | 'logout'
  | 'bell'
  | 'menu'
  | 'close'
  | 'chevron-down'
  | 'pencil'
  | 'camera'
  | 'lock'
  | 'file-pen'
  | 'cart'
  | 'banknote'
  | 'landmark'
  | 'clock'
  | 'info'
  | 'save'
  | 'check'
  | 'chart'
  | 'arrow-up'
  | 'arrow-down'
  | 'list'
  | 'arrow-right'
  | 'check-circle';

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
    case 'calendar':
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="18" rx="2" />
          <path d="M16 2v4M8 2v4M3 10h18" />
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
    case 'pencil':
      return (
        <svg {...common}>
          <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
        </svg>
      );
    case 'camera':
      return (
        <svg {...common}>
          <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3Z" />
          <circle cx="12" cy="13" r="3" />
        </svg>
      );
    case 'lock':
      return (
        <svg {...common}>
          <rect x="3" y="11" width="18" height="11" rx="2" />
          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        </svg>
      );
    case 'file-pen':
      return (
        <svg {...common}>
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
          <path d="M14 2v6h6M9 15h6M9 11h3" />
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
    case 'banknote':
      return (
        <svg {...common}>
          <rect x="2" y="6" width="20" height="12" rx="2" />
          <circle cx="12" cy="12" r="2" />
          <path d="M6 12h.01M18 12h.01" />
        </svg>
      );
    case 'landmark':
      return (
        <svg {...common}>
          <path d="M3 22h18M6 18v-7M10 18v-7M14 18v-7M18 18v-7M12 2l8 5H4l8-5Z" />
        </svg>
      );
    case 'clock':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="10" />
          <path d="M12 6v6l4 2" />
        </svg>
      );
    case 'info':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="10" />
          <path d="M12 16v-4M12 8h.01" />
        </svg>
      );
    case 'save':
      return (
        <svg {...common}>
          <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2Z" />
          <path d="M17 21v-8H7v8M7 3v5h8" />
        </svg>
      );
    case 'check':
      return (
        <svg {...common} strokeWidth={3}>
          <path d="M20 6 9 17l-5-5" />
        </svg>
      );
    case 'chart':
      return (
        <svg {...common}>
          <path d="M18 20V10M12 20V4M6 20v-6" />
        </svg>
      );
    case 'arrow-up':
      return (
        <svg {...common} strokeWidth={2.5}>
          <path d="M12 19V5M5 12l7-7 7 7" />
        </svg>
      );
    case 'arrow-down':
      return (
        <svg {...common} strokeWidth={2.5}>
          <path d="M12 5v14M19 12l-7 7-7-7" />
        </svg>
      );
    case 'list':
      return (
        <svg {...common} strokeWidth={2.5}>
          <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" />
        </svg>
      );
    case 'arrow-right':
      return (
        <svg {...common}>
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      );
    case 'check-circle':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="10" />
          <path d="m9 12 2 2 4-4" />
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

function SikuMascotBanner() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="hidden md:flex items-end justify-end relative select-none pointer-events-none pr-4">
      {/* Latar daun mint lembut sesuai mockup */}
      <div className="absolute -top-6 right-0 w-72 h-44 bg-gradient-to-bl from-[#CDEEE0]/80 via-[#E2F5EC]/50 to-transparent rounded-full blur-xl" />

      {!imgFailed ? (
        <img
          src="/images/siku-mascot.png"
          alt="Maskot Siku SLIKU"
          onError={() => setImgFailed(true)}
          className="relative z-10 h-36 w-auto object-contain drop-shadow-sm"
        />
      ) : (
        /* Fallback ilustrasi Siku memegang papan catatan */
        <svg
          className="relative z-10 h-36 w-48"
          viewBox="0 0 220 160"
          fill="none"
        >
          {/* Daun dekoratif */}
          <ellipse
            cx="48"
            cy="128"
            rx="28"
            ry="14"
            transform="rotate(-25 48 128)"
            fill="#BFE8D4"
          />
          <ellipse
            cx="176"
            cy="122"
            rx="30"
            ry="15"
            transform="rotate(20 176 122)"
            fill="#BFE8D4"
          />
          {/* Ekor tupai biru-toska */}
          <path
            d="M142 135c28 0 46-22 44-48-2-24-22-36-38-26-12 8-10 24 2 28 8 3 12-4 8-10"
            fill="#38B2AC"
            stroke="#1D7A78"
            strokeWidth="3"
            strokeLinecap="round"
          />
          {/* Badan */}
          <ellipse cx="114" cy="116" rx="28" ry="30" fill="#4FD1C5" />
          <ellipse cx="110" cy="118" rx="18" ry="22" fill="#E6FFFA" />
          {/* Kepala */}
          <circle cx="112" cy="66" r="28" fill="#4FD1C5" />
          {/* Telinga */}
          <ellipse cx="93" cy="40" rx="8" ry="13" fill="#319795" />
          <ellipse cx="131" cy="40" rx="8" ry="13" fill="#319795" />
          {/* Wajah */}
          <ellipse cx="112" cy="72" rx="21" ry="17" fill="#E6FFFA" />
          <circle cx="103" cy="64" r="4.5" fill="#0A434A" />
          <circle cx="121" cy="64" r="4.5" fill="#0A434A" />
          <circle cx="104.5" cy="62.5" r="1.5" fill="#FFFFFF" />
          <circle cx="122.5" cy="62.5" r="1.5" fill="#FFFFFF" />
          <ellipse cx="112" cy="71" rx="3" ry="2" fill="#234E52" />
          <path
            d="M106 76c3 4 9 4 12 0"
            stroke="#0A434A"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          {/* Papan Checklist */}
          <rect
            x="78"
            y="95"
            width="42"
            height="50"
            rx="7"
            transform="rotate(-8 78 95)"
            fill="#FFFFFF"
            stroke="#219A82"
            strokeWidth="3"
          />
          <line
            x1="88"
            y1="108"
            x2="110"
            y2="105"
            stroke="#219A82"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <line
            x1="90"
            y1="118"
            x2="112"
            y2="115"
            stroke="#219A82"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <line
            x1="92"
            y1="128"
            x2="108"
            y2="126"
            stroke="#219A82"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          {/* Garis ekspresi */}
          <line
            x1="68"
            y1="54"
            x2="78"
            y2="58"
            stroke="#ECC94B"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <line
            x1="65"
            y1="66"
            x2="76"
            y2="67"
            stroke="#ECC94B"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      )}
    </div>
  );
}

const NAV_ITEMS: Array<{
  label: string;
  href: string;
  icon: IconName;
  active?: boolean;
}> = [
  { label: 'Beranda', href: '/dashboard', icon: 'home' },
  {
    label: 'Daily Closing',
    href: '/daily-closing',
    icon: 'calendar',
    active: true,
  },
  { label: 'Profil Usaha', href: '/profil-usaha', icon: 'store' },
  { label: 'Riwayat', href: '/riwayat', icon: 'history' },
  { label: 'Credit Scoring', href: '/credit-scoring', icon: 'scoring' },
];

export default function DailyClosingForm({
  merchantName,
  initialDate,
  initialTransactions,
  initialClosingStatus = 'OPEN',
  receiptUploadSlot,
}: DailyClosingFormProps) {
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [selectedDate, setSelectedDate] = useState<string>(initialDate);
  const [inputMode, setInputMode] = useState<'manual' | 'receipt'>('manual');
  const [closingStatus, setClosingStatus] = useState<'OPEN' | 'CLOSED'>(
    initialClosingStatus
  );
  const [transactions, setTransactions] =
    useState<TransactionRecord[]>(initialTransactions);

  const [accountCategory, setAccountCategory] =
    useState<AccountCategory>('PERSEDIAAN_STOK');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('TUNAI');
  const [itemName, setItemName] = useState<string>('');
  const [rawAmountDigits, setRawAmountDigits] = useState<string>('');

  const [fieldErrors, setFieldErrors] = useState<{
    accountCategory?: string;
    paymentMethod?: string;
    itemName?: string;
    amount?: string;
  }>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isLoadingDate, setIsLoadingDate] = useState<boolean>(false);

  const summary = useMemo(
    () => calculateDailySummary(transactions),
    [transactions]
  );

  const formattedAmountInput = useMemo(() => {
    if (!rawAmountDigits) return '';
    return Number(rawAmountDigits).toLocaleString('id-ID');
  }, [rawAmountDigits]);

  const showTempoWarning =
    paymentMethod === 'TEMPO_UTANG' && isTempoAllowed(accountCategory);

  const isClosed = closingStatus === 'CLOSED';

  async function handleLogout() {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
    } catch {
      // Abaikan jika endpoint berbeda, tetap arahkan ke /login
    }
    router.push('/login');
  }

  async function handleDateChange(newDate: string) {
    if (!newDate) return;
    setSelectedDate(newDate);
    setIsLoadingDate(true);
    setServerError(null);

    try {
      const response = await fetch(
        `/api/transactions?date=${encodeURIComponent(newDate)}`
      );
      const data = await response.json();
      if (response.ok) {
        setTransactions(data.transactions ?? []);
        setClosingStatus(data.closingStatus ?? 'OPEN');
      }
    } catch {
      setServerError('Gagal memuat data transaksi untuk tanggal yang dipilih.');
    } finally {
      setIsLoadingDate(false);
    }
  }

  function handleCategoryChange(nextCategory: AccountCategory) {
    setAccountCategory(nextCategory);
    setFieldErrors((prev) => ({ ...prev, accountCategory: undefined }));

    if (paymentMethod === 'TEMPO_UTANG' && !isTempoAllowed(nextCategory)) {
      setPaymentMethod('TUNAI');
    }
  }

  function handleAmountChange(value: string) {
    const digitsOnly = value.replace(/\D/g, '');
    setRawAmountDigits(digitsOnly);
    if (Number(digitsOnly) > 0) {
      setFieldErrors((prev) => ({ ...prev, amount: undefined }));
    }
  }

  function resetForm() {
    setItemName('');
    setRawAmountDigits('');
    setFieldErrors({});
    setServerError(null);
  }

  function validateForm(): boolean {
    const errors: {
      accountCategory?: string;
      paymentMethod?: string;
      itemName?: string;
      amount?: string;
    } = {};

    if (!accountCategory) {
      errors.accountCategory = 'Kategori akun wajib dipilih.';
    }
    if (!paymentMethod) {
      errors.paymentMethod = 'Metode pembayaran wajib dipilih.';
    }
    if (!itemName.trim()) {
      errors.itemName = 'Nama item / keterangan wajib diisi.';
    }
    const numericAmount = Number(rawAmountDigits);
    if (!rawAmountDigits || Number.isNaN(numericAmount) || numericAmount <= 0) {
      errors.amount = 'Nominal harus diisi dan lebih dari Rp0.';
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setServerError(null);

    if (isClosed) {
      setServerError(
        'Tutup buku pada tanggal ini sudah dikunci (CLOSED). Pilih tanggal aktif untuk mencatat transaksi baru.'
      );
      return;
    }

    if (!validateForm()) return;

    setIsSubmitting(true);
    const numericAmount = Number(rawAmountDigits);

    try {
      const response = await fetch('/api/transactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          transactionDate: selectedDate,
          accountCategory,
          paymentMethod,
          itemName: itemName.trim(),
          amount: numericAmount,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        setServerError(result.error ?? 'Gagal menyimpan transaksi.');
        return;
      }

      const savedTx: TransactionRecord = {
        id: result.transaction.id,
        transaction_date: result.transaction.transaction_date,
        account_category: result.transaction.account_category,
        payment_method: result.transaction.payment_method,
        item_name: result.transaction.item_name,
        amount: Number(result.transaction.amount),
        receipt_image_url: result.transaction.receipt_image_url ?? null,
        created_at: result.transaction.created_at,
      };

      setTransactions((prev) => [savedTx, ...prev]);
      resetForm();

      setToastMessage(
        `Transaksi "${savedTx.item_name}" (${formatRupiah(savedTx.amount)}) berhasil disimpan.`
      );
      setTimeout(() => setToastMessage(null), 3500);
    } catch {
      setServerError('Terjadi gangguan jaringan. Silakan coba lagi.');
    } finally {
      setIsSubmitting(false);
    }
  }

  const SidebarContent = (
    <div className="flex flex-col justify-between h-full relative overflow-hidden">
      {/* Bagian Atas: Logo & Menu */}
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

      {/* Bagian Bawah: Profil Usaha & Keluar */}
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
                {merchantName}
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

      {/* Aksen daun hijau lembut di sudut kiri bawah sidebar */}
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
          {merchantName}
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
        {/* Top Utility Bar Desktop (Lonceng + Nama Usaha) */}
        <div className="hidden lg:flex items-center justify-end gap-4 px-8 pt-4">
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
            <span>{merchantName}</span>
            <SvgIcon name="chevron-down" className="w-4 h-4 text-[#577378]" />
          </Link>
        </div>

        {/* Workspace Container */}
        <div className="w-full max-w-[1160px] mx-auto px-4 sm:px-8 pt-4 lg:pt-1 pb-10">
          {/* Header Judul + Kontrol + Maskot Siku */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-5">
            <div className="space-y-4">
              <div>
                <h1 className="text-[28px] sm:text-[34px] font-extrabold text-[#0A434A] tracking-tight leading-tight">
                  Catat Transaksi
                </h1>
                <p className="text-sm sm:text-[15px] text-[#0E3940]/85 font-medium mt-1">
                  Catat pemasukan dan pengeluaran usaha Anda.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {/* Date Picker Pill */}
                <label className="min-h-[42px] inline-flex items-center gap-2.5 bg-white hover:bg-[#F6FBF8] border border-[#D4E2DC] text-[#0A434A] text-xs sm:text-sm font-bold px-4 py-2 rounded-full cursor-pointer transition shadow-2xs">
                  <SvgIcon
                    name="calendar"
                    className="w-4 h-4 text-[#0A434A]"
                  />
                  <span>{formatDisplayDate(selectedDate)}</span>
                  <SvgIcon
                    name="chevron-down"
                    className="w-4 h-4 text-[#577378]"
                  />
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => handleDateChange(e.target.value)}
                    className="sr-only"
                    aria-label="Pilih tanggal transaksi"
                  />
                </label>

                {/* Mode Switcher Pill */}
                <div className="inline-flex items-center bg-white border border-[#D4E2DC] rounded-full p-1 shadow-2xs">
                  <button
                    type="button"
                    onClick={() => setInputMode('manual')}
                    className={`min-h-[36px] inline-flex items-center gap-2 text-xs sm:text-sm font-bold px-4 py-1.5 rounded-full transition ${
                      inputMode === 'manual'
                        ? 'bg-[#0A434A] text-white'
                        : 'text-[#0A434A] hover:bg-[#F2F8F5]'
                    }`}
                  >
                    <SvgIcon name="pencil" className="w-3.5 h-3.5" />
                    <span>Input Manual</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setInputMode('receipt')}
                    className={`min-h-[36px] inline-flex items-center gap-2 text-xs sm:text-sm font-bold px-4 py-1.5 rounded-full transition ${
                      inputMode === 'receipt'
                        ? 'bg-[#0A434A] text-white'
                        : 'text-[#0A434A] hover:bg-[#F2F8F5]'
                    }`}
                  >
                    <SvgIcon name="camera" className="w-3.5 h-3.5" />
                    <span>Unggah Foto Nota</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Maskot Siku di Sisi Kanan Header */}
            <SikuMascotBanner />
          </div>

          {isClosed && (
            <div className="mb-5 rounded-2xl bg-amber-50 border border-amber-300 px-4 py-3.5 flex items-center gap-3 text-xs sm:text-sm text-amber-900 font-semibold">
              <SvgIcon
                name="lock"
                className="w-4 h-4 shrink-0 text-amber-700"
              />
              <span>
                Buku kas tanggal {formatDisplayDate(selectedDate)} sudah ditutup
                (<strong>CLOSED</strong>). Pilih tanggal aktif untuk mencatat
                transaksi baru.
              </span>
            </div>
          )}

          {/* Grid Utama 2 Kolom */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* KOLOM KIRI (7 Kolom) */}
            <div className="lg:col-span-7 space-y-3.5">
              <div className="bg-white rounded-[24px] p-5 sm:p-7 shadow-[0_6px_24px_-4px_rgba(10,67,74,0.06)] border border-[#E1EAE5]">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-9 h-9 rounded-full bg-[#DCF1E7] text-[#0F7A6A] flex items-center justify-center shrink-0">
                    <SvgIcon name="file-pen" className="w-5 h-5" />
                  </div>
                  <h2 className="text-lg sm:text-xl font-extrabold text-[#0A434A] tracking-tight">
                    Detail Transaksi
                  </h2>
                </div>

                {inputMode === 'receipt' && (
                  <div className="mb-5">
                    {receiptUploadSlot ?? (
                      <div className="rounded-2xl border-2 border-dashed border-[#B7DFC9] bg-[#F4FBF7] p-5 text-center">
                        <p className="text-xs sm:text-sm font-bold text-[#0A434A]">
                          Mode Unggah Foto Nota (US-10)
                        </p>
                        <p className="text-xs text-[#577378] mt-1">
                          Setelah nota dipindai melalui OCR, item akan muncul
                          untuk dikonfirmasi dan disimpan ke pencatatan harian.
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {serverError && (
                  <div className="mb-4 rounded-xl bg-[#FCE4E8] border border-[#9E1936]/30 px-4 py-3 text-xs sm:text-sm font-semibold text-[#9E1936]">
                    {serverError}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  {/* 1. Kategori Akun * */}
                  <div>
                    <label
                      htmlFor="accountCategory"
                      className="block text-xs sm:text-sm font-bold text-[#0A434A] mb-1.5"
                    >
                      Kategori Akun <span className="text-red-500">*</span>
                    </label>
                    <div
                      className={`relative flex items-center rounded-xl border bg-white overflow-hidden transition ${
                        fieldErrors.accountCategory
                          ? 'border-red-500'
                          : 'border-[#CBD8D2] focus-within:border-[#219A82] focus-within:ring-2 focus-within:ring-[#219A82]/15'
                      }`}
                    >
                      <div className="w-11 h-11 flex items-center justify-center text-[#0A434A] border-r border-[#E4ECE8] bg-[#FAFDFB] shrink-0">
                        <SvgIcon name="cart" className="w-4 h-4" />
                      </div>
                      <select
                        id="accountCategory"
                        value={accountCategory}
                        disabled={isClosed || isSubmitting}
                        onChange={(e) =>
                          handleCategoryChange(
                            e.target.value as AccountCategory
                          )
                        }
                        className="w-full h-11 pl-3.5 pr-10 bg-transparent text-xs sm:text-sm font-semibold text-[#0A434A] appearance-none focus:outline-none cursor-pointer disabled:opacity-60"
                      >
                        {ACCOUNT_CATEGORY_OPTIONS.map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                      <SvgIcon
                        name="chevron-down"
                        className="w-4 h-4 text-[#0A434A] absolute right-3.5 pointer-events-none"
                      />
                    </div>
                    {fieldErrors.accountCategory && (
                      <p className="mt-1 text-xs font-semibold text-red-600">
                        {fieldErrors.accountCategory}
                      </p>
                    )}
                  </div>

                  {/* 2. Metode Pembayaran * */}
                  <div>
                    <span className="block text-xs sm:text-sm font-bold text-[#0A434A] mb-1.5">
                      Metode Pembayaran <span className="text-red-500">*</span>
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {PAYMENT_METHOD_OPTIONS.map((method) => {
                        const isSelected = paymentMethod === method.value;
                        const isDisabledOption =
                          isClosed ||
                          isSubmitting ||
                          (method.value === 'TEMPO_UTANG' &&
                            !isTempoAllowed(accountCategory));

                        return (
                          <button
                            key={method.value}
                            type="button"
                            disabled={isDisabledOption}
                            onClick={() => {
                              setPaymentMethod(method.value);
                              setFieldErrors((prev) => ({
                                ...prev,
                                paymentMethod: undefined,
                              }));
                            }}
                            title={
                              method.value === 'TEMPO_UTANG' &&
                              !isTempoAllowed(accountCategory)
                                ? 'Tempo / Utang hanya berlaku untuk Persediaan / Belanja Stok atau Beban Operasional Harian'
                                : undefined
                            }
                            className={`min-h-[44px] px-3 rounded-xl text-xs sm:text-[13px] flex items-center justify-center gap-2 transition ${
                              isSelected
                                ? 'border-[1.5px] border-[#219A82] bg-[#DCF1E7] text-[#0A434A] font-extrabold'
                                : 'border border-[#CBD8D2] bg-white hover:bg-[#F7FBF9] text-[#0A434A] font-bold'
                            } disabled:opacity-45 disabled:cursor-not-allowed`}
                          >
                            {method.value === 'TUNAI' && (
                              <SvgIcon
                                name="banknote"
                                className="w-4 h-4 text-[#0F7A6A] shrink-0"
                              />
                            )}
                            {method.value === 'BANK_EWALLET' && (
                              <SvgIcon
                                name="landmark"
                                className="w-4 h-4 text-[#0F7A6A] shrink-0"
                              />
                            )}
                            {method.value === 'TEMPO_UTANG' && (
                              <SvgIcon
                                name="clock"
                                className="w-4 h-4 text-[#0F7A6A] shrink-0"
                              />
                            )}
                            <span>{method.label}</span>
                          </button>
                        );
                      })}
                    </div>
                    {fieldErrors.paymentMethod && (
                      <p className="mt-1 text-xs font-semibold text-red-600">
                        {fieldErrors.paymentMethod}
                      </p>
                    )}
                  </div>

                  {/* 3. Nama Item / Keterangan * */}
                  <div>
                    <label
                      htmlFor="itemName"
                      className="block text-xs sm:text-sm font-bold text-[#0A434A] mb-1.5"
                    >
                      Nama Item / Keterangan{' '}
                      <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="itemName"
                      type="text"
                      value={itemName}
                      disabled={isClosed || isSubmitting}
                      onChange={(e) => {
                        setItemName(e.target.value);
                        if (e.target.value.trim()) {
                          setFieldErrors((prev) => ({
                            ...prev,
                            itemName: undefined,
                          }));
                        }
                      }}
                      placeholder="Contoh: Pembelian bahan baku atau Penjualan produk"
                      className={`w-full h-11 px-4 rounded-xl border bg-white text-xs sm:text-sm font-medium text-[#0A434A] placeholder:text-[#577378]/50 focus:outline-none transition disabled:opacity-60 ${
                        fieldErrors.itemName
                          ? 'border-red-500'
                          : 'border-[#CBD8D2] focus:border-[#219A82] focus:ring-2 focus:ring-[#219A82]/15'
                      }`}
                    />
                    {fieldErrors.itemName && (
                      <p className="mt-1 text-xs font-semibold text-red-600">
                        {fieldErrors.itemName}
                      </p>
                    )}
                  </div>

                  {/* 4. Nominal (Rp) * */}
                  <div>
                    <label
                      htmlFor="amountInput"
                      className="block text-xs sm:text-sm font-bold text-[#0A434A] mb-1.5"
                    >
                      Nominal (Rp) <span className="text-red-500">*</span>
                    </label>
                    <div
                      className={`w-full sm:w-[230px] flex items-center rounded-xl border bg-white overflow-hidden transition ${
                        fieldErrors.amount
                          ? 'border-red-500'
                          : 'border-[#CBD8D2] focus-within:border-[#219A82] focus-within:ring-2 focus-within:ring-[#219A82]/15'
                      }`}
                    >
                      <span className="px-3.5 h-11 flex items-center justify-center text-xs sm:text-sm font-bold text-[#577378] bg-[#F7FAF9] border-r border-[#E4ECE8]">
                        Rp
                      </span>
                      <input
                        id="amountInput"
                        type="text"
                        inputMode="numeric"
                        value={formattedAmountInput}
                        disabled={isClosed || isSubmitting}
                        onChange={(e) => handleAmountChange(e.target.value)}
                        placeholder="0"
                        className="w-full h-11 px-3.5 text-xs sm:text-sm font-bold text-[#0A434A] focus:outline-none disabled:opacity-60"
                      />
                    </div>
                    {fieldErrors.amount && (
                      <p className="mt-1 text-xs font-semibold text-red-600">
                        {fieldErrors.amount}
                      </p>
                    )}
                  </div>

                  {showTempoWarning && (
                    <div className="rounded-2xl bg-[#DCF1E7] px-4 py-3 flex items-start gap-3 text-xs sm:text-[13px] text-[#0A434A]">
                      <SvgIcon
                        name="info"
                        className="w-4 h-4 text-[#0F7A6A] shrink-0 mt-0.5"
                      />
                      <p className="leading-relaxed font-medium">
                        Transaksi tempo akan dicatat sebagai{' '}
                        <span className="underline font-bold">Utang Usaha</span>
                        . Saldo kas tidak langsung berkurang.
                      </p>
                    </div>
                  )}

                  {/* Tombol Aksi */}
                  <div className="pt-2 flex flex-wrap items-center justify-end gap-3">
                    <button
                      type="button"
                      disabled={isSubmitting}
                      onClick={resetForm}
                      className="min-h-[44px] min-w-[130px] sm:min-w-[155px] bg-white hover:bg-gray-50 border border-[#0A434A] text-[#0A434A] text-xs sm:text-sm font-bold px-6 py-2.5 rounded-full transition disabled:opacity-50"
                    >
                      Batal
                    </button>

                    <button
                      type="submit"
                      disabled={isClosed || isSubmitting}
                      className="min-h-[44px] min-w-[175px] sm:min-w-[195px] inline-flex items-center justify-center gap-2 bg-[#0A434A] hover:bg-[#073339] text-white text-xs sm:text-sm font-bold px-6 py-2.5 rounded-full transition disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <SvgIcon name="save" className="w-4 h-4" />
                      <span>
                        {isSubmitting ? 'Menyimpan...' : 'Simpan Transaksi'}
                      </span>
                    </button>
                  </div>
                </form>
              </div>

              <div className="rounded-2xl bg-[#E3F3EA] border border-[#B7DFC9] px-4 py-3 flex items-center gap-3 text-xs sm:text-[13px] font-semibold text-[#0A434A]">
                <div className="w-5 h-5 rounded-full bg-[#138A63] text-white flex items-center justify-center shrink-0">
                  <SvgIcon name="check" className="w-3.5 h-3.5" />
                </div>
                <span>
                  Jurnal Debit/Kredit dibuat otomatis setelah transaksi
                  disimpan.
                </span>
              </div>
            </div>

            {/* KOLOM KANAN (5 Kolom) */}
            <div className="lg:col-span-5 space-y-5">
              {/* Card 1: Ringkasan Hari Ini */}
              <div className="bg-white rounded-[24px] p-5 sm:p-6 shadow-[0_6px_24px_-4px_rgba(10,67,74,0.06)] border border-[#E1EAE5]">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-9 h-9 rounded-full bg-[#DCF1E7] text-[#0F7A6A] flex items-center justify-center shrink-0">
                    <SvgIcon name="chart" className="w-5 h-5" />
                  </div>
                  <h2 className="text-lg sm:text-xl font-extrabold text-[#0A434A] tracking-tight">
                    Ringkasan Hari Ini
                  </h2>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-[#D7F2E4] text-[#158A58] flex items-center justify-center shrink-0">
                        <SvgIcon name="arrow-up" className="w-4 h-4" />
                      </div>
                      <span className="text-xs sm:text-sm font-bold text-[#0A434A]">
                        Pemasukan
                      </span>
                    </div>
                    <span className="text-base sm:text-xl font-extrabold text-[#0F7A6A] tracking-tight">
                      {isLoadingDate
                        ? '...'
                        : formatRupiah(summary.totalIncome)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-[#FCE4E8] text-[#9E1936] flex items-center justify-center shrink-0">
                        <SvgIcon name="arrow-down" className="w-4 h-4" />
                      </div>
                      <span className="text-xs sm:text-sm font-bold text-[#0A434A]">
                        Pengeluaran
                      </span>
                    </div>
                    <span className="text-base sm:text-xl font-extrabold text-[#9E1936] tracking-tight">
                      {isLoadingDate
                        ? '...'
                        : formatRupiah(summary.totalExpense)}
                    </span>
                  </div>

                  <div className="border-t border-[#E6EEEA]" />

                  <div className="flex items-center justify-between gap-3 pt-0.5">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-[#D7F2E4] text-[#158A58] flex items-center justify-center shrink-0">
                        <SvgIcon name="list" className="w-4 h-4" />
                      </div>
                      <span className="text-xs sm:text-sm font-bold text-[#0A434A]">
                        Total Transaksi
                      </span>
                    </div>
                    <span className="text-sm sm:text-lg font-extrabold text-[#0A434A]">
                      {isLoadingDate
                        ? '...'
                        : `${summary.totalCount} Transaksi`}
                    </span>
                  </div>
                </div>
              </div>

              {/* Card 2: Transaksi Terbaru */}
              <div className="bg-white rounded-[24px] p-5 sm:p-6 shadow-[0_6px_24px_-4px_rgba(10,67,74,0.06)] border border-[#E1EAE5]">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-[#DCF1E7] text-[#0F7A6A] flex items-center justify-center shrink-0">
                      <SvgIcon name="clock" className="w-5 h-5" />
                    </div>
                    <h2 className="text-lg sm:text-xl font-extrabold text-[#0A434A] tracking-tight">
                      Transaksi Terbaru
                    </h2>
                  </div>

                  <Link
                    href="/riwayat"
                    className="min-h-[44px] inline-flex items-center gap-1 text-xs font-extrabold text-[#0F7A6A] hover:text-[#0A434A] transition"
                  >
                    <span>Lihat Semua</span>
                    <SvgIcon name="arrow-right" className="w-3.5 h-3.5" />
                  </Link>
                </div>

                {transactions.length === 0 ? (
                  <div className="py-8 text-center">
                    <p className="text-xs sm:text-sm font-bold text-[#0A434A]">
                      Belum ada transaksi pada tanggal ini
                    </p>
                    <p className="text-xs text-[#577378] mt-1">
                      Mulai catat pemasukan atau pengeluaran usaha Anda di
                      formulir sebelah kiri.
                    </p>
                  </div>
                ) : (
                  <div className="divide-y divide-[#E9F0EC]">
                    {transactions.slice(0, 5).map((tx) => {
                      const isIncome =
                        getAccountFlowType(tx.account_category) === 'income';
                      return (
                        <div
                          key={tx.id}
                          className="py-3.5 first:pt-1 last:pb-1 flex items-center justify-between gap-3"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="w-10 h-10 rounded-full bg-[#DCF1E7] text-[#0F7A6A] flex items-center justify-center shrink-0">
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
                            <p className="text-xs sm:text-sm font-extrabold text-[#0A434A]">
                              {formatRupiah(Number(tx.amount))}
                            </p>
                            <p className="text-[11px] text-[#577378] mt-0.5">
                              {formatDisplayDate(tx.transaction_date)}
                              {tx.created_at
                                ? ` • ${formatDisplayTime(tx.created_at)}`
                                : ''}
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

      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-6 right-6 z-50 bg-[#0A434A] text-white text-xs sm:text-sm font-semibold px-5 py-3.5 rounded-2xl shadow-lg flex items-center gap-2.5"
        >
          <SvgIcon
            name="check-circle"
            className="w-4 h-4 text-[#6EE7B7] shrink-0"
          />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}