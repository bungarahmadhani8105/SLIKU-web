# Spesifikasi Struktur Data & Skema Database: US-12 (Lihat Riwayat Transaksi / Buku Kas)

Dokumen ini mendefinisikan relasi tabel, indeks optimasi pembacaan (*read-heavy query*), dan kontrak data API yang digunakan oleh **US-12: Lihat Riwayat Transaksi (Buku Kas)** untuk menyajikan catatan historis dari **US-09**, **US-10**, dan **US-11**.

## 1. Entity Relationship Diagram (ERD)

```mermaid
erDiagram
    MERCHANT ||--o{ DAILY_CLOSING : memiliki_riwayat
    DAILY_CLOSING ||--o| RECONCILIATION_AUDIT : memiliki_status_audit
    DAILY_CLOSING ||--o{ EVIDENCE_RECEIPT : melampirkan_bukti

    MERCHANT {
        string merchant_id PK
        string store_name
        decimal current_cash_balance
    }

    DAILY_CLOSING {
        string closing_id PK
        string merchant_id FK
        date closing_date
        decimal opening_balance
        decimal total_income
        decimal total_expense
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
        string reconciliation_status "MATCH / DISCREPANCY"
        text discrepancy_note
        timestamp confirmed_at
    }

    EVIDENCE_RECEIPT {
        string receipt_id PK
        string closing_id FK
        string file_url
        boolean is_user_confirmed
        timestamp uploaded_at
    }
```

## 2. Spesifikasi Kueri & Optimasi Indeks Database

Fitur **US-12** bersifat dominan pembacaan (*read-only query*) yang menggabungkan tabel utama `daily_closing` dengan `reconciliation_audit` dan menghitung jumlah lampiran pada `evidence_receipt`.

### A. Indeks Performa Kueri (*Composite Indexing*)
Untuk memastikan pengurutan tanggal dan pemfilteran rentang waktu berjalan cepat tanpa *full table scan*, diterapkan indeks berikut pada tabel `daily_closing`:
* `idx_merchant_closing_date`: Komposit pada `(merchant_id, closing_date DESC, closing_status)`.

### B. Kueri SQL Pengambilan Daftar Buku Kas (List View)
```sql
SELECT 
    dc.closing_id,
    dc.closing_date,
    dc.opening_balance,
    dc.total_income,
    dc.total_expense,
    (dc.total_income - dc.total_expense) AS net_cash_flow,
    dc.actual_closing_balance,
    dc.is_matched,
    dc.confidence_level,
    COUNT(er.receipt_id) AS total_receipts
FROM daily_closing dc
LEFT JOIN evidence_receipt er 
    ON dc.closing_id = er.closing_id AND er.is_user_confirmed = TRUE
WHERE dc.merchant_id = :merchant_id
  AND dc.closing_status = 'CLOSED'
  AND dc.closing_date BETWEEN :start_date AND :end_date
GROUP BY dc.closing_id
ORDER BY dc.closing_date DESC
LIMIT :limit OFFSET :offset;
```

## 3. Contoh Respons Payload API Buku Kas (JSON)

Ketika pengguna membuka menu Riwayat Transaksi (US-12), *backend* mengirimkan struktur respons JSON berikut ke *frontend*:

```json
{
  "merchant_id": "mrc-10045",
  "pagination": {
    "current_page": 1,
    "per_page": 20,
    "total_records": 2
  },
  "summary_period": {
    "total_inflow": 4250000,
    "total_outflow": 1820000,
    "net_cashflow": 2430000
  },
  "transactions": [
    {
      "closing_id": "cls-20261119-882",
      "closing_date": "2026-11-19",
      "opening_balance": 500000,
      "total_income": 2150000,
      "total_expense": 915000,
      "actual_closing_balance": 1730000,
      "variance_amount": -5000,
      "reconciliation_status": "DISCREPANCY",
      "confidence_level": "V2",
      "has_evidence": true,
      "evidence_count": 1
    },
    {
      "closing_id": "cls-20261118-841",
      "closing_date": "2026-11-18",
      "opening_balance": 450000,
      "total_income": 2100000,
      "total_expense": 905000,
      "actual_closing_balance": 1645000,
      "variance_amount": 0,
      "reconciliation_status": "MATCH",
      "confidence_level": "V1",
      "has_evidence": false,
      "evidence_count": 0
    }
  ]
}
```