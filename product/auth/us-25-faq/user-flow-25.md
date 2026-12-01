# User Flow US-25: Halaman FAQ (Pertanyaan yang Sering Diajukan)

## Diagram Alur (Mermaid)
```mermaid
flowchart TD
    A([Mulai: Pengguna di Aplikasi/Web SLIKU]) --> B[Klik menu/tautan FAQ]
    B --> C[Sistem menampilkan Halaman FAQ<br/>Judul + Pengantar + 11 List Pertanyaan]
    C --> D[Pengguna memindai daftar pertanyaan]
    D --> E{Menemukan pertanyaan<br/>yang relevan?}
    
    E -- Ya --> F[Klik pertanyaan untuk membuka Accordion]
    F --> G[Sistem menampilkan detail jawaban]
    G --> H{Apakah jawaban memuat<br/>tautan halaman lain?}
    
    H -- Ya --> I{Pengguna klik<br/>tautan internal?}
    I -- Ya --> J([Diarahkan ke halaman terkait:<br/>Skor / Daily Closing / Consent Wallet / dll])
    I -- Tidak --> K{Jawaban sudah<br/>memuaskan?}
    
    H -- Tidak --> K
    K -- Ya --> L([Selesai: Pengguna kembali beraktivitas])
    K -- Tidak --> M[Pengguna scroll ke atas / bawah]
    
    E -- Tidak --> M
    M --> N[Klik tautan 'halaman Kontak' pada teks pengantar]
    N --> O([Diarahkan ke Halaman Kontak])
```

## Alur Langkah demi Langkah
1. **Akses Halaman:** Pengguna menekan menu/tautan **FAQ** (dari navigasi utama, *footer*, atau halaman Bantuan).
2. **Tampilan Awal:** Sistem memuat halaman **Pertanyaan yang Sering Diajukan** yang menampilkan teks pengantar dan 11 daftar pertanyaan dalam keadaan tertutup (*collapsed*).
3. **Interaksi Accordion:** Pengguna mengklik salah satu pertanyaan yang dicari, lalu sistem membuka bagian jawaban (*expanded*).
4. **Tindak Lanjut:**
   - **Klik Tautan Fitur:** Jika pengguna mengklik tautan halaman di dalam jawaban (misal: *Skor*, *Daily Closing*, *Consent Wallet*, *Lupa Kata Sandi*), sistem langsung mengarahkan ke halaman tersebut.
   - **Selesai:** Jika jawaban sudah cukup, pengguna keluar dari halaman FAQ.
   - **Hubungi Kontak:** Jika pertanyaan tidak ditemukan atau masih bingung, pengguna mengklik tautan **halaman Kontak** pada teks pengantar untuk diarahkan ke halaman Kontak.