# Spesifikasi Struktur Data & Skema Database: US-18 (Lihat Detail 5 Faktor Skor)

Dokumen ini mendefinisikan struktur tabel rincian faktor penilaian (`score_factor_breakdown`), relasinya dengan `business_health_snapshot` (US-15), serta kontrak respons API untuk merender lima *progress bar* pada **US-18**.

## 1. Entity Relationship Diagram (ERD)

```mermaid
erDiagram
    MERCHANT ||--o{ BUSINESS_HEALTH_SNAPSHOT : memiliki_evaluasi
    BUSINESS_HEALTH_SNAPSHOT ||--|{ SCORE_FACTOR_BREAKDOWN : dirinci_menjadi_5_faktor

    MERCHANT {
        string merchant_id PK
        string store_name
    }

    BUSINESS_HEALTH_SNAPSHOT {
        string snapshot_id PK
        string merchant_id FK
        int health_score "0 - 1000"
        string grade_code "A / B / C / D / E"
        string confidence_level "C1 / C2 / C3 / C4"
        timestamp calculated_at
    }

    SCORE_FACTOR_BREAKDOWN {
        string factor_id PK
        string snapshot_id FK
        string factor_code "CASH_STRENGTH / REV_STABILITY / DISCIPLINE / EVIDENCE / LIQUIDITY"
        string factor_name
        int weight_percentage
        int raw_score "0 - 100"
        decimal weighted_contribution
        string status_category "STRONG / MODERATE / WEAK"
        text diagnostic_note
    }
```

## 2. Spesifikasi Tabel & Field Utama

### A. Tabel `score_factor_breakdown` (Rincian 5 Faktor Penyusun Skor)

Menyimpan hasil kalkulasi per dimensi penilaian setiap kali snapshot *Health Score* diperbarui, sehingga pengguna dapat melihat rinciannya secara instan.

* `factor_id` (VARCHAR(36), Primary Key): Identifier unik rincian faktor.
* `snapshot_id` (VARCHAR(36), Foreign Key): Referensi ke ID snapshot pada tabel `business_health_snapshot` (US-15).
* `factor_code` (VARCHAR(25)): Kode standar faktor (`'CASH_STRENGTH'`, `'REV_STABILITY'`, `'DISCIPLINE'`, `'EVIDENCE'`, `'LIQUIDITY'`).
* `factor_name` (VARCHAR(60)): Nama faktor yang ditampilkan pada UI (contoh: `'Kekuatan Arus Kas'`, `'Stabilitas Pendapatan'`).
* `weight_percentage` (INTEGER): Bobot kontribusi faktor terhadap total skor (contoh: `30`, `25`, `20`, `15`, `10`; total $= 100\%$).
* `raw_score` (INTEGER): Nilai capaian faktor dalam skala persentase `0` hingga `100` yang langsung menjadi panjang *progress bar* di antarmuka.
* `weighted_contribution` (DECIMAL(6,2)): Kontribusi poin terhadap total *Health Score* skala $1000$ ($\text{raw\_score} \times \text{weight\_percentage} \div 10$).
* `status_category` (VARCHAR(15)): Klasifikasi warna indikator (`'STRONG'` untuk $\ge 75$, `'MODERATE'` untuk $50 - 74$, `'WEAK'` untuk $< 50$).
* `diagnostic_note` (TEXT): Penjelasan singkat kondisi faktor tersebut berdasarkan riwayat pengguna.

### B. Kueri SQL Pengambilan 5 Faktor Skor (US-18)

```sql
SELECT 
    bhs.snapshot_id,
    bhs.health_score,
    bhs.grade_code,
    sfb.factor_code,
    sfb.factor_name,
    sfb.weight_percentage,
    sfb.raw_score,
    sfb.weighted_contribution,
    sfb.status_category,
    sfb.diagnostic_note
FROM business_health_snapshot bhs
JOIN score_factor_breakdown sfb 
    ON bhs.snapshot_id = sfb.snapshot_id
WHERE bhs.merchant_id = :merchant_id
ORDER BY bhs.calculated_at DESC, sfb.weight_percentage DESC
LIMIT 5;
```

## 3. Contoh Respons Payload API Detail 5 Faktor (JSON)

Ketika pengguna menekan tombol **"Lihat Detail Skor"** (US-18), *backend* mengirimkan payload terstruktur berikut ke *frontend* untuk merender kelima *progress bar*:

```json
{
  "merchant_id": "mrc-10045",
  "snapshot_id": "snp-20261120-09",
  "overall_health_score": 785,
  "grade_code": "B",
  "factors": [
    {
      "factor_code": "CASH_STRENGTH",
      "factor_name": "Kekuatan Arus Kas",
      "weight_percentage": 30,
      "raw_score": 88,
      "weighted_contribution": 264.0,
      "status_category": "STRONG",
      "diagnostic_note": "Surplus kas harian rata-rata mencapai 42% dari total pemasukan."
    },
    {
      "factor_code": "REV_STABILITY",
      "factor_name": "Stabilitas Pendapatan",
      "weight_percentage": 25,
      "raw_score": 80,
      "weighted_contribution": 200.0,
      "status_category": "STRONG",
      "diagnostic_note": "Omzet harian stabil dalam 14 hari terakhir tanpa penurunan tajam."
    },
    {
      "factor_code": "DISCIPLINE",
      "factor_name": "Kedisiplinan Pencatatan",
      "weight_percentage": 20,
      "raw_score": 85,
      "weighted_contribution": 170.0,
      "status_category": "STRONG",
      "diagnostic_note": "Rutin melakukan Daily Closing dengan tingkat kecocokan kas 95%."
    },
    {
      "factor_code": "EVIDENCE",
      "factor_name": "Kelengkapan Bukti Data",
      "weight_percentage": 15,
      "raw_score": 46,
      "weighted_contribution": 69.0,
      "status_category": "WEAK",
      "diagnostic_note": "Baru 30% pengeluaran besar yang dilengkapi foto nota OCR (US-10)."
    },
    {
      "factor_code": "LIQUIDITY",
      "factor_name": "Ketahanan Likuiditas",
      "weight_percentage": 10,
      "raw_score": 82,
      "weighted_contribution": 82.0,
      "status_category": "STRONG",
      "diagnostic_note": "Saldo kas tersedia cukup untuk menutup biaya operasional 6 hari ke depan."
    }
  ]
}
```