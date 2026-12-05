# Wireframe US-25 --- Halaman FAQ (Pertanyaan yang Sering Diajukan)

**Prioritas:** Should\
**T-Shirt Size:** S\
**Kondisi tampilan:** Sebelum login (public page)\
**Jenis halaman:** Satu halaman FAQ dengan accordion\
**Akses:** Tautan FAQ pada header publik; halaman dapat dibuka tanpa
login.

------------------------------------------------------------------------

## 1. Tujuan fitur

Halaman FAQ membantu pengunjung atau pelaku UMKM menemukan jawaban
secara mandiri tentang fitur utama SLIKU, cara kerja skor, keamanan
data, dan akun. Dengan begitu, pengguna tidak harus langsung menghubungi
tim dukungan untuk pertanyaan umum.

## 2. Posisi dalam alur pengguna

``` text
Pengunjung membuka website SLIKU
          |
          v
Header publik (Beranda | FAQ | Kontak | Masuk)
          |
          | klik FAQ
          v
Halaman FAQ — US-25
          |
          +--> Klik salah satu pertanyaan --> Jawaban terbuka (accordion)
          |
          +--> Klik "halaman Kontak" --> Halaman Kontak SLIKU
          |
          +--> Klik "Hubungi kami" --> Halaman Kontak SLIKU

Tombol "Masuk" --> alur login yang sudah ada
```

FAQ adalah halaman informasi publik, bukan menu baru di sidebar
dashboard. Pengunjung dapat membacanya sebelum login.

## 3. Struktur halaman

``` text
┌─────────────────────────────────────────────────────────────────────┐
│ HEADER PUBLIK                                                       │
│ [Logo SLIKU]     Beranda     FAQ     Kontak              [Masuk  >] │
├─────────────────────────────────────────────────────────────────────┤
│ HERO / PENGANTAR                                                    │
│ [Ikon FAQ]  Pertanyaan yang Sering Diajukan        [Maskot SLIKU]   │
│             Belum menemukan jawaban yang kamu cari? Cek di sini     │
│             dulu. Kalau masih bingung, hubungi kami lewat           │
│             halaman Kontak.                                         │
├─────────────────────────────────────────────────────────────────────┤
│ PANEL DAFTAR FAQ                                                    │
│ [1] Apa itu SLIKU?                                             [+]  │
│ [2] Siapa yang cocok menggunakan SLIKU?                       [+]  │
│ [3] Apa itu Paspor SLIKU?                                      [+]  │
│ [4] Apa itu Daily Closing dan bagaimana caranya?               [+]  │
│ [5] Bagaimana skor dan grade dihitung?                          [+]  │
│ [6] Apa itu level Data Confidence?                              [+]  │
│ [7] Apakah skor SLIKU menjamin pembiayaan disetujui?            [+]  │
│ [8] Apakah data saya aman?                                      [+]  │
│ [9] Bagaimana cara membagikan dan mencabut izin akses data?     [+]  │
│ [10] Apa itu Rencana Perbaikan 30 Hari?                         [+]  │
│ [11] Saya lupa kata sandi, bagaimana?                           [+]  │
├─────────────────────────────────────────────────────────────────────┤
│ BANTUAN: [Ikon headset] Masih butuh bantuan? | Hubungi kami →       │
├─────────────────────────────────────────────────────────────────────┤
│ FOOTER PUBLIK: [SLIKU]                         FAQ | Tentang Kami | Kontak
└─────────────────────────────────────────────────────────────────────┘
```

## 4. Daftar pertanyaan dan perilaku accordion

  ------------------------------------------------------------------------
                           No. Pertanyaan            Perilaku saat diklik
  ---------------------------- --------------------- ---------------------
                             1 Apa itu SLIKU?        Membuka jawaban
                                                     tentang pengenalan
                                                     SLIKU.

                             2 Siapa yang cocok      Membuka jawaban
                               menggunakan SLIKU?    tentang pengguna
                                                     sasaran.

                             3 Apa itu Paspor SLIKU? Membuka jawaban
                                                     tentang Paspor SLIKU.

                             4 Apa itu Daily Closing Membuka jawaban
                               dan bagaimana         berisi penjelasan dan
                               caranya?              empat parameter angka
                                                     utama Daily Closing.

                             5 Bagaimana skor dan    Membuka jawaban
                               grade dihitung?       tentang cara kerja
                                                     skor dan grade.

                             6 Apa itu level Data    Membuka jawaban
                               Confidence?           tentang level Data
                                                     Confidence.

                             7 Apakah skor SLIKU     Membuka jawaban bahwa
                               menjamin pembiayaan   skor bukan jaminan
                               disetujui?            persetujuan
                                                     pembiayaan.

                             8 Apakah data saya      Membuka jawaban
                               aman?                 tentang keamanan
                                                     data.

                             9 Bagaimana cara        Membuka jawaban
                               membagikan dan        tentang berbagi data
                               mencabut izin akses   dan pengelolaan izin
                               data?                 akses.

                            10 Apa itu Rencana       Membuka jawaban
                               Perbaikan 30 Hari?    tentang rencana
                                                     perbaikan.

                            11 Saya lupa kata sandi, Membuka jawaban
                               bagaimana?            tentang pemulihan
                                                     kata sandi.
  ------------------------------------------------------------------------

Isi jawaban final harus menggunakan naskah FAQ yang telah disetujui tim
produk. Jangan mengarang detail kebijakan, keamanan, perhitungan skor,
atau pemulihan akun.

## 5. Detail interaksi

### A. Kondisi awal

-   Semua 11 pertanyaan tampil tertutup.
-   Setiap baris menampilkan nomor, judul pertanyaan, dan ikon tambah
    (+).
-   Daftar dapat dibaca tanpa login.

### B. Saat pertanyaan dibuka

-   Pengguna menekan salah satu baris pertanyaan atau ikon (+).
-   Baris melebar ke bawah dan menampilkan jawaban tepat di bawah judul.
-   Ikon (+) berubah menjadi (−).
-   Jawaban tetap berada di dalam panel pertanyaan.

### C. Aturan accordion yang disarankan

-   Hanya satu pertanyaan terbuka dalam satu waktu agar halaman tetap
    ringkas.
-   Saat pertanyaan lain dibuka, jawaban sebelumnya tertutup.
-   Jika pertanyaan yang sedang terbuka diklik kembali, jawabannya
    tertutup.
-   Pada layar kecil, daftar menjadi satu kolom dan jawaban tidak
    terpotong.

### D. Navigasi

-   Tautan **"halaman Kontak"** pada pengantar menuju halaman Kontak
    SLIKU.
-   Tautan **"Hubungi kami"** pada panel bantuan juga menuju halaman
    Kontak SLIKU.
-   Tombol **"Masuk"** menuju alur login yang sudah ada.
-   Pengguna tidak perlu login untuk membaca FAQ.

## 6. Panduan visual dan konsistensi brand

-   **Logo:** gunakan aset logo SLIKU asli yang sama dengan dashboard;
    jangan menggambar ulang simbol atau wordmark.
-   **Warna dasar:** krem hangat seperti dashboard.
-   **Warna utama:** teal gelap untuk judul, teks penting, ikon, dan
    navigasi.
-   **Aksen:** mint lembut dan hijau lembut untuk ornamen, hero, serta
    aksen interaksi.
-   **Panel:** putih dengan sudut membulat dan garis tepi tipis.
-   **Ilustrasi:** pertahankan maskot tupai SLIKU pada hero.
-   **Ornamen:** bentuk daun/gelombang lembut yang selaras dengan
    dashboard.
-   **Header publik:** Logo SLIKU, Beranda, FAQ, Kontak, dan tombol
    Masuk.
-   Jangan tampilkan sidebar dashboard atau menu Beranda, Daily Closing,
    Profil Usaha, Riwayat, dan Credit Scoring pada halaman publik.

## 7. Acceptance criteria dan pengujian

  -----------------------------------------------------------------------
  ID                Given             When              Then
  ----------------- ----------------- ----------------- -----------------
  AC-01             Pengunjung berada Memilih tautan    Halaman FAQ
                    di website SLIKU  FAQ               tampil dengan
                                                        judul, pengantar,
                                                        dan 11
                                                        pertanyaan.

  AC-02             Pengunjung berada Memilih salah     Jawaban yang
                    di halaman FAQ    satu pertanyaan   sesuai tampil
                                                        dengan rapi.

  AC-03             Pengunjung        Memilih tautan    Sistem membuka
                    membaca pengantar "halaman Kontak"  halaman Kontak
                    FAQ                                 SLIKU.

  AC-04             Tim produk        Memeriksa jawaban Placeholder empat
                    menyiapkan FAQ    nomor 4           angka telah
                    untuk produksi                      diganti dengan
                                                        empat parameter
                                                        angka utama
                                                        sesuai fitur
                                                        Daily Closing
                                                        yang benar.
  -----------------------------------------------------------------------

## 8. Catatan sebelum handoff

1.  **Jawaban FAQ:** wireframe menetapkan struktur dan perilaku, bukan
    menulis ulang isi jawaban. Masukkan naskah jawaban final yang telah
    disetujui.
2.  **FAQ nomor 4:** nama empat parameter harus disalin persis dari
    spesifikasi/implementasi final Daily Closing. Jangan menebak.
3.  **Arah tautan:** pastikan kedua tautan bantuan menuju halaman Kontak
    yang sama.
4.  **Logo:** gunakan file logo resmi SLIKU yang sama dengan dashboard.

## 9. Ringkasan handoff untuk Vibe Coder

Bangun satu halaman FAQ publik sebelum login. Pertahankan header publik
dan gaya visual SLIKU yang disepakati. Render 11 pertanyaan sebagai
accordion, dengan semua pertanyaan tertutup pada kondisi awal dan satu
jawaban terbuka pada satu waktu. Kedua tautan bantuan mengarah ke
halaman Kontak. Jangan menambahkan menu sidebar dashboard. Isi jawaban
harus berasal dari naskah FAQ final; khusus pertanyaan nomor 4, lengkapi
empat parameter Daily Closing sesuai spesifikasi aplikasi.
