# User Flow US-28: Halaman Kebijakan Privasi

## Diagram Alur (Mermaid)
```mermaid
flowchart TD
    A([Mulai: Pengguna di Aplikasi/Web SLIKU]) --> B[Klik tautan 'Kebijakan Privasi'<br/>dari Footer / Halaman Daftar / FAQ / Pengaturan]
    B --> C[Sistem menampilkan Halaman Kebijakan Privasi<br/>Tanggal Pembaruan + Poin 1 sampai 9]
    C --> D[Pengguna membaca dan menggulir<br/>isi kebijakan dari atas ke bawah]
    D --> E{Apakah pengguna melakukan<br/>interaksi lanjutan?}
    
    E -- Klik 'Consent Wallet' --> F{Apakah pengguna<br/>sudah login?}
    F -- Sudah Login --> G([Diarahkan ke Halaman Consent Wallet])
    F -- Belum Login --> H([Diarahkan ke Halaman Masuk / Login])
    
    E -- Klik Email Kontak --> I([Membuka aplikasi email ke sliku@gmail.com])
    
    E -- Tidak / Selesai Baca --> J([Kembali ke halaman sebelumnya<br/>atau lanjut proses Daftar])
```

## Alur Langkah demi Langkah
1. **Titik Masuk (Entry Point):** Pengguna menekan tautan **Kebijakan Privasi** yang tersedia di *Footer* website, formulir pendaftaran akun (*Sign Up*), halaman FAQ, atau menu Pengaturan Akun.
2. **Tampilan Dokumen:** Sistem memuat halaman **Kebijakan Privasi** yang menampilkan informasi tanggal terakhir diperbarui (*30 November 2026*) diikuti dengan 9 bagian ketentuan privasi yang tertata rapi.
3. **Eksplorasi Konten:** Pengguna menggulir halaman ke bawah untuk membaca setiap poin ketentuan pengelolaan dan keamanan data.
4. **Tindak Lanjut (Opsional):**
   - **Akses Consent Wallet:** Jika pengguna menekan rujukan fitur **Consent Wallet** pada poin ke-4, sistem akan mengarahkan pengguna ke halaman pengelolaan izin (atau meminta login terlebih dahulu jika belum masuk).
   - **Hubungi Tim via Email:** Jika pengguna mengklik alamat email **sliku@gmail.com** pada poin ke-9, perangkat akan membuka aplikasi pengiriman email secara otomatis.
   - **Selesai:** Pengguna menutup halaman atau kembali ke halaman pendaftaran untuk menyetujui kebijakan dan melanjutkan pembuatan akun.