# User Flow US-31: Footer dan Navigasi

## Diagram Alur (Mermaid)
```mermaid
flowchart TD
    A([Mulai: Pengguna berada di halaman mana pun di SLIKU]) --> B{Pilih area navigasi}
    
    B -- Navigasi Atas / Header --> C[Klik menu pada Navbar / Drawer Mobile]
    B -- Footer Bawah Halaman --> D[Scroll ke bawah dan lihat Footer<br/>Tagline + 7 Tautan + Hak Cipta]
    
    C --> E{Pilih tautan tujuan}
    D --> E
    
    E -- Beranda --> F([Halaman Beranda / Dashboard])
    E -- Cara Kerja --> G([Halaman Cara Kerja SLIKU / US-27])
    E -- FAQ --> H([Halaman FAQ / US-25])
    E -- Tentang Kami --> I([Halaman Tentang Kami / US-26])
    E -- Kebijakan Privasi --> J([Halaman Kebijakan Privasi / US-28])
    E -- Syarat & Ketentuan --> K([Halaman Syarat dan Ketentuan / US-29])
    E -- Kontak --> L([Halaman Kontak & Bantuan / US-30])
```

## Alur Langkah demi Langkah
1. **Titik Masuk (Entry Point):** Pengguna berada di halaman mana pun di dalam web/aplikasi SLIKU dan ingin berpindah ke halaman informasi, legal, atau halaman utama.
2. **Akses Komponen:**
   - **Melalui Navigasi Atas (Navbar):** Pengguna melihat menu navigasi di bagian atas layar (atau membuka ikon menu pada tampilan mobile).
   - **Melalui Footer:** Pengguna menggulir layar ke bagian paling bawah halaman untuk melihat informasi tagline, daftar 7 tautan lengkap, dan keterangan hak cipta.
3. **Pemilihan Tautan:** Pengguna menekan salah satu dari 7 tautan yang tersedia (*Beranda*, *Cara Kerja*, *FAQ*, *Tentang Kami*, *Kebijakan Privasi*, *Syarat dan Ketentuan*, atau *Kontak*).
4. **Pengalihan Halaman:** Sistem memuat dan menampilkan halaman tujuan yang dipilih pengguna secara langsung.