# User Flow - US-08: Update Foto Profil / Logo Usaha

Dokumen alur pengguna untuk proses unggah, ubah, atau hapus foto profil/logo usaha. Diagram menggunakan sintaks Mermaid `flowchart TD`.

```mermaid
flowchart TD
    A([Mulai]) --> B[Buka Halaman Profil]
    B --> C[Klik Ikon Kamera / Foto Profil]
    C --> D{Pilih Aksi}
    D -- Hapus Foto --> E[Hapus File di Storage & Null-kan di Database] --> F[Tampilkan Avatar Default] --> M([Selesai])
    D -- Unggah Foto Baru --> G[Pilih File Gambar dari Perangkat]
    G --> H{Format & Ukuran Valid?}
    H -- Tidak --> I[Tampilkan Error 'Format/Ukuran Tidak Sesuai']
    I --> G
    H -- Ya --> J[Unggah File ke Storage Cloud/Server]
    J --> K[Update URL Foto di Database]
    K --> L[Refresh UI Tampilkan Foto Baru]
    L --> M
```