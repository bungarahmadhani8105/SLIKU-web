# User Flow - US-05: Input Identitas & Legalitas Usaha

Dokumen alur pengguna untuk proses pengisian data identitas dan legalitas usaha. Diagram menggunakan sintaks Mermaid `flowchart TD`.

```mermaid
flowchart TD
    A([Mulai]) --> B[Buka Halaman Profil Usaha]
    B --> C[Input Nama, Alamat, dan Nomor Induk Berusaha / NIB]
    C --> D[Unggah File Dokumen Legalitas]
    D --> E[Klik Tombol 'Simpan']
    E --> F{Form & File Valid?}
    F -- Tidak --> G[Tampilkan Error Validasi]
    G --> C
    F -- Ya --> H[Unggah File ke Storage & Simpan Data ke Database]
    H --> I[Tampilkan Pesan Sukses]
    I --> J([Arahkan ke Dashboard])
```