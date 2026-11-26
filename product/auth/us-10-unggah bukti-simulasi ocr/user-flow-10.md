# User Flow & Arsitektur Navigasi: US-10 (Unggah Bukti & Simulasi OCR)

Dokumen ini memetakan alur interaksi pengguna (*User Flow*) dan logika pemrosesan sistem pada fitur **US-10: Unggah Bukti & Simulasi OCR**, yang berkesinambungan dengan alur **US-09: Input Daily Closing**.

## 1. Diagram Alur Pengguna (Mermaid)

```mermaid
flowchart TD
    Start(["Mulai<br/>(Dari Form US-09 / Tambah Transaksi)"]) --> Upload["Pilih & Unggah Foto Nota / Struk<br/>(JPG / PNG)"]
    Upload --> ValidateFile{"Format & Ukuran<br/>Berkas Valid?"}

    ValidateFile -->|Tidak| ErrorFile["Tampilkan Error:<br/>Format/Ukuran Tidak Sesuai"]
    ErrorFile --> Upload

    ValidateFile -->|Ya| ProcessOCR["Sistem Jalankan Simulasi OCR<br/>(Ekstraksi Nominal & Tanggal)"]
    ProcessOCR --> ShowMockup["Tampilkan Mockup Hasil OCR<br/>(Form Konfirmasi Nominal & Tanggal)"]

    ShowMockup --> UserConfirm{"Data Hasil OCR<br/>Sudah Sesuai?"}
    UserConfirm -->|Perlu Koreksi| EditManual["Pengguna Koreksi Nominal / Tanggal<br/>Secara Manual"]
    EditManual --> SaveVerified

    UserConfirm -->|Ya, Sesuai| SaveVerified["Simpan Gambar Bukti & Metadata OCR<br/>ke Database"]
    SaveVerified --> UpgradeConf["Naikkan Status Data Confidence<br/>menjadi V2 (Dengan Bukti)"]
    UpgradeConf --> End(["Selesai<br/>(Lanjut ke Simpan Rekonsiliasi US-11)"])

    style Start fill:#0f172a,stroke:#38bdf8,stroke-width:2px,color:#ffffff
    style ValidateFile fill:#1e3a8a,stroke:#60a5fa,stroke-width:2px,color:#ffffff
    style ErrorFile fill:#991b1b,stroke:#f87171,stroke-width:2px,color:#ffffff
    style UserConfirm fill:#1e3a8a,stroke:#60a5fa,stroke-width:2px,color:#ffffff
    style UpgradeConf fill:#065f46,stroke:#34d399,stroke-width:2px,color:#ffffff
    style End fill:#0f172a,stroke:#38bdf8,stroke-width:2px,color:#ffffff
```

## 2. Rincian Langkah Alur Kerja (*Step-by-Step Flow*)

1. **Inisiasi Unggah Bukti (Titik Masuk dari US-09):**
   Setelah mengisi parameter kas pada **US-09** (atau saat mencatat transaksi harian), pengguna menekan tombol **"Unggah Foto Nota"** untuk melampirkan bukti fisik.
2. **Validasi Berkas Sisi Klien & Server:**
   Sistem memeriksa ekstensi berkas (hanya menerima `.jpg`, `.jpeg`, `.png`) dan ukuran file (maksimal `5 MB`). Jika gagal, sistem memunculkan kotak peringatan merah dan meminta pengguna memilih ulang berkas.
3. **Pemrosesan Simulasi OCR:**
   Berkas yang lolos validasi dikirim ke layanan simulasi OCR untuk mengekstrak dua parameter utama: **Nominal Transaksi** (`extracted_amount`) dan **Tanggal Nota** (`extracted_date`).
4. **Konfirmasi & Koreksi Pengguna (*Human-in-the-Loop*):**
   Sistem menampilkan layar pratinjau foto nota berdampingan dengan kolom hasil pembacaan OCR. Pengguna dapat langsung menyetujui hasil pembacaan atau mengubah angka/tanggal apabila hasil simulasi kurang tepat.
5. **Pembaruan Status *Data Confidence* ke V2:**
   Setelah pengguna menekan tombol konfirmasi, sistem menyimpan tautan gambar beserta data terverifikasi ke basis data dan secara otomatis mengubah label kredibilitas catatan dari **V1 (Tanpa Bukti)** menjadi **V2 (Dengan Bukti)** sebelum masuk ke tahap penguncian rekonsiliasi (US-11).