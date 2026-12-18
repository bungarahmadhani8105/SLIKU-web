# User Flow - NEW US-18: Lihat Detail 5 Faktor Skor (Berbasis Akuntansi UMKM)

Dokumen alur pengguna untuk menampilkan rincian 5 faktor pembentuk *Credit Scoring* yang sudah memisahkan akun persediaan/stok, beban operasional, utang usaha, dan prive. Diagram di bawah ini menggunakan sintaks Mermaid `flowchart TD`.

```mermaid
flowchart TD
    A(["Mulai"]) --> B["Buka Halaman Credit Scoring (US-15)"]
    B --> C["Klik 'Lihat Detail Skor'"]
    C --> D["Sistem Query Data Daily Closing CLOSED (30 Hari) & Saldo Utang"]
    D --> E{"Ada Data CLOSED yang Cukup?"}
    E -- "Tidak" --> F["Tampilkan Status Belum Dinilai & Ajakan Catat Transaksi / Tutup Buku"]
    F --> J(["Selesai"])
    E -- "Ya" --> G["Hitung 5 Faktor Berbasis Akuntansi (Profitabilitas Murni & Arus Kas vs Utang)"]
    G --> H["Tampilkan Progress Bar & Skor 5 Faktor"]
    H --> I["Soroti Faktor Terlemah & Tautkan ke Rencana Perbaikan 30 Hari (US-19)"]
    I --> J
```
