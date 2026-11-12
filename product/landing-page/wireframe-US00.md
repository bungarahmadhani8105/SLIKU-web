# Wireframe & Spesifikasi Desain Landing Page SLIKU (Landscape)

Dokumen ini memuat rancangan *wireframe* (kerangka tata letak) untuk halaman utama (*landing page*) **SLIKU** dalam orientasi **landscape (desktop)** yang diselaraskan dengan panduan identitas visual (*SLIKU Brand Guideline*).

---

## 1. Visualisasi Struktur Wireframe (Desktop 1440px)

```text
+---------------------------------------------------------------------------------------------------+
| [Logo SLIKU]      Beranda      Paspor SLIKU      Cara Kerja      Manfaat      [Masuk]  [Mulai]  |  <- Header
+---------------------------------------------------------------------------------------------------+
|                                                                                                   |
|  [Eyebrow Tagline: Know Your Limits. Unlock Your Growth.]                                         |
|                                                                                                   |
|  Usahamu sehat?                                    +-------------------------------------------+  |
|  Kenali lewat [Paspor SLIKU.]                      |                                           |  |
|                                                    |     [Ilustrasi / Dashboard Preview        |  |
|  Catat uang masuk dan keluar dengan mudah.         |      Paspor SLIKU & Grafik Arus Kas]      |  |
|  SLIKU mengubahnya jadi laporan kesiapan usaha     |                                           |  |
|  yang rapi untuk dibagikan ke bank.                +-------------------------------------------+  |
|                                                                 [Maskot Ciku Guide]               |  |
|  [ Tombol Mulai Sekarang ]    [ Masuk Akun ]                                                      |  |
|                                                                                                   |
+---------------------------------------------------------------------------------------------------+
|  [ 1. Catat Transaksi ]  |  [ 2. Cek Kesehatan Usaha ]  |  [ 3. Terbit Paspor ]  [ Buat Sekarang ]  |  <- Floating Bar
+---------------------------------------------------------------------------------------------------+
|                                                                                                   |
|  Manfaat Utama SLIKU                                                                              |
|                                                                                                   |
|  +--------------------+  +-----------------------+  +--------------------+  +------------------+  |
|  | Promo / Highlight  |  | 1. Gratis Tanpa Biaya |  | 2. Bahasa Sederhana|  | 3. Siap ke Bank  |  |
|  |                    |  |                       |  |                    |  |                  |  |
|  | "Tunjukkan potensi |  | Catat transaksi dan   |  | Tidak perlu paham  |  | Jejak transaksi  |  |
|  | usahamu dengan     |  | buat Paspor SLIKU     |  | akuntansi rumit,   |  | terangkum dalam  |  |
|  | data nyata."       |  | tanpa biaya.          |  | ditemani Ciku.     |  | format resmi.    |  |
|  +--------------------+  +-----------------------+  +--------------------+  +------------------+  |
|                                                                                                   |
+---------------------------------------------------------------------------------------------------+
|  [ 3 Menit Mulai ]            [ Paspor SLIKU Resmi ]              [ Kendali Penuh Oleh Anda ]     |  <- Trust Strip
+---------------------------------------------------------------------------------------------------+
```

---

## 2. Rincian Komponen Per Bagian

### A. Header & Navigasi Atas
* **Posisi Kiri**: Logo primer SLIKU (ikon pita huruf **S** dengan grafik batang dan dokumen + teks `SLIKU`) dengan penerapan ruang bebas (*clear space*) minimal seukuran tinggi huruf `x`.
* **Posisi Tengah**: Menu navigasi horizontal (*Beranda*, *Paspor SLIKU*, *Cara Kerja*, *Manfaat*, *Tentang Kami*) menggunakan font **Plus Jakarta Sans** (*SemiBold*).
* **Posisi Kanan**: Tombol sekunder **Masuk** (border *Rhino* `#0D3243`) dan tombol utama **Mulai Gratis** (latar *Light Olive* `#B4BD62`, teks *Rhino* `#0D3243`).

### B. Hero Section (Grid 12 Kolom Asimetris)
* **Kolom Kiri (5 Kolom — Konten & Aksi)**:
  * *Eyebrow Badge*: Tagline resmi `"Know Your Limits. Unlock Your Growth."` di atas latar *Barley* (`#FFF5D1`).
  * *Headline (H1)*: `"Usahamu sehat? Kenali lewat Paspor SLIKU."` (*Plus Jakarta Sans ExtraBold*, warna *Rhino* `#0D3243` dengan sorotan stabilo *Light Olive* `#B4BD62`).
  * *Sub-headline (Body)*: Penjelasan ringkas fungsi pencatatan arus kas menjadi laporan kesiapan usaha bagi perbankan.
  * *CTA Group*: Tombol utama **Mulai Sekarang** (*Light Olive* `#B4BD62`) dan tombol **Masuk Akun** (*Rhino* `#0D3243`).
* **Kolom Kanan (7 Kolom — Visual & Maskot)**:
  * *Organic Backdrop*: Bentuk organik membulat dengan gradasi lembut *Barley* (`#FFF5D1`) dan *Neptune Tint* (`#E8F2EB`).
  * *Dashboard Preview Card*: Pratinjau interaktif dokumen **Paspor SLIKU** yang menampilkan metrik arus kas bersih, konsistensi catatan, skor kesiapan usaha, serta grafik batang 6 bulan terakhir.
  * *Kartu Pemandu Maskot Ciku*: Ditempatkan di sudut kiri bawah kartu pratinjau (maksimal 1 Ciku per layar, tidak menutupi tombol utama) dengan sapaan ramah dan menenangkan: *"Halo, aku Ciku! Aku temani kamu dari catatan pertama sampai Paspor SLIKU siap."*

### C. Floating Horizontal Action Bar
* Mengadaptasi pola *floating search bar* menjadi ringkasan alur kerja 3 langkah:
  1. **Catat Transaksi**: Uang masuk dan keluar harian.
  2. **Cek Kesehatan Usaha**: Analisis arus kas otomatis.
  3. **Terbit Paspor SLIKU**: Laporan siap dibagikan ke bank.
* Dilengkapi tombol pintasan **Buat Paspor Sekarang** di ujung kanan.

### D. Bento Grid & Kartu Manfaat Utama
* **Kartu Sorotan Kiri (4 Kolom)**: Latar belakang gelap **Rhino** (`#0D3243`) dengan aksen **Light Olive** (`#B4BD62`) yang menegaskan posisi produk: *"Melengkapi SLIK, bukan pengganti."*
* **Tiga Kartu Manfaat (8 Kolom)**:
  1. **Gratis Tanpa Biaya** (Latar *Barley* `#FFF5D1`): Pencatatan transaksi dan pembuatan Paspor SLIKU tanpa biaya langganan.
  2. **Bahasa Sederhana** (Latar *Neptune Tint* `#E8F2EB`): Penyajian laporan yang mudah dipahami pemilik usaha tanpa istilah akuntansi rumit.
  3. **Kredibel & Terstruktur** (Latar *Light Olive Tint* `#F0F2E0`): Format standar yang siap dibagikan kepada lembaga keuangan.

### E. Footer / Trust Strip
* Baris ringkasan kepercayaan di bagian paling bawah yang menampilkan tiga pilar utama: **3 Menit Mulai Catatan Pertama**, **Paspor SLIKU (Laporan Kesiapan Usaha)**, dan **Kendali Penuh Data Oleh Pengguna**.

---

## 3. Referensi Palet Warna & Tipografi (Brand Guideline)

| Elemen | Nama Token | Kode HEX | Penggunaan Utama |
| :--- | :--- | :--- | :--- |
| **Warna Primer** | Rhino | `#0D3243` | Teks utama, tombol sekunder, kartu sorotan |
| **Latar Dominan** | Barley | `#FFF5D1` | Latar belakang utama yang hangat dan ramah |
| **Aksen Grafik & Status** | Neptune | `#8EBD9D` | Grafik arus kas, indikator kesiapan, kartu manfaat |
| **Aksen Tombol & Sorotan** | Light Olive | `#B4BD62` | Tombol aksi utama (*CTA*), sorotan judul |
| **Tipografi Utama** | Plus Jakarta Sans | — | *ExtraBold* (Judul), *Bold* (Sub-judul/Tombol), *Regular* (Body) |