# User Flow & Arsitektur Navigasi: US-22 (Setujui Izin Berbagi Data / Consent)

Dokumen ini memetakan alur kerja sistem (*Explicit Consent Gate & Legal Audit Logging*) dan interaksi pengguna (*User Flow*) pada fitur **US-22: Setujui Izin Berbagi Data (Consent)** sebelum Paspor SLIKU diterbitkan (**US-20**) atau dibagikan (**US-21 / US-23**).

## 1. Diagram Alur Pengguna (Mermaid)

```mermaid
flowchart TD
    Start(["Mulai<br/>(Inisiasi Buat Paspor US-20 / Konfigurasi Berbagi US-21)"]) --> ShowConsent["Sistem Tampilkan Form Konfirmasi Consent<br/>(Teks Pernyataan Privasi & Checkbox Kosong)"]
    ShowConsent --> CheckState{"Apakah Kotak Persetujuan<br/>Sudah Dicentang Pengguna?"}

    CheckState -->|Tidak (Unchecked)| KeepDisabled["Tombol 'Buat Paspor / Bagikan'<br/>Tetap Non-Aktif (Disabled)"]
    KeepDisabled --> WaitTick["Pengguna Membaca Pernyataan Privasi<br/>& Mengetuk Kotak Persetujuan"]
    WaitTick --> CheckState

    CheckState -->|Ya (Checked)| EnableButton["Sistem Aktifkan Tombol<br/>'Setujui & Lanjutkan' (Enabled)"]
    EnableButton --> ClickSubmit["Pengguna Menekan Tombol<br/>'Setujui & Lanjutkan'"]

    ClickSubmit --> SaveAuditLog["Backend Validasi & Simpan Log Audit Consent<br/>(User ID, Versi Kebijakan, Timestamp, Metadata)"]
    SaveAuditLog --> CheckSave{"Penyimpanan Log Consent<br/>Berhasil?"}

    CheckSave -->|Gagal / Error Jaringan| ShowError["Tampilkan Pesan Gagal Memproses Persetujuan<br/>& Tombol 'Coba Lagi'"]
    ShowError --> ClickSubmit

    CheckSave -->|Berhasil| ProceedAction["Lanjutkan Proses Generate Paspor (US-20)<br/>atau Aktifkan Tautan Berbagi (US-21/US-23)"]
    ProceedAction --> End(["Selesai<br/>(Persetujuan Sah Tercatat & Proses Berlanjut)"])

    style Start fill:#0f172a,stroke:#38bdf8,stroke-width:2px,color:#ffffff
    style ShowConsent fill:#1e3a8a,stroke:#60a5fa,stroke-width:2px,color:#ffffff
    style CheckState fill:#1e3a8a,stroke:#60a5fa,stroke-width:2px,color:#ffffff
    style KeepDisabled fill:#b45309,stroke:#fbbf24,stroke-width:2px,color:#ffffff
    style EnableButton fill:#065f46,stroke:#34d399,stroke-width:2px,color:#ffffff
    style CheckSave fill:#1e3a8a,stroke:#60a5fa,stroke-width:2px,color:#ffffff
    style ShowError fill:#991b1b,stroke:#f87171,stroke-width:2px,color:#ffffff
    style ProceedAction fill:#065f46,stroke:#34d399,stroke-width:2px,color:#ffffff
    style End fill:#0f172a,stroke:#38bdf8,stroke-width:2px,color:#ffffff
```

## 2. Rincian Langkah Alur Kerja (*Step-by-Step Flow*)

1. **Pemunculan Formulir Konfirmasi Consent:**
   Sebelum sistem mengeksekusi pembentukan dokumen PDF Paspor SLIKU (**US-20**) atau mengaktifkan tautan berbagi (**US-21**), sistem menampilkan layar/modal konfirmasi persetujuan (*consent*) dengan kotak centang yang secara bawaan berada dalam kondisi **tidak tercentang (`unchecked`)**.
2. **Penguncian Tombol Aksi Utama (Acceptance Criteria 1):**
   Selama kotak persetujuan belum dicentang oleh pengguna, tombol aksi utama (**"Buat Paspor"** / **"Bagikan"**) dikunci dalam keadaan non-aktif (`disabled`) sehingga sistem mencegah pemrosesan data tanpa izin eksplisit.
3. **Pemberian Persetujuan Eksplisit:**
   Setelah pengguna membaca ringkasan ketentuan perlindungan data dan mengetuk kotak centang hingga terisi (`checked`), tombol aksi utama langsung berubah menjadi aktif (`enabled`).
4. **Pencatatan Jejak Audit Hukum (*Legal Audit Trail*):**
   Ketika pengguna menekan tombol konfirmasi, *backend* menyimpan bukti persetujuan ke tabel `data_sharing_consent_log` terlebih dahulu sebelum melanjutkan pembuatan Paspor SLIKU atau tautan berbagi.