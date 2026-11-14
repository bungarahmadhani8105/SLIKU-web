# User Flow - US-03: Lupa Password

Dokumen alur pengguna untuk proses pemulihan kata sandi. Diagram interaktif di bawah ini menggunakan sintaks Mermaid `flowchart TD`.

```mermaid
flowchart TD
    A([Mulai]) --> B[Buka Halaman Lupa Password]
    B --> C[Input Email atau Nomor HP]
    C --> D[Klik Tombol 'Kirim Instruksi']
    D --> E{Terdaftar di Database?}
    E -- Tidak --> F[Tampilkan Error 'Data tidak ditemukan']
    F --> C
    E -- Ya --> G[Kirim Link/OTP Reset ke Email/HP]
    G --> H[Tampilkan Notifikasi 'Instruksi Berhasil Dikirim']
    H --> I[Pengguna Buka Link / Input OTP]
    I --> J[Input Kata Sandi Baru]
    J --> K[Simpan Perubahan ke Database]
    K --> L([Arahkan kembali ke Halaman Login US-02])
```