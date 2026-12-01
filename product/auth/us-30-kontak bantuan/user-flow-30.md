# User Flow US-30: Halaman Kontak / Bantuan

## Diagram Alur (Mermaid)
```mermaid
flowchart TD
    A([Mulai: Pengguna di Aplikasi/Web SLIKU]) --> B[Klik menu/tautan 'Kontak' atau 'Bantuan']
    B --> C[Sistem menampilkan Halaman Kontak<br/>Judul + Pengantar + Info Email & SLA + Form]
    C --> D{Pengguna klik tautan<br/>'Pertanyaan yang Sering Diajukan'?}
    
    D -- Ya --> E([Diarahkan ke Halaman FAQ / US-25])
    
    D -- Tidak --> F{Pilih cara menghubungi tim}
    F -- Klik Email Langsung --> G([Membuka aplikasi email ke sliku@gmail.com])
    
    F -- Isi Formulir Kontak --> H[Pengguna mengisi Nama, Email, dan Pesan]
    H --> I[Klik tombol 'Kirim Pesan']
    I --> J{Validasi input<br/>lengkap & valid?}
    
    J -- Tidak --> K[Sistem menampilkan pesan error validasi]
    K --> H
    
    J -- Ya --> L[Sistem mengirim pesan ke tim SLIKU]
    L --> M[Sistem menampilkan pesan konfirmasi:<br/>'Terima kasih! Pesanmu sudah kami terima...']
    M --> N([Selesai: Pengguna kembali beraktivitas])
```

## Alur Langkah demi Langkah
1. **Titik Masuk (Entry Point):** Pengguna menekan menu atau tautan **Kontak / Bantuan** dari *Navigation Bar*, *Footer*, atau tautan rujukan di halaman FAQ.
2. **Tampilan Halaman:** Sistem menampilkan halaman **Butuh Bantuan?** yang berisi teks pengantar, informasi email dukungan (`sliku@gmail.com`), perkiraan waktu balasan (`1 x 24 jam kerja`), dan formulir pesan.
3. **Pilihan Interaksi:**
   - **Cek FAQ Terlebih Dahulu:** Pengguna dapat mengklik tautan **Pertanyaan yang Sering Diajukan** pada teks pengantar untuk mencari jawaban mandiri di halaman FAQ (US-25).
   - **Kirim Email Langsung:** Pengguna mengklik alamat `sliku@gmail.com` untuk langsung mengirim pesan lewat aplikasi email pribadi.
   - **Mengisi Formulir Kontak:** Pengguna melengkapi kolom *Nama*, *Email*, dan *Pesan*, lalu menekan tombol kirim.
4. **Validasi & Konfirmasi:**
   - Jika ada kolom yang kosong atau format email keliru, sistem menampilkan peringatan untuk diperbaiki.
   - Jika semua data valid, pesan terkirim dan sistem menampilkan notifikasi: *"Terima kasih! Pesanmu sudah kami terima dan akan segera kami balas."*