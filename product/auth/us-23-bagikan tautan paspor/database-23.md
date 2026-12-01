# Spesifikasi Struktur Data & Skema Database: US-23 (Bagikan Tautan Paspor)

Dokumen ini mendefinisikan struktur pencatatan riwayat penyalinan dan distribusi tautan (`passport_share_activity_log`), keterkaitannya dengan tabel `passport_share_link` (US-21) dan `sliku_passport` (US-20), serta kontrak API untuk fitur **US-23: Bagikan Tautan Paspor**.

## 1. Entity Relationship Diagram (ERD)

```
erDiagram
    SLIKU_PASSPORT ||--o{ PASSPORT_SHARE_LINK : memiliki_tautan
    PASSPORT_SHARE_LINK ||--o{ PASSPORT_SHARE_ACTIVITY_LOG : mencatat_aktivitas_distribusi

    SLIKU_PASSPORT {
        string passport_id PK
        string passport_serial_number UK
        string merchant_id FK
        string passport_status
    }

    PASSPORT_SHARE_LINK {
        string share_id PK
        string passport_id FK
        string merchant_id FK
        string share_token UK
        string recipient_name
        string data_scope
        string link_status "ACTIVE / EXPIRED / REVOKED"
        int copy_count "Default: 0"
        timestamp last_copied_at
        timestamp expires_at
    }

    PASSPORT_SHARE_ACTIVITY_LOG {
        string log_id PK
        string share_id FK
        string merchant_id FK
        string action_type "COPY_LINK / NATIVE_SHARE / EXTERNAL_VIEW"
        string channel_hint "CLIPBOARD / OS_SHARE_SHEET / WEB_VIEW"
        timestamp logged_at
    }
```

## 2. Spesifikasi Tabel & Field Utama

### A. Pembaruan Kolom pada Tabel `passport_share_link` (US-21)

Untuk mendukung pelacakan ringkas seberapa sering tautan disalin oleh pemilik usaha, tabel `passport_share_link` dilengkapi dengan dua atribut pelacakan:

* `copy_count` (INTEGER, Default: `0`): Total frekuensi tautan disalin atau dibagikan oleh pemilik data.
* `last_copied_at` (TIMESTAMP, Nullable): Waktu terakhir kali pengguna menyalin atau memicu distribusi tautan.

### B. Tabel `passport_share_activity_log` (Log Aktivitas Penyalinan & Pembagian)

Menyimpan riwayat kronologis setiap kali pemilik usaha menyalin atau membagikan tautan Paspor SLIKU ke berbagai kanal eksternal pilihan pengguna.

* `log_id` (VARCHAR(36), Primary Key): Identifier unik log aktivitas berbagi.
* `share_id` (VARCHAR(36), Foreign Key): Referensi ke ID tautan pada tabel `passport_share_link`.
* `merchant_id` (VARCHAR(36), Foreign Key): Referensi ke pemilik usaha (`merchant`) yang melakukan aksi berbagi.
* `action_type` (VARCHAR(25)): Jenis aksi distribusi (`'COPY_LINK'`, `'NATIVE_SHARE'`, atau `'EXTERNAL_VIEW'`).
* `channel_hint` (VARCHAR(25)): Mekanisme distribusi yang dipicu (`'CLIPBOARD'` saat menekan *Copy Link*, `'OS_SHARE_SHEET'` saat membuka menu berbagi perangkat, atau `'WEB_VIEW'` saat tautan dibuka penerima).
* `logged_at` (TIMESTAMP): Waktu persis terjadinya aksi tersebut.

### C. Kueri SQL Pencatatan & Pengambilan Tautan Siap Salin (US-23)

#### 1) Mengambil Tautan Aktif Terbaru untuk Disalin atau Dibagikan

```sql
SELECT 
    psl.share_id,
    sp.passport_serial_number,
    m.store_name,
    psl.share_token,
    CONCAT('https://verify.sliku.id/s/', psl.share_token) AS share_url,
    psl.recipient_name,
    psl.data_scope,
    psl.expires_at
FROM passport_share_link psl
JOIN sliku_passport sp 
    ON psl.passport_id = sp.passport_id
JOIN merchant m 
    ON psl.merchant_id = m.merchant_id
WHERE psl.passport_id = :passport_id
  AND psl.merchant_id = :merchant_id
  AND psl.link_status = 'ACTIVE'
  AND psl.expires_at > CURRENT_TIMESTAMP
ORDER BY psl.created_at DESC
LIMIT 1;
```

#### 2) Mencatat Aktivitas Saat Tombol "Copy Link" atau "Bagikan Lainnya" Ditekan

```sql
BEGIN;

UPDATE passport_share_link
SET copy_count = copy_count + 1,
    last_copied_at = CURRENT_TIMESTAMP
WHERE share_id = :share_id
  AND merchant_id = :merchant_id;

INSERT INTO passport_share_activity_log (
    log_id,
    share_id,
    merchant_id,
    action_type,
    channel_hint,
    logged_at
) VALUES (
    :log_id,
    :share_id,
    :merchant_id,
    :action_type,   -- 'COPY_LINK' atau 'NATIVE_SHARE'
    :channel_hint,  -- 'CLIPBOARD' atau 'OS_SHARE_SHEET'
    CURRENT_TIMESTAMP
);

COMMIT;
```

## 3. Contoh Respons Payload API Distribusi Tautan Paspor (JSON)

Ketika pengguna menyalin tautan atau memicu menu berbagi (US-23), *backend* menyediakan URL unik beserta teks pengantar generik yang dapat digunakan di platform mana pun:

```json
{
  "status": "SUCCESS",
  "message": "Tautan Paspor SLIKU siap dibagikan.",
  "share_data": {
    "share_id": "shr-77410-xyz",
    "passport_serial_number": "SLK-202611-00451",
    "share_url": "https://verify.sliku.id/s/tok_89a7bc12de34",
    "generic_share_text": "Berikut adalah tautan resume finansial Paspor SLIKU (Kopi Kenja - No. SLK-202611-00451): https://verify.sliku.id/s/tok_89a7bc12de34",
    "copy_count": 1,
    "expires_at": "2026-11-27T16:59:00+07:00"
  }
}
```