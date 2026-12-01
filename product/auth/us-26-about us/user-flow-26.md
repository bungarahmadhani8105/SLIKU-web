# User Flow US-26: Halaman About Us (Tentang Kami)

## Diagram Alur (Mermaid)
```mermaid
flowchart TD
    A([Mulai: Pengguna di Aplikasi/Web SLIKU]) --> B[Klik menu/tautan 'Tentang Kami']
    B --> C[Sistem memuat Halaman Tentang Kami]
    C --> D[Pengguna membaca bagian 'Cerita']
    D --> E[Pengguna menggulir halaman ke bawah]
    E --> F[Pengguna membaca bagian 'Visi & Misi']
    F --> G[Pengguna menggulir ke bagian 'Tim Kami']
    G --> H[Sistem menampilkan foto, nama, dan peran 5 anggota tim]
    H --> I{Pengguna ingin melanjutkan<br/>aktivitas di SLIKU?}
    I -- Ya --> J([Klik menu navigasi lain / Beranda / Daftar])
    I -- Tidak --> K([Selesai: Pengguna menutup halaman])
```

## Alur Langkah demi Langkah
1. **Akses Halaman:** Pengguna menekan tautan **Tentang Kami** melalui *Navigation Bar* atau *Footer* website/aplikasi SLIKU.
2. **Tampilan Cerita:** Sistem membuka halaman **Tentang Kami** dan menampilkan latar belakang terbentuknya SLIKU oleh mahasiswa Universitas Indonesia.
3. **Eksplorasi Visi & Misi:** Pengguna menggulir layar (*scroll*) ke bawah untuk membaca pernyataan Visi dan tiga poin Misi SLIKU.
4. **Profil Tim:** Pengguna melanjutkan menggulir ke bagian **Tim Kami** untuk melihat profil 5 anggota tim pengembang beserta peran dan fotonya.
5. **Tindak Lanjut:** Setelah selesai membaca, pengguna dapat berpindah ke halaman lain melalui menu navigasi (misalnya untuk mulai mendaftar atau melihat Cara Kerja SLIKU) atau menutup halaman.