# User Flow - US-07: Edit Detail Profil Usaha

Dokumen alur pengguna untuk proses pembaruan atau pengeditan data profil usaha. Diagram menggunakan sintaks Mermaid `flowchart TD`.

```mermaid
flowchart TD
    A([Mulai]) --> B[Buka Halaman Profil Usaha]
    B --> C[Klik Tombol 'Edit Profil']
    C --> D[Tampilkan Form dengan Data Lama yang Sudah Terisi]
    D --> E[Pengguna Mengubah Data Identitas / Mengunggah Ulang Dokumen]
    E --> F[Klik Tombol 'Simpan Perubahan']
    F --> G{Form Valid & Tidak Kosong?}
    G -- Tidak --> H[Tampilkan Error Validasi]
    H --> E
    G -- Ya --> I[Update Data di Database]
    I --> J[Tampilkan Notifikasi 'Pembaruan Berhasil']
    J --> K([Kembali ke Halaman Detail Profil])
```