# Spesifikasi Struktur Data & Skema Database: US-19 (Ikuti Jalur Perbaikan - Rencana 30 Hari)

Dokumen ini mendefinisikan struktur tabel siklus rencana 30 hari (`improvement_plan`), tabel rincian 3 rekomendasi misi (`improvement_action_item`), serta mekanisme kueri sinkronisasi otomatis untuk **US-19**.

## 1. Entity Relationship Diagram (ERD)

```mermaid
erDiagram
    MERCHANT ||--o{ IMPROVEMENT_PLAN : memiliki_rencana_30_hari
    IMPROVEMENT_PLAN ||--|{ IMPROVEMENT_ACTION_ITEM : berisi_3_rekomendasi

    MERCHANT {
        string merchant_id PK
        string store_name
    }

    IMPROVEMENT_PLAN {
        string plan_id PK
        string merchant_id FK
        date start_date
        date end_date
        string plan_status "ACTIVE / COMPLETED / EXPIRED"
        int completed_tasks_count "0 - 3"
        timestamp created_at
    }

    IMPROVEMENT_ACTION_ITEM {
        string action_id PK
        string plan_id FK
        int priority_order "1 / 2 / 3"
        string action_code "UPLOAD_RECEIPT / STREAK_CLOSING / CONNECT_QRIS / ADD_LEGALITY"
        string action_title
        text action_description
        string target_factor_code
        int estimated_score_boost
        int current_count "Default: 0"
        int target_count "X"
        boolean is_completed "Default: FALSE"
        string cta_target_us
        timestamp completed_at
    }
```

## 2. Spesifikasi Tabel & Field Utama

### A. Tabel `improvement_plan` (Header Siklus Rencana 30 Hari)
Menyimpan periode aktif program perbaikan 30 hari milik setiap pelaku UMKM.
* `plan_id` (VARCHAR(36), Primary Key): Identifier unik siklus rencana perbaikan.
* `merchant_id` (VARCHAR(36), Foreign Key): Referensi ke profil UMKM (`merchant`).
* `start_date` (DATE): Tanggal dimulainya siklus rencana 30 hari.
* `end_date` (DATE): Tanggal berakhirnya siklus (`start_date + 30 days`).
* `plan_status` (VARCHAR(15)): Status siklus (`'ACTIVE'`, `'COMPLETED'`, atau `'EXPIRED'`).
* `completed_tasks_count` (INTEGER): Jumlah misi dari 3 rekomendasi yang sudah tercentang otomatis (`0` hingga `3`).

### B. Tabel `improvement_action_item` (Rincian 3 Rekomendasi Tindakan Utama)
Menyimpan daftar 3 tugas terukur beserta progres kuantitatif (`current_count` terhadap `target_count`) yang dievaluasi otomatis.
* `action_id` (VARCHAR(36), Primary Key): Identifier unik item rekomendasi.
* `plan_id` (VARCHAR(36), Foreign Key): Referensi ke tabel `improvement_plan`.
* `priority_order` (INTEGER): Urutan prioritas tindakan (`1`, `2`, atau `3`).
* `action_code` (VARCHAR(30)): Kode aturan evaluasi sistem (misalnya `'UPLOAD_RECEIPT'`, `'STREAK_CLOSING'`, `'CONNECT_QRIS'`, `'ADD_LEGALITY'`).
* `action_title` (VARCHAR(100)): Judul ringkas tindakan (contoh: `'Lengkapi Bukti Nota Pengeluaran'`).
* `action_description` (TEXT): Penjelasan manfaat tindakan terhadap peningkatan skor.
* `target_factor_code` (VARCHAR(25)): Kode faktor skor yang akan terdongkrak (merujuk pada US-18, misalnya `'EVIDENCE'` atau `'DISCIPLINE'`).
* `estimated_score_boost` (INTEGER): Estimasi kenaikan poin *Health Score* jika misi tercentang (contoh: `+45`).
* `current_count` (INTEGER): Jumlah capaian saat ini (bernilai `0` saat misi baru dibuat).
* `target_count` (INTEGER): Angka target `X` yang harus dicapai agar misi otomatis tercentang (contoh: `5` nota atau `7` hari *closing*).
* `is_completed` (BOOLEAN): Bernilai `TRUE` secara otomatis apabila `current_count >= target_count`.
* `cta_target_us` (VARCHAR(10)): Kode layar tujuan saat pengguna menekan tombol aksi (contoh: `'US-10'`, `'US-09'`, `'US-13'`).
* `completed_at` (TIMESTAMP, Nullable): Waktu persis ketika sistem otomatis mencentang misi tersebut.

### C. Kueri SQL Sinkronisasi Progres & Pengambilan 3 Rekomendasi (US-19)

```sql
SELECT 
    ip.plan_id,
    ip.start_date,
    ip.end_date,
    ip.plan_status,
    iai.action_id,
    iai.priority_order,
    iai.action_code,
    iai.action_title,
    iai.action_description,
    iai.estimated_score_boost,
    iai.current_count,
    iai.target_count,
    CONCAT(iai.current_count, '/', iai.target_count) AS progress_label,
    iai.is_completed,
    iai.cta_target_us,
    iai.completed_at
FROM improvement_plan ip
JOIN improvement_action_item iai 
    ON ip.plan_id = iai.plan_id
WHERE ip.merchant_id = :merchant_id
  AND ip.plan_status = 'ACTIVE'
ORDER BY iai.priority_order ASC
LIMIT 3;
```

## 3. Contoh Respons Payload API Jalur Perbaikan (JSON)

Ketika pengguna membuka halaman **Jalur Perbaikan (Rencana 30 Hari)** (US-19), *backend* mengembalikan payload JSON dengan status progres otomatis berikut:

```json
{
  "merchant_id": "mrc-10045",
  "plan_id": "pln-202611-01",
  "period": {
    "start_date": "2026-11-15",
    "end_date": "2026-12-15",
    "days_remaining": 25
  },
  "overall_completion": "1/3",
  "recommendations": [
    {
      "priority_order": 1,
      "action_id": "act-001",
      "action_code": "UPLOAD_RECEIPT",
      "action_title": "Lengkapi Bukti Nota Pengeluaran",
      "action_description": "Unggah minimal 5 foto nota transaksi melalui OCR untuk menaikkan skor Kelengkapan Bukti Data.",
      "estimated_score_boost": 45,
      "current_count": 0,
      "target_count": 5,
      "progress_label": "0/5",
      "is_completed": false,
      "cta_label": "Unggah Nota Sekarang",
      "cta_target_us": "US-10"
    },
    {
      "priority_order": 2,
      "action_id": "act-002",
      "action_code": "STREAK_CLOSING",
      "action_title": "Rutin Daily Closing 7 Hari",
      "action_description": "Lakukan tutup kas harian secara konsisten selama 7 hari dalam siklus bulan ini.",
      "estimated_score_boost": 35,
      "current_count": 7,
      "target_count": 7,
      "progress_label": "7/7",
      "is_completed": true,
      "cta_label": "Selesai",
      "cta_target_us": "US-09"
    },
    {
      "priority_order": 3,
      "action_id": "act-003",
      "action_code": "CONNECT_QRIS",
      "action_title": "Hubungkan Akun QRIS Merchant",
      "action_description": "Sinkronkan transaksi non-tunai untuk naik ke level Data Confidence C3.",
      "estimated_score_boost": 50,
      "current_count": 0,
      "target_count": 1,
      "progress_label": "0/1",
      "is_completed": false,
      "cta_label": "Hubungkan QRIS",
      "cta_target_us": "US-13"
    }
  ]
}
```