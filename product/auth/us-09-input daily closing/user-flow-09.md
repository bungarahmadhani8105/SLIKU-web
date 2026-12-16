# User Flow - NEW US-09: Catat Transaksi Harian (Berbasis Kategori Akun UMKM)

Dokumen alur pengguna untuk pencatatan keuangan per transaksi berbasis 6 akun dasar UMKM. Diagram di bawah ini menggunakan sintaks Mermaid `flowchart TD`.

```mermaid
flowchart TD
    A(["Mulai"]) --> B["Buka Halaman Catat Transaksi"]
    B --> C{"Pilih Metode Input"}
    C -- "Unggah Foto Nota (US-10)" --> D["Ekstrak Item via OCR"]
    D --> E["Konfirmasi & Lengkapi Field Transaksi"]
    C -- "Input Manual Cepat" --> E
    E["Isi Kategori Akun (6 CoA), Metode Bayar, Nama Item, & Nominal"] --> F["Klik Tombol 'Simpan Transaksi'"]
    F --> G{"Validasi Field Wajib?"}
    G -- "Kosong / Nominal <= 0" --> H["Tampilkan Pesan Error Validasi"]
    H --> E
    G -- "Valid" --> I{"Metode Pembayaran = Tempo/Utang?"}
    I -- "Ya" --> J["Catat Kewajiban ke Akun Utang Usaha (Saldo Kas Tetap)"]
    I -- "Tidak (Tunai / Bank / E-Wallet)" --> K["Update Saldo Kas & Setara Kas Secara Real-Time"]
    J --> L["Auto-Generate Jurnal Harian (Debit / Kredit)"]
    K --> L
    L --> M["Akumulasikan ke Rekap Harian (Pra-Closing US-11)"]
    M --> N["Tampilkan Notifikasi Sukses & Perbarui Ringkasan Beranda"]
    N --> O(["Selesai"])
```
