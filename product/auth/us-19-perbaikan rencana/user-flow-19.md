# User Flow & Arsitektur Navigasi: US-19 (Ikuti Jalur Perbaikan - Rencana 30 Hari)

Dokumen ini memetakan alur kerja sistem (*Auto-Tracking Engine*) dan interaksi pengguna (*User Flow*) pada fitur **US-19: Ikuti Jalur Perbaikan (Rencana 30 Hari)**.

## 1. Diagram Alur Pengguna (Mermaid)

```mermaid
flowchart TD
    Start(["Mulai<br/>(Dari Beranda US-05A / Detail Skor US-18)"]) --> OpenPlan["Pengguna Membuka Halaman<br/>'Jalur Perbaikan (Rencana 30 Hari)'"]
    OpenPlan --> CheckActivePlan{"Sudah Ada Rencana 30 Hari<br/>yang Aktif?"}

    CheckActivePlan -->|Belum Ada / Kedaluwarsa| GeneratePlan["Sistem Analisis 3 Faktor Terlemah<br/>& Buat 3 Misi Rekomendasi Utama"]
    GeneratePlan --> SyncProgress

    CheckActivePlan -->|Ya, Masih Aktif| SyncProgress["Sistem Sinkronisasi Otomatis Capaian<br/>dari Log Aktivitas (US-09, US-10, US-13)"]
    SyncProgress --> EvaluateTarget{"Capaian Tugas<br/>Sudah Mencapai Target (X/X)?"}

    EvaluateTarget -->|Belum (0/X s.d. < X/X)| SetInProgress["Tampilkan Status Progres (misal: 0/5)<br/>& Tombol 'Kerjakan Sekarang'"]
    EvaluateTarget -->|Sudah (>= X/X)| AutoCheck["Otomatis Centang Misi (COMPLETED)<br/>& Perbarui Estimasi Dampak Skor"]

    SetInProgress --> RenderList["Render Daftar 3 Rekomendasi Tindakan<br/>Beserta Total Progres Rencana 30 Hari"]
    AutoCheck --> RenderList

    RenderList --> UserClick{"Pengguna Menekan Tombol<br/>'Kerjakan Sekarang' pada Misi?"}

    UserClick -->|Ya, Pilih Misi| RedirectFeature["Arahkan Langsung ke Modul Terkait<br/>(US-09 Closing / US-10 Nota / US-13 QRIS)"]
    RedirectFeature --> End(["Selesai<br/>(Pengguna Menjalankan Misi Perbaikan)"])

    UserClick -->|Tidak / Kembali| EndHome(["Selesai<br/>(Kembali ke Beranda US-05A)"])

    style Start fill:#0f172a,stroke:#38bdf8,stroke-width:2px,color:#ffffff
    style CheckActivePlan fill:#1e3a8a,stroke:#60a5fa,stroke-width:2px,color:#ffffff
    style EvaluateTarget fill:#1e3a8a,stroke:#60a5fa,stroke-width:2px,color:#ffffff
    style AutoCheck fill:#065f46,stroke:#34d399,stroke-width:2px,color:#ffffff
    style RenderList fill:#065f46,stroke:#34d399,stroke-width:2px,color:#ffffff
    style UserClick fill:#1e3a8a,stroke:#60a5fa,stroke-width:2px,color:#ffffff
    style End fill:#0f172a,stroke:#38bdf8,stroke-width:2px,color:#ffffff
    style EndHome fill:#0f172a,stroke:#38bdf8,stroke-width:2px,color:#ffffff
```

## 2. Rincian Langkah Alur Kerja (*Step-by-Step Flow*)

1. **Inisiasi Halaman Jalur Perbaikan:**
   Pengguna mengetuk menu atau kartu **"Jalur Perbaikan"** dari beranda (**US-05A**) atau dari tombol tindak lanjut pada layar **Detail 5 Faktor Skor (US-18)**.
2. **Inisialisasi atau Pemanggilan Rencana 30 Hari:**
   * Jika pengguna belum memiliki siklus rencana 30 hari aktif, mesin rekomendasi memilih **3 tindakan prioritas tertinggi** berdasarkan kelemahan skor saat ini dan menetapkan target kuantitatif (`target_count = X`) dengan capaian awal `0/X`.
   * Jika rencana aktif sudah tersedia, sistem langsung memanggil daftar 3 misi tersebut.
3. **Evaluasi & Centang Otomatis (*Auto-Verification*):**
   Sistem menghitung bukti nyata di database (misalnya: jumlah nota OCR terverifikasi dalam periode rencana, jumlah hari *Daily Closing* berturut-turut, atau status koneksi QRIS):
   * Jika `current_count < target_count`, kartu misi menampilkan rasio progres (contoh: `0/5` atau `2/5`) dan tombol pintasan aksi.
   * Jika `current_count >= target_count`, sistem secara otomatis mengubah status misi menjadi `COMPLETED` dan menampilkan ikon centang hijau tanpa input manual pengguna.
4. **Navigasi Eksekusi Misi:**
   Pengguna dapat menekan tombol **"Kerjakan Sekarang"** pada misi yang belum selesai untuk langsung berpindah ke fitur operasional yang relevan (seperti **US-10** untuk memfoto nota).