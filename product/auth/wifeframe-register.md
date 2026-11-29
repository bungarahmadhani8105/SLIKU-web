# Wireframe US-18 --- Lihat Detail 5 Faktor Skor

**Produk:** SLIKU\
**Fitur induk:** Credit Scoring\
**User Story:** US-18 --- Lihat Detail 5 Faktor Skor\
**Prioritas:** Should\
**Ukuran:** M\
**Jenis layar:** Halaman detail (bukan menu/section baru)

------------------------------------------------------------------------

## 1. Tujuan

Memberikan rincian lima faktor yang membentuk Skor Kesehatan Usaha.
Pengguna dapat melihat nilai setiap faktor melalui progress bar, bobot
penilaian, dan status kondisinya. Pengguna juga dapat memilih salah satu
faktor untuk membuka penjelasan lebih lanjut mengenai kekuatan/kelemahan
serta rekomendasi perbaikan.

## 2. Hubungan dengan US-17(1)

US-18 merupakan **halaman lanjutan dari halaman Credit Scoring
US-17(1)**. US-17(1) tidak boleh diubah.

Alur navigasi:

1.  Pengguna membuka menu **Credit Scoring** dari dashboard US-05A.
2.  Sistem menampilkan halaman Credit Scoring US-17(1) dengan tampilan
    yang sudah disepakati.
3.  Pengguna menekan kartu/area **Skor Kesehatan** atau tombol **Lihat
    Detail Skor** pada halaman tersebut.
4.  Sistem membuka halaman **Detail 5 Faktor Skor (US-18)**.
5.  Pengguna dapat memilih salah satu faktor untuk melihat detail
    penjelasannya.
6.  Tombol **Kembali ke Credit Scoring** mengembalikan pengguna ke
    halaman US-17(1).

> **Batasan implementasi:** US-18 bukan section baru pada sidebar dan
> tidak menambahkan menu pada dashboard. Halaman ini hanya dapat diakses
> dari halaman Credit Scoring US-17(1).

## 3. Wireframe --- Halaman Detail 5 Faktor Skor

``` text
┌──────────────────────────────────────────────────────────────────────────────┐
│ SIDEBAR SLIKU                     HEADER                                     │
│                                  ← Kembali ke Credit Scoring     🔔 Warung Maju│
│                                                                              │
│ Beranda                          Detail 5 Faktor Skor                       │
│ Daily Closing                    Lihat rincian penilaian dari 5 faktor      │
│ Profil Usaha                     utama yang membentuk skor kesehatan usaha. │
│ Riwayat                                                                     │
│ Credit Scoring (aktif)           [Ilustrasi maskot SLIKU]                    │
│                                                                              │
│ ┌────────────────────────────────────────────────────────────────────────┐ │
│ │ FAKTOR 1                                                                 │ │
│ │ [Ikon] Kekuatan Arus Kas       Bobot 30%       90%  [█████████░] Optimal │ │
│ │        Kemampuan menghasilkan arus kas yang stabil.                     │ │
│ └────────────────────────────────────────────────────────────────────────┘ │
│                                                                              │
│ ┌────────────────────────────────────────────────────────────────────────┐ │
│ │ FAKTOR 2                                                                 │ │
│ │ [Ikon] Stabilitas Pendapatan   Bobot 25%       75%  [███████░░░] Cukup   │ │
│ │        Konsistensi pendapatan usaha dari waktu ke waktu.                │ │
│ └────────────────────────────────────────────────────────────────────────┘ │
│                                                                              │
│ ┌────────────────────────────────────────────────────────────────────────┐ │
│ │ FAKTOR 3                                                                 │ │
│ │ [Ikon] Kedisiplinan Pencatatan Bobot 20%       60%  [██████░░░░] Cukup  │ │
│ │        Ketepatan dan konsistensi pencatatan transaksi.                  │ │
│ └────────────────────────────────────────────────────────────────────────┘ │
│                                                                              │
│ ┌────────────────────────────────────────────────────────────────────────┐ │
│ │ FAKTOR 4                                                                 │ │
│ │ [Ikon] Kelengkapan Bukti Data  Bobot 15%       80%  [████████░░] Optimal│ │
│ │        Ketersediaan bukti transaksi (foto nota, dan sebagainya).        │ │
│ └────────────────────────────────────────────────────────────────────────┘ │
│                                                                              │
│ ┌────────────────────────────────────────────────────────────────────────┐ │
│ │ FAKTOR 5                                                                 │ │
│ │ [Ikon] Ketahanan Likuiditas    Bobot 10%       50%  [█████░░░░░] Perhatian│
│ │        Kemampuan memenuhi kewajiban jangka pendek.                      │ │
│ └────────────────────────────────────────────────────────────────────────┘ │
│                                                                              │
│ ┌──────────────────────────────────────────┐  ┌──────────────────────────┐ │
│ │ 💡 Tips Meningkatkan Skor                │  │ [Lihat Jalur Perbaikan]  │ │
│ │ Fokus pada faktor yang masih perlu       │  │                          │ │
│ │ perhatian agar skor usaha semakin baik. │  │ [← Kembali ke Credit     │ │
│ │                                          │  │    Scoring]              │ │
│ └──────────────────────────────────────────┘  └──────────────────────────┘ │
└──────────────────────────────────────────────────────────────────────────────┘
```

### 3.1 Struktur komponen

  -----------------------------------------------------------------------
  No.                     Komponen                Isi/Fungsi
  ----------------------- ----------------------- -----------------------
  1                       Tombol kembali          Kembali ke halaman
                                                  Credit Scoring
                                                  US-17(1).

  2                       Judul halaman           "Detail 5 Faktor Skor".

  3                       Deskripsi halaman       Menjelaskan bahwa
                                                  halaman berisi rincian
                                                  lima faktor pembentuk
                                                  skor kesehatan usaha.

  4                       Kartu faktor 1--5       Menampilkan nama
                                                  faktor, deskripsi
                                                  singkat, bobot, nilai
                                                  persentase, progress
                                                  bar, dan status.

  5                       Tips meningkatkan skor  Ringkasan arahan untuk
                                                  memperhatikan faktor
                                                  yang nilainya masih
                                                  rendah.

  6                       Lihat Jalur Perbaikan   Aksi lanjutan jika
                                                  fitur/jalur perbaikan
                                                  tersedia dalam cakupan
                                                  produk.

  7                       Kembali ke Credit       Mengembalikan pengguna
                          Scoring                 ke US-17(1).
  -----------------------------------------------------------------------

## 4. Isi Kartu Faktor

Nama dan nilai berikut mengikuti contoh visual wireframe. **Nama faktor,
bobot, rumus, nilai, dan batas status harus mengikuti definisi resmi
perhitungan Credit Scoring SLIKU.** Jangan menjadikan angka contoh ini
sebagai data produksi.

  -------------------------------------------------------------------------
  Faktor pada             Bobot contoh         Nilai contoh Status contoh
  contoh desain                                             
  --------------- -------------------- -------------------- ---------------
  Kekuatan Arus                    30%                  90% Optimal
  Kas                                                       

  Stabilitas                       25%                  75% Cukup
  Pendapatan                                                

  Kedisiplinan                     20%                  60% Cukup
  Pencatatan                                                

  Kelengkapan                      15%                  80% Optimal
  Bukti Data                                                

  Ketahanan                        10%                  50% Perlu Perhatian
  Likuiditas                                                
  -------------------------------------------------------------------------

Setiap kartu faktor menampilkan: - Ikon yang merepresentasikan faktor. -
Nama faktor. - Deskripsi singkat. - Bobot faktor. - Nilai faktor dalam
persentase. - Progress bar sesuai nilai faktor. - Label status yang
sesuai dengan rentang nilai yang ditetapkan sistem.

## 5. Interaksi dan Navigasi

### 5.1 Masuk ke US-18

-   **Pemicu:** Pengguna menekan area Skor Kesehatan atau tombol Lihat
    Detail Skor di US-17(1).
-   **Hasil:** Sistem membuka halaman US-18.
-   **Catatan:** Tampilan US-17(1) tetap seperti desain yang telah
    disepakati.

### 5.2 Memilih salah satu faktor

-   **Pemicu:** Pengguna menekan salah satu kartu faktor/progress bar.
-   **Hasil yang diharapkan:** Sistem menampilkan detail faktor terpilih
    yang mencakup:
    -   Penjelasan faktor.
    -   Area kekuatan atau kelemahan.
    -   Rekomendasi perbaikan.
-   **Catatan:** Detail ini merupakan kelanjutan interaksi dari user
    flow US-18. Rincian layout layar/detail panel dapat dibuat sebagai
    spesifikasi lanjutan bila diperlukan.

### 5.3 Kembali

-   **Pemicu:** Pengguna menekan "Kembali ke Credit Scoring".
-   **Hasil:** Sistem kembali ke halaman US-17(1), bukan ke dashboard
    US-05A.

## 6. Aturan Data dan Tampilan

1.  Lima nilai faktor diambil dari hasil perhitungan Credit Scoring
    untuk usaha yang sedang aktif.
2.  Nilai persentase pada progress bar harus sama dengan nilai faktor
    yang ditampilkan.
3.  Bobot setiap faktor mengikuti konfigurasi/perhitungan resmi sistem.
4.  Status seperti "Optimal", "Cukup", atau "Perlu Perhatian" ditentukan
    berdasarkan ambang batas yang ditetapkan sistem.
5.  Jika data faktor belum tersedia, tampilkan keadaan kosong atau pesan
    data belum tersedia; jangan mengisi nilai contoh.
6.  Jika data gagal dimuat, tampilkan pesan gagal memuat dan aksi coba
    lagi.
7.  Angka pada tabel wireframe hanya contoh visual, bukan nilai tetap.

## 7. Ketentuan Konsistensi Desain

Agar halaman ini tetap konsisten dengan desain SLIKU sebelumnya:

-   Gunakan sidebar, logo, warna, tipografi, header, ikon, gaya kartu,
    radius, bayangan, dan ilustrasi yang sama dengan halaman Credit
    Scoring US-17(1).
-   Item **Credit Scoring** tetap menjadi menu sidebar aktif.
-   Gunakan latar belakang dan identitas visual halaman Credit Scoring
    yang sama.
-   Jangan membuat sidebar atau dashboard versi baru.
-   Jangan menambahkan section/menu baru pada dashboard US-05A.
-   Halaman US-18 hanya mengganti konten area utama setelah pengguna
    memilih detail skor.
-   Tombol kembali membawa pengguna ke halaman US-17(1).

## 8. Acceptance Criteria US-18

  -----------------------------------------------------------------------
  Given                   When                    Then
  ----------------------- ----------------------- -----------------------
  Pengguna berada di      Pengguna menekan Skor   Halaman Detail 5 Faktor
  halaman Credit Scoring  Kesehatan atau Lihat    Skor US-18 terbuka
  US-17(1)                Detail Skor             

  Data lima faktor        Halaman US-18 dibuka    Sistem menampilkan lima
  tersedia                                        faktor beserta progress
                                                  bar masing-masing

  Data faktor tersedia    Kartu faktor            Nilai, bobot, dan
                          ditampilkan             status ditampilkan
                                                  sesuai data hasil
                                                  perhitungan

  Pengguna berada di      Pengguna memilih salah  Sistem menampilkan
  halaman US-18           satu faktor             penjelasan, area
                                                  kekuatan/kelemahan, dan
                                                  rekomendasi perbaikan
                                                  untuk faktor tersebut

  Pengguna berada di      Pengguna menekan        Sistem kembali ke
  halaman US-18           Kembali ke Credit       halaman US-17(1)
                          Scoring                 
  -----------------------------------------------------------------------

## 9. Catatan Implementasi untuk Vibe Coder

**Implementasikan US-18 sebagai halaman turunan/nested page dari fitur
Credit Scoring, bukan sebagai menu baru.**

Struktur alur yang diharapkan:

``` text
Dashboard US-05A
└── Menu Credit Scoring
    └── US-17(1): Halaman utama Credit Scoring
        └── Klik Skor Kesehatan / Lihat Detail Skor
            └── US-18: Detail 5 Faktor Skor
                └── Pilih salah satu faktor
                    └── Detail penjelasan faktor,
                        area kekuatan/kelemahan,
                        dan rekomendasi perbaikan
```

Pastikan: - Halaman US-17(1) yang sudah ada digunakan kembali tanpa
perubahan desain. - US-18 dibuka dari aksi pada area Skor
Kesehatan/Lihat Detail Skor. - Tombol kembali mengarah ke US-17(1). -
Tidak ada penambahan item sidebar atau section dashboard. - Komponen
visual mengikuti halaman Credit Scoring yang sudah ada. - Data contoh
pada wireframe diganti dengan data dinamis dari sistem.

------------------------------------------------------------------------

**Akhir wireframe US-18.**
