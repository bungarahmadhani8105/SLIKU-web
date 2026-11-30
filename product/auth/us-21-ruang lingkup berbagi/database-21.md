# Spesifikasi Struktur Data & Skema Database: US-21 (Tentukan Ruang Lingkup Berbagi)

Dokumen ini mendefinisikan struktur tabel pengelolaan tautan berbagi dan izin akses (`passport_share_link`), relasinya dengan `sliku_passport` (US-20), serta kontrak API penyimpanan konfigurasi berbagi **US-21**.

## 1. Entity Relationship Diagram (ERD)

```mermaid
erDiagram
    MERCHANT ||--o{ PASSPORT_SHARE_LINK : mengatur_izin_berbagi
    SLIKU_PASSPORT ||--o{ PASSPORT_SHARE_LINK : dibagikan_melalui

    MERCHANT {
        string merchant_id PK
        string store_name
    }

    SLIKU_PASSPORT {
        string passport_id PK
        string passport_serial_number UK
        string merchant_id FK
        int frozen_health_score
        string frozen_grade_code
        string frozen_confidence_level
        string passport_status
    }

    PASSPORT_SHARE_LINK {
        string share_id PK
        string passport_id FK
        string merchant_id FK
        string share_token UK
        string recipient_category "BANK / SUPPLIER / PARTNER / OTHER"
        string recipient_name
        string data_scope "SCORE_ONLY / SCORE_AND_FACTORS / FULL_REPORT"
        int duration_days "1 / 7 / 30"
        string link_status "ACTIVE / EXPIRED / REVOKED"
        int view_count "Default: 0"
        timestamp created_at
        timestamp expires_at
        timestamp revoked_at
    }
```

## 2. Spesifikasi Tabel & Field Utama

### A. Tabel `passport_share_link` (Konfigurasi Tautan & Ruang Lingkup Privasi)

Menyimpan setiap tautan berbagi yang dibuat pemilik usaha beserta batasan penerima, ruang lingkup data (*scope*), dan masa berlaku (*TTL / Time-To-Live*).

* `share_id` (VARCHAR(36), Primary Key): Identifier unik catatan konfigurasi berbagi.
* `passport_id` (VARCHAR(36), Foreign Key): Referensi ke dokumen Paspor SLIKU pada tabel `sliku_passport` (US-20).
* `merchant_id` (VARCHAR(36), Foreign Key): Referensi ke pemilik usaha (`merchant`) untuk validasi kepemilikan dan pencabutan akses.
* `share_token` (VARCHAR(64), Unique): Token acak kriptografis yang disematkan pada URL publik (`https://verify.sliku.id/s/{share_token}`).
* `recipient_category` (VARCHAR(20)): Kategori pihak penerima (`'BANK'`, `'SUPPLIER'`, `'PARTNER'`, atau `'OTHER'`).
* `recipient_name` (VARCHAR(100)): Nama instansi atau pihak penerima yang dicatat pemilik usaha untuk jejak audit privasi.
* `data_scope` (VARCHAR(25)): Ruang lingkup informasi yang diizinkan untuk ditampilkan:
  * `'SCORE_ONLY'`: Hanya menampilkan profil dasar, *Health Score*, *Grade*, dan level *Confidence*.
  * `'SCORE_AND_FACTORS'`: Menampilkan skor utama ditambah rincian 5 faktor evaluasi.
  * `'FULL_REPORT'`: Menampilkan seluruh isi laporan Paspor SLIKU termasuk tren arus kas 30 hari dan unduhan PDF.
* `duration_days` (INTEGER): Pilihan durasi akses dalam hari (`1`, `7`, atau `30`).
* `link_status` (VARCHAR(15)): Status keaktifan tautan (`'ACTIVE'`, `'EXPIRED'`, atau `'REVOKED'`).
* `view_count` (INTEGER): Penghitung berapa kali tautan tersebut telah dibuka oleh pihak penerima.
* `created_at` (TIMESTAMP): Waktu konfigurasi berbagi disimpan.
* `expires_at` (TIMESTAMP): Waktu kedaluwarsa otomatis (`created_at + (duration_days * INTERVAL '1 day')`).
* `revoked_at` (TIMESTAMP, Nullable): Diisi apabila pemilik usaha mencabut izin akses secara manual sebelum masa berlaku habis.

### B. Kueri SQL Penyimpanan & Validasi Tautan Berbagi (US-21)

#### 1) Menyimpan Konfigurasi Ruang Lingkup Berbagi Baru

```sql
INSERT INTO passport_share_link (
    share_id,
    passport_id,
    merchant_id,
    share_token,
    recipient_category,
    recipient_name,
    data_scope,
    duration_days,
    link_status,
    view_count,
    created_at,
    expires_at
) VALUES (
    :share_id,
    :passport_id,
    :merchant_id,
    :share_token,
    :recipient_category,
    :recipient_name,
    :data_scope,
    :duration_days,
    'ACTIVE',
    0,
    CURRENT_TIMESTAMP,
    CURRENT_TIMESTAMP + (:duration_days * INTERVAL '1 day')
);
```

#### 2) Kueri Validasi Akses Saat Penerima Membuka Tautan

```sql
SELECT 
    psl.share_id,
    psl.recipient_name,
    psl.data_scope,
    psl.expires_at,
    sp.passport_serial_number,
    sp.frozen_health_score,
    sp.frozen_grade_code,
    sp.frozen_confidence_level,
    CASE WHEN psl.data_scope IN ('SCORE_AND_FACTORS', 'FULL_REPORT') 
         THEN sp.frozen_5_factors_json ELSE NULL END AS allowed_factors,
    CASE WHEN psl.data_scope = 'FULL_REPORT' 
         THEN sp.frozen_30d_surplus ELSE NULL END AS allowed_30d_surplus,
    CASE WHEN psl.data_scope = 'FULL_REPORT' 
         THEN sp.pdf_storage_url ELSE NULL END AS allowed_pdf_url
FROM passport_share_link psl
JOIN sliku_passport sp 
    ON psl.passport_id = sp.passport_id
WHERE psl.share_token = :share_token
  AND psl.link_status = 'ACTIVE'
  AND psl.expires_at > CURRENT_TIMESTAMP
  AND sp.passport_status = 'ACTIVE';
```

## 3. Contoh Respons Payload API Simpan Ruang Lingkup Berbagi (JSON)

Ketika pengguna memilih opsi pada pop-up **Bagikan** (misalnya: penerima `"Bank blu"`, scope `"SCORE_ONLY"`, durasi `7` hari) dan menyimpannya, *backend* merespons dengan payload berikut:

```json
{
  "status": "CREATED",
  "share_config": {
    "share_id": "shr-77410-xyz",
    "passport_id": "psp-99281-abc",
    "passport_serial_number": "SLK-202611-00451",
    "recipient_category": "BANK",
    "recipient_name": "Tim Kredit UMKM blu",
    "data_scope": "SCORE_ONLY",
    "data_scope_label": "Hanya Skor & Level Confidence",
    "duration_days": 7,
    "share_url": "https://verify.sliku.id/s/tok_89a7bc12de34",
    "link_status": "ACTIVE",
    "created_at": "2026-11-20T16:59:00+07:00",
    "expires_at": "2026-11-27T16:59:00+07:00"
  }
}
```