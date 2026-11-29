# Wireframe US-15 --- Ringkasan Kelayakan Usaha

**Produk:** SLIKU\
**User Story:** US-15\
**Nama halaman:** Detail Daily Closing / Ringkasan Kelayakan Usaha\
**Prioritas dan ukuran:** Mengikuti dokumen User Story US-15\
**Tipe halaman:** Subhalaman yang diakses dari Beranda (US-05A)

------------------------------------------------------------------------

## 1. Tujuan Halaman

Halaman ini membantu pemilik UMKM melihat ringkasan kondisi dan
kelayakan usahanya melalui tiga indikator utama:

1.  **Health Score** --- skor kesehatan usaha.
2.  **Grade Kelayakan** --- kategori atau grade kelayakan usaha.
3.  **Data Confidence** --- tingkat kepercayaan terhadap data yang
    digunakan.

Halaman ini merupakan halaman detail yang diakses dari Beranda. Halaman
ini **tidak menambah menu sidebar atau section navigasi baru** dan tidak
mengubah susunan Dashboard US-05A.

> Catatan: angka dan status pada contoh desain (misalnya skor 785, Grade
> B, dan V3) adalah data dummy untuk kebutuhan tampilan. Nilai produksi
> harus berasal dari perhitungan sistem.

------------------------------------------------------------------------

## 2. Hubungan Navigasi

``` text
Beranda (US-05A)
    |
    | Pengguna memilih card Daily Closing / akses menuju ringkasan
    v
Halaman Detail Daily Closing — US-15
    |
    | Melihat Health Score, Grade, dan Data Confidence
    v
Pengguna memilih "Kembali ke Beranda"
    |
    v
Beranda (US-05A)
```

**Ketentuan navigasi:** - Gunakan layout utama SLIKU yang sudah ada. -
Sidebar tetap berisi: Beranda, Daily Closing, Profil Usaha, Riwayat, dan
Credit Scoring. - Jangan menambahkan menu "US-15", "Health Score", atau
menu sidebar baru. - Breadcrumb menampilkan:
`Beranda > Daily Closing > Detail`. - Tombol `Kembali ke Beranda`
mengarahkan pengguna ke Dashboard US-05A.

------------------------------------------------------------------------

## 3. Struktur Layout Halaman

### A. Sidebar (tetap)

``` text
┌──────────────────────────┐
│          SLIKU           │
│                          │
│  ◇ Beranda               │
│  ◇ Daily Closing         │
│  ◇ Profil Usaha          │
│  ◇ Riwayat               │
│  ◇ Credit Scoring        │
│                          │
│                          │
│  ──────────────────────  │
│  ◯ Warung Maju            │
│    UMKM                  │
│  ⇥ Keluar                │
└──────────────────────────┘
```

-   Pertahankan warna, ikon, ukuran, dan posisi sidebar dari desain
    Dashboard US-05A.
-   Jangan menambahkan item navigasi baru.
-   Penanda menu aktif mengikuti pola navigasi yang sudah digunakan
    aplikasi. Halaman ini tetap merupakan halaman detail dari alur Daily
    Closing, bukan section baru.

### B. Header halaman

``` text
┌──────────────────────────────────────────────────────────────────────┐
│ Detail Daily Closing                 🔔       | Warung Maju  ⌄       │
├──────────────────────────────────────────────────────────────────────┤
│ 🏠 Beranda  >  Daily Closing  >  Detail                              │
└──────────────────────────────────────────────────────────────────────┘
```

Elemen: - Judul halaman: **Detail Daily Closing** - Ikon notifikasi. -
Dropdown nama usaha/pengguna. - Breadcrumb untuk menunjukkan posisi
halaman.

### C. Judul dan pengantar

``` text
┌──────────────────────────────────────────────────────────────────────┐
│ Ringkasan Kelayakan Usaha                              [Maskot SLIKU] │
│ Lihat performa kesehatan usaha Anda berdasarkan data terbaru.        │
└──────────────────────────────────────────────────────────────────────┘
```

Elemen: - Heading: **Ringkasan Kelayakan Usaha** - Deskripsi singkat. -
Ilustrasi maskot SLIKU di sisi kanan atas, mengikuti gaya visual
dashboard.

### D. Tiga kartu indikator utama

Tampilkan tiga kartu dalam satu baris pada desktop.

``` text
┌───────────────────────┐ ┌───────────────────────┐ ┌───────────────────────┐
│ [Ikon grafik]         │ │ [Ikon medali]         │ │ [Ikon perisai]        │
│ Health Score     (i)  │ │ Grade Kelayakan  (i)  │ │ Data Confidence  (i)  │
│                       │ │                       │ │                       │
│ 785 / 1.000           │ │ Grade B               │ │ V3  Terverifikasi     │
│ ███████████░░░        │ │ [Sehat]               │ │                       │
│ Kesehatan usaha       │ │                       │ │ Didukung sumber data  │
│ dalam kategori baik   │ │                       │ │ digital               │
└───────────────────────┘ └───────────────────────┘ └───────────────────────┘
```

**Kartu 1 --- Health Score** - Label: `Health Score` - Ikon informasi
(i). - Nilai skor, contoh: `785 / 1.000`. - Progress bar sebagai
visualisasi nilai. - Keterangan singkat kategori skor. - Nilai harus
diisi dari hasil kalkulasi sistem; jangan hardcode angka contoh.

**Kartu 2 --- Grade Kelayakan** - Label: `Grade Kelayakan` - Ikon
informasi (i). - Grade, contoh: `Grade B`. - Label kategori, contoh:
`Sehat`. - Grade dan kategori harus mengikuti aturan pemetaan skor yang
ditetapkan sistem. Jika aturan pemetaan belum ditentukan, jangan
menganggap contoh Grade B sebagai aturan final.

**Kartu 3 --- Data Confidence** - Label: `Data Confidence` - Ikon
informasi (i). - Level, contoh: `V3`. - Status, contoh:
`Terverifikasi`. - Keterangan sumber pendukung, contoh:
`Didukung oleh QRIS dan sumber data digital`. - Level harus mengikuti
bukti dan sumber data yang benar-benar tersedia.

### E. Perkembangan skor

``` text
┌──────────────────────────────────────────────┐
│ [Ikon grafik] Perkembangan Skor   [30 Hari ⌄]│
├──────────────────────────────────────────────┤
│                                              │
│ 1.000 ┤                                      │
│   750 ┤              ●────●────●             │
│   500 ┤   ●────●────●                        │
│   250 ┤                                      │
│     0 └────────────────────────────────────  │
│       22 Okt  29 Okt  05 Nov  12 Nov  20 Nov │
│                                              │
└──────────────────────────────────────────────┘
```

Elemen: - Judul: **Perkembangan Skor** - Dropdown rentang waktu, contoh:
`30 Hari Terakhir`. - Grafik garis perkembangan Health Score. - Sumbu
vertikal menggunakan rentang skor yang konsisten (0--1.000). - Sumbu
horizontal menunjukkan tanggal/periode. - Titik atau tooltip dapat
menampilkan nilai skor pada tanggal terkait. - Grafik mengambil data
historis skor. Jika data historis belum tersedia, tampilkan empty state
yang informatif; jangan membuat data historis palsu.

### F. Panel penjelasan indikator

``` text
┌──────────────────────────────────────────────────────┐
│ [Ikon lampu] Apa Arti Ini?                       [⌃] │
├──────────────────────────────────────────────────────┤
│ [Ikon grafik] Health Score                            │
│ Mengukur kesehatan arus kas usaha berdasarkan        │
│ pemasukan, pengeluaran, dan kestabilan.               │
│                                                      │
│ [Ikon medali] Grade Kelayakan                         │
│ Menunjukkan peringkat kelayakan usaha Anda           │
│ (A hingga E).                                        │
│                                                      │
│ [Ikon perisai] Data Confidence                        │
│ Menunjukkan seberapa kuat bukti data yang mendukung  │
│ perhitungan skor (V1 hingga V4).                      │
└──────────────────────────────────────────────────────┘
```

-   Panel berjudul **Apa Arti Ini?**
-   Panel dapat dibuka/tutup jika pola accordion sesuai dengan komponen
    aplikasi.
-   Berikan penjelasan ringkas untuk ketiga indikator.
-   Pertahankan istilah Health Score, Grade Kelayakan, dan Data
    Confidence agar konsisten dengan kartu di atas.

### G. Informasi pembaruan dan tombol kembali

``` text
┌─────────────────────────────────────────────────────────────┐
│ ✓ Data terakhir diperbarui pada [tanggal] setelah Daily     │
│   Closing berhasil disimpan.                                │
└─────────────────────────────────────────────────────────────┘

                                      [← Kembali ke Beranda]
```

-   Tampilkan waktu/tanggal pembaruan terakhir jika tersedia.
-   Pesan pembaruan hanya menyatakan Daily Closing berhasil disimpan
    jika status tersebut benar.
-   Tombol `Kembali ke Beranda` mengarah ke Dashboard US-05A.

------------------------------------------------------------------------

## 4. Urutan Konten Desktop

Urutan dari atas ke bawah:

1.  Header halaman dan breadcrumb.
2.  Judul `Ringkasan Kelayakan Usaha` beserta deskripsi dan maskot.
3.  Tiga kartu indikator: Health Score, Grade Kelayakan, Data
    Confidence.
4.  Area bawah dua kolom:
    -   Kiri: Perkembangan Skor.
    -   Kanan: Apa Arti Ini?
5.  Baris informasi pembaruan dan tombol kembali ke Beranda.

Pertahankan bahasa visual dashboard SLIKU: sidebar teal gelap, latar
cream, kartu putih dengan sudut membulat, aksen hijau/teal, tipografi
dan ikon yang konsisten.

------------------------------------------------------------------------

## 5. Interaksi dan Perilaku

  -----------------------------------------------------------------------
  Elemen                  Aksi pengguna           Perilaku sistem
  ----------------------- ----------------------- -----------------------
  Card/akses Daily        Klik                    Membuka halaman detail
  Closing di Beranda                              US-15 sesuai alur
                                                  navigasi yang
                                                  disepakati

  Ikon informasi pada     Klik/hover              Menampilkan tooltip
  kartu                                           penjelasan indikator

  Dropdown periode grafik Pilih periode           Memperbarui rentang
                                                  data grafik jika data
                                                  tersedia

  Panel "Apa Arti Ini?"   Klik                    Membuka atau menutup
                                                  penjelasan

  Tombol "Kembali ke      Klik                    Kembali ke Dashboard
  Beranda"                                        US-05A
  -----------------------------------------------------------------------

Tidak perlu menambahkan alur otorisasi QRIS/POS pada halaman ini. Proses
koneksi sumber data merupakan alur US-13; halaman US-15 hanya
menampilkan level Data Confidence yang dihasilkan berdasarkan data yang
tersedia.

------------------------------------------------------------------------

## 6. State yang Perlu Disiapkan

### A. Data tersedia

-   Tampilkan nilai Health Score.
-   Tampilkan Grade Kelayakan.
-   Tampilkan Data Confidence.
-   Tampilkan grafik jika data historis tersedia.
-   Tampilkan tanggal pembaruan terakhir.

### B. Data belum cukup

-   Jangan menampilkan nilai skor atau grade seolah-olah sudah valid.
-   Tampilkan keterangan bahwa data belum cukup untuk menghasilkan
    penilaian.
-   Tampilkan Data Confidence sesuai kondisi data yang sebenarnya.
-   Jangan mengarang nilai atau status.

### C. Grafik belum memiliki riwayat

-   Kartu indikator tetap dapat ditampilkan jika nilai terkini tersedia.
-   Area grafik menampilkan empty state, misalnya:
    `Belum ada riwayat skor untuk periode ini`.
-   Jangan menggunakan titik grafik dummy sebagai data aktual.

### D. Gagal memuat data

-   Tampilkan pesan bahwa data belum berhasil dimuat.
-   Sediakan aksi coba lagi.
-   Jangan mengganti kegagalan pemuatan dengan angka contoh.

------------------------------------------------------------------------

## 7. Catatan Implementasi untuk Vibe Coder

1.  **Jangan mengubah Dashboard US-05A.** Halaman Beranda yang sudah ada
    tetap dipertahankan.
2.  **Jangan menambah menu sidebar.** Gunakan struktur navigasi yang
    sudah tersedia.
3.  Buat US-15 sebagai halaman detail/subhalaman, bukan dashboard baru.
4.  Gunakan kembali komponen global: sidebar, header, breadcrumb, profil
    usaha, warna, tipografi, tombol, dan gaya card.
5.  Jadikan tiga indikator utama sebagai fokus halaman.
6.  Nilai `785`, `Grade B`, dan `V3` pada mockup hanya contoh visual.
    Hubungkan ke data aplikasi atau gunakan placeholder yang jelas pada
    tahap prototipe.
7.  Jangan membuat rumus Health Score, aturan Grade, atau aturan
    perubahan Data Confidence sendiri apabila belum ditentukan dalam
    spesifikasi produk.
8.  Grafik harus menggunakan data historis aktual. Jika belum ada,
    tampilkan empty state.
9.  Pastikan halaman tetap nyaman digunakan pada layar lebih kecil:
    kartu indikator dapat ditumpuk, lalu grafik dan panel penjelasan
    ditampilkan vertikal.
10. Tombol kembali harus mengembalikan pengguna ke Beranda US-05A tanpa
    membuat duplikasi layout atau menu.

------------------------------------------------------------------------

## 8. Checklist Kesesuaian

-   [ ] Beranda US-05A tidak berubah.
-   [ ] Sidebar tetap hanya memiliki lima menu yang sudah ada.
-   [ ] US-15 dibuka sebagai halaman detail melalui alur yang
    disepakati.
-   [ ] Health Score ditampilkan.
-   [ ] Grade Kelayakan ditampilkan.
-   [ ] Data Confidence ditampilkan.
-   [ ] Grafik perkembangan skor tersedia jika data historis ada.
-   [ ] Penjelasan ketiga indikator tersedia.
-   [ ] Nilai contoh tidak dianggap sebagai data produksi.
-   [ ] Tombol kembali menuju Beranda US-05A.

------------------------------------------------------------------------

**Acuan visual:** desain halaman
`Detail Daily Closing — Ringkasan Kelayakan Usaha` yang telah disepakati
pada percakapan ini. Dokumen ini menjelaskan struktur wireframe dan
perilaku UI; aturan perhitungan skor, pemetaan grade, dan validasi
confidence tetap mengikuti spesifikasi produk/backend.
