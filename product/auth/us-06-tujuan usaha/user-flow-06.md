# User Flow - US-06: Tentukan Tujuan Penggunaan

Dokumen alur pengguna untuk proses pemilihan tujuan penggunaan aplikasi saat onboarding. Diagram menggunakan sintaks Mermaid `flowchart TD`.

```mermaid
flowchart TD
    A([Mulai]) --> B[Buka Halaman Tujuan Penggunaan]
    B --> C[Tampilkan Daftar Opsi Tujuan]
    C --> D[Pengguna Memilih Opsi Checkbox/Radio]
    D --> E[Klik Tombol 'Lanjut / Simpan']
    E --> F{Ada Opsi yang Dipilih?}
    F -- Tidak --> G[Tampilkan Error 'Pilih minimal satu tujuan']
    G --> C
    F -- Ya --> H[Simpan Preferensi ke Database]
    H --> I([Arahkan ke Halaman Dashboard])
```