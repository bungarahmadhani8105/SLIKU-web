# User Flow & Arsitektur Navigasi: US-21 (Tentukan Ruang Lingkup Berbagi)

Dokumen ini memetakan alur kerja sistem (*Consent & Token Generation*) dan interaksi pengguna (*User Flow*) pada fitur **US-21: Tentukan Ruang Lingkup Berbagi** setelah dokumen Paspor SLIKU dibuat (**US-20**).

## 1. Diagram Alur Pengguna (Mermaid)

```mermaid
flowchart TD
    Start(["Mulai<br/>(Dari Preview Paspor SLIKU US-20)"]) --> ClickShare["Pengguna Menekan Tombol 'Bagikan'"]
    ClickShare --> OpenModal["Sistem Membuka Pop-Up / Bottom Sheet<br/>'Tentukan Ruang Lingkup Berbagi'"]

    OpenModal --> InputConfig["Pengguna Memilih Konfigurasi Privasi:<br/>1. Nama/Kategori Penerima<br/>2. Ruang Lingkup Data (misal: Hanya Skor)<br/>3. Batas Waktu Akses (misal: 7 Hari)"]
    InputConfig --> ClickConfirm["Pengguna Menekan Tombol<br/>'Simpan & Buat Tautan'"]

    ClickConfirm --> ValidateForm{"Input Penerima & Opsi<br/>Sudah Terisi Valid?"}

    ValidateForm -->|Tidak Valid / Kosong| ShowWarning["Tampilkan Peringatan Validasi<br/>(Lengkapi Penerima & Durasi)"]
    ShowWarning --> InputConfig

    ValidateForm -->|Ya, Valid| SaveToken["Sistem Simpan Konfigurasi Izin di DB,<br/>Hitung Timestamp Kedaluwarsa, & Generate Token"]
    SaveToken --> ShowLinkResult["Tampilkan Tautan Berbagi Unik (Share URL),<br/>QR Code, & Ringkasan Batas Waktu"]

    ShowLinkResult --> ShareAction{"Aksi Lanjutan Pengguna?"}

    ShareAction -->|Salin Tautan / Share WA| CopyShare["Salin URL ke Clipboard / Buka Menu Share OS"]
    CopyShare --> End(["Selesai<br/>(Tautan Terkendali Siap Dibagikan)"])

    ShareAction -->|Tutup Pop-Up| End

    style Start fill:#0f172a,stroke:#38bdf8,stroke-width:2px,color:#ffffff
    style OpenModal fill:#1e3a8a,stroke:#60a5fa,stroke-width:2px,color:#ffffff
    style ValidateForm fill:#1e3a8a,stroke:#60a5fa,stroke-width:2px,color:#ffffff
    style ShowWarning fill:#b45309,stroke:#fbbf24,stroke-width:2px,color:#ffffff
    style ShowLinkResult fill:#065f46,stroke:#34d399,stroke-width:2px,color:#ffffff
    style ShareAction fill:#1e3a8a,stroke:#60a5fa,stroke-width:2px,color:#ffffff
    style End fill:#0f172a,stroke:#38bdf8,stroke-width:2px,color:#ffffff
```

## 2. Rincian Langkah Alur Kerja (*Step-by-Step Flow*)

1. **Pemicu Pop-Up Privasi Berbagi:**
   Dari layar pratinjau dokumen **Paspor SLIKU (US-20)** atau daftar riwayat paspor, pengguna menekan tombol **"Bagikan"**. Sistem membuka *pop-up / bottom sheet* pengaturan ruang lingkup berbagi.
2. **Pemilihan Parameter Kendali Privasi:**
   Pengguna menentukan tiga parameter utama:
   * **Penerima (*Recipient*):** Kategori pihak penerima (misalnya `BANK_LENDER`, `SUPPLIER`, `PARTNER`) beserta label nama instansi (contoh: *"Bank BCA Digital / blu"*).
   * **Jenis Data (*Data Scope*):** Tingkat kedalaman data yang diizinkan (`SCORE_ONLY`, `SCORE_AND_FACTORS`, atau `FULL_REPORT`).
   * **Batas Waktu Akses (*Access Duration*):** Lama tautan aktif (`24_HOURS`, `7_DAYS`, atau `30_DAYS`).
3. **Penyimpanan Konfigurasi & Pembuatan Tautan Terenkripsi:**
   Saat pengguna menekan **"Simpan & Buat Tautan"**, *backend* menyimpan aturan izin tersebut pada tabel `passport_share_link`, menghitung waktu kedaluwarsa (`expires_at`), dan mengembalikan tautan unik (`share_url`) siap salin.
4. **Distribusi Tautan:**
   Pengguna dapat menyalin tautan tersebut ke *clipboard* atau langsung mengirimkannya melalui aplikasi pesan singkat kepada pihak penerima yang dituju.