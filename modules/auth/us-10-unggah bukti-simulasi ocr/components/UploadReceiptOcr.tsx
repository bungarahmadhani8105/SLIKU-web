'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ACCOUNT_CATEGORY_OPTIONS,
  PAYMENT_METHOD_OPTIONS,
  formatRupiah,
  isTempoAllowed,
  type AccountCategory,
  type PaymentMethod,
} from '@/lib/accounting/journalMapper';
import type {
  EditableOcrItem,
  RawOcrItem,
  ReceiptOcrUploaderProps,
} from '../types/receipt';
import { simulateMultiItemOcr } from '../utils/mockOcrParser';

const ALLOWED_MIME_TYPES = [
  'image/jpeg',
  'image/jpg',
  'image/png',
  'application/pdf',
];
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

function getTodayWibIso(): string {
  const nowWib = new Date(Date.now() + 7 * 60 * 60 * 1000);
  return nowWib.toISOString().slice(0, 10);
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024 * 1024) {
    return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(1).replace('.', ',')} MB`;
}

export default function UploadReceiptOcr({
  defaultDate,
  isClosed = false,
  onBatchSaved,
  onSwitchToManual,
}: ReceiptOcrUploaderProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const [ocrStage, setOcrStage] = useState<
    'idle' | 'ready' | 'processing' | 'extracted' | 'failed'
  >('idle');
  const [receiptDate, setReceiptDate] = useState<string>(defaultDate ?? '');
  const [rawOcrItems, setRawOcrItems] = useState<RawOcrItem[]>([]);
  const [editableItems, setEditableItems] = useState<EditableOcrItem[]>([]);

  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (defaultDate) {
      setReceiptDate(defaultDate);
    } else {
      setReceiptDate((prev) => prev || getTodayWibIso());
    }
  }, [defaultDate]);

  const totalExtractedAmount = useMemo(() => {
    return editableItems.reduce(
      (sum, row) => sum + (Number(row.amountDigits) || 0),
      0
    );
  }, [editableItems]);

  function handleSelectFile(file: File | undefined) {
    if (!file) return;
    setErrorMessage(null);
    setSuccessMessage(null);

    const extValid = /\.(jpe?g|png|pdf)$/i.test(file.name);
    if (!ALLOWED_MIME_TYPES.includes(file.type) && !extValid) {
      setSelectedFile(null);
      setPreviewUrl(null);
      setOcrStage('idle');
      setErrorMessage(
        'Format file tidak sesuai. Gunakan JPG, JPEG, PNG, atau PDF.'
      );
      return;
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      setSelectedFile(null);
      setPreviewUrl(null);
      setOcrStage('idle');
      setErrorMessage(
        'Ukuran foto nota maksimal 5 MB. Silakan pilih file lain.'
      );
      return;
    }

    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }

    const objectUrl = file.type.startsWith('image/')
      ? URL.createObjectURL(file)
      : null;

    setSelectedFile(file);
    setPreviewUrl(objectUrl);
    setEditableItems([]);
    setRawOcrItems([]);
    setReceiptDate(defaultDate || getTodayWibIso());
    setOcrStage('ready');
  }

  function clearSelectedFile() {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    setSelectedFile(null);
    setPreviewUrl(null);
    setEditableItems([]);
    setRawOcrItems([]);
    setErrorMessage(null);
    setOcrStage('idle');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }

  function handleRunOcr() {
    if (!selectedFile) return;
    setErrorMessage(null);
    setSuccessMessage(null);
    setOcrStage('processing');

    const fallbackDate = receiptDate || defaultDate || getTodayWibIso();

    setTimeout(() => {
      const result = simulateMultiItemOcr(selectedFile.name, fallbackDate);
      if (!result.success) {
        setOcrStage('failed');
        setErrorMessage(
          result.errorMessage ??
            'Foto nota tidak dapat dibaca. Silakan unggah foto lain atau lanjutkan tanpa bukti (V1).'
        );
        return;
      }

      setReceiptDate(result.receiptDate);
      setRawOcrItems(result.rawItems);
      setEditableItems(result.editableItems);
      setOcrStage('extracted');
    }, 900);
  }

  function updateItemRow(
    id: string,
    patch: Partial<Omit<EditableOcrItem, 'id'>>
  ) {
    setEditableItems((prev) =>
      prev.map((row) => {
        if (row.id !== id) return row;
        const nextRow = { ...row, ...patch };
        if (
          patch.accountCategory &&
          nextRow.paymentMethod === 'TEMPO_UTANG' &&
          !isTempoAllowed(patch.accountCategory)
        ) {
          nextRow.paymentMethod = 'TUNAI';
        }
        return nextRow;
      })
    );
  }

  function addItemRow() {
    setEditableItems((prev) => [
      ...prev,
      {
        id: `ocr-item-${Date.now()}-${prev.length}`,
        itemName: '',
        accountCategory: 'PERSEDIAAN_STOK',
        paymentMethod: 'TUNAI',
        amountDigits: '',
      },
    ]);
  }

  function removeItemRow(id: string) {
    setEditableItems((prev) => prev.filter((row) => row.id !== id));
  }

  async function handleSaveBatch() {
    setErrorMessage(null);
    setSuccessMessage(null);

    if (isClosed) {
      setErrorMessage(
        'Buku kas pada tanggal ini sudah dikunci (CLOSED). Pilih tanggal aktif terlebih dahulu.'
      );
      return;
    }

    if (!selectedFile) {
      setErrorMessage('Pilih file foto nota terlebih dahulu.');
      return;
    }

    if (editableItems.length === 0) {
      setErrorMessage('Minimal harus ada 1 baris transaksi untuk disimpan.');
      return;
    }

    const normalizedItems = editableItems.map((row) => ({
      itemName: row.itemName.trim(),
      accountCategory: row.accountCategory,
      paymentMethod: row.paymentMethod,
      amount: Number(row.amountDigits),
    }));

    const invalidRow = normalizedItems.find(
      (item) =>
        !item.itemName || !Number.isInteger(item.amount) || item.amount <= 0
    );

    if (invalidRow) {
      setErrorMessage(
        'Pastikan seluruh baris memiliki Nama Item dan Nominal lebih dari Rp0 sebelum disimpan.'
      );
      return;
    }

    setIsSaving(true);

    try {
      const formData = new FormData();
      formData.append('file', selectedFile);
      formData.append('receiptDate', receiptDate);
      formData.append('rawOcrItems', JSON.stringify(rawOcrItems));
      formData.append('items', JSON.stringify(normalizedItems));

      const response = await fetch('/api/receipts/ocr-batch', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        setErrorMessage(data.error ?? 'Gagal menyimpan transaksi dari nota.');
        return;
      }

      const savedList = data.transactions ?? [];
      clearSelectedFile();

      if (onBatchSaved) {
        onBatchSaved(savedList);
      } else {
        setSuccessMessage(
          `${savedList.length} item dari bukti nota berhasil disimpan! Data Confidence meningkat ke V2.`
        );
      }
    } catch {
      setErrorMessage('Terjadi gangguan jaringan saat menyimpan bukti nota.');
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div className="space-y-4">
      <input
        ref={fileInputRef}
        type="file"
        accept=".jpg,.jpeg,.png,.pdf"
        className="hidden"
        onChange={(e) => handleSelectFile(e.target.files?.[0])}
      />

      {successMessage && (
        <div className="rounded-2xl bg-[#DCF1E7] border border-[#219A82]/40 p-4 flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs sm:text-sm font-bold text-[#0A434A]">
            {successMessage}
          </p>
          <a
            href="/daily-closing"
            className="text-xs font-extrabold text-[#0F7A6A] underline hover:text-[#0A434A]"
          >
            Lihat di Daily Closing &rarr;
          </a>
        </div>
      )}

      {/* Area Dropzone + Kartu File Terpilih */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 items-stretch">
        <div
          role="button"
          tabIndex={0}
          onClick={() => fileInputRef.current?.click()}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              fileInputRef.current?.click();
            }
          }}
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsDragging(false);
            handleSelectFile(e.dataTransfer.files?.[0]);
          }}
          className={`md:col-span-7 border-2 border-dashed rounded-2xl px-5 py-4 flex items-center gap-3.5 cursor-pointer transition ${
            isDragging
              ? 'border-[#219A82] bg-[#E5F6EE]'
              : 'border-[#7BA9B7] bg-[#F7FBFC] hover:bg-[#EFF7FA]'
          }`}
        >
          <div className="w-10 h-10 rounded-full bg-[#DCF1E7] text-[#0A434A] flex items-center justify-center shrink-0">
            <svg
              className="w-5 h-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
              <path d="M12 12v9" />
              <path d="m16 16-4-4-4 4" />
            </svg>
          </div>
          <div className="min-w-0">
            <p className="text-xs sm:text-sm font-bold text-[#0A434A]">
              Seret foto nota ke sini atau{' '}
              <span className="underline text-[#0F7A6A]">pilih file</span>
            </p>
            <p className="text-[11px] text-[#577378] mt-0.5">
              JPG, JPEG, PNG, PDF &bull; Maks. 5 MB
            </p>
          </div>
        </div>

        {/* Kartu Status File */}
        <div className="md:col-span-5 border border-[#D4E2DC] bg-white rounded-2xl px-3.5 py-3 flex items-center justify-between gap-2.5">
          {selectedFile ? (
            <>
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-11 h-11 rounded-xl bg-[#F2F7F5] border border-[#D4E2DC] overflow-hidden shrink-0 flex items-center justify-center text-[10px] font-extrabold text-[#0A434A]">
                  {previewUrl ? (
                    <img
                      src={previewUrl}
                      alt="Thumbnail nota"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span>PDF</span>
                  )}
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-extrabold text-[#0A434A] truncate">
                    {selectedFile.name}
                  </p>
                  <p className="text-[11px] text-[#577378] mt-0.5">
                    {formatFileSize(selectedFile.size)}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <span className="bg-[#DCF1E7] text-[#0F7A6A] text-[11px] font-bold px-2.5 py-1 rounded-full">
                  Siap diproses
                </span>
                <button
                  type="button"
                  onClick={clearSelectedFile}
                  title="Hapus file"
                  className="p-1.5 text-[#577378] hover:text-red-600 rounded-lg transition"
                >
                  <svg
                    className="w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                  >
                    <path d="M18 6 6 18M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </>
          ) : (
            <p className="text-xs text-[#577378] font-medium mx-auto text-center">
              Belum ada foto nota dipilih
            </p>
          )}
        </div>
      </div>

      {/* Pesan Error Validasi / OCR Gagal */}
      {errorMessage && (
        <div className="rounded-2xl bg-[#FCE4E8] border border-[#9E1936]/30 p-4 space-y-3">
          <p className="text-xs sm:text-sm font-semibold text-[#9E1936]">
            {errorMessage}
          </p>
          {ocrStage === 'failed' && (
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="min-h-[38px] bg-[#0A434A] text-white text-xs font-bold px-4 py-1.5 rounded-full hover:bg-[#073339] transition"
              >
                Unggah Foto Lain
              </button>
              <button
                type="button"
                onClick={() => {
                  if (onSwitchToManual) {
                    onSwitchToManual();
                  } else {
                    window.location.href = '/daily-closing';
                  }
                }}
                className="min-h-[38px] bg-white border border-[#0A434A] text-[#0A434A] text-xs font-bold px-4 py-1.5 rounded-full hover:bg-gray-50 transition"
              >
                Lanjutkan Tanpa Bukti (V1)
              </button>
            </div>
          )}
        </div>
      )}

      {/* Tombol Proses OCR */}
      {selectedFile && ocrStage !== 'extracted' && (
        <div className="flex justify-center pt-1">
          <button
            type="button"
            disabled={ocrStage === 'processing'}
            onClick={handleRunOcr}
            className="min-h-[44px] inline-flex items-center gap-2 bg-[#0A434A] hover:bg-[#073339] text-white text-xs sm:text-sm font-bold px-7 py-2.5 rounded-full transition disabled:opacity-60"
          >
            <svg
              className="w-4 h-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <span>
              {ocrStage === 'processing'
                ? 'Sedang membaca nota...'
                : 'Proses dengan OCR'}
            </span>
          </button>
        </div>
      )}

      {/* Indikator Sedang Memproses OCR */}
      {ocrStage === 'processing' && (
        <div className="rounded-2xl bg-[#F4FBF7] border border-[#B7DFC9] p-5 text-center space-y-2">
          <p className="text-xs sm:text-sm font-extrabold text-[#0A434A]">
            Sedang membaca nota. Mohon tunggu sebentar...
          </p>
          <p className="text-xs text-[#577378]">
            Mengekstrak rincian item per baris, nominal, dan tanggal nota.
          </p>
          <div className="w-48 h-2 bg-[#D4E8DD] rounded-full mx-auto overflow-hidden">
            <div className="w-2/3 h-full bg-[#219A82] rounded-full animate-pulse" />
          </div>
        </div>
      )}

      {/* Layar Pratinjau & Konfirmasi Hasil Pembacaan OCR Multi-Item */}
      {ocrStage === 'extracted' && (
        <div className="rounded-2xl border border-[#B7DFC9] bg-[#FAFDFB] p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E1EAE5] pb-3">
            <div className="flex items-center gap-2">
              <span className="bg-[#DCF1E7] text-[#0F7A6A] text-xs font-extrabold px-3 py-1 rounded-full">
                Hasil simulasi OCR ({editableItems.length} item)
              </span>
            </div>

            <div className="flex items-center gap-2">
              <label
                htmlFor="ocrReceiptDate"
                className="text-xs font-bold text-[#0A434A]"
              >
                Tanggal Nota:
              </label>
              <input
                id="ocrReceiptDate"
                type="date"
                value={receiptDate}
                onChange={(e) => setReceiptDate(e.target.value)}
                className="h-9 px-3 rounded-xl border border-[#CBD8D2] bg-white text-xs font-bold text-[#0A434A]"
              />
            </div>
          </div>

          {/* Preview Gambar + Daftar Item Editable */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
            {previewUrl && (
              <div className="md:col-span-4 rounded-xl border border-[#D4E2DC] bg-white p-2">
                <img
                  src={previewUrl}
                  alt="Pratinjau Nota"
                  className="w-full max-h-60 object-contain rounded-lg"
                />
              </div>
            )}

            <div
              className={`${
                previewUrl ? 'md:col-span-8' : 'md:col-span-12'
              } space-y-2.5`}
            >
              {editableItems.map((row, idx) => (
                <div
                  key={row.id}
                  className="rounded-xl border border-[#D4E2DC] bg-white p-3 space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-extrabold text-[#0F7A6A]">
                      Item #{idx + 1}
                    </span>
                    {editableItems.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeItemRow(row.id)}
                        className="text-[11px] font-bold text-red-600 hover:underline"
                      >
                        Hapus Baris
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">
                    <div className="sm:col-span-7">
                      <input
                        type="text"
                        value={row.itemName}
                        onChange={(e) =>
                          updateItemRow(row.id, { itemName: e.target.value })
                        }
                        placeholder="Nama item transaksi"
                        className="w-full h-9 px-3 rounded-lg border border-[#CBD8D2] text-xs font-semibold text-[#0A434A] focus:outline-none focus:border-[#219A82]"
                      />
                    </div>

                    <div className="sm:col-span-5 flex items-center rounded-lg border border-[#CBD8D2] overflow-hidden">
                      <span className="px-2.5 h-9 flex items-center text-[11px] font-bold text-[#577378] bg-[#F7FAF9] border-r border-[#E4ECE8]">
                        Rp
                      </span>
                      <input
                        type="text"
                        inputMode="numeric"
                        value={
                          row.amountDigits
                            ? Number(row.amountDigits).toLocaleString('id-ID')
                            : ''
                        }
                        onChange={(e) =>
                          updateItemRow(row.id, {
                            amountDigits: e.target.value.replace(/\D/g, ''),
                          })
                        }
                        placeholder="0"
                        className="w-full h-9 px-2.5 text-xs font-bold text-[#0A434A] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <select
                      value={row.accountCategory}
                      onChange={(e) =>
                        updateItemRow(row.id, {
                          accountCategory: e.target.value as AccountCategory,
                        })
                      }
                      className="w-full h-9 px-2.5 rounded-lg border border-[#CBD8D2] bg-white text-xs font-semibold text-[#0A434A] focus:outline-none"
                    >
                      {ACCOUNT_CATEGORY_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>

                    <select
                      value={row.paymentMethod}
                      onChange={(e) =>
                        updateItemRow(row.id, {
                          paymentMethod: e.target.value as PaymentMethod,
                        })
                      }
                      className="w-full h-9 px-2.5 rounded-lg border border-[#CBD8D2] bg-white text-xs font-semibold text-[#0A434A] focus:outline-none"
                    >
                      {PAYMENT_METHOD_OPTIONS.map((m) => (
                        <option
                          key={m.value}
                          value={m.value}
                          disabled={
                            m.value === 'TEMPO_UTANG' &&
                            !isTempoAllowed(row.accountCategory)
                          }
                        >
                          {m.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              ))}

              <div className="flex items-center justify-between pt-1">
                <button
                  type="button"
                  onClick={addItemRow}
                  className="text-xs font-extrabold text-[#0F7A6A] hover:text-[#0A434A] transition"
                >
                  + Tambah Baris Item
                </button>
                <p className="text-xs font-extrabold text-[#0A434A]">
                  Total Nota: {formatRupiah(totalExtractedAmount)}
                </p>
              </div>
            </div>
          </div>

          {/* Indikator Peningkatan Data Confidence V1 -> V2 */}
          <div className="rounded-xl bg-white border border-[#E1EAE5] p-3.5 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-bold">
              <span className="bg-[#E5E8E6] text-[#0A434A] px-3 py-1 rounded-full">
                V1 &bull; Catatan Mandiri
              </span>
              <span className="text-[#0A434A]">&rarr;</span>
              <span className="bg-[#DCF1E7] text-[#0F7A6A] px-3 py-1 rounded-full">
                V2 &bull; Dengan Bukti
              </span>
            </div>
            <p className="text-[11px] text-[#577378] font-medium text-center sm:text-right">
              Data Confidence meningkat ke <strong>V2</strong> setelah disimpan.
            </p>
          </div>

          {/* Tombol Unggah Ulang & Simpan ke Pencatatan */}
          <div className="flex flex-wrap items-center justify-end gap-2.5 pt-1">
            <button
              type="button"
              disabled={isSaving}
              onClick={() => fileInputRef.current?.click()}
              className="min-h-[42px] bg-white hover:bg-gray-50 border border-[#0A434A] text-[#0A434A] text-xs font-bold px-5 py-2 rounded-full transition disabled:opacity-50"
            >
              Unggah Ulang
            </button>

            <button
              type="button"
              disabled={isSaving || isClosed}
              onClick={handleSaveBatch}
              className="min-h-[42px] bg-[#0A434A] hover:bg-[#073339] text-white text-xs font-bold px-6 py-2 rounded-full transition disabled:opacity-50"
            >
              {isSaving ? 'Menyimpan...' : 'Simpan ke Pencatatan'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}