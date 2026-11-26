# User Flow - US-09: Input Daily Closing

Dokumen alur pengguna untuk proses tutup buku harian (Daily Closing). Diagram menggunakan sintaks Mermaid `flowchart TD`.

```mermaid
flowchart TD
    A([Mulai]) --> B[Buka Menu Catat Harian / Daily Closing]
    B --> C[Input 4 Angka Utama: Kas Awal, Pemasukan, Pengeluaran, Kas Akhir Aktual]
    C --> D[Klik Tombol 'Simpan Rekap']
    D --> E{Apakah Inputan Valid & Hanya Angka?}
    E -- Tidak --> F[Tampilkan Error Validasi]
    F --> C
    E -- Ya --> G[Sistem Menghitung: Kas Awal + Pemasukan - Pengeluaran]
    G --> H{Sama dengan Kas Akhir Aktual?}
    H -- Ya --> I[Tampilkan Status: Balance / Sesuai]
    H -- Tidak --> J[Tampilkan Peringatan: Ada Selisih]
    J --> K[Opsi: Perbaiki Angka atau Tambah Catatan Selisih]
    K --> L[Konfirmasi Simpan]
    I --> M[Simpan Data ke Database]
    L --> M
    M --> N([Arahkan ke Dashboard / Riwayat])
```