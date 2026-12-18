# User Flow - NEW US-11: Simpan & Konfirmasi Rekonsiliasi Kas (Daily Closing Otomatis)

Dokumen alur pengguna untuk merekap transaksi harian berdasarkan kelompok akun dan mengunci buku kas harian (*Daily Closing*). Diagram di bawah ini menggunakan sintaks Mermaid `flowchart TD`.

```mermaid
flowchart TD
    A(["Mulai"]) --> B["Buka Halaman / Tab Tutup Buku Harian"]
    B --> C["Sistem Agregasi Transaksi Hari Ini (US-09 / US-10)"]
    C --> D{"Ada Transaksi Tercatat Hari Ini?"}
    D -- "Tidak" --> E["Tampilkan Info Belum Ada Transaksi & Tombol ke Catat Transaksi"]
    E --> K(["Selesai"])
    D -- "Ya" --> F["Tampilkan Rekap per Kelompok Akun (Penjualan, Stok, Beban, Utang, Modal/Prive) & Perkiraan Kas Akhir"]
    F --> G["Pengguna Input Nominal Kas Akhir Aktual"]
    G --> H{"Kas Aktual = Perkiraan Kas?"}
    H -- "Selisih" --> I["Tampilkan Status Selisih & Kolom Catatan"]
    H -- "Match / Sesuai" --> J["Tampilkan Status Saldo Sesuai"]
    I --> L["Klik 'Tutup Buku & Kunci Hari Ini'"]
    J --> L
    L --> M["Update Status Daily Closing = CLOSED & Kunci Transaksi Hari Ini"]
    M --> N["Perbarui Data Credit Scoring & Arahkan ke Beranda"]
    N --> K
```
