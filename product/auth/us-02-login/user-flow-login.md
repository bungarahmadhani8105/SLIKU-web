# User Flow - US-02: Login ke Aplikasi

Dokumen alur pengguna untuk proses masuk (login) ke dalam aplikasi. Diagram interaktif di bawah ini menggunakan sintaks Mermaid `flowchart TD`.
- Oval: awal atau akhir proses.
- Persegi: langkah atau proses.
- Belah ketupat: keputusan atau validasi.

```mermaid
flowchart TD
    A([Mulai]) --> B[Buka Halaman Login]
    B --> C{Pilih Aksi?}
    C -- Klik "Lupa Password" --> D[Arahkan ke Halaman Lupa Password] --> E([Lanjut US-03])
    C -- Isi Form --> F[Masukkan Email/No. HP dan Password]
    F --> G[Klik Tombol 'Masuk']
    G --> H{Kredensial Valid & Cocok?}
    H -- Tidak --> I[Tampilkan Error 'Kredensial tidak cocok']
    I --> F
    H -- Ya --> J{Status Akun Aktif?}
    J -- Tidak --> K[Tampilkan Error 'Akun Dinonaktifkan']
    J -- Ya --> L[Buat Sesi / Token Akses]
    L --> M([Arahkan ke Halaman Beranda / Home])
```