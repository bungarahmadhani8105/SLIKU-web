# User Flow - NEW US-05A: Dashboard Home (Beranda Utama Aplikasi)

Dokumen alur pengguna untuk beranda utama SLIKU setelah login, menampilkan ringkasan saldo kas, utang berjalan, dan akses cepat ke menu **Catat Transaksi** serta fitur utama lainnya. Diagram di bawah ini menggunakan sintaks Mermaid `flowchart TD`.

```mermaid
flowchart TD
    A(["Mulai (Login US-02 Valid)"]) --> B["Tampilkan Dashboard Home (Sapaan, Saldo Kas, Utang Berjalan & Status Harian)"]
    B --> C{"Profil Usaha Sudah Lengkap?"}
    C -- "Tidak" --> D["Tampilkan Banner: Lengkapi Profil (US-05B)"]
    D --> E["Tampilkan Menu Utama & Quick Actions (Catat Transaksi, Profil, Riwayat, Scoring)"]
    C -- "Ya" --> E
    E --> F["Pengguna Menjalankan Aktivitas pada Modul Terpilih (US-05B / US-09 / US-11 / dll.)"]
    F --> G{"Tekan 'Simpan' / 'Kembali ke Beranda'?"}
    G -- "Belum (Tetap di Modul)" --> F
    G -- "Ya" --> H["Perbarui Data Ringkasan Kas & Utang, lalu Kembali ke Dashboard Home"]
    H --> I(["Selesai (Beranda Aktif)"])
```
