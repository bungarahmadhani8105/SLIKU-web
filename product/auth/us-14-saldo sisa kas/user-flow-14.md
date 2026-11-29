# User Flow & Arsitektur Navigasi: US-14 (Tampilan Saldo Sisa Kas di Beranda)

Dokumen ini memetakan alur kerja sistem dan interaksi pengguna (*User Flow*) pada fitur **US-14: Tampilan Saldo Sisa Kas (Beranda)** saat halaman utama dimuat maupun setelah proses *Daily Closing* selesai.

## 1. Diagram Alur Pengguna (Mermaid)

```mermaid
flowchart TD
    Start(["Mulai<br/>(Beranda US-05A Dibuka / Selesai US-11)"]) --> FetchBalance["Sistem Ambil Data Saldo Terkini & Status Closing<br/>dari Tabel Merchant & Daily Closing"]
    FetchBalance --> CheckToday{"Sudah Ada Daily Closing<br/>Berstatus CLOSED Hari Ini?"}

    CheckToday -->|Belum Ada| FallbackPrev["Ambil Saldo Akhir Terakhir Sebelumnya<br/>(atau Rp 0 jika Akun Baru)"]
    FallbackPrev --> BadgePending["Tampilkan Saldo + Label:<br/>'Belum Tutup Buku Hari Ini'"]

    CheckToday -->|Ya, Sudah Selesai| BadgeUpdated["Tampilkan Saldo Aktual Hari Ini +<br/>Stempel Waktu Update Terakhir"]

    BadgePending --> RenderCard["Render Kartu Saldo Sisa Kas<br/>di Halaman Beranda (Format Rupiah)"]
    BadgeUpdated --> RenderCard

    RenderCard --> UserInteract{"Aksi Pengguna pada<br/>Kartu Saldo Kas?"}

    UserInteract -->|Klik Ikon Mata / Sembunyikan| ToggleMask["Ubah Tampilan Nominal<br/>(Tampil / Masking Rp •••••••)"]
    ToggleMask --> RenderCard

    UserInteract -->|Klik Detail / Buku Kas| NavUS12["Arahkan ke Riwayat Transaksi<br/>(US-12: Buku Kas)"]
    UserInteract -->|Tidak Ada / Tetap di Beranda| End(["Selesai<br/>(Saldo Terpantau di Beranda)"])

    style Start fill:#0f172a,stroke:#38bdf8,stroke-width:2px,color:#ffffff
    style CheckToday fill:#1e3a8a,stroke:#60a5fa,stroke-width:2px,color:#ffffff
    style BadgePending fill:#b45309,stroke:#fbbf24,stroke-width:2px,color:#ffffff
    style BadgeUpdated fill:#065f46,stroke:#34d399,stroke-width:2px,color:#ffffff
    style UserInteract fill:#1e3a8a,stroke:#60a5fa,stroke-width:2px,color:#ffffff
    style End fill:#0f172a,stroke:#38bdf8,stroke-width:2px,color:#ffffff
```

## 2. Rincian Langkah Alur Kerja (*Step-by-Step Flow*)

1. **Pemicu Pemuatan Komponen Beranda:**
   Alur dimulai ketika pengguna membuka aplikasi setelah login (US-02) atau sesaat setelah sistem mengarahkan pengguna kembali ke beranda pasca-penguncian rekonsiliasi kas (US-11).
2. **Pengambilan & Validasi Status Tutup Buku Harian:**
   Sistem memeriksa catatan `daily_closing` pada tanggal berjalan (`CURRENT_DATE`):
   * Jika **sudah berstatus `CLOSED`**, sistem menampilkan angka `actual_closing_balance` hari ini dengan indikator hijau **"Tutup Buku Selesai"**.
   * Jika **belum ada tutup buku hari ini**, sistem menampilkan posisi saldo terakhir yang tercatat sebelumnya disertai indikator peringatan ringan agar pengguna tidak keliru mengira saldo tersebut sudah termasuk transaksi hari berjalan.
3. **Interaksi Privasi & Navigasi Cepat:**
   Pengguna dapat menekan tombol ikon mata untuk menyamarkan nominal saldo di layar ponsel, atau mengetuk kartu saldo tersebut untuk langsung menelusuri rincian histori kas pada **US-12 (Buku Kas)**.