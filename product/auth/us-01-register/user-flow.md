# User Flow - US-01: Registrasi Akun Baru

Dokumen alur pengguna untuk proses pendaftaran akun. Diagram interaktif di bawah ini menggunakan sintaks Mermaid `flowchart TD`.
- Oval: awal atau akhir proses.
- Persegi: langkah atau proses.
- Belah ketupat: keputusan atau validasi.

```mermaid
flowchart TD
    A([Mulai]) --> B[Buka Halaman Registrasi]
    B --> C[Isi Email/No. HP dan Password]
    C --> D{Format Valid?}
    D -- Tidak --> E[Tampilkan Error 'Format Salah']
    E --> C
    D -- Ya --> F[Kirim dan Minta Kode OTP]
    F --> G{OTP Valid?}
    G -- Tidak --> H[Tampilkan Error 'OTP Salah']
    H --> F
    G -- Ya --> I[Akun Dibuat - Simpan ke Database]
    I --> J([Arahkan ke Halaman Login US-02])
```