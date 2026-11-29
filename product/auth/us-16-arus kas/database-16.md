# Spesifikasi Struktur Data & Skema Database: US-16 (Lihat Tren Arus Kas 30 Hari)

Dokumen ini mendefinisikan struktur kueri deret waktu (*time-series aggregation*), optimasi indeks tanggal, serta kontrak data API yang digunakan untuk merender grafik garis **Tren Arus Kas 30 Hari** (**US-16**) pada halaman beranda.

## 1. Entity Relationship Diagram (ERD)

```mermaid
erDiagram
    MERCHANT ||--o{ DAILY_CLOSING : memiliki_catatan_harian

    MERCHANT {
        string merchant_id PK
        string store_name
    }

    DAILY_CLOSING {
        string closing_id PK
        string merchant_id FK
        date closing_date
        decimal opening_balance
        decimal total_income
        decimal total_expense
        decimal actual_closing_balance
        string closing_status "DRAFT / CLOSED"
        timestamp locked_at
    }
```

## 2. Spesifikasi Kueri & Logika Agregasi 30 Hari

Widget **US-16** membaca langsung catatan historis dari tabel `daily_closing` yang telah berstatus `'CLOSED'` dalam jendela waktu 30 hari terakhir tanpa memerlukan tabel terpisah.

### A. Kueri SQL Pengambilan Titik Grafik (*Time-Series Query*)

```sql
SELECT 
    closing_id,
    closing_date,
    total_income,
    total_expense,
    (total_income - total_expense) AS daily_surplus,
    actual_closing_balance
FROM daily_closing
WHERE merchant_id = :merchant_id
  AND closing_status = 'CLOSED'
  AND closing_date >= CURRENT_DATE - INTERVAL '30 days'
ORDER BY closing_date ASC;
```

### B. Ringkasan Metrik Statistik 30 Hari (*Backend Aggregation*)

Selain array titik koordinat grafik, *backend* menghitung ringkasan performa 30 hari untuk ditampilkan pada header kartu grafik:
* `data_points_count`: Jumlah hari tercatat (`COUNT(closing_id)`). Jika nilai ini `< 2`, *backend* mengembalikan flag `can_render_chart: false`.
* `average_daily_surplus`: Rata-rata surplus kas harian selama periode tercatat ($\frac{\sum \text{daily\_surplus}}{\text{data\_points\_count}}$).
* `highest_surplus_date`: Tanggal dengan pencapaian surplus kas tertinggi dalam 30 hari terakhir.

## 3. Contoh Respons Payload API Grafik Tren 30 Hari (JSON)

Saat halaman beranda memuat widget **US-16**, *backend* mengirimkan payload JSON terstruktur berikut ke *frontend*:

```json
{
  "merchant_id": "mrc-10045",
  "period_days": 30,
  "can_render_chart": true,
  "data_points_count": 4,
  "summary_metrics": {
    "total_30d_surplus": 4895000,
    "average_daily_surplus": 1223750,
    "trend_direction": "UPWARD"
  },
  "series": [
    {
      "date": "2026-11-17",
      "label": "17 Nov",
      "total_income": 1950000,
      "total_expense": 850000,
      "daily_surplus": 1100000
    },
    {
      "date": "2026-11-18",
      "label": "18 Nov",
      "total_income": 2100000,
      "total_expense": 905000,
      "daily_surplus": 1195000
    },
    {
      "date": "2026-11-19",
      "label": "19 Nov",
      "total_income": 2150000,
      "total_expense": 915000,
      "daily_surplus": 1235000
    },
    {
      "date": "2026-11-20",
      "label": "20 Nov",
      "total_income": 2250000,
      "total_expense": 885000,
      "daily_surplus": 1365000
    }
  ]
}
```