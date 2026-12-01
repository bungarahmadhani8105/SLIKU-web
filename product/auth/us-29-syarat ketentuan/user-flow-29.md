# User Flow US-29: Halaman Syarat dan Ketentuan

## Diagram Alur (Mermaid)
```mermaid
flowchart TD
    A([Mulai: Pengguna di Aplikasi/Web SLIKU]) --> B[Klik tautan 'Syarat dan Ketentuan'<br/>dari Halaman Daftar / Footer / Pengaturan]
    B --> C[Sistem menampilkan Halaman Syarat dan Ketentuan<br/>Tanggal Pembaruan + Poin 1 sampai 10]
    C --> D[Pengguna membaca dan menggulir<br/>seluruh poin ketentuan dari atas ke bawah]
    D --> E{Apakah pengguna melakukan<br/>interaksi lanjutan?}
    
    E -- Klik Email Kontak --> F([Membuka aplikasi email ke sliku@gmail.com])
    
    E -- Kembali ke Halaman Daftar --> G[Pengguna mencentang persetujuan<br/>Syarat & Ketentuan]
    G --> H([Melanjutkan proses pendaftaran akun])
    
    E -- Selesai Membaca --> I([Kembali ke halaman sebelumnya / menutup halaman])
```

## Alur Langkah demi Langkah
1. **Titik Masuk (Entry Point):** Pengguna menekan tautan **Syarat dan Ketentuan** yang tersedia pada halaman pendaftaran akun (*Sign Up*), bagian *Footer* situs, atau menu Pengaturan Akun.
2. **Tampilan Dokumen:** Sistem memuat halaman **Syarat dan Ketentuan** yang menampilkan tanggal pembaruan terakhir (*30 November 2026*) diikuti dengan 10 pasal/poin aturan penggunaan layanan SLIKU.
3. **Eksplorasi Konten:** Pengguna menggulir layar ke bawah untuk membaca seluruh poin ketentuan, mulai dari penerimaan ketentuan, batasan layanan, hingga aturan penghentian akun.
4. **Tindak Lanjut:**
   - **Hubungi Tim via Email:** Jika pengguna mengklik tautan **sliku@gmail.com** pada poin ke-10, perangkat akan langsung membuka aplikasi pengiriman email.
   - **Persetujuan saat Daftar:** Jika diakses dari alur pendaftaran, pengguna kembali ke formulir registrasi untuk menyetujui ketentuan dan melanjutkan pembuatan akun.
   - **Selesai:** Pengguna menutup halaman atau kembali ke navigasi sebelumnya.