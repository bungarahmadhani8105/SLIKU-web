# User Flow - US-04: Logout dari Aplikasi

Dokumen alur pengguna untuk proses keluar dari aplikasi langsung melalui navigasi Sidebar Dashboard (`US-05A`). Diagram interaktif di bawah ini menggunakan sintaks Mermaid `flowchart TD`.

```mermaid
flowchart TD
    A([Mulai - Pengguna di Dashboard US-05A]) --> B[Klik Tombol 'Keluar' di Bagian Bawah Sidebar]
    B --> C[Muncul Modal Konfirmasi 'Keluar dari SLIKU?']
    C --> D{Konfirmasi Logout?}
    D -- Batal --> E[Tutup Modal & Tetap di Halaman Dashboard US-05A]
    D -- Ya, Logout --> F[Hapus Sesi / Token Akses Pengguna]
    F --> G[Arahkan ke Halaman Login US-02]
    G --> H([Selesai])
```