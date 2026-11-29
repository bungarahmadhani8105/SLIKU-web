# Spesifikasi Struktur Data & Skema Database: US-14 (Tampilan Saldo Sisa Kas di Beranda)

Dokumen ini mendefinisikan struktur pembacaan saldo likuiditas terkini, sinkronisasi nilai dari tabel rekonsiliasi harian (US-11), serta kontrak respons API untuk widget **Saldo Sisa Kas** di halaman beranda (US-05A).

## 1. Entity Relationship Diagram (ERD)

```mermaid
erDiagram
    MERCHANT ||--o{ DAILY_CLOSING : menyimpan_saldo_harian

    MERCHANT {
        string merchant_id PK
        string store_name
        decimal current_cash_balance
        date last_closing_date
        timestamp last_closing_at
    }

    DAILY_CLOSING {
        string closing_id PK
        string merchant_id FK
        date closing_date
        decimal actual_closing_balance
        string confidence_level "V1 / V2 / V3 / V4"
        string closing_status "DRAFT / CLOSED"
        timestamp locked_at
    }
```

## 2. Spesifikasi Tabel & Logika Sinkronisasi Saldo

Komponen **US-14** menggunakan pendekatan *denormalized balance cache* pada tabel `merchant` agar pemuatan kartu saldo di beranda berlangsung sangat cepat ($O(1)$ *lookup* berdasarkan `merchant_id`) tanpa perlu melakukan operasi `SUM()` pada seluruh riwayat transaksi.

### A. Atribut Pembacaan Utama pada Tabel `merchant`
* `merchant_id` (VARCHAR(36), Primary Key): Identifier unik pelaku UMKM.
* `current_cash_balance` (DECIMAL(15,2), Default `0.00`): Menyimpan posisi nominal uang kas sisa terakhir yang valid. Nilai ini diperbarui secara atomik (*database transaction*) setiap kali rekonsiliasi di **US-11** dikunci (`closing_status = 'CLOSED'`).
* `last_closing_date` (DATE, Nullable): Tanggal tutup buku terakhir yang telah diselesaikan. Digunakan oleh *backend* untuk membandingkan apakah `last_closing_date == CURRENT_DATE`.
* `last_closing_at` (TIMESTAMP, Nullable): Waktu presisi pembaruan saldo terakhir untuk ditampilkan pada sub-teks kartu beranda (contoh: *"Diperbarui hari ini, 21:15 WIB"*).

### B. Kueri SQL Pengambilan Data Widget Saldo Beranda
```sql
SELECT 
    m.merchant_id,
    m.current_cash_balance,
    m.last_closing_date,
    m.last_closing_at,
    CASE 
        WHEN m.last_closing_date = CURRENT_DATE THEN 'CLOSED_TODAY'
        WHEN m.last_closing_date IS NULL THEN 'NO_HISTORY'
        ELSE 'PENDING_TODAY'
    END AS today_closing_status,
    dc.confidence_level AS latest_confidence_level
FROM merchant m
LEFT JOIN daily_closing dc 
    ON m.merchant_id = dc.merchant_id 
    AND m.last_closing_date = dc.closing_date
    AND dc.closing_status = 'CLOSED'
WHERE m.merchant_id = :merchant_id;
```

## 3. Contoh Respons Payload API Widget Saldo Kas (JSON)
Saat halaman beranda (US-05A) memuat komponen **US-14**, *backend* mengirimkan payload JSON ringkas berikut:

```json
{
  "merchant_id": "mrc-10045",
  "cash_balance_widget": {
    "current_cash_balance": 1730000,
    "formatted_balance": "Rp 1.730.000",
    "currency": "IDR",
    "today_closing_status": "CLOSED_TODAY",
    "status_label": "Tutup Buku Hari Ini Selesai",
    "last_closing_date": "2026-11-20",
    "last_updated_at": "2026-11-20T21:15:00+07:00",
    "latest_confidence_level": "V2"
  }
}
```