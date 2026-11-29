# Wireframe US-20 — Generate Paspor SLIKU

> **Prioritas:** Must  
> **Ukuran:** L  
> **Fitur induk:** Credit Scoring  
> **Titik masuk:** Tombol **Buat Paspor SLIKU** pada halaman US-17(1) — Credit Scoring  
> **Output utama:** Preview dokumen PDF Paspor SLIKU

## 1. User Story

Sebagai pengguna, saya ingin menghasilkan laporan Paspor SLIKU berisi ringkasan skor dan tren, agar saya memiliki dokumen resume finansial.

## 2. Tujuan dan ruang lingkup

US-20 memungkinkan pengguna membuat dokumen resume finansial berdasarkan data usaha yang sudah tersedia di SLIKU. Sistem harus memeriksa terlebih dahulu jumlah hari Data Closing aktif milik pengguna.

- Jika syarat minimum hari belum terpenuhi, sistem menampilkan pesan bahwa syarat belum terpenuhi.
- Jika syarat minimum hari terpenuhi, sistem mengambil data yang dibutuhkan, membuat PDF, lalu menampilkan preview dokumen.
- Dari preview, pengguna dapat mengunduh PDF ke perangkat atau membagikan Paspor kepada mitra keuangan.

**Penting:** US-20 merupakan kelanjutan dari fitur Credit Scoring. Jangan menambahkan menu Paspor SLIKU pada sidebar. Pengguna memulai proses dari tombol **Buat Paspor SLIKU** pada US-17(1).

## 3. Hubungan dengan user flow dan fitur terkait

```text
US-17(1) — Credit Scoring
        |
        | Klik “Buat Paspor SLIKU”
        v
US-20 — Validasi jumlah hari Data Closing aktif
        |
        v
  Syarat minimum hari terpenuhi?
        |
        | Tidak
        +----> Tampilkan pesan syarat belum terpenuhi
        |      (pengguna kembali ke halaman sebelumnya)
        |
        | Ya
        v
Ambil data yang diperlukan:
- Ringkasan Skor (US-15)
- Level Confidence (US-17)
- 5 Faktor (US-18)
- Tren 30 Hari (US-16)
        |
        v
Render dan hasilkan dokumen PDF Paspor SLIKU
        |
        v
Tampilkan preview PDF di layar
        |
        v
Pengguna memilih Unduh / Bagikan?
        |                         |
        | Ya                      | Tidak
        v                         v
Simpan PDF ke perangkat       Selesai
atau bagikan ke mitra         (preview tetap aktif)
keuangan
        |
        v
Selesai
```

**Catatan alur:** flow yang diberikan menyebut pengguna dapat membuka menu Paspor SLIKU atau menekan tombol Buat Paspor. Pada implementasi desain yang telah disepakati, akses utama yang digunakan adalah tombol **Buat Paspor SLIKU** dari US-17(1), bukan menu sidebar baru.

---

## 4. Struktur halaman US-20

Halaman US-20 ditampilkan setelah sistem berhasil memvalidasi syarat hari, mengambil data, dan menghasilkan PDF.

Komponen utama:
1. Header halaman dengan navigasi kembali ke Credit Scoring.
2. Judul **Paspor SLIKU** dan deskripsi singkat.
3. Banner status bahwa Paspor berhasil dibuat.
4. Area preview PDF dengan kontrol dokumen.
5. Panel aksi **Simpan Dokumen** yang berisi tombol Unduh PDF dan Bagikan Paspor.

### Wireframe low-fidelity — kondisi preview berhasil

```text
┌──────────────────────┬────────────────────────────────────────────────────────────────────────┐
│ LOGO SLIKU           │  ← Kembali ke Credit Scoring                 🔔   Warung Maju  ▾       │
│                      ├────────────────────────────────────────────────────────────────────────┤
│  Beranda             │                                                                        │
│  Daily Closing       │  Paspor SLIKU                                                          │
│  Profil Usaha        │  Resume finansial usaha Anda berdasarkan data terbaru.                 │
│  Riwayat             │                                                   Ilustrasi Ciku       │
│  [Credit Scoring]    │                                                                        │
│                      │  ┌──────────────────────────────────────────────────────────────────┐  │
│                      │  │ ✓ Paspor SLIKU berhasil dibuat                                   │  │
│                      │  │   Data usaha memenuhi syarat hari Closing aktif.                 │  │
│                      │  └──────────────────────────────────────────────────────────────────┘  │
│                      │                                                                        │
│                      │  ┌───────────────────────────────────────────────┐  ┌───────────────┐ │
│                      │  │ TOOLBAR PREVIEW PDF                           │  │ Simpan Dokumen│ │
│                      │  │ 📄 Paspor_SLIKU_[NamaUsaha].pdf               │  │               │ │
│                      │  │ Halaman 1/1   −   100%   +   ⛶   ⬇           │  │ Simpan dokumen│ │
│                      │  ├───────────────────────────────────────────────┤  │ atau bagikan  │ │
│                      │  │                                               │  │ kepada mitra  │ │
│                      │  │             LOGO SLIKU                        │  │ keuangan.     │ │
│                      │  │                                               │  │               │ │
│                      │  │             PASPOR SLIKU                      │  │ ┌───────────┐ │ │
│                      │  │             Resume Finansial Usaha             │  │ │ Unduh PDF │ │ │
│                      │  │                                               │  │ └───────────┘ │ │
│                      │  │  Nama Usaha                 Nomor Paspor       │  │               │ │
│                      │  │  Tanggal diterbitkan        Masa berlaku       │  │ ┌───────────┐ │ │
│                      │  │                                               │  │ │ Bagikan   │ │ │
│                      │  │  ┌────────┬────────┬──────────┬────────┐      │  │ │ Paspor    │ │ │
│                      │  │  │ Skor   │Kategori│Confidence│ Grade  │      │  │ └───────────┘ │ │
│                      │  │  └────────┴────────┴──────────┴────────┘      │  │               │ │
│                      │  │                                               │  └───────────────┘ │
│                      │  │  5 FAKTOR PENILAIAN       TREN 30 HARI         │                    │
│                      │  │  Stabilitas Omzet  ━━━    [Grafik tren]       │                    │
│                      │  │  Profitabilitas    ━━━                        │                    │
│                      │  │  Pertumbuhan      ━━━                         │                    │
│                      │  │  Kesehatan Arus Kas━━                         │                    │
│                      │  │  Kelengkapan Data ━━━                         │                    │
│                      │  │                                               │                    │
│                      │  └───────────────────────────────────────────────┘                    │
└──────────────────────┴────────────────────────────────────────────────────────────────────────┘
```

*Wireframe bersifat low-fidelity. Proporsi panel dan isi dokumen mengikuti desain visual US-20 yang disepakati. Preview PDF merupakan dokumen yang dirender sistem, bukan sekadar gambar dekoratif.*

---

## 5. Spesifikasi komponen halaman

### A. Sidebar global SLIKU

Gunakan sidebar yang sama dengan halaman Credit Scoring sebelumnya.

| Menu | Tampilan |
|---|---|
| Beranda | Normal / tidak aktif |
| Daily Closing | Normal / tidak aktif |
| Profil Usaha | Normal / tidak aktif |
| Riwayat | Normal / tidak aktif |
| Credit Scoring | Aktif / highlight |

Ketentuan:
- Hanya **Credit Scoring** yang aktif.
- Jangan menambahkan menu Paspor SLIKU pada sidebar.
- Pertahankan logo, identitas visual, profil usaha, dan tombol Keluar sesuai komponen global SLIKU.

### B. Header halaman

| Elemen | Konten / perilaku |
|---|---|
| Tombol kembali | `Kembali ke Credit Scoring`; kembali ke halaman US-17(1). |
| Judul | `Paspor SLIKU`. |
| Deskripsi | `Resume finansial usaha Anda berdasarkan data terbaru.` |
| Notifikasi | Gunakan komponen notifikasi global. |
| Profil usaha | Tampilkan nama usaha yang sedang aktif. |
| Ilustrasi Ciku | Gunakan gaya maskot dan ilustrasi yang konsisten dengan halaman Credit Scoring. |

### C. Banner status berhasil

Tampilkan setelah PDF berhasil dibuat dan preview berhasil dimuat.

Teks utama:
- **Paspor SLIKU berhasil dibuat**

Teks pendukung:
- **Data usaha Anda memenuhi syarat hari Closing aktif.**

Ketentuan:
- Gunakan tampilan sukses dengan aksen hijau/mint sesuai brand guideline.
- Banner hanya ditampilkan setelah proses generate berhasil.
- Jangan tampilkan banner sukses ketika PDF masih diproses atau gagal dibuat.

### D. Area preview PDF

Preview berada di panel utama sebelah kiri dan menjadi fokus utama halaman.

Toolbar preview:
- Nama file PDF, misalnya `Paspor_SLIKU_[NamaUsaha].pdf`.
- Indikator halaman dokumen.
- Kontrol zoom.
- Kontrol tampilan penuh jika didukung viewer.
- Kontrol unduh jika disediakan viewer.

Isi dokumen Paspor SLIKU mengikuti user flow yang diberikan:

1. **Identitas Paspor**
   - Logo SLIKU.
   - Judul Paspor SLIKU.
   - Subjudul Resume Finansial Usaha.
   - Nama usaha.
   - Nomor Paspor.
   - Tanggal diterbitkan.
   - Masa berlaku, jika memang ditetapkan oleh aturan produk.
   - QR code, hanya jika sistem memang menyediakan fungsi verifikasi melalui QR.

2. **Ringkasan skor**
   - Skor Kesehatan.
   - Kategori skor.
   - Level Confidence.
   - Grade.

3. **Lima faktor penilaian**
   - Tampilkan lima faktor dan nilai masing-masing sesuai data US-18.
   - Gunakan progress bar atau indikator visual yang mudah dibaca.

4. **Tren 30 hari**
   - Tampilkan grafik tren berdasarkan data US-16.
   - Gunakan rentang dan nilai aktual yang dikembalikan sistem.

**Ketentuan data:** semua skor, kategori, Confidence, Grade, nilai faktor, tren, tanggal, nomor Paspor, dan identitas usaha harus berasal dari data sistem. Angka pada desain visual hanya contoh dan tidak boleh di-hard-code.

### E. Panel Simpan Dokumen

Panel berada di sisi kanan area preview.

| Komponen | Ketentuan |
|---|---|
| Ikon | Ikon dokumen dengan aksen mint/toska. |
| Judul | `Simpan Dokumen`. |
| Deskripsi | `Simpan dokumen atau bagikan kepada mitra keuangan.` |
| Tombol utama | `Unduh PDF`. |
| Tombol sekunder | `Bagikan Paspor`. |

**Aksi Unduh PDF**
- Mengunduh file PDF Paspor SLIKU yang sedang ditampilkan.
- Nama file menggunakan pola yang konsisten, misalnya `Paspor_SLIKU_[NamaUsaha].pdf`.
- Pastikan file yang diunduh sama dengan dokumen pada preview.

**Aksi Bagikan Paspor**
- Memulai alur berbagi dokumen kepada mitra keuangan.
- Gunakan mekanisme berbagi yang didukung aplikasi/platform.
- Jika ada proses persetujuan atau pemilihan mitra, tampilkan langkah tersebut sebelum dokumen dibagikan.
- Jangan menganggap dokumen sudah terkirim sebelum sistem mengonfirmasi keberhasilan.

---

## 6. Kondisi halaman berdasarkan user flow

### Kondisi A — Syarat minimum hari belum terpenuhi

Terjadi setelah pengguna menekan **Buat Paspor SLIKU**, tetapi jumlah hari Data Closing aktif belum mencapai batas minimum.

Perilaku:
- Sistem menampilkan pesan **Syarat belum terpenuhi**.
- Jelaskan bahwa minimal hari Closing aktif belum tercapai.
- Jangan membuat atau menampilkan preview PDF.
- Pengguna dapat menutup pesan dan kembali ke halaman Credit Scoring.
- Jika sistem mengetahui jumlah hari aktual dan jumlah hari minimum, informasi tersebut dapat ditampilkan. Jangan mengarang angka minimum.

Wireframe kondisi belum memenuhi syarat:

```text
┌───────────────────────────────────────────────────────────────┐
│                                                               │
│          ┌─────────────────────────────────────────┐          │
│          │  (ikon informasi/peringatan)            │          │
│          │                                         │          │
│          │  Syarat Belum Terpenuhi                 │          │
│          │                                         │          │
│          │  Minimal hari Closing aktif belum       │          │
│          │  tercapai. Lengkapi aktivitas Daily     │          │
│          │  Closing untuk membuat Paspor SLIKU.    │          │
│          │                                         │          │
│          │             [ Mengerti ]                │          │
│          └─────────────────────────────────────────┘          │
│                                                               │
└───────────────────────────────────────────────────────────────┘
```

*Pesan ini mengikuti cabang “Tidak” pada decision syarat minimum hari di user flow. Copy final dan tombol penutup dapat disesuaikan dengan komponen pesan yang sudah digunakan SLIKU.*

### Kondisi B — Syarat minimum hari terpenuhi

Perilaku sesuai urutan:
1. Sistem mengambil ringkasan skor US-15.
2. Sistem mengambil Level Confidence US-17.
3. Sistem mengambil lima faktor US-18.
4. Sistem mengambil tren 30 hari US-16.
5. Sistem merender dan menghasilkan dokumen PDF.
6. Sistem menampilkan preview PDF di halaman US-20.
7. Pengguna dapat memilih Unduh PDF atau Bagikan Paspor.

### Kondisi C — Pengguna tidak mengunduh atau membagikan

- Preview PDF tetap terbuka dan aktif.
- Pengguna dapat membaca dokumen di layar.
- Alur berakhir pada kondisi **Selesai (Preview Paspor Aktif)** sesuai user flow.
- Jangan memaksa pengguna mengunduh atau membagikan dokumen.

### Kondisi D — Pengguna mengunduh atau membagikan

- Jika pengguna memilih unduh, simpan PDF ke perangkat.
- Jika pengguna memilih bagikan, jalankan proses berbagi kepada mitra keuangan.
- Setelah tindakan berhasil, pengguna tetap dapat melihat preview atau kembali sesuai perilaku aplikasi.
- Tampilkan konfirmasi hanya setelah sistem menerima hasil berhasil.

---

## 7. Interaksi dan navigasi

| Aksi pengguna / sistem | Hasil yang diharapkan |
|---|---|
| Pengguna menekan Buat Paspor SLIKU pada US-17(1) | Memulai proses US-20. |
| Sistem memvalidasi hari Closing aktif | Membandingkan jumlah hari aktif dengan syarat minimum yang ditetapkan produk. |
| Syarat minimum belum terpenuhi | Tampilkan pesan syarat belum terpenuhi; PDF tidak dibuat. |
| Syarat minimum terpenuhi | Sistem mengambil data skor, Confidence, lima faktor, dan tren 30 hari. |
| Sistem selesai merender PDF | Preview PDF ditampilkan pada halaman US-20. |
| Pengguna menekan Unduh PDF | File PDF disimpan ke perangkat. |
| Pengguna menekan Bagikan Paspor | Memulai alur berbagi ke mitra keuangan. |
| Pengguna tidak memilih unduh/bagikan | Preview tetap aktif di layar. |
| Pengguna menekan Kembali ke Credit Scoring | Kembali ke US-17(1). |

---

## 8. Acceptance Criteria

### AC utama dari user story

**Given** tombol **Buat Paspor** ditekan, **When** syarat hari terpenuhi, **Then** preview dokumen PDF berhasil dimuat.

### Kriteria pendukung berdasarkan user flow

1. Sistem memvalidasi jumlah hari Data Closing aktif milik pengguna dari database.
2. Jika syarat minimum hari belum terpenuhi, sistem menampilkan pesan bahwa syarat belum terpenuhi dan tidak membuat PDF.
3. Jika syarat terpenuhi, sistem mengambil ringkasan skor (US-15), Level Confidence (US-17), lima faktor (US-18), dan tren 30 hari (US-16).
4. Sistem merender dan menghasilkan dokumen resume finansial PDF Paspor SLIKU.
5. Setelah PDF berhasil dibuat, sistem menampilkan preview dokumen di layar.
6. Pengguna dapat mengunduh PDF ke perangkat.
7. Pengguna dapat membagikan PDF kepada mitra keuangan melalui mekanisme berbagi yang disediakan aplikasi.
8. Jika pengguna tidak mengunduh atau membagikan, preview tetap aktif di layar.
9. Tombol kembali mengarahkan pengguna ke halaman Credit Scoring.
10. Sidebar tetap menggunakan navigasi global SLIKU dan hanya Credit Scoring yang aktif.

---

## 9. Arahan implementasi untuk Vibe Code

1. Buat US-20 sebagai halaman lanjutan dari **US-17(1) — Credit Scoring**, bukan sebagai menu sidebar baru.
2. Titik masuk utama adalah tombol **Buat Paspor SLIKU** yang sudah ditempatkan pada card Detail Penilaian di US-17(1).
3. Pertahankan shell aplikasi SLIKU: sidebar, header, profil usaha, warna, tipografi, radius card, gaya tombol, dan ilustrasi maskot sesuai desain US sebelumnya.
4. Pada sidebar, hanya **Credit Scoring** yang aktif/highlight. Jangan memberi highlight pada Beranda.
5. Header US-20 menyediakan navigasi **Kembali ke Credit Scoring**.
6. Sebelum membuat dokumen, validasi jumlah hari Data Closing aktif dari database.
7. Gunakan batas minimum hari dari konfigurasi/aturan produk. Nilai minimum belum disebutkan secara eksplisit pada user story dan user flow; jangan menetapkan angka sendiri.
8. Jika syarat tidak terpenuhi, tampilkan pesan syarat belum terpenuhi dan jangan menampilkan preview PDF.
9. Jika syarat terpenuhi, ambil sumber data yang disebut user flow: skor US-15, Confidence US-17, lima faktor US-18, dan tren 30 hari US-16.
10. Render PDF dari data aktual, lalu tampilkan PDF menggunakan viewer/preview yang berfungsi.
11. Implementasikan Unduh PDF dan Bagikan Paspor sebagai aksi nyata. Jangan hanya membuat tombol dekoratif.
12. Jangan menampilkan status sukses sebelum PDF selesai dibuat dan preview berhasil dimuat.
13. Jangan mengarang nomor Paspor, QR code, tanggal berlaku, atau metadata lain. Tampilkan hanya jika sistem memiliki aturan dan data untuk mengisinya.
14. Angka dan identitas pada mockup adalah data contoh; jangan hard-code sebagai data pengguna.
15. Pastikan tampilan tetap responsif. Pada layar sempit, panel Simpan Dokumen dapat ditata di bawah preview tanpa menghilangkan fungsinya.

---

## 10. Konsistensi brand guideline SLIKU

- Gunakan palet utama teal/dark teal, mint, hijau, dan krem hangat seperti halaman Credit Scoring.
- Gunakan tipografi, bentuk card, border, shadow, dan radius yang sama dengan halaman US-17.
- Gunakan ilustrasi maskot Ciku dengan gaya visual yang sama.
- Gunakan ikon sederhana dan konsisten.
- Pertahankan ruang kosong yang cukup agar dokumen PDF mudah dibaca.
- Jangan menambahkan warna, gaya ilustrasi, komponen navigasi, atau pola layout yang keluar dari sistem desain SLIKU.

---

## 11. Ringkasan keputusan desain

| Aspek | Keputusan |
|---|---|
| ID | US-20 |
| Nama fitur | Generate Paspor SLIKU |
| Prioritas | Must |
| Ukuran | L |
| Halaman | Halaman Paspor SLIKU |
| Titik masuk | Tombol Buat Paspor SLIKU pada US-17(1) |
| Validasi awal | Jumlah hari Data Closing aktif dari database |
| Jika syarat belum terpenuhi | Tampilkan pesan; jangan buat PDF |
| Jika syarat terpenuhi | Ambil data, render PDF, tampilkan preview |
| Data dokumen | Skor US-15, Confidence US-17, 5 Faktor US-18, Tren 30 Hari US-16 |
| Aksi pengguna | Unduh PDF / Bagikan Paspor |
| Jika tidak ada aksi | Preview tetap aktif |
| Tombol kembali | Kembali ke Credit Scoring |
| Sidebar aktif | Hanya Credit Scoring |
| Menu sidebar baru | Tidak ada |
| Minimum hari | Belum ditentukan; gunakan aturan produk/backend |
| Data contoh | Tidak boleh di-hard-code |

---

## 12. Catatan yang masih perlu dipastikan oleh tim produk

Hal-hal berikut belum ditentukan secara eksplisit dalam user story/user flow yang diberikan. Implementasi sebaiknya mengikuti keputusan produk/backend, bukan asumsi:

- Berapa jumlah minimum hari Data Closing aktif?
- Apakah masa berlaku Paspor ditetapkan? Jika ya, berapa lama?
- Apakah Paspor memiliki nomor unik dan QR untuk verifikasi?
- Apakah berbagi Paspor dilakukan melalui tautan, unduhan lalu dibagikan manual, atau integrasi langsung ke mitra keuangan?
- Apakah pengguna dapat membuat ulang Paspor kapan saja setelah syarat terpenuhi, dan bagaimana versi dokumen sebelumnya ditangani?
