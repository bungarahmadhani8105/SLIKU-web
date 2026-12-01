# Spesifikasi Struktur Data & Skema Database: US-22 (Setujui Izin Berbagi Data / Consent)

Dokumen ini mendefinisikan struktur tabel log audit persetujuan hukum (`data_sharing_consent_log`), master versi teks persetujuan (`consent_policy_version`), keterkaitannya dengan `sliku_passport` (US-20) dan `passport_share_link` (US-21), serta kontrak API untuk **US-22**.

## 1. Entity Relationship Diagram (ERD)

```
erDiagram
    CONSENT_POLICY_VERSION ||--o{ DATA_SHARING_CONSENT_LOG : dirujuk_oleh
    MERCHANT ||--o{ DATA_SHARING_CONSENT_LOG : memberikan_persetujuan
    DATA_SHARING_CONSENT_LOG ||--o| SLIKU_PASSPORT : mengesahkan_penerbitan
    DATA_SHARING_CONSENT_LOG ||--o| PASSPORT_SHARE_LINK : mengesahkan_berbagi

    CONSENT_POLICY_VERSION {
        string policy_version_id PK "CONSENT-V1.0"
        string consent_context "GENERATE_PASSPORT / SHARE_LINK"
        text statement_text
        boolean is_active
        timestamp effective_from
    }

    MERCHANT {
        string merchant_id PK
        string store_name
        string owner_name
    }

    DATA_SHARING_CONSENT_LOG {
        string consent_log_id PK
        string merchant_id FK
        string policy_version_id FK
        string target_entity_type "PASSPORT / SHARE_LINK"
        string target_entity_id
        boolean is_consented "MUST BE TRUE"
        string ip_address
        string device_user_agent
        timestamp consented_at
    }

    SLIKU_PASSPORT {
        string passport_id PK
        string consent_log_id FK
        string passport_serial_number
    }

    PASSPORT_SHARE_LINK {
        string share_id PK
        string consent_log_id FK
        string share_token
    }
```

## 2. Spesifikasi Tabel & Field Utama

### A. Tabel `consent_policy_version` (Master Naskah Pernyataan Consent)
Menyimpan versi naskah persetujuan privasi yang ditampilkan di sebelah kotak centang (*checkbox*), sehingga apabila di kemudian hari ada pembaruan klausul hukum, versi yang pernah disetujui pengguna tetap tercatat akurat.

* `policy_version_id` (VARCHAR(25), Primary Key): Kode versi naskah persetujuan (contoh: `'CONSENT-PASSPORT-V1.0'`).
* `consent_context` (VARCHAR(25)): Konteks kemunculan form (`'GENERATE_PASSPORT'` atau `'SHARE_LINK'`).
* `statement_text` (TEXT): Teks pernyataan resmi yang wajib dibaca dan disetujui pengguna.
* `is_active` (BOOLEAN): Penanda versi naskah yang sedang berlaku saat ini.
* `effective_from` (TIMESTAMP): Tanggal mulai berlakunya versi naskah persetujuan tersebut.

### B. Tabel `data_sharing_consent_log` (Rekam Jejak Audit Persetujuan Hukum / Append-Only)
Tabel bersifat *append-only* (tidak boleh diubah/dihapus) yang menjadi bukti hukum sah bahwa pemilik data telah memberikan persetujuan eksplisit sebelum dokumen dibuat atau dibagikan.

* `consent_log_id` (VARCHAR(36), Primary Key): Identifier unik catatan persetujuan.
* `merchant_id` (VARCHAR(36), Foreign Key): Referensi ke pemilik usaha (`merchant`) yang memberikan persetujuan.
* `policy_version_id` (VARCHAR(25), Foreign Key): Referensi ke versi naskah pernyataan persetujuan yang tampil di layar saat pengguna mencentang kotak.
* `target_entity_type` (VARCHAR(20)): Objek tindakan yang disetujui (`'PASSPORT'` untuk US-20 atau `'SHARE_LINK'` untuk US-21/US-23).
* `target_entity_id` (VARCHAR(36)): ID dari `passport_id` atau `share_id` yang dihasilkan setelah persetujuan diberikan.
* `is_consented` (BOOLEAN): Status persetujuan (`TRUE`). Sistem menolak transaksi jika bernilai `FALSE` atau `NULL`.
* `ip_address` (VARCHAR(45)): Alamat IP perangkat pengguna saat menekan tombol konfirmasi (mendukung IPv4 dan IPv6).
* `device_user_agent` (TEXT): Informasi perangkat/aplikasi yang digunakan sebagai bukti audit digital.
* `consented_at` (TIMESTAMP): Waktu persis (*UTC/WIB*) saat pengguna memberikan persetujuan eksplisit.

### C. Kueri SQL Penyimpanan & Verifikasi Consent (US-22)

#### 1) Mengambil Teks Pernyataan Consent Aktif untuk Ditampilkan di Form
```
SELECT 
    policy_version_id,
    consent_context,
    statement_text
FROM consent_policy_version
WHERE consent_context = :consent_context
  AND is_active = TRUE
ORDER BY effective_from DESC
LIMIT 1;
```

#### 2) Menyimpan Bukti Persetujuan Eksplisit ke Log Audit
```
INSERT INTO data_sharing_consent_log (
    consent_log_id,
    merchant_id,
    policy_version_id,
    target_entity_type,
    target_entity_id,
    is_consented,
    ip_address,
    device_user_agent,
    consented_at
) VALUES (
    :consent_log_id,
    :merchant_id,
    :policy_version_id,
    :target_entity_type,
    :target_entity_id,
    TRUE,
    :ip_address,
    :device_user_agent,
    CURRENT_TIMESTAMP
);
```

## 3. Contoh Respons Payload API Konfirmasi Consent (JSON)

Ketika pengguna mencentang kotak persetujuan pada form konfirmasi dan menekan tombol **"Setujui & Lanjutkan"** (US-22), *backend* mencatat persetujuan tersebut dan mengembalikan bukti referensi berikut:

```
{
  "status": "CONSENT_RECORDED",
  "consent_audit": {
    "consent_log_id": "csl-20261123-8812",
    "merchant_id": "mrc-10045",
    "policy_version_id": "CONSENT-PASSPORT-V1.0",
    "statement_agreed": "Saya menyetujui pembuatan dan pemrosesan ringkasan data keuangan usaha saya ke dalam dokumen Paspor SLIKU sesuai Kebijakan Privasi SLIKU.",
    "is_consented": true,
    "target_entity_type": "PASSPORT",
    "consented_at": "2026-11-23T15:45:12+07:00"
  },
  "next_step_allowed": true
}
```