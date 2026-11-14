# User Flow - US-04: Logout dari Aplikasi

Dokumen alur pengguna untuk proses keluar dari aplikasi. Diagram interaktif di bawah ini menggunakan sintaks Mermaid `flowchart TD`.

```mermaid
flowchart TD
    A([Mulai]) --> B[Buka Menu Profil / Pengaturan]
    B --> C[Klik Tombol 'Logout' atau 'Keluar']
    C --> D{Konfirmasi Logout?}
    D -- Batal --> E[Kembali ke Halaman Sebelumnya]
    D -- Ya --> F[Hapus Sesi / Token Akses Pengguna]
    F --> G[Arahkan ke Halaman Login US-02]
    G --> H([Selesai])
```