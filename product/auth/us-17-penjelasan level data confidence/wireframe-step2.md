# Wireframe US-17(2) — Popup Mengenal Level Confidence dengan Tombol Buat Paspor SLIKU

> **Konteks:** US-17(2) merupakan state popup/modal penjelasan Confidence yang tampil di atas halaman **US-17(1) — Credit Scoring**. Halaman latar tetap US-17(1), bukan halaman baru.
>
> **Penyesuaian dari desain sebelumnya:** tombol **“Lihat Detail”** pada card **Detail Penilaian** di halaman latar diganti menjadi **“Buat Paspor SLIKU”**, mengikuti keputusan desain US-17(1) untuk integrasi US-20. Popup Confidence tetap dipertahankan.

---

## 1. Hubungan US-17(1), US-17(2), US-18, dan US-20

- **US-17(1) — Credit Scoring:** halaman utama yang menampilkan Skor Kesehatan, Confidence, Grade, dan Detail Penilaian.
- **US-17(2) — Mengenal Level Confidence:** popup penjelasan level Confidence yang muncul di atas US-17(1).
- **US-18 — Detail 5 Faktor Skor:** dibuka dengan memilih card Skor Kesehatan pada halaman US-17(1).
- **US-20 — Generate Paspor SLIKU:** dimulai dari tombol Buat Paspor SLIKU pada card Detail Penilaian di halaman US-17(1). Jika syarat hari terpenuhi, sistem memuat preview PDF.

Alur:
```text
US-17(1) — Credit Scoring
   ├── Klik ikon informasi pada Confidence
   │      └──> US-17(2) — Popup Mengenal Level Confidence
   │               └── Tutup / Mengerti → kembali ke US-17(1)
   │
   ├── Klik card Skor Kesehatan
   │      └──> US-18 — Detail 5 Faktor Skor
   │
   └── Klik “Buat Paspor SLIKU”
          └──> US-20 — Generate Paspor / Preview PDF
                 (jika syarat hari terpenuhi)
```

**Penting:** US-17(2) bukan halaman terpisah dan bukan bagian dari sidebar. Popup hanya menjelaskan arti level Confidence, sementara halaman US-17(1) tetap menjadi background.

---

## 2. Tujuan wireframe

Mempertahankan desain dan fungsi popup **Mengenal Level Confidence** seperti yang sudah disetujui, sekaligus memastikan halaman US-17(1) di belakang popup sudah menggunakan tombol **Buat Paspor SLIKU**.

Perubahan yang diperlukan hanya:
1. Ganti tombol **Lihat Detail** menjadi **Buat Paspor SLIKU** pada card Detail Penilaian di background.
2. Pertahankan popup Confidence, isi penjelasan level C1–C4, tombol Mengerti, dan tombol tutup (X).
3. Pastikan hanya menu **Credit Scoring** yang aktif/highlight pada sidebar.
4. Jangan mengubah susunan utama halaman atau desain popup.

---

## 3. Wireframe low-fidelity

```text
┌──────────────────────┬─────────────────────────────────────────────────────────────────────┐
│ LOGO SLIKU           │  ← Kembali ke Beranda                          🔔   Warung Maju  ▾ │
│                      ├─────────────────────────────────────────────────────────────────────┤
│  Beranda             │  Credit Scoring                                      Maskot Ciku   │
│  Daily Closing       │  Penilaian kesehatan usaha Anda berdasarkan data terbaru.           │
│  Profil Usaha        │                                                                     │
│  Riwayat             │  ┌────────────────┐ ┌────────────────┐ ┌────────────────┐           │
│  [Credit Scoring]    │  │ Skor Kesehatan│ │ Confidence     │ │ Grade          │           │
│                      │  │ 785 / 1.000   │ │ C2             │ │ B              │           │
│                      │  │ Kategori Baik │ │   (ikon i)     │ │                │           │
│                      │  └────────────────┘ └────────────────┘ └────────────────┘           │
│                      │                                                                     │
│                      │  ┌─────────────────────────────────────────────────────────────┐  │
│                      │  │ Detail Penilaian                                             │  │
│                      │  │ [Grafik Radar]  │ Ringkasan Hasil Analisis                  │  │
│                      │  │                 │ ✓ Stabilitas omzet...                     │  │
│                      │  │                 │ ✓ Arus kas...                             │  │
│                      │  │                 │ ✓ Risiko kredit...                        │  │
│                      │  │                 │                    [Buat Paspor SLIKU →]  │  │
│                      │  └─────────────────────────────────────────────────────────────┘  │
│                      │                                                                     │
│                      │       ┌──────────────────────────────────────────────────┐          │
│                      │       │  (i)  Mengenal Level Confidence               X  │          │
│                      │       │                                                  │          │
│                      │       │  Confidence menunjukkan tingkat kepercayaan     │          │
│                      │       │  terhadap kelengkapan dan kualitas data usaha   │          │
│                      │       │  yang digunakan dalam analisis.                  │          │
│                      │       │  ──────────────────────────────────────────────  │          │
│                      │       │  C1  Kepercayaan Rendah                          │          │
│                      │       │      Data masih sangat terbatas.                 │          │
│                      │       │                                                  │          │
│                      │       │  C2  Kepercayaan Cukup                           │          │
│                      │       │      Data sudah tersedia, tetapi masih           │          │
│                      │       │      membutuhkan kelengkapan.                    │          │
│                      │       │                                                  │          │
│                      │       │  C3  Kepercayaan Tinggi                          │          │
│                      │       │      Data relatif lengkap dan konsisten.         │          │
│                      │       │                                                  │          │
│                      │       │  C4  Kepercayaan Sangat Tinggi                   │          │
│                      │       │      Data sangat lengkap dan memiliki            │          │
│                      │       │      tingkat konsistensi tinggi.                 │          │
│                      │       │  ──────────────────────────────────────────────  │          │
│                      │       │               [       Mengerti       ]           │          │
│                      │       └──────────────────────────────────────────────────┘          │
└──────────────────────┴─────────────────────────────────────────────────────────────────────┘
```

*Wireframe ini menggambarkan popup sebagai overlay di atas US-17(1). Background dibuat redup/tertutup overlay saat popup tampil. Tombol Buat Paspor SLIKU berada di card Detail Penilaian pada background, bukan di dalam popup.*

---

## 4. Spesifikasi komponen popup US-17(2)

### A. Overlay / background

- Tampilkan halaman US-17(1) sebagai background.
- Beri lapisan gelap/transparan pada background agar fokus pengguna tertuju ke popup.
- Jangan mengubah posisi atau ukuran card halaman utama hanya karena popup muncul.
- Sidebar tetap terlihat di belakang overlay.
- **Hanya Credit Scoring yang aktif/highlight.** Beranda, Daily Closing, Profil Usaha, dan Riwayat harus tampil normal/tidak aktif.

### B. Header popup

| Elemen | Ketentuan |
|---|---|
| Ikon informasi | Ikon informasi dengan lingkaran/aksen hijau muda sesuai visual SLIKU. |
| Judul | `Mengenal Level Confidence`. |
| Tombol tutup (X) | Menutup popup dan kembali ke tampilan US-17(1). |

### C. Deskripsi popup

Gunakan teks:
> Confidence menunjukkan tingkat kepercayaan terhadap kelengkapan dan kualitas data usaha yang digunakan dalam analisis.

### D. Daftar level Confidence

Tampilkan empat level berikut sesuai urutan dan istilah pada desain:

| Level | Judul | Deskripsi |
|---|---|---|
| C1 | Kepercayaan Rendah | Data masih sangat terbatas. |
| C2 | Kepercayaan Cukup | Data sudah tersedia, tetapi masih membutuhkan kelengkapan. |
| C3 | Kepercayaan Tinggi | Data relatif lengkap dan konsisten. |
| C4 | Kepercayaan Sangat Tinggi | Data sangat lengkap dan memiliki tingkat konsistensi tinggi. |

- Gunakan badge/label C1, C2, C3, dan C4 dengan gradasi/variasi warna hijau-toska sesuai desain yang disetujui.
- Pertahankan penekanan visual pada level yang sedang ditampilkan di card Confidence halaman utama jika desain produk memang menghendakinya. Jangan mengubah definisi atau deskripsi level.

### E. Tombol Mengerti

- Label tombol: **Mengerti**.
- Tombol berada di bagian bawah popup dan menggunakan gaya tombol utama SLIKU.
- Saat ditekan, popup ditutup dan pengguna kembali melihat US-17(1).
- Tombol ini tidak menjalankan generate Paspor dan tidak mengarahkan ke US-20.

---

## 5. Penyesuaian tombol Buat Paspor SLIKU pada background US-17(1)

Walaupun popup sedang terbuka, halaman background harus sudah mencerminkan revisi US-17(1) yang disepakati.

### Posisi dan tampilan

- Pada card **Detail Penilaian**, ganti tombol **Lihat Detail** menjadi **Buat Paspor SLIKU**.
- Pertahankan posisi tombol di area kanan bawah card Detail Penilaian, yaitu posisi tombol sebelumnya.
- Gunakan ikon dokumen dan indikator panah jika sesuai dengan desain US-17(1).
- Jangan memindahkan tombol ke dalam popup.
- Jangan menambahkan card Paspor baru.

### Perilaku

- Jika syarat hari belum terpenuhi, tombol pada halaman utama berada dalam kondisi nonaktif dan dapat disertai keterangan bahwa Paspor tersedia setelah syarat hari terpenuhi.
- Jika syarat hari terpenuhi, tombol aktif. Saat ditekan pada tampilan normal US-17(1), sistem menjalankan proses US-20 dan memuat preview PDF.
- Saat popup US-17(2) sedang terbuka, interaksi dengan background tidak dilakukan. Pengguna perlu menutup popup terlebih dahulu.

**Catatan:** jumlah minimum hari belum disebutkan pada AC US-20. Jangan mengarang atau hard-code angka hari.

---

## 6. Interaksi dan navigasi

| Aksi pengguna | Hasil yang diharapkan |
|---|---|
| Klik ikon informasi pada card Confidence di US-17(1) | Popup US-17(2) terbuka. |
| Klik tombol X | Popup ditutup, kembali ke US-17(1). |
| Klik tombol Mengerti | Popup ditutup, kembali ke US-17(1). |
| Klik area Skor Kesehatan setelah popup ditutup | Masuk ke US-18 — Detail 5 Faktor Skor. |
| Klik Buat Paspor SLIKU setelah popup ditutup dan syarat hari terpenuhi | Menjalankan US-20 dan memuat preview PDF. |
| Klik Buat Paspor ketika syarat hari belum terpenuhi | Tidak menjalankan generate PDF; tombol nonaktif. |

---

## 7. Acceptance Criteria / perilaku yang perlu dijaga

1. **Given** pengguna berada di US-17(1), **when** ikon informasi pada Confidence ditekan, **then** popup US-17(2) tampil di atas halaman yang sama.
2. **Given** popup US-17(2) tampil, **then** background tetap halaman US-17(1) dengan overlay gelap.
3. **Given** popup tampil, **then** isi penjelasan C1, C2, C3, dan C4 ditampilkan sesuai teks yang ditentukan.
4. **Given** pengguna menekan X atau Mengerti, **then** popup tertutup dan halaman US-17(1) kembali terlihat.
5. **Given** halaman US-17(1) ditampilkan sebagai background, **then** tombol pada card Detail Penilaian berlabel **Buat Paspor SLIKU**, bukan Lihat Detail.
6. **Given** pengguna menutup popup dan syarat hari US-20 terpenuhi, **when** tombol Buat Paspor SLIKU ditekan, **then** sistem memuat preview PDF.
7. **Given** pengguna berada pada tampilan US-17(2), **then** hanya Credit Scoring yang aktif/highlight di sidebar.
8. **Given** popup ditutup, **then** pengguna tetap berada pada halaman US-17(1), bukan diarahkan ke halaman lain.

---

## 8. Arahan implementasi untuk Vibe Code

1. Implementasikan US-17(2) sebagai **modal/popup overlay** yang dipanggil dari ikon informasi pada card Confidence di US-17(1). Jangan membuat route/halaman sidebar baru untuk popup ini.
2. Pertahankan halaman US-17(1) sebagai background dan jangan membuat salinan layout baru untuk US-17(2).
3. Pertahankan bentuk, ukuran, posisi, isi, dan gaya popup sesuai desain screenshot US-17(2) yang diberikan.
4. Pertahankan deskripsi Confidence dan definisi level C1–C4 sesuai teks pada wireframe ini.
5. Pada background US-17(1), pastikan tombol **Lihat Detail** sudah diganti menjadi **Buat Paspor SLIKU** pada posisi yang sama di card Detail Penilaian.
6. Pastikan card Skor Kesehatan tetap menjadi akses ke US-18.
7. Pastikan tombol Buat Paspor SLIKU tetap menjadi akses ke proses US-20 setelah popup ditutup dan syarat hari terpenuhi.
8. Sidebar global tidak berubah dan **hanya Credit Scoring yang aktif**. Jangan memberi highlight pada Beranda.
9. Jangan menambahkan menu sidebar atau card baru untuk Paspor SLIKU.
10. Jangan menetapkan sendiri jumlah minimum hari untuk generate Paspor; gunakan ketentuan produk/backend setelah ditetapkan.
11. Tombol X dan Mengerti hanya menutup popup. Keduanya tidak boleh memicu navigasi ke US-18 atau proses generate Paspor.

---

## 9. Ringkasan keputusan desain

| Aspek | Keputusan |
|---|---|
| ID desain | US-17(2) |
| Bentuk | Popup/modal overlay di atas US-17(1) |
| Judul popup | Mengenal Level Confidence |
| Isi popup | Penjelasan Confidence dan level C1–C4 |
| Tombol popup | X dan Mengerti — keduanya menutup popup |
| Background | Halaman US-17(1) Credit Scoring |
| Tombol pada Detail Penilaian background | Buat Paspor SLIKU |
| Akses US-18 | Card Skor Kesehatan |
| Akses US-20 | Tombol Buat Paspor SLIKU pada Detail Penilaian |
| Sidebar aktif | Hanya Credit Scoring |
| Menu sidebar baru | Tidak ada |
| Perubahan layout | Minimal; pertahankan desain yang telah disetujui |
