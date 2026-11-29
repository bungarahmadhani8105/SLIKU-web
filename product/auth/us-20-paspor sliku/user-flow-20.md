# User Flow & Arsitektur Navigasi: US-20 (Generate Paspor SLIKU)

Dokumen ini memetakan alur kerja sistem (*PDF Generation & Eligibility Check*) dan interaksi pengguna (*User Flow*) pada fitur **US-20: Generate Paspor SLIKU**.

## 1. Diagram Alur Pengguna (Mermaid)

```mermaid
flowchart TD
    Start(["Mulai<br/>(Dari Menu Utama / Beranda US-05A)"]) --> OpenPassport["Pengguna Membuka Halaman<br/>'Paspor SLIKU'"]
    OpenPassport --> CheckEligibility{"Syarat Minimal Hari<br/>Daily Closing Terpenuhi?"}

    CheckEligibility -->|Tidak (< Syarat Hari)| ShowLocked["Tampilkan Status Terkunci & Sisa Hari<br/>(Misal: 'Butuh 3 Hari Closing Lagi')"]
    ShowLocked --> BtnClosing["Tombol Pintasan: Input Daily Closing (US-09)"]
    BtnClosing --> EndLocked(["Selesai<br/>(Kembali Mencatat Harian)"])

    CheckEligibility -->|Ya (>= Syarat Hari)| EnableGenerate["Aktifkan Tombol 'Buat Paspor'"]
    EnableGenerate --> ClickGenerate["Pengguna Menekan Tombol<br/>'Buat Paspor'"]
    ClickGenerate --> AggregateData["Sistem Kumpulkan Snapshot Skor (US-15),<br/>5 Faktor (US-18), & Tren 30 Hari (US-16)"]
    AggregateData --> RenderPDF["Generate File PDF Paspor SLIKU<br/>+ Nomor Seri & QR Verifikasi"]

    RenderPDF --> CheckRender{"Proses Generate PDF<br/>Berhasil?"}

    CheckRender -->|Gagal / Timeout| ShowError["Tampilkan Pesan Gagal Memuat PDF<br/>& Tombol 'Coba Lagi'"]
    ShowError --> ClickGenerate

    CheckRender -->|Berhasil| LoadPreview["Muat & Tampilkan Preview Dokumen PDF<br/>Paspor SLIKU di Layar"]
    LoadPreview --> NextAction{"Aksi Pengguna pada<br/>Halaman Preview PDF?"}

    NextAction -->|Unduh PDF| DownloadFile["Simpan File PDF ke Penyimpanan Perangkat"]
    DownloadFile --> EndSuccess

    NextAction -->|Bagikan Paspor| ShareUS21["Lanjut ke Fitur Bagikan Paspor<br/>(US-21: Share Link / QR)"]
    ShareUS21 --> EndSuccess(["Selesai<br/>(Dokumen Resume Finansial Siap)"])

    style Start fill:#0f172a,stroke:#38bdf8,stroke-width:2px,color:#ffffff
    style CheckEligibility fill:#1e3a8a,stroke:#60a5fa,stroke-width:2px,color:#ffffff
    style ShowLocked fill:#b45309,stroke:#fbbf24,stroke-width:2px,color:#ffffff
    style CheckRender fill:#1e3a8a,stroke:#60a5fa,stroke-width:2px,color:#ffffff
    style ShowError fill:#991b1b,stroke:#f87171,stroke-width:2px,color:#ffffff
    style LoadPreview fill:#065f46,stroke:#34d399,stroke-width:2px,color:#ffffff
    style NextAction fill:#1e3a8a,stroke:#60a5fa,stroke-width:2px,color:#ffffff
    style EndLocked fill:#0f172a,stroke:#38bdf8,stroke-width:2px,color:#ffffff
    style EndSuccess fill:#0f172a,stroke:#38bdf8,stroke-width:2px,color:#ffffff
```

## 2. Rincian Langkah Alur Kerja (*Step-by-Step Flow*)

1. **Pengecekan Syarat Kelayakan (*Eligibility Gate*):**
   Saat pengguna masuk ke menu **Paspor SLIKU**, sistem menghitung jumlah catatan `daily_closing` berstatus `'CLOSED'` yang dimiliki pengguna:
   * Jika **jumlah hari tercatat belum memenuhi syarat minimum** (misalnya $< 7$ hari), tombol **"Buat Paspor"** dinonaktifkan dan sistem menampilkan bilah progres syarat hari agar pengguna melengkapi catatan terlebih dahulu (**US-09**).
   * Jika **syarat hari terpenuhi**, tombol **"Buat Paspor"** aktif dan siap ditekan.
2. **Agregasi Data & Pembentukan PDF (*PDF Generation*):**
   Ketika pengguna menekan **"Buat Paspor"**, *backend* membekukan (*snapshot*) data terbaru dari profil usaha (**US-05A/US-05B**), *Health Score & Confidence* (**US-15**), rincian 5 faktor (**US-18**), dan ringkasan tren 30 hari (**US-16**), lalu merendernya menjadi berkas PDF terstandar lengkap dengan kode QR unik.
3. **Pemuatan Pratinjau (*PDF Preview*):**
   Antarmuka langsung membuka *PDF Viewer* bawaan untuk menampilkan hasil dokumen **Paspor SLIKU** secara utuh di layar. Pengguna dapat mengunduh berkas PDF tersebut atau langsung membagikannya melalui **US-21**.