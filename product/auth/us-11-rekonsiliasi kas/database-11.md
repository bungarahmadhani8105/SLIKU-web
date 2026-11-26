# Spesifikasi Struktur Data & Skema Database: US-11 (Simpan & Konfirmasi Rekonsiliasi Kas)

Dokumen ini mendefinisikan struktur penyimpanan final rekonsiliasi kas harian, pencatatan log penguncian (*audit trail*), serta pembaruan posisi saldo berjalan pada entitas utama aplikasi SLIKU.

## 1. Entity Relationship Diagram (ERD)

```mermaid
erDiagram
    MERCHANT ||--o{ DAILY_CLOSING : memiliki
    DAILY_CLOSING ||--|| RECONCILIATION_AUDIT : dikunci_oleh

    MERCHANT {
        string merchant_id PK
        string store_name
        decimal current_cash_balance
        timestamp last_closing_at
    }

    DAILY_CLOSING {
        string closing_id PK
        string merchant_id FK
        date closing_date
        decimal opening_balance
        decimal total_income
        decimal total_expense
        decimal theoretical_balance
        decimal actual_closing_balance
        decimal variance_amount
        boolean is_matched
        string confidence_level "V1 / V2 / V3 / V4"
        string closing_status "DRAFT / CLOSED"
        timestamp locked_at
    }

    RECONCILIATION_AUDIT {
        string audit_id PK
        string closing_id FK
        string merchant_id FK
        string reconciliation_status "MATCH / DISCREPANCY"
        text discrepancy_note
        boolean is_immutable
        timestamp confirmed_at
    }
```

## 2. Spesifikasi Tabel & Field Utama

### A. Pembaruan & Finalisasi Tabel `daily_closing`
Menyimpan hasil akhir perhitungan rekonsiliasi dan status penguncian catatan harian.
* `closing_id` (VARCHAR(36), Primary Key): Identifier unik sesi *Daily Closing*.
* `theoretical_balance` (DECIMAL(15,2)): Saldo akhir hasil kalkulasi sistem ($\text{Kas Awal} + \text{Pemasukan} - \text{Pengeluaran}$).
* `actual_closing_balance` (DECIMAL(15,2)): Saldo fisik aktual yang dihitung pengguna.
* `variance_amount` (DECIMAL(15,2)): Nilai selisih ($\text{Actual} - \text{Theoretical}$). Bernilai `0.00` jika sesuai.
* `is_matched` (BOOLEAN): Bernilai `true` apabila `variance_amount = 0`, dan `false` apabila terdapat selisih.
* `closing_status` (VARCHAR(15)): Diubah dari `'DRAFT'` menjadi `'CLOSED'` saat pengguna menekan tombol konfirmasi final.
* `locked_at` (TIMESTAMP): Stempel waktu tepat ketika laporan harian dikunci.

### B. Tabel `reconciliation_audit` (Log Penguncian & Catatan Selisih)
Menyimpan jejak konfirmasi pengguna sebagai bukti integritas data untuk penilaian kredit.
* `audit_id` (VARCHAR(36), Primary Key): Identifier unik catatan audit rekonsiliasi.
* `closing_id` (VARCHAR(36), Foreign Key): Relasi satu-ke-satu dengan tabel `daily_closing`.
* `merchant_id` (VARCHAR(36), Foreign Key): Referensi pemilik usaha.
* `reconciliation_status` (VARCHAR(20)): Status akhir rekonsiliasi (`'MATCH'` atau `'DISCREPANCY'`).
* `discrepancy_note` (TEXT, Nullable): Catatan penjelasan dari pengguna apabila terjadi selisih kas (misalnya: *"Uang kembalian kurang Rp5.000"*).
* `is_immutable` (BOOLEAN): Penanda bahwa record telah dikunci permanen (`true`) dan tidak dapat diedit langsung melalui antarmuka reguler.
* `confirmed_at` (TIMESTAMP): Waktu konfirmasi persetujuan pengguna.

### C. Sinkronisasi ke Tabel `merchant` (Untuk US-05A & US-14)
* `current_cash_balance` (DECIMAL(15,2)): Diperbarui secara otomatis mengikuti nilai `actual_closing_balance` terbaru saat transaksi `US-11` berhasil di-*commit*.
* `last_closing_at` (TIMESTAMP): Diperbarui dengan nilai `locked_at` untuk menampilkan status tutup buku hari ini di Dashboard Home.

## 3. Contoh Payload API Konfirmasi Final (JSON)
Saat pengguna menekan tombol **"Kunci & Simpan Final"** pada layar US-11, *frontend* mengirimkan payload berikut ke *backend*:

```json
{
  "closing_id": "cls-20261119-882",
  "merchant_id": "mrc-10045",
  "reconciliation_summary": {
    "theoretical_balance": 1735000,
    "actual_closing_balance": 1730000,
    "variance_amount": -5000,
    "is_matched": false,
    "reconciliation_status": "DISCREPANCY",
    "discrepancy_note": "Selisih uang receh kembalian pelanggan sore hari"
  },
  "action": "LOCK_AND_FINALIZE",
  "confidence_level": "V2"
}
```