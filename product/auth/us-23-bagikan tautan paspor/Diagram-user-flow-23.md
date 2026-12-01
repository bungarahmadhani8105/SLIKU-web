# Diagram Alur Pengguna (Mermaid): US-23 (Bagikan Tautan Paspor)

```mermaid
flowchart TD
    Start(["Mulai<br/>(Paspor SLIKU Ter-generate US-20 / Modal US-21)"]) --> CheckLink{"Apakah Tautan Berbagi Aktif<br/>Sudah Tersedia?"}

    CheckLink -->|Belum Ada| CreateDefaultLink["Sistem Generate Tautan Unik Default<br/>(Masa Berlaku 7 Hari)"]
    CreateDefaultLink --> DisplayAction

    CheckLink -->|Ya, Sudah Ada| DisplayAction["Tampilkan Kolom Tautan Unik,<br/>Tombol 'Copy Link' & 'Bagikan Lainnya'"]
    DisplayAction --> ChooseMethod{"Metode Distribusi Pilihan<br/>Pemilik Data?"}

    ChooseMethod -->|Tekan 'Copy Link'| WriteClipboard["Sistem Menulis URL Unik ke Clipboard Perangkat"]
    WriteClipboard --> CheckClipboard{"Penyalinan ke Clipboard<br/>Berhasil?"}

    CheckClipboard -->|Gagal / Izin Ditolak| FallbackSelect["Sorot Teks URL Otomatis<br/>& Tampilkan Instruksi Salin Manual"]
    FallbackSelect --> End

    CheckClipboard -->|Berhasil| LogCopy["Catat Aktivitas 'COPY_LINK' di Database<br/>& Ubah Label Tombol Menjadi 'Tersalin ✓'"]
    LogCopy --> ShowToast["Tampilkan Toast Notifikasi:<br/>'Tautan Paspor Berhasil Disalin'"]
    ShowToast --> UserDistribute["Pemilik Data Bebas Menempelkan Tautan<br/>ke Platform Pilihan (WhatsApp, Email, Telegram, dll.)"]
    UserDistribute --> End(["Selesai<br/>(Tautan Siap Didistribusikan)"])

    ChooseMethod -->|Tekan 'Bagikan Lainnya'| OpenShareSheet["Buka Native OS Share Sheet<br/>(Email, WhatsApp, Telegram, Pesan, dll.)"]
    OpenShareSheet --> LogNative["Catat Aktivitas 'NATIVE_SHARE' di Database"]
    LogNative --> End

    style Start fill:#0f172a,stroke:#38bdf8,stroke-width:2px,color:#ffffff
    style CheckLink fill:#1e3a8a,stroke:#60a5fa,stroke-width:2px,color:#ffffff
    style ChooseMethod fill:#1e3a8a,stroke:#60a5fa,stroke-width:2px,color:#ffffff
    style CheckClipboard fill:#1e3a8a,stroke:#60a5fa,stroke-width:2px,color:#ffffff
    style FallbackSelect fill:#b45309,stroke:#fbbf24,stroke-width:2px,color:#ffffff
    style ShowToast fill:#065f46,stroke:#34d399,stroke-width:2px,color:#ffffff
    style OpenShareSheet fill:#065f46,stroke:#34d399,stroke-width:2px,color:#ffffff
    style End fill:#0f172a,stroke:#38bdf8,stroke-width:2px,color:#ffffff
```