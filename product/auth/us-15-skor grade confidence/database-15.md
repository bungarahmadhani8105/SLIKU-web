# Spesifikasi Struktur Data & Skema Database: US-15 (Dashboard Skor, Grade, & Confidence)

Dokumen ini mendefinisikan struktur penyimpanan hasil kalkulasi *Health Score*, klasifikasi *Grade*, serta evaluasi jenjang *Data Confidence* yang ditampilkan pada tiga kotak indikator beranda (**US-15**).

## 1. Entity Relationship Diagram (ERD)

```mermaid
erDiagram
    MERCHANT ||--o{ BUSINESS_HEALTH_SNAPSHOT : memiliki_skor
    MERCHANT ||--o{ DAILY_CLOSING : dasar_kalkulasi_skor
    MERCHANT ||--o{ DIGITAL_DATA_SOURCE : penentu_confidence

    MERCHANT {
        string merchant_id PK
        string store_name
        string highest_confidence_level "V1 / V2 / V3 / V4"
    }

    BUSINESS_HEALTH_SNAPSHOT {
        string snapshot_id PK
        string merchant_id FK
        int health_score "0 - 1000"
        string grade_code "A / B / C / D / E"
        string grade_label
        string confidence_level "V1 / V2 / V3 / V4"
        string confidence_label
        int total_closed_days
        timestamp calculated_at
    }

    DAILY_CLOSING {
        string closing_id PK
        string merchant_id FK
        date closing_date
        decimal total_income
        decimal total_expense
        boolean is_matched
        string confidence_level
        string closing_status
    }

    DIGITAL_DATA_SOURCE {
        string source_id PK
        string merchant_id FK
        string connection_status
    }
```

## 2. Spesifikasi Tabel & Field Utama

### A. Tabel `business_health_snapshot` (Hasil Evaluasi Skor, Grade, & Confidence)
Menyimpan hasil kalkulasi terkini maupun historis untuk dirender pada tiga kotak indikator di halaman beranda (US-05A).

* `snapshot_id` (VARCHAR(36), Primary Key): Identifier unik hasil evaluasi skor.
* `merchant_id` (VARCHAR(36), Foreign Key): Referensi pemilik usaha dari tabel `merchant`.
* `health_score` (INTEGER, Nullable): Nilai numerik kesehatan usaha dalam rentang `0` hingga `1000`. Bernilai `NULL` apabila belum ada data tutup buku yang valid.
* `grade_code` (VARCHAR(5), Nullable): Kode peringkat huruf (`'A'`, `'B'`, `'C'`, `'D'`, atau `'E'`).
* `grade_label` (VARCHAR(30)): Deskripsi singkat peringkat (contoh: `'Sangat Sehat'`, `'Sehat'`, `'Cukup Sehat'`).
* `confidence_level` (VARCHAR(5)): Level kekuatan bukti data (`'V1'`, `'V2'`, `'V3'`, atau `'V4'`).
* `confidence_label` (VARCHAR(40)): Label penjelas level kepercayaan (contoh: `'V2 - Dengan Bukti Nota'`, `'V3 - Terverifikasi Digital'`).
* `total_closed_days` (INTEGER): Jumlah hari *Daily Closing* berstatus `CLOSED` yang menjadi dasar perhitungan.
* `calculated_at` (TIMESTAMP): Stempel waktu terakhir kali skor dikalkulasi ulang (dipicu oleh US-10, US-11, atau US-13).

### B. Kueri SQL Pengambilan 3 Indikator Beranda (US-15)

```sql
SELECT 
    m.merchant_id,
    COALESCE(bhs.health_score, 0) AS health_score,
    COALESCE(bhs.grade_code, '-') AS grade_code,
    COALESCE(bhs.grade_label, 'Belum Dinilai') AS grade_label,
    COALESCE(bhs.confidence_level, m.highest_confidence_level, 'V1') AS confidence_level,
    COALESCE(bhs.confidence_label, 'Catatan Mandiri') AS confidence_label,
    bhs.total_closed_days,
    bhs.calculated_at
FROM merchant m
LEFT JOIN business_health_snapshot bhs 
    ON m.merchant_id = bhs.merchant_id
WHERE m.merchant_id = :merchant_id
ORDER BY bhs.calculated_at DESC
LIMIT 1;
```

## 3. Contoh Respons Payload API Widget 3 Indikator (JSON)

Saat halaman beranda memuat komponen **US-15**, *backend* mengirimkan struktur payload terpisah untuk masing-masing kotak indikator ke *frontend*:

```json
{
  "merchant_id": "mrc-10045",
  "is_rated": true,
  "indicators": {
    "box_1_health_score": {
      "value": 845,
      "max_score": 1000,
      "trend": "+15 dari minggu lalu"
    },
    "box_2_grade": {
      "code": "A",
      "label": "Sangat Sehat",
      "color_token": "SUCCESS_GREEN"
    },
    "box_3_confidence": {
      "level": "V3",
      "label": "Terverifikasi",
      "description": "Didukung bukti nota OCR & koneksi QRIS aktif"
    }
  },
  "last_calculated_at": "2026-11-20T21:15:05+07:00"
}
```