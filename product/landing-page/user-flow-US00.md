# User Flow - US-00: Landing Page

Dokumen user flow individual berdasarkan backlog Landing Page. Diagram menggunakan Mermaid `flowchart TD`.
- Oval: awal atau akhir proses.
- Persegi: langkah atau proses.
- Belah ketupat: keputusan atau validasi.

```mermaid
flowchart TD
    A([Mulai]) --> B[Buka link URL SLIKU]
    B --> C[Tampilkan layar Landing Page]
    C --> D[Tampilkan info: Gratis, Aman, Bukan Pinjaman]
    D --> E{Pengguna pilih aksi?}
    E -- Klik "Mulai Sekarang" --> F[Arahkan ke Halaman Register] --> G([Lanjut US-01])
    E -- Klik "Masuk" --> H[Arahkan ke Halaman Login] --> I([Lanjut US-02])
```

