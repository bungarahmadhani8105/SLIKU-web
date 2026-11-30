# Wireframe Design US-21 -- Bagikan Paspor SLIKU

## 1. Informasi Design

-   **Nama design:** US-21 -- Bagikan Paspor SLIKU
-   **Lokasi fitur:** Menu **Credit Scoring**
-   **Komponen utama:** Pop-up / modal **Bagikan Paspor SLIKU**
-   **Konteks:** Modal ditampilkan di atas halaman Paspor SLIKU yang
    diakses melalui menu Credit Scoring.
-   **Catatan konsistensi:** Desain mengikuti tampilan dan brand
    guideline SLIKU yang sudah digunakan pada design sebelumnya.

## 2. Tujuan

Memberikan tempat bagi pengguna untuk mengatur penerima, jenis data yang
dibagikan, dan batas waktu akses Paspor SLIKU sebelum membagikannya.

## 3. Struktur Halaman di Belakang Modal

Halaman utama tetap berada pada section **Credit Scoring**.

### Sidebar

Urutan menu sidebar dipertahankan seperti desain sebelumnya:

1.  Beranda
2.  Daily Closing
3.  Profil Usaha
4.  Riwayat
5.  Credit Scoring

**Aturan tampilan sidebar:** - Menu **Credit Scoring** diberi highlight
sebagai menu yang sedang aktif. - Menu **Profil Usaha** tetap
menggunakan tampilan normal seperti menu yang tidak aktif. - Jangan
mengganti nama, memindahkan posisi, menghapus, atau mengubah menu Profil
Usaha. - Jangan mengubah susunan menu sidebar lainnya.

### Area halaman

-   Judul halaman: **Credit Scoring**
-   Breadcrumb: **Credit Scoring \> Paspor SLIKU**
-   Halaman Paspor SLIKU tetap terlihat di belakang modal.
-   Latar belakang halaman diberi overlay gelap/transparan ketika modal
    terbuka.

## 4. Wireframe Modal

``` text
┌──────────────────────────────────────────────────────────────────────┐
│  [Ikon Bagikan]  Bagikan Paspor SLIKU                            [X] │
│                  Atur penerima, jenis data, dan batas waktu akses     │
│                  sesuai kebutuhan Anda.                               │
│                                                                      │
│  [Ikon] Penerima                                                     │
│         ┌────────────────────────────────────────────────────────┐   │
│         │ Pilih penerima                                      [⌄] │   │
│         └────────────────────────────────────────────────────────┘   │
│                                                                      │
│  [Ikon] Jenis Data                                                   │
│         ┌────────────────┐  ┌────────────────┐  ┌────────────────┐   │
│         │   (●)          │  │   (○)          │  │   (○)          │   │
│         │   Hanya Skor   │  │ Ringkasan Data │  │    Lengkap     │   │
│         │ Skor kesehatan │  │ Ringkasan profil│ │ Seluruh data   │   │
│         │    usaha       │  │     usaha      │  │    paspor      │   │
│         └────────────────┘  └────────────────┘  └────────────────┘   │
│                                                                      │
│  [Ikon] Batas Waktu Akses                                            │
│         ┌────────────────────────────────────────────────────────┐   │
│         │ [Ikon Kalender] 7 Hari                              [⌄] │   │
│         └────────────────────────────────────────────────────────┘   │
│                                                                      │
│  ┌────────────────────────────────────────────────────────────────┐  │
│  │ [i] Tautan akan aktif hingga batas waktu yang Anda pilih.      │  │
│  └────────────────────────────────────────────────────────────────┘  │
│                                                                      │
│                                   ┌────────────┐  ┌───────────────┐  │
│                                   │   Batal    │  │   Bagikan     │  │
│                                   └────────────┘  └───────────────┘  │
└──────────────────────────────────────────────────────────────────────┘
```

## 5. Elemen dan Perilaku Komponen

  -----------------------------------------------------------------------
  Elemen                  Tampilan / Isi          Perilaku
  ----------------------- ----------------------- -----------------------
  Ikon Bagikan            Ikon berbagi dalam      Elemen visual modal
                          lingkaran hijau muda    

  Judul                   Bagikan Paspor SLIKU    Judul modal

  Tombol X                Ikon silang di kanan    Menutup modal
                          atas                    

  Penerima                Dropdown dengan         Pengguna memilih
                          placeholder "Pilih      penerima tautan
                          penerima"               

  Hanya Skor              Opsi jenis data         Saat dipilih, tampil
                                                  sebagai opsi aktif

  Ringkasan Data          Opsi jenis data         Saat dipilih, tampil
                                                  sebagai opsi aktif

  Lengkap                 Opsi jenis data         Saat dipilih, tampil
                                                  sebagai opsi aktif

  Batas Waktu Akses       Dropdown, contoh nilai  Pengguna memilih durasi
                          "7 Hari"                akses

  Informasi akses         "Tautan akan aktif      Menjelaskan konsekuensi
                          hingga batas waktu yang pilihan durasi
                          Anda pilih."            

  Batal                   Tombol outline          Menutup modal tanpa
                                                  melanjutkan proses
                                                  berbagi

  Bagikan                 Tombol utama berwarna   Melanjutkan proses
                          teal                    berbagi sesuai
                                                  konfigurasi
  -----------------------------------------------------------------------

## 6. Alur Penggunaan

1.  Pengguna membuka menu **Credit Scoring** dari sidebar.
2.  Sistem menampilkan halaman Credit Scoring dan area Paspor SLIKU.
3.  Pengguna menekan tombol **Bagikan Paspor**.
4.  Sistem menampilkan modal **Bagikan Paspor SLIKU** di atas halaman
    yang sama.
5.  Pengguna memilih penerima melalui dropdown.
6.  Pengguna memilih jenis data yang akan dibagikan: **Hanya Skor**,
    **Ringkasan Data**, atau **Lengkap**.
7.  Pengguna memilih batas waktu akses, misalnya **7 Hari**.
8.  Pengguna menekan tombol **Bagikan** untuk melanjutkan proses.
9.  Konfigurasi penerima, jenis data, dan batas waktu digunakan untuk
    proses pembuatan tautan berbagi sesuai alur berikutnya.

### Alur alternatif

-   Jika pengguna menekan **Batal** atau ikon **X**, modal ditutup dan
    pengguna tetap berada di halaman Paspor SLIKU.
-   Jika pengguna belum melengkapi pilihan yang diwajibkan, tombol
    **Bagikan** sebaiknya tetap nonaktif atau sistem menampilkan
    validasi yang jelas. Aturan validasi detail perlu mengikuti
    implementasi produk.

## 7. Ketentuan Visual

-   Gunakan sidebar, header, tipografi, warna, ikon, radius kartu, dan
    gaya tombol yang sama dengan desain SLIKU sebelumnya.
-   Modal berwarna putih dengan sudut membulat dan bayangan lembut.
-   Warna utama tombol **Bagikan** menggunakan teal gelap.
-   Opsi jenis data ditampilkan sebagai tiga kartu sejajar.
-   Opsi yang terpilih diberi outline teal dan indikator radio aktif.
-   Informasi batas waktu menggunakan latar hijau muda.
-   Overlay hanya meredupkan halaman di belakang modal; jangan mengubah
    layout halaman dasarnya.

## 8. Batasan Perubahan

Fokus perubahan pada desain ini adalah penempatan modal **Bagikan Paspor
SLIKU** di dalam section **Credit Scoring**.

**Penting untuk implementasi:** - Menu **Credit Scoring** harus menjadi
satu-satunya menu sidebar yang diberi highlight pada tampilan ini. -
Menu **Profil Usaha** harus tetap ada, dengan nama dan posisi yang sama
seperti desain awal, serta tidak diberi highlight. - Jangan mengubah,
mengganti nama, menghapus, atau memindahkan menu lain. - Jangan
memindahkan fitur ini ke section Profil Usaha. - Jangan mengubah elemen
desain lain di luar kebutuhan penempatan section dan modal.

## 9. Catatan untuk Vibe Coding

Implementasikan modal sebagai overlay di atas halaman Paspor SLIKU pada
section Credit Scoring, bukan sebagai halaman baru dan bukan sebagai
menu sidebar baru. Ketika modal ditutup, pengguna kembali melihat
halaman Paspor SLIKU yang sama. Pertahankan seluruh struktur navigasi
sidebar yang sudah ada; cukup pastikan state aktif berada pada menu
**Credit Scoring**.
