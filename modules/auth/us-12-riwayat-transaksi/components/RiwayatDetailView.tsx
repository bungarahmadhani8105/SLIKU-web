'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ClosedDailyClosingRecord } from '../../../../shared/utils/dailyClosingStorage';

interface RiwayatDetailViewProps {
  record: ClosedDailyClosingRecord | null;
  onBackToList: () => void;
}

function formatRupiah(amount: number): string {
  const absFormatted = Math.abs(amount).toLocaleString('id-ID');
  return amount < 0 ? `-Rp ${absFormatted}` : `Rp ${absFormatted}`;
}

function formatFullDateId(dateStr: string): {
  fullDate: string;
  dayName: string;
} {
  const parts = dateStr.split('-').map(Number);
  if (parts.length === 3 && parts.every((n) => !Number.isNaN(n))) {
    const localDate = new Date(parts[0], parts[1] - 1, parts[2]);
    return {
      fullDate: new Intl.DateTimeFormat('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }).format(localDate),
      dayName: new Intl.DateTimeFormat('id-ID', {
        weekday: 'long',
      }).format(localDate),
    };
  }
  return { fullDate: dateStr, dayName: '-' };
}

function formatFileSizeKb(kb?: number): string {
  if (!kb || kb <= 0) return '';
  if (kb < 1024) return `${kb} KB`;
  return `${(kb / 1024).toFixed(1).replace('.', ',')} MB`;
}

export function RiwayatDetailView({
  record,
  onBackToList,
}: RiwayatDetailViewProps) {
  const [isReceiptModalOpen, setIsReceiptModalOpen] = useState(false);

  if (!record) {
    return (
      <div className="max-w-4xl mx-auto py-8">
        <div className="bg-white rounded-3xl p-8 border border-[#ECE8D9] shadow-[0_4px_20px_-2px_rgba(11,56,68,0.06)] text-center">
          <div className="w-14 h-14 rounded-full bg-[#FDE8E5] text-[#B93829] flex items-center justify-center mx-auto mb-4 text-xl font-bold">
            !
          </div>
          <h3 className="text-xl font-extrabold text-[#0B3844]">
            Detail Transaksi Tidak Ditemukan
          </h3>
          <p className="text-sm text-[#5A7178] mt-2 max-w-md mx-auto">
            Catatan Daily Closing tidak tersedia atau sudah tidak dapat diakses oleh akun usaha aktif.
          </p>
          <button
            type="button"
            onClick={onBackToList}
            className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0B3844] hover:bg-[#082A33] text-white text-sm font-bold transition cursor-pointer"
          >
            <span>← Kembali ke Buku Kas</span>
          </button>
        </div>
      </div>
    );
  }

  const { fullDate, dayName } = formatFullDateId(record.closing_date);
  const isV2 = record.confidence_level === 'V2';
  const isMatch = record.reconciliation_status === 'MATCH';

  const hasValidPreviewImage =
    Boolean(record.receipt_file?.file_url) &&
    (record.receipt_file!.file_url.startsWith('data:image/') ||
      record.receipt_file!.file_url.startsWith('http') ||
      record.receipt_file!.file_url.startsWith('blob:'));

  return (
    <div className="max-w-5xl mx-auto">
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
        <button
          type="button"
          onClick={onBackToList}
          className="hover:text-[#0B3844] transition-colors cursor-pointer"
        >
          Riwayat
        </button>
        <span>›</span>
        <span className="text-[#0B3844]">Detail Transaksi</span>
      </nav>

      {/* Judul Detail */}
      <div className="mb-6">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B3844] tracking-tight">
          Detail Daily Closing
        </h2>
        <p className="text-sm sm:text-base text-[#5A7178] mt-1 font-medium">
          Rincian pencatatan kas pada {fullDate}.
        </p>
      </div>

      {/* Identitas Pencatatan */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-[#ECE8D9] shadow-[0_4px_20px_-2px_rgba(11,56,68,0.06)] mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[#EBF4E7] text-[#2E7D32] flex items-center justify-center shrink-0">
            <svg
              className="w-6 h-6"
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
          <div>
            <p className="text-lg sm:text-xl font-extrabold text-[#0B3844]">
              {fullDate}{' '}
              <span className="text-sm font-semibold text-[#5A7178]">
                ({dayName})
              </span>
            </p>
            <p className="text-xs sm:text-sm font-semibold text-[#5A7178] mt-0.5">
              Status:{' '}
              <span className="text-[#0B3844] font-bold">CLOSED / LOCKED</span>
            </p>
          </div>
        </div>

        <span
          className={`inline-flex items-center gap-1.5 text-xs font-bold px-3.5 py-1.5 rounded-full ${
            isV2
              ? 'bg-[#D8F0D2] text-[#1E6B38]'
              : 'bg-[#E6ECE9] text-[#3A534B]'
          }`}
        >
          <svg
            className="w-3.5 h-3.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            viewBox="0 0 24 24"
          >
            <circle cx="12" cy="12" r="10" />
            <polyline points="9 12 11 14 15 10" />
          </svg>
          <span>{isV2 ? 'V2 • Dengan Bukti' : 'V1 • Tanpa Bukti'}</span>
        </span>
      </div>

      {/* RINGKASAN KAS (4 Kartu) */}
      <section aria-labelledby="ringkasan-kas-heading" className="mb-6">
        <h3
          id="ringkasan-kas-heading"
          className="text-xs font-extrabold uppercase tracking-wider text-[#5A7178] mb-3"
        >
          RINGKASAN KAS
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl p-5 border border-[#ECE8D9] shadow-2xs">
            <p className="text-xs font-semibold text-[#5A7178]">Kas Awal</p>
            <p className="text-xl font-extrabold text-[#0B3844] mt-1.5">
              {formatRupiah(record.opening_balance)}
            </p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-[#ECE8D9] shadow-2xs">
            <p className="text-xs font-semibold text-[#2E7D32] flex items-center gap-1">
              <span>↑</span>
              <span>Pemasukan</span>
            </p>
            <p className="text-xl font-extrabold text-[#0B3844] mt-1.5">
              {formatRupiah(record.total_income)}
            </p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-[#ECE8D9] shadow-2xs">
            <p className="text-xs font-semibold text-[#C62828] flex items-center gap-1">
              <span>↓</span>
              <span>Pengeluaran</span>
            </p>
            <p className="text-xl font-extrabold text-[#0B3844] mt-1.5">
              {formatRupiah(record.total_expense)}
            </p>
          </div>

          <div className="bg-[#F3FAF0] rounded-2xl p-5 border border-[#8FC192] shadow-2xs">
            <p className="text-xs font-bold text-[#1E6B38]">
              Kas Akhir Aktual
            </p>
            <p className="text-xl font-extrabold text-[#0B3844] mt-1.5">
              {formatRupiah(record.actual_closing_balance)}
            </p>
          </div>
        </div>
      </section>

      {/* REKONSILIASI */}
      <section aria-labelledby="rekonsiliasi-heading" className="mb-6">
        <h3
          id="rekonsiliasi-heading"
          className="text-xs font-extrabold uppercase tracking-wider text-[#5A7178] mb-3"
        >
          REKONSILIASI
        </h3>
        <div className="bg-white rounded-3xl p-5 sm:p-6 border border-[#ECE8D9] shadow-[0_4px_20px_-2px_rgba(11,56,68,0.05)] divide-y divide-[#F0EDE1]">
          <div className="py-3 first:pt-0 flex items-center justify-between gap-4 text-sm">
            <span className="font-medium text-[#5A7178]">Saldo Teoritis</span>
            <span className="font-bold text-[#0B3844]">
              {formatRupiah(record.theoretical_balance)}
            </span>
          </div>

          <div className="py-3 flex items-center justify-between gap-4 text-sm">
            <span className="font-medium text-[#5A7178]">Selisih Kas</span>
            <span
              className={`font-extrabold ${
                isMatch ? 'text-[#1E6B38]' : 'text-[#B93829]'
              }`}
            >
              {formatRupiah(record.variance_amount)}
            </span>
          </div>

          <div className="py-3 last:pb-0 flex items-center justify-between gap-4 text-sm">
            <span className="font-medium text-[#5A7178]">Status</span>
            {isMatch ? (
              <span className="inline-flex items-center gap-1.5 bg-[#D8F0D2] text-[#1E6B38] text-xs font-bold px-3.5 py-1.5 rounded-full">
                ✓ Match
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 bg-[#FDE8E5] text-[#B93829] text-xs font-bold px-3.5 py-1.5 rounded-full">
                Discrepancy
              </span>
            )}
          </div>
        </div>
      </section>

      {/* CATATAN SELISIH & BUKTI NOTA */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {/* CATATAN SELISIH */}
        <section
          aria-labelledby="catatan-selisih-heading"
          className="bg-white rounded-3xl p-5 sm:p-6 border border-[#ECE8D9] shadow-[0_4px_20px_-2px_rgba(11,56,68,0.05)]"
        >
          <h3
            id="catatan-selisih-heading"
            className="text-xs font-extrabold uppercase tracking-wider text-[#5A7178] mb-3"
          >
            CATATAN SELISIH
          </h3>
          <div className="rounded-2xl bg-[#FAF8EF] border border-[#ECE8D9] p-4 text-sm text-[#10343E] leading-relaxed">
            {record.discrepancy_note ? (
              <p className="font-medium">{record.discrepancy_note}</p>
            ) : (
              <p className="text-[#5A7178] italic">
                Tidak ada catatan selisih
              </p>
            )}
          </div>
        </section>

        {/* BUKTI NOTA */}
        <section
          aria-labelledby="bukti-nota-heading"
          className="bg-white rounded-3xl p-5 sm:p-6 border border-[#ECE8D9] shadow-[0_4px_20px_-2px_rgba(11,56,68,0.05)]"
        >
          <h3
            id="bukti-nota-heading"
            className="text-xs font-extrabold uppercase tracking-wider text-[#5A7178] mb-3"
          >
            BUKTI NOTA
          </h3>

          {isV2 && record.receipt_file ? (
            <div className="flex items-center gap-4 rounded-2xl bg-[#FAF8EF] border border-[#ECE8D9] p-3.5">
              <div className="w-16 h-16 rounded-xl bg-white border border-[#DCD7C6] flex items-center justify-center overflow-hidden shrink-0">
                {hasValidPreviewImage ? (
                  <img
                    src={record.receipt_file.file_url}
                    alt={record.receipt_file.file_name || 'Thumbnail nota'}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-xs font-bold text-[#0B3844]">NOTA</span>
                )}
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-sm font-bold text-[#0B3844] truncate">
                  {record.receipt_file.file_name || 'bukti-nota.jpg'}
                </p>
                {record.receipt_file.file_size_kb ? (
                  <p className="text-xs text-[#5A7178] mt-0.5">
                    {formatFileSizeKb(record.receipt_file.file_size_kb)}
                  </p>
                ) : null}

                <button
                  type="button"
                  onClick={() => setIsReceiptModalOpen(true)}
                  className="mt-2 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#0B3844] hover:bg-[#082A33] text-white text-xs font-bold transition cursor-pointer"
                >
                  <span>Lihat Foto Bukti</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl bg-[#FAF8EF] border border-[#ECE8D9] p-4 flex items-center justify-between gap-3">
              <p className="text-sm text-[#5A7178] italic">
                Tidak ada bukti nota
              </p>
              <span className="inline-flex items-center bg-[#E6ECE9] text-[#3A534B] text-xs font-bold px-3 py-1 rounded-full">
                V1
              </span>
            </div>
          )}
        </section>
      </div>

      {/* Tombol Kembali (Read-Only) */}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={onBackToList}
          className="inline-flex items-center gap-2 px-7 py-3 rounded-full border border-[#0B3844]/40 bg-white hover:bg-[#EFECE0] text-[#0B3844] text-sm font-bold transition cursor-pointer shadow-2xs"
        >
          <span>← Kembali ke Buku Kas</span>
        </button>
      </div>

      {/* Modal Pratinjau Penuh Bukti Nota */}
      {isReceiptModalOpen && record.receipt_file && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Pratinjau Foto Bukti Nota"
          className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
          onClick={() => setIsReceiptModalOpen(false)}
        >
          <div
            className="bg-white rounded-3xl max-w-2xl w-full p-5 sm:p-6 shadow-2xl border border-[#ECE8D9]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 mb-4">
              <div className="min-w-0">
                <h4 className="text-base font-extrabold text-[#0B3844] truncate">
                  {record.receipt_file.file_name || 'Foto Bukti Nota'}
                </h4>
                <p className="text-xs text-[#5A7178]">
                  Daily Closing {fullDate}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsReceiptModalOpen(false)}
                className="px-4 py-1.5 rounded-full border border-[#DCD7C6] text-xs font-bold text-[#0B3844] hover:bg-[#FAF8EF] cursor-pointer"
              >
                Tutup
              </button>
            </div>

            <div className="rounded-2xl bg-[#FAF8EF] border border-[#ECE8D9] p-3 flex items-center justify-center max-h-[70vh] overflow-auto">
              {hasValidPreviewImage ? (
                <img
                  src={record.receipt_file.file_url}
                  alt={record.receipt_file.file_name || 'Bukti Nota'}
                  className="max-h-[64vh] w-auto object-contain rounded-xl"
                />
              ) : (
                <div className="py-12 text-center text-sm text-[#5A7178]">
                  Pratinjau gambar tidak tersedia di penyimpanan lokal (
                  {record.receipt_file.file_url}).
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
