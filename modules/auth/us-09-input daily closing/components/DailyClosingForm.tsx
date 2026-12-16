'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  Banknote,
  BarChart2,
  Calendar,
  Camera,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  FilePenLine,
  Info,
  Landmark,
  List,
  Lock,
  Pencil,
  Save,
  ShoppingCart,
} from 'lucide-react';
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

export default function DailyClosingForm({
  initialDate,
  initialTransactions,
  initialClosingStatus = 'OPEN',
  receiptUploadSlot,
}: DailyClosingFormProps) {
  const [selectedDate, setSelectedDate] = useState<string>(initialDate);
  const [inputMode, setInputMode] = useState<'manual' | 'receipt'>('manual');
  const [closingStatus, setClosingStatus] = useState<'OPEN' | 'CLOSED'>(
    initialClosingStatus
  );
  const [transactions, setTransactions] =
    useState<TransactionRecord[]>(initialTransactions);

  // Form state
  const [accountCategory, setAccountCategory] =
    useState<AccountCategory>('PERSEDIAAN_STOK');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('TUNAI');
  const [itemName, setItemName] = useState<string>('');
  const [rawAmountDigits, setRawAmountDigits] = useState<string>('');

  // UI & Validation states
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

    // Validasi logis: reset Tempo/Utang jika kategori tidak mengizinkan utang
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

  return (
    <div className="w-full max-w-6xl mx-auto">
      {/* Header Judul & Kontrol Tanggal / Mode Input */}
      <div className="mb-5 space-y-4">
        <div>
          <h1 className="text-2xl sm:text-[34px] font-extrabold text-[#0A434A] tracking-tight leading-tight">
            Catat Transaksi
          </h1>
          <p className="text-sm sm:text-base text-[#0E3940]/85 font-medium mt-1">
            Catat pemasukan dan pengeluaran usaha Anda.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Date Picker Pill */}
          <label className="min-h-[44px] inline-flex items-center gap-2.5 bg-white hover:bg-[#F6FBF8] border border-[#D4E2DC] text-[#0A434A] text-xs sm:text-sm font-bold px-4 py-2 rounded-full cursor-pointer transition">
            <Calendar className="w-4 h-4 text-[#0A434A]" />
            <span>{formatDisplayDate(selectedDate)}</span>
            <ChevronDown className="w-4 h-4 text-[#577378]" />
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => handleDateChange(e.target.value)}
              className="sr-only"
              aria-label="Pilih tanggal transaksi"
            />
          </label>

          {/* Mode Switcher Tabs (Input Manual / Unggah Foto Nota US-10) */}
          <div className="inline-flex items-center bg-white border border-[#D4E2DC] rounded-full p-1">
            <button
              type="button"
              onClick={() => setInputMode('manual')}
              className={`min-h-[38px] inline-flex items-center gap-2 text-xs sm:text-sm font-bold px-4 py-1.5 rounded-full transition ${
                inputMode === 'manual'
                  ? 'bg-[#0A434A] text-white'
                  : 'text-[#0A434A] hover:bg-[#F2F8F5]'
              }`}
            >
              <Pencil className="w-3.5 h-3.5" />
              <span>Input Manual</span>
            </button>

            <button
              type="button"
              onClick={() => setInputMode('receipt')}
              className={`min-h-[38px] inline-flex items-center gap-2 text-xs sm:text-sm font-bold px-4 py-1.5 rounded-full transition ${
                inputMode === 'receipt'
                  ? 'bg-[#0A434A] text-white'
                  : 'text-[#0A434A] hover:bg-[#F2F8F5]'
              }`}
            >
              <Camera className="w-3.5 h-3.5" />
              <span>Unggah Foto Nota</span>
            </button>
          </div>
        </div>
      </div>

      {/* Banner Peringatan Jika Tanggal Sudah CLOSED */}
      {isClosed && (
        <div className="mb-5 rounded-2xl bg-amber-50 border border-amber-300 px-4 py-3.5 flex items-center gap-3 text-xs sm:text-sm text-amber-900 font-semibold">
          <Lock className="w-4 h-4 shrink-0 text-amber-700" />
          <span>
            Buku kas tanggal {formatDisplayDate(selectedDate)} sudah ditutup (
            <strong>CLOSED</strong>). Pilih tanggal aktif untuk mencatat
            transaksi baru.
          </span>
        </div>
      )}

      {/* Grid Utama 2 Kolom */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* KOLOM KIRI (7 Kolom): Form Detail Transaksi + Info Auto-Jurnal */}
        <div className="lg:col-span-7 space-y-3.5">
          <div className="bg-white rounded-[26px] p-5 sm:p-7 shadow-[0_8px_28px_-4px_rgba(10,67,74,0.06)] border border-[#E1EAE5]">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-9 h-9 rounded-full bg-[#DCF1E7] text-[#0F7A6A] flex items-center justify-center shrink-0">
                <FilePenLine className="w-5 h-5" />
              </div>
              <h2 className="text-lg sm:text-xl font-extrabold text-[#0A434A] tracking-tight">
                Detail Transaksi
              </h2>
            </div>

            {/* Slot Integrasi Unggah Foto Nota (US-10) */}
            {inputMode === 'receipt' && (
              <div className="mb-5">
                {receiptUploadSlot ?? (
                  <div className="rounded-2xl border-2 border-dashed border-[#B7DFC9] bg-[#F4FBF7] p-5 text-center">
                    <p className="text-xs sm:text-sm font-bold text-[#0A434A]">
                      Mode Unggah Foto Nota (US-10)
                    </p>
                    <p className="text-xs text-[#577378] mt-1">
                      Setelah nota dipindai melalui OCR, item akan muncul untuk
                      dikonfirmasi dan disimpan ke pencatatan harian.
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
                    <ShoppingCart className="w-4 h-4" />
                  </div>
                  <select
                    id="accountCategory"
                    value={accountCategory}
                    disabled={isClosed || isSubmitting}
                    onChange={(e) =>
                      handleCategoryChange(e.target.value as AccountCategory)
                    }
                    className="w-full h-11 pl-3.5 pr-10 bg-transparent text-xs sm:text-sm font-semibold text-[#0A434A] appearance-none focus:outline-none cursor-pointer disabled:opacity-60"
                  >
                    {ACCOUNT_CATEGORY_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-[#0A434A] absolute right-3.5 pointer-events-none" />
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
                          <Banknote className="w-4 h-4 text-[#0F7A6A] shrink-0" />
                        )}
                        {method.value === 'BANK_EWALLET' && (
                          <Landmark className="w-4 h-4 text-[#0F7A6A] shrink-0" />
                        )}
                        {method.value === 'TEMPO_UTANG' && (
                          <Clock className="w-4 h-4 text-[#0F7A6A] shrink-0" />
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
                  Nama Item / Keterangan <span className="text-red-500">*</span>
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
                  className={`w-full sm:w-64 flex items-center rounded-xl border bg-white overflow-hidden transition ${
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

              {/* Informasi Kontekstual */}
              {showTempoWarning && (
                <div className="rounded-2xl bg-[#DCF1E7] px-4 py-3 flex items-start gap-3 text-xs sm:text-[13px] text-[#0A434A]">
                  <Info className="w-4 h-4 text-[#0F7A6A] shrink-0 mt-0.5" />
                  <p className="leading-relaxed font-medium">
                    Transaksi tempo akan dicatat sebagai{' '}
                    <span className="underline font-bold">Utang Usaha</span>.
                    Saldo kas tidak langsung berkurang.
                  </p>
                </div>
              )}

              {/* Tombol Aksi */}
              <div className="pt-1 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={resetForm}
                  className="min-h-[44px] bg-white hover:bg-gray-50 border border-[#0A434A] text-[#0A434A] text-xs sm:text-sm font-bold px-8 sm:px-10 py-2.5 rounded-full transition disabled:opacity-50"
                >
                  Batal
                </button>

                <button
                  type="submit"
                  disabled={isClosed || isSubmitting}
                  className="min-h-[44px] inline-flex items-center gap-2 bg-[#0A434A] hover:bg-[#073339] text-white text-xs sm:text-sm font-bold px-7 py-2.5 rounded-full transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Save className="w-4 h-4" />
                  <span>
                    {isSubmitting ? 'Menyimpan...' : 'Simpan Transaksi'}
                  </span>
                </button>
              </div>
            </form>
          </div>

          {/* Info Bar Jurnal Otomatis */}
          <div className="rounded-2xl bg-[#E3F3EA] border border-[#B7DFC9] px-4 py-3 flex items-center gap-3 text-xs sm:text-[13px] font-semibold text-[#0A434A]">
            <div className="w-5 h-5 rounded-full bg-[#138A63] text-white flex items-center justify-center shrink-0">
              <Check className="w-3.5 h-3.5 stroke-[3]" />
            </div>
            <span>
              Jurnal Debit/Kredit dibuat otomatis setelah transaksi disimpan.
            </span>
          </div>
        </div>

        {/* KOLOM KANAN (5 Kolom): Ringkasan Hari Ini & Transaksi Terbaru */}
        <div className="lg:col-span-5 space-y-5">
          {/* Card 1: Ringkasan Hari Ini */}
          <div className="bg-white rounded-[26px] p-5 sm:p-6 shadow-[0_8px_28px_-4px_rgba(10,67,74,0.06)] border border-[#E1EAE5]">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-9 h-9 rounded-full bg-[#DCF1E7] text-[#0F7A6A] flex items-center justify-center shrink-0">
                <BarChart2 className="w-5 h-5" />
              </div>
              <h2 className="text-lg sm:text-xl font-extrabold text-[#0A434A] tracking-tight">
                Ringkasan Hari Ini
              </h2>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#D7F2E4] text-[#158A58] flex items-center justify-center shrink-0">
                    <ArrowUp className="w-4 h-4 stroke-[2.5]" />
                  </div>
                  <span className="text-xs sm:text-sm font-bold text-[#0A434A]">
                    Pemasukan
                  </span>
                </div>
                <span className="text-base sm:text-xl font-extrabold text-[#0F7A6A] tracking-tight">
                  {isLoadingDate ? '...' : formatRupiah(summary.totalIncome)}
                </span>
              </div>

              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#FCE4E8] text-[#9E1936] flex items-center justify-center shrink-0">
                    <ArrowDown className="w-4 h-4 stroke-[2.5]" />
                  </div>
                  <span className="text-xs sm:text-sm font-bold text-[#0A434A]">
                    Pengeluaran
                  </span>
                </div>
                <span className="text-base sm:text-xl font-extrabold text-[#9E1936] tracking-tight">
                  {isLoadingDate ? '...' : formatRupiah(summary.totalExpense)}
                </span>
              </div>

              <div className="border-t border-[#E6EEEA]" />

              <div className="flex items-center justify-between gap-3 pt-0.5">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#D7F2E4] text-[#158A58] flex items-center justify-center shrink-0">
                    <List className="w-4 h-4 stroke-[2.5]" />
                  </div>
                  <span className="text-xs sm:text-sm font-bold text-[#0A434A]">
                    Total Transaksi
                  </span>
                </div>
                <span className="text-sm sm:text-lg font-extrabold text-[#0A434A]">
                  {isLoadingDate ? '...' : `${summary.totalCount} Transaksi`}
                </span>
              </div>
            </div>
          </div>

          {/* Card 2: Transaksi Terbaru */}
          <div className="bg-white rounded-[26px] p-5 sm:p-6 shadow-[0_8px_28px_-4px_rgba(10,67,74,0.06)] border border-[#E1EAE5]">
            <div className="flex items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#DCF1E7] text-[#0F7A6A] flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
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
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {transactions.length === 0 ? (
              <div className="py-8 text-center">
                <p className="text-xs sm:text-sm font-bold text-[#0A434A]">
                  Belum ada transaksi pada tanggal ini
                </p>
                <p className="text-xs text-[#577378] mt-1">
                  Mulai catat pemasukan atau pengeluaran usaha Anda di formulir
                  sebelah kiri.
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
                          {isIncome ? (
                            <Banknote className="w-4 h-4" />
                          ) : (
                            <ShoppingCart className="w-4 h-4" />
                          )}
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

      {/* Toast Sukses */}
      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-6 right-6 z-50 bg-[#0A434A] text-white text-xs sm:text-sm font-semibold px-5 py-3.5 rounded-2xl shadow-lg flex items-center gap-2.5"
        >
          <CheckCircle2 className="w-4 h-4 text-[#6EE7B7] shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}