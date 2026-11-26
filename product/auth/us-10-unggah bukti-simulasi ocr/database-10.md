# Spesifikasi Struktur Data & Skema Database: US-10 (Unggah Bukti & Simulasi OCR)

Dokumen ini mendefinisikan struktur entitas penyimpanan dokumen bukti transaksi, log hasil pembacaan simulasi OCR, serta relasinya dengan tabel `DAILY_CLOSING` (US-09) dan peningkatan tingkat kepercayaan data (*Data Confidence*) ke level **V2**.

## 1. Entity Relationship Diagram (ERD)

```mermaid
erDiagram
    MERCHANT ||--o{ DAILY_CLOSING : mencatat
    DAILY_CLOSING ||--o{ EVIDENCE_RECEIPT : dilampiri
    EVIDENCE_RECEIPT ||--|| OCR_EXTRACTION_LOG : menghasilkan

    DAILY_CLOSING {
        string closing_id PK
        string merchant_id FK
        date closing_date
        decimal opening_balance
        decimal total_income
        decimal total_expense
        decimal actual_closing_balance
        string confidence_level "V1 / V2 / V3 / V4"
        string closing_status
    }

    EVIDENCE_RECEIPT {
        string receipt_id PK
        string closing_id FK
        string merchant_id FK
        string file_url
        string file_type "JPG / PNG"
        int file_size_kb
        boolean is_user_confirmed
        timestamp uploaded_at
    }

    OCR_EXTRACTION_LOG {
        string ocr_id PK
        string receipt_id FK
        decimal raw_extracted_amount
        date raw_extracted_date
        decimal confirmed_amount
        date confirmed_date
        float simulation_confidence_score
        timestamp processed_at
    }
```

## 2. Spesifikasi Tabel & Field Utama

### A. Tabel `evidence_receipt` (Penyimpanan Berkas Nota)
Menyimpan metadata gambar nota yang diunggah pengguna serta menghubungkannya ke sesi *Daily Closing* (US-09).
* `receipt_id` (VARCHAR(36), Primary Key): Identifier unik untuk setiap bukti nota yang diunggah.
* `closing_id` (VARCHAR(36), Foreign Key): Referensi ke ID rekapan harian pada tabel `daily_closing` (US-09).
* `merchant_id` (VARCHAR(36), Foreign Key): Referensi pemilik usaha dari tabel `merchant`.
* `file_url` (TEXT): Path atau URL penyimpanan objek gambar nota pada cloud storage.
* `file_type` (VARCHAR(10)): Format berkas tervalidasi (`JPG` atau `PNG`).
* `file_size_kb` (INTEGER): Ukuran berkas dalam kilobyte (validasi maksimal `5120` KB).
* `is_user_confirmed` (BOOLEAN): Penanda bahwa pengguna telah memverifikasi hasil pembacaan OCR (`true` diperlukan untuk memicu status **V2**).
* `uploaded_at` (TIMESTAMP): Waktu unggah berkas.

### B. Tabel `ocr_extraction_log` (Hasil Pembacaan & Konfirmasi Simulasi OCR)
Menyimpan perbandingan antara nilai mentah yang dibaca oleh simulasi OCR dan nilai final yang dikonfirmasi oleh pengguna.
* `ocr_id` (VARCHAR(36), Primary Key): Identifier unik log pemrosesan OCR.
* `receipt_id` (VARCHAR(36), Foreign Key): Relasi satu-ke-satu dengan tabel `evidence_receipt`.
* `raw_extracted_amount` (DECIMAL(15,2)): Nominal transaksi hasil pembacaan awal modul simulasi OCR.
* `raw_extracted_date` (DATE): Tanggal transaksi hasil pembacaan awal modul simulasi OCR.
* `confirmed_amount` (DECIMAL(15,2)): Nominal final setelah dikonfirmasi atau dikoreksi pengguna.
* `confirmed_date` (DATE): Tanggal nota final setelah dikonfirmasi atau dikoreksi pengguna.
* `simulation_confidence_score` (FLOAT): Skor simulasi akurasi pembacaan OCR (contoh: `0.92`).
* `processed_at` (TIMESTAMP): Waktu selesainya proses ekstraksi dan konfirmasi.

### C. Pembaruan Atribut pada Tabel `daily_closing` (Integrasi US-09)
* `confidence_level` (VARCHAR(10)): Secara bawaan bernilai `'V1'` saat pengguna hanya menginput angka manual di US-09. Ketika minimal satu record pada `evidence_receipt` berstatus `is_user_confirmed = true` untuk `closing_id` terkait, sistem memicu pembaruan nilai kolom ini menjadi `'V2'`.

## 3. Contoh Payload API Konfirmasi OCR (JSON)
Saat pengguna menekan tombol konfirmasi pada layar mockup hasil OCR, *frontend* mengirimkan payload berikut ke *backend*:

```json
{
  "receipt_id": "rcp-20261119-001",
  "closing_id": "cls-20261119-882",
  "ocr_verification": {
    "raw_extracted_amount": 250000,
    "raw_extracted_date": "2026-11-19",
    "confirmed_amount": 255000,
    "confirmed_date": "2026-11-19",
    "is_edited_by_user": true
  },
  "updated_confidence_level": "V2"
}
```