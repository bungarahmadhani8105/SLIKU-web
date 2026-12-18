# User Flow - NEW US-12: Lihat Riwayat Transaksi, Buku Kas & Jurnal Harian

Dokumen alur pengguna untuk memantau riwayat transaksi per item, menyaring status pembayaran (Tunai/Utang), dan melihat Jurnal Harian (Debit/Kredit) otomatis. Diagram di bawah ini menggunakan sintaks Mermaid `flowchart TD`.

```mermaid
flowchart TD
    A(["Mulai"]) --> B["Buka Menu 'Riwayat' / 'Buku Kas'"]
    B --> C["Sistem Query Transaksi, Jurnal Harian, & Status Closing"]
    C --> D{"Ada Data Tersimpan?"}
    D -- "Tidak" --> E["Tampilkan Empty State & Ajakan ke Catat Transaksi"]
    E --> M(["Selesai"])
    D -- "Ya" --> F["Tampilkan Daftar Transaksi Satuan (Item, Tag 6 CoA, Tunai/Utang)"]
    F --> G{"Aksi Pengguna?"}
    G -- "Filter / Cari" --> H["Saring Berdasarkan Tanggal, Kategori Akun, atau Status Utang"]
    H --> F
    G -- "Buka Tab Jurnal Harian" --> I["Tampilkan Pasangan Akun Debit/Kredit & Status CLOSED"]
    I --> M
    G -- "Pilih Satu Transaksi" --> J["Tampilkan Detail Transaksi, Jurnal, & Bukti Nota OCR (US-10)"]
    J --> M
    G -- "Keluar / Kembali" --> M
```
