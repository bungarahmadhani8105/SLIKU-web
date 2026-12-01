# User Flow US-27: Halaman Cara Kerja SLIKU (Alur / Journey)

## Diagram Alur (Mermaid)
```mermaid
flowchart TD
    A([Mulai: Pengguna di Aplikasi/Web SLIKU]) --> B[Klik menu/tautan 'Cara Kerja SLIKU']
    B --> C[Sistem memuat Halaman Cara Kerja SLIKU<br/>Judul + Pengantar + Langkah 1–7 + CTA]
    C --> D[Pengguna membaca dan menggulir<br/>tahapan Langkah 1 sampai Langkah 7]
    D --> E{Pengguna menekan tombol CTA<br/>'Mulai Sekarang'?}
    
    E -- Ya --> F{Apakah pengguna<br/>sudah login?}
    F -- Belum Login --> G([Diarahkan ke Halaman Daftar / Registrasi])
    F -- Sudah Login --> H([Diarahkan ke Beranda / Dashboard])
    
    E -- Tidak --> I{Ingin melihat halaman lain?}
    I -- Ya --> J([Klik menu navigasi lain:<br/>FAQ / Tentang Kami / Beranda])
    I -- Tidak --> K([Selesai: Pengguna menutup halaman])
```

## Alur Langkah demi Langkah
1. **Akses Halaman:** Pengguna menekan menu atau tautan **Cara Kerja SLIKU** dari *Navigation Bar*, *Footer*, atau bagian pengenalan di halaman utama.
2. **Tampilan Awal:** Sistem menampilkan halaman **Cara Kerja SLIKU** yang memuat judul, teks pengantar singkat, dan visualisasi 7 tahapan perjalanan pengguna.
3. **Eksplorasi Tahapan:** Pengguna menggulir halaman ke bawah untuk membaca alur penggunaan SLIKU dari Langkah 1 (*Daftar*) hingga Langkah 7 (*Bagikan dengan Izinmu*).
4. **Tindak Lanjut (CTA):**
   - **Klik "Mulai Sekarang" (Belum Login):** Pengguna diarahkan ke halaman Pendaftaran akun untuk memulai Langkah 1.
   - **Klik "Mulai Sekarang" (Sudah Login):** Pengguna langsung diarahkan ke Beranda/Dashboard untuk melanjutkan pencatatan usahanya.
   - **Navigasi Lain / Selesai:** Jika belum ingin mendaftar, pengguna dapat berpindah ke halaman informasi lain (seperti *FAQ* atau *Tentang Kami*) atau menutup halaman.