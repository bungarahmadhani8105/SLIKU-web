# Spesifikasi Struktur Data & Skema Database: US-17 (Penjelasan Level Data Confidence)

Dokumen ini mendefinisikan tabel referensi master jenjang kepercayaan data (`confidence_level_master`), keterkaitannya dengan status aktif profil usaha (`merchant`), serta kontrak respons API untuk *pop-up* penjelasan **US-17**.

## 1. Entity Relationship Diagram (ERD)

```mermaid
erDiagram
    CONFIDENCE_LEVEL_MASTER ||--o{ MERCHANT : mengklasifikasikan
    CONFIDENCE_LEVEL_MASTER ||--o{ BUSINESS_HEALTH_SNAPSHOT : mendefinisikan_level

    CONFIDENCE_LEVEL_MASTER {
        string level_code PK "C1 / C2 / C3 / C4"
        int rank_order
        string level_title
        text short_description
        text requirement_criteria
        string next_level_code
        string cta_target_us
    }

    MERCHANT {
        string merchant_id PK
        string store_name
        string current_confidence_code FK "C1 / C2 / C3 / C4"
    }

    BUSINESS_HEALTH_SNAPSHOT {
        string snapshot_id PK
        string merchant_id FK
        string confidence_level FK
        text active_reason_summary
        timestamp calculated_at
    }
```

## 2. Spesifikasi Tabel & Field Utama

### A. Tabel `confidence_level_master` (Referensi Master Tangga Kepercayaan C1–C4)
Menyimpan konten edukasi terstandar untuk setiap jenjang kepercayaan data agar teks penjelasan mudah dikelola dari sisi *backend* tanpa perlu merilis ulang aplikasi.
* `level_code` (VARCHAR(5), Primary Key): Kode jenjang kepercayaan (`'C1'`, `'C2'`, `'C3'`, atau `'C4'`).
* `rank_order` (INTEGER): Urutan hierarki tingkat kepercayaan (`1` hingga `4`).
* `level_title` (VARCHAR(50)): Nama resmi jenjang (contoh: `'Catatan Mandiri'`, `'Dengan Bukti Nota'`, `'Terverifikasi Digital'`, `'Terverifikasi Multi-Sumber'`).
* `short_description` (TEXT): Penjelasan ringkas mengenai makna dan bobot kredibilitas level tersebut bagi mitra pembiayaan.
* `requirement_criteria` (TEXT): Syarat teknis yang membuat data usaha diklasifikasikan pada level ini.
* `next_level_code` (VARCHAR(5), Nullable): Kode level target berikutnya (bernilai `NULL` jika sudah mencapai `'C4'`).
* `cta_target_us` (VARCHAR(10), Nullable): Referensi fitur tujuan untuk naik level (contoh: `'US-10'` atau `'US-13'`).

### B. Kueri SQL Pengambilan Data Pop-Up Penjelasan (US-17)

```sql
SELECT 
    clm.level_code,
    clm.rank_order,
    clm.level_title,
    clm.short_description,
    clm.requirement_criteria,
    clm.next_level_code,
    clm.cta_target_us,
    CASE 
        WHEN clm.level_code = m.current_confidence_code THEN TRUE 
        ELSE FALSE 
    END AS is_current_level,
    bhs.active_reason_summary
FROM confidence_level_master clm
CROSS JOIN merchant m
LEFT JOIN business_health_snapshot bhs 
    ON m.merchant_id = bhs.merchant_id 
    AND bhs.confidence_level = m.current_confidence_code
WHERE m.merchant_id = :merchant_id
ORDER BY clm.rank_order ASC;
```

## 3. Contoh Respons Payload API Pop-Up Confidence (JSON)

Ketika pengguna menekan ikon info Confidence pada beranda (US-17), *backend* (atau *local cache*) menyajikan payload berikut untuk dirender di dalam *pop-up*:

```json
{
  "merchant_id": "mrc-10045",
  "active_confidence": {
    "level_code": "C2",
    "level_title": "Dengan Bukti Nota",
    "reason_summary": "Catatan Daily Closing Anda telah dilengkapi lampiran foto nota yang terverifikasi OCR (US-10)."
  },
  "confidence_ladder": [
    {
      "level_code": "C1",
      "level_title": "Catatan Mandiri",
      "description": "Pencatatan kas harian diisi manual oleh pemilik usaha tanpa lampiran bukti eksternal.",
      "is_current": false
    },
    {
      "level_code": "C2",
      "level_title": "Dengan Bukti Nota",
      "description": "Catatan harian didukung bukti foto nota/struk transaksi yang telah dikonfirmasi.",
      "is_current": true
    },
    {
      "level_code": "C3",
      "level_title": "Terverifikasi Digital",
      "description": "Terhubung dengan sumber data pembayaran digital aktif seperti QRIS Merchant atau POS.",
      "is_current": false
    },
    {
      "level_code": "C4",
      "level_title": "Terverifikasi Multi-Sumber",
      "description": "Rekam jejak konsisten selama 30 hari dengan kombinasi bukti fisik dan sumber digital terverifikasi.",
      "is_current": false
    }
  ],
  "upgrade_suggestion": {
    "next_level": "C3",
    "action_label": "Hubungkan QRIS / POS Sekarang",
    "target_us": "US-13"
  }
}
```