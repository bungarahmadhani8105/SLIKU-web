# Spesifikasi Struktur Data & Skema Database: US-20 (Generate Paspor SLIKU)

Dokumen ini mendefinisikan tabel penyimpanan dokumen paspor terbitan (`sliku_passport`), relasinya dengan profil usaha (`merchant`) dan hasil evaluasi (`business_health_snapshot`), serta kontrak API untuk pembuatan dan pemuatan *preview* PDF **US-20**.

## 1. Entity Relationship Diagram (ERD)

```mermaid
erDiagram
    MERCHANT ||--o{ SLIKU_PASSPORT : menerbitkan_paspor
    BUSINESS_HEALTH_SNAPSHOT ||--o{ SLIKU_PASSPORT : menjadi_dasar_skor

    MERCHANT {
        string merchant_id PK
        string store_name
        string business_category
        string nib_number
    }

    BUSINESS_HEALTH_SNAPSHOT {
        string snapshot_id PK
        string merchant_id FK
        int health_score
        string grade_code
        string confidence_level
        timestamp calculated_at
    }

    SLIKU_PASSPORT {
        string passport_id PK
        string passport_serial_number UK "SLK-202611-00451"
        string merchant_id FK
        string snapshot_id FK
        int recorded_days_count
        int frozen_health_score
        string frozen_grade_code
        string frozen_confidence_level
        decimal frozen_30d_surplus
        jsonb frozen_5_factors_json
        string pdf_storage_url
        string verification_token UK
        string passport_status "ACTIVE / EXPIRED / REVOKED"
        timestamp generated_at
        timestamp expires_at
    }
```

## 2. Spesifikasi Tabel & Field Utama

### A. Tabel `sliku_passport` (Arsip Penerbitan Dokumen Paspor SLIKU)

Menyimpan metadata dokumen PDF Paspor SLIKU yang telah berhasil dibuat beserta nilai metrik yang dibekukan (*frozen snapshot*) pada saat penerbitan untuk menjamin auditabilitas dokumen.

* `passport_id` (VARCHAR(36), Primary Key): Identifier internal unik dokumen paspor.
* `passport_serial_number` (VARCHAR(25), Unique): Nomor seri resmi yang tercetak di halaman depan PDF (format: `'SLK-YYYYMM-XXXXX'`).
* `merchant_id` (VARCHAR(36), Foreign Key): Referensi ke pemilik usaha (`merchant`).
* `snapshot_id` (VARCHAR(36), Foreign Key): Referensi ke snapshot skor (`business_health_snapshot`) yang digunakan saat pembuatan paspor.
* `recorded_days_count` (INTEGER): Jumlah hari *Daily Closing* sah yang tercatat pada saat paspor diterbitkan (bukti pemenuhan syarat hari).
* `frozen_health_score` (INTEGER): Nilai *Health Score* ($0-1000$) yang dikunci pada dokumen PDF.
* `frozen_grade_code` (VARCHAR(2)): Nilai *Grade* (`'A'` s.d. `'E'`) yang dikunci pada dokumen PDF.
* `frozen_confidence_level` (VARCHAR(5)): Level *Data Confidence* (`'C1'` s.d. `'C4'`) yang dikunci pada dokumen PDF.
* `frozen_30d_surplus` (DECIMAL(15,2)): Total surplus kas 30 hari terakhir yang dicantumkan dalam resume finansial.
* `frozen_5_factors_json` (JSONB): Salinan rincian nilai 5 faktor penilaian pada detik penerbitan dokumen.
* `pdf_storage_url` (TEXT): Tautan aman (*signed URL* / *object storage path*) menuju berkas PDF hasil generate untuk dimuat pada *preview*.
* `verification_token` (VARCHAR(64), Unique): Token acak untuk tautan dan *QR Code* verifikasi publik (**US-21**).
* `passport_status` (VARCHAR(15)): Status keabsahan paspor (`'ACTIVE'`, `'EXPIRED'` setelah 30 hari, atau `'REVOKED'` jika digantikan paspor baru).
* `generated_at` (TIMESTAMP): Waktu pembuatan dokumen PDF.
* `expires_at` (TIMESTAMP): Batas masa berlaku dokumen (`generated_at + INTERVAL '30 days'`).

### B. Kueri SQL Validasi Syarat Hari & Pembuatan Paspor (US-20)

#### 1) Pengecekan Syarat Minimal Hari Closing (`eligible_days >= 7`)
```sql
SELECT 
    m.merchant_id,
    m.store_name,
    COUNT(dc.closing_id) AS recorded_days_count,
    CASE 
        WHEN COUNT(dc.closing_id) >= 7 THEN TRUE 
        ELSE FALSE 
    END AS is_eligible
FROM merchant m
LEFT JOIN daily_closing dc 
    ON m.merchant_id = dc.merchant_id 
    AND dc.closing_status = 'CLOSED'
WHERE m.merchant_id = :merchant_id
GROUP BY m.merchant_id, m.store_name;
```

#### 2) Penyimpanan Record Paspor Baru Setelah PDF Terbentuk
```sql
INSERT INTO sliku_passport (
    passport_id,
    passport_serial_number,
    merchant_id,
    snapshot_id,
    recorded_days_count,
    frozen_health_score,
    frozen_grade_code,
    frozen_confidence_level,
    frozen_30d_surplus,
    frozen_5_factors_json,
    pdf_storage_url,
    verification_token,
    passport_status,
    generated_at,
    expires_at
) VALUES (
    :passport_id,
    :passport_serial_number,
    :merchant_id,
    :snapshot_id,
    :recorded_days_count,
    :frozen_health_score,
    :frozen_grade_code,
    :frozen_confidence_level,
    :frozen_30d_surplus,
    :frozen_5_factors_json,
    :pdf_storage_url,
    :verification_token,
    'ACTIVE',
    CURRENT_TIMESTAMP,
    CURRENT_TIMESTAMP + INTERVAL '30 days'
);
```

## 3. Contoh Respons Payload API Generate Paspor SLIKU (JSON)

Ketika pengguna menekan tombol **"Buat Paspor"** dan syarat hari terpenuhi, *backend* merespons dengan URL PDF siap muat untuk ditampilkan pada layar *preview* (US-20):

```json
{
  "status": "SUCCESS",
  "passport": {
    "passport_id": "psp-99281-abc",
    "passport_serial_number": "SLK-202611-00451",
    "merchant_id": "mrc-10045",
    "store_name": "Kopi Kenangan Senja",
    "recorded_days_count": 14,
    "summary": {
      "health_score": 785,
      "grade_code": "B",
      "confidence_level": "C2",
      "total_30d_surplus": 12450000
    },
    "pdf_preview_url": "https://cdn.sliku.id/passports/2026/11/SLK-202611-00451.pdf?token=sig_88a9f2",
    "verification_url": "https://verify.sliku.id/p/vrf_99281xyz",
    "generated_at": "2026-11-20T16:55:00+07:00",
    "expires_at": "2026-12-20T16:55:00+07:00"
  }
}
```# Spesifikasi Struktur Data & Skema Database: US-20 (Generate Paspor SLIKU)

Dokumen ini mendefinisikan tabel penyimpanan dokumen paspor terbitan (`sliku_passport`), relasinya dengan profil usaha (`merchant`) dan hasil evaluasi (`business_health_snapshot`), serta kontrak API untuk pembuatan dan pemuatan *preview* PDF **US-20**.

## 1. Entity Relationship Diagram (ERD)

```mermaid
erDiagram
    MERCHANT ||--o{ SLIKU_PASSPORT : menerbitkan_paspor
    BUSINESS_HEALTH_SNAPSHOT ||--o{ SLIKU_PASSPORT : menjadi_dasar_skor

    MERCHANT {
        string merchant_id PK
        string store_name
        string business_category
        string nib_number
    }

    BUSINESS_HEALTH_SNAPSHOT {
        string snapshot_id PK
        string merchant_id FK
        int health_score
        string grade_code
        string confidence_level
        timestamp calculated_at
    }

    SLIKU_PASSPORT {
        string passport_id PK
        string passport_serial_number UK "SLK-202611-00451"
        string merchant_id FK
        string snapshot_id FK
        int recorded_days_count
        int frozen_health_score
        string frozen_grade_code
        string frozen_confidence_level
        decimal frozen_30d_surplus
        jsonb frozen_5_factors_json
        string pdf_storage_url
        string verification_token UK
        string passport_status "ACTIVE / EXPIRED / REVOKED"
        timestamp generated_at
        timestamp expires_at
    }
```

## 2. Spesifikasi Tabel & Field Utama

### A. Tabel `sliku_passport` (Arsip Penerbitan Dokumen Paspor SLIKU)

Menyimpan metadata dokumen PDF Paspor SLIKU yang telah berhasil dibuat beserta nilai metrik yang dibekukan (*frozen snapshot*) pada saat penerbitan untuk menjamin auditabilitas dokumen.

* `passport_id` (VARCHAR(36), Primary Key): Identifier internal unik dokumen paspor.
* `passport_serial_number` (VARCHAR(25), Unique): Nomor seri resmi yang tercetak di halaman depan PDF (format: `'SLK-YYYYMM-XXXXX'`).
* `merchant_id` (VARCHAR(36), Foreign Key): Referensi ke pemilik usaha (`merchant`).
* `snapshot_id` (VARCHAR(36), Foreign Key): Referensi ke snapshot skor (`business_health_snapshot`) yang digunakan saat pembuatan paspor.
* `recorded_days_count` (INTEGER): Jumlah hari *Daily Closing* sah yang tercatat pada saat paspor diterbitkan (bukti pemenuhan syarat hari).
* `frozen_health_score` (INTEGER): Nilai *Health Score* ($0-1000$) yang dikunci pada dokumen PDF.
* `frozen_grade_code` (VARCHAR(2)): Nilai *Grade* (`'A'` s.d. `'E'`) yang dikunci pada dokumen PDF.
* `frozen_confidence_level` (VARCHAR(5)): Level *Data Confidence* (`'C1'` s.d. `'C4'`) yang dikunci pada dokumen PDF.
* `frozen_30d_surplus` (DECIMAL(15,2)): Total surplus kas 30 hari terakhir yang dicantumkan dalam resume finansial.
* `frozen_5_factors_json` (JSONB): Salinan rincian nilai 5 faktor penilaian pada detik penerbitan dokumen.
* `pdf_storage_url` (TEXT): Tautan aman (*signed URL* / *object storage path*) menuju berkas PDF hasil generate untuk dimuat pada *preview*.
* `verification_token` (VARCHAR(64), Unique): Token acak untuk tautan dan *QR Code* verifikasi publik (**US-21**).
* `passport_status` (VARCHAR(15)): Status keabsahan paspor (`'ACTIVE'`, `'EXPIRED'` setelah 30 hari, atau `'REVOKED'` jika digantikan paspor baru).
* `generated_at` (TIMESTAMP): Waktu pembuatan dokumen PDF.
* `expires_at` (TIMESTAMP): Batas masa berlaku dokumen (`generated_at + INTERVAL '30 days'`).

### B. Kueri SQL Validasi Syarat Hari & Pembuatan Paspor (US-20)

#### 1) Pengecekan Syarat Minimal Hari Closing (`eligible_days >= 7`)
```sql
SELECT 
    m.merchant_id,
    m.store_name,
    COUNT(dc.closing_id) AS recorded_days_count,
    CASE 
        WHEN COUNT(dc.closing_id) >= 7 THEN TRUE 
        ELSE FALSE 
    END AS is_eligible
FROM merchant m
LEFT JOIN daily_closing dc 
    ON m.merchant_id = dc.merchant_id 
    AND dc.closing_status = 'CLOSED'
WHERE m.merchant_id = :merchant_id
GROUP BY m.merchant_id, m.store_name;
```

#### 2) Penyimpanan Record Paspor Baru Setelah PDF Terbentuk
```sql
INSERT INTO sliku_passport (
    passport_id,
    passport_serial_number,
    merchant_id,
    snapshot_id,
    recorded_days_count,
    frozen_health_score,
    frozen_grade_code,
    frozen_confidence_level,
    frozen_30d_surplus,
    frozen_5_factors_json,
    pdf_storage_url,
    verification_token,
    passport_status,
    generated_at,
    expires_at
) VALUES (
    :passport_id,
    :passport_serial_number,
    :merchant_id,
    :snapshot_id,
    :recorded_days_count,
    :frozen_health_score,
    :frozen_grade_code,
    :frozen_confidence_level,
    :frozen_30d_surplus,
    :frozen_5_factors_json,
    :pdf_storage_url,
    :verification_token,
    'ACTIVE',
    CURRENT_TIMESTAMP,
    CURRENT_TIMESTAMP + INTERVAL '30 days'
);
```

## 3. Contoh Respons Payload API Generate Paspor SLIKU (JSON)

Ketika pengguna menekan tombol **"Buat Paspor"** dan syarat hari terpenuhi, *backend* merespons dengan URL PDF siap muat untuk ditampilkan pada layar *preview* (US-20):

```json
{
  "status": "SUCCESS",
  "passport": {
    "passport_id": "psp-99281-abc",
    "passport_serial_number": "SLK-202611-00451",
    "merchant_id": "mrc-10045",
    "store_name": "Kopi Kenangan Senja",
    "recorded_days_count": 14,
    "summary": {
      "health_score": 785,
      "grade_code": "B",
      "confidence_level": "C2",
      "total_30d_surplus": 12450000
    },
    "pdf_preview_url": "https://cdn.sliku.id/passports/2026/11/SLK-202611-00451.pdf?token=sig_88a9f2",
    "verification_url": "https://verify.sliku.id/p/vrf_99281xyz",
    "generated_at": "2026-11-20T16:55:00+07:00",
    "expires_at": "2026-12-20T16:55:00+07:00"
  }
}
```