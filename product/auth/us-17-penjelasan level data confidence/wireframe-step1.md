# Wireframe US-17(1) — Credit Scoring (Integrasi Tombol Buat Paspor SLIKU)

> **Catatan ruang lingkup:** Dokumen ini menjelaskan penyesuaian wireframe halaman **US-17(1) — Credit Scoring** untuk menyediakan akses ke **US-20 — Generate Paspor SLIKU**. Perubahan dibuat seminimal mungkin dari desain US-17(1) yang sudah disetujui.

## 1. Konteks dan hubungan antarfitur

- **US-17(1):** halaman utama Credit Scoring yang menampilkan ringkasan skor kesehatan usaha, Confidence, Grade, dan Detail Penilaian.
- **US-18:** halaman Detail 5 Faktor Skor. Pengguna masuk ke US-18 dengan memilih card **Skor Kesehatan** pada US-17(1).
- **US-20:** fitur Generate Paspor SLIKU. Pengguna memulai proses dari tombol **Buat Paspor SLIKU** pada bagian **Detail Penilaian** di US-17(1). Setelah syarat hari terpenuhi, sistem menampilkan preview dokumen PDF.

Alur:
```text
US-17(1) — Credit Scoring
   ├── Klik card “Skor Kesehatan” ──> US-18 — Detail 5 Faktor Skor
   └── Klik “Buat Paspor SLIKU” ────> US-20 — Preview Paspor PDF
                                      (jika syarat hari terpenuhi)
```

**Penting untuk implementasi:** US-20 tidak perlu dibuat sebagai menu sidebar baru. Tombol aksesnya berada di halaman US-17(1), sedangkan halaman US-18 tetap dapat diakses melalui card Skor Kesehatan.

---

## 2. Tujuan penyesuaian

Mengganti tombol **“Lihat Detail”** yang sebelumnya berada di bagian kanan bawah card **Detail Penilaian** menjadi tombol **“Buat Paspor SLIKU”**, tanpa mengubah struktur utama halaman.

Perubahan yang disetujui:
1. Card **Skor Kesehatan** dapat diklik dan mengarahkan pengguna ke US-18.
2. Tombol **Buat Paspor SLIKU** ditempatkan pada posisi tombol “Lihat Detail” sebelumnya.
3. Isi utama card Detail Penilaian tetap dipertahankan.
4. Sidebar tetap sama; hanya **Credit Scoring** yang aktif/highlight.
5. Tidak menambahkan card baru atau menu sidebar baru.

---

## 3. Wireframe low-fidelity

```text
┌──────────────────────┬─────────────────────────────────────────────────────────────────────┐
│ LOGO SLIKU           │  ← Kembali ke Beranda                          🔔   Warung Maju  ▾ │
│                      ├─────────────────────────────────────────────────────────────────────┤
│  Beranda             │                                                                     │
│  Daily Closing       │  Credit Scoring                                                     │
│  Profil Usaha        │  Penilaian kesehatan usaha Anda berdasarkan data terbaru.           │
│  Riwayat             │                                                                     │
│  [Credit Scoring]    │                                      Ilustrasi maskot Ciku          │
│                      │                                                                     │
│                      │  ┌──────────────────┐ ┌──────────────────┐ ┌──────────────────┐     │
│                      │  │ Skor Kesehatan  │ │ Confidence       │ │ Grade            │     │
│                      │  │ 785 / 1.000     │ │ C2               │ │ B                │     │
│                      │  │ Kategori: Baik  │ │ Data cukup       │ │ Kinerja usaha    │     │
│                      │  │              →  │ │ lengkap          │ │ tergolong baik   │     │
│                      │  │ CARD KLIKABEL    │ │                  │ │                  │     │
│                      │  └──────────────────┘ └──────────────────┘ └──────────────────┘     │
│                      │                                                                     │
│                      │  ┌───────────────────────────────────────────────────────────────┐  │
│                      │  │ Detail Penilaian                                               │  │
│                      │  │                                                               │  │
│                      │  │  [Grafik Radar]       │ Ringkasan Hasil Analisis              │  │
│                      │  │                       │ Kondisi keuangan usaha...              │  │
│                      │  │  Stabilitas Omzet     │                                       │  │
│                      │  │  Profitabilitas       │  ✓ Stabilitas omzet...                 │  │
│                      │  │  Pertumbuhan Usaha   │  ✓ Arus kas...                          │  │
│                      │  │  Kesehatan Arus Kas  │  ✓ Tingkat risiko...                    │  │
│                      │  │                       │                         ┌───────────┐ │  │
│                      │  │                       │                         │ 📄 Buat   │ │  │
│                      │  │                       │                         │ Paspor    │ │  │
│                      │  │                       │                         │ SLIKU  →  │ │  │
│                      │  │                       │                         └───────────┘ │  │
│                      │  │                         Tersedia setelah memenuhi syarat hari │  │
│                      │  └───────────────────────────────────────────────────────────────┘  │
└──────────────────────┴─────────────────────────────────────────────────────────────────────┘
```

*Nilai 785/1.000, Confidence C2, Grade B, dan isi analisis di atas hanya mengikuti contoh tampilan yang diberikan. Data produksi harus menggunakan data aktual pengguna.*

---

## 4. Spesifikasi komponen

### A. Header halaman

| Komponen | Ketentuan |
|---|---|
| Tombol kembali | Tetap mengikuti desain US-17(1) yang sudah ada, yaitu kembali ke Beranda. |
| Judul | `Credit Scoring`. |
| Deskripsi | `Penilaian kesehatan usaha Anda berdasarkan data terbaru.` |
| Notifikasi dan profil usaha | Pertahankan komponen header yang sudah ada. |
| Ilustrasi Ciku | Pertahankan posisi dan gaya ilustrasi sesuai desain yang disetujui. |

### B. Sidebar

Gunakan sidebar global SLIKU yang sudah ada:
- Beranda
- Daily Closing
- Profil Usaha
- Riwayat
- Credit Scoring

**State aktif:** hanya menu **Credit Scoring** yang diberi highlight.

**State tidak aktif:** Beranda, Daily Closing, Profil Usaha, dan Riwayat menggunakan tampilan normal. Jangan memberi highlight pada Beranda ketika pengguna sedang berada di halaman Credit Scoring.

Jangan menambahkan menu Paspor SLIKU atau Jalur Perbaikan ke sidebar.

### C. Card Skor Kesehatan

Card ini menjadi pintu masuk ke US-18.

Isi card tetap menampilkan:
- Ikon Skor Kesehatan.
- Nilai skor dan skala maksimum.
- Progress bar skor.
- Kategori kesehatan usaha.
- Indikator visual bahwa card dapat diklik, misalnya chevron/panah atau hover state.

**Interaksi:** klik area card mengarahkan pengguna ke **US-18 — Detail 5 Faktor Skor**.

Jangan mengarahkan card Confidence atau Grade ke US-18 kecuali memang sudah ditentukan pada spesifikasi lain.

### D. Card Confidence dan Grade

- Pertahankan isi, ukuran, posisi, dan gaya visual sesuai desain US-17(1).
- Card Confidence tetap dapat memiliki informasi penjelasan sesuai perilaku yang sudah ditentukan sebelumnya.
- Tidak ada perubahan navigasi untuk kedua card ini dalam penyesuaian US-20.

### E. Card Detail Penilaian

Pertahankan:
- Judul dan ikon Detail Penilaian.
- Grafik radar lima faktor/indikator sesuai desain yang sudah ada.
- Bagian Ringkasan Hasil Analisis.
- Daftar poin hasil analisis dengan ikon checklist.

**Perubahan tunggal pada area aksi:** tombol **“Lihat Detail”** di pojok kanan bawah diganti menjadi **“Buat Paspor SLIKU”**.

Tombol menggunakan gaya tombol SLIKU yang sudah ada, dengan ikon dokumen dan panah. Letakkan di area yang sama dengan tombol sebelumnya agar layout tidak berubah banyak.

### F. Keterangan syarat hari

Di bawah tombol, tampilkan keterangan singkat:
- Jika syarat hari belum terpenuhi: tombol nonaktif/disabled dan keterangan menjelaskan bahwa Paspor tersedia setelah syarat hari terpenuhi.
- Jika syarat hari terpenuhi: tombol aktif dan keterangan terkunci dapat disembunyikan atau diganti dengan teks ajakan singkat.

**Catatan:** jumlah hari minimum belum ditentukan pada Acceptance Criteria yang diberikan. Jangan mengarang atau hard-code angka hari. Gunakan nilai konfigurasi/aturan produk setelah ditetapkan.

---

## 5. Perilaku tombol Buat Paspor SLIKU (US-20)

### Kondisi 1 — Syarat hari belum terpenuhi

- Tombol terlihat tetapi nonaktif.
- Pengguna tidak dapat membuka preview PDF.
- Tampilkan keterangan bahwa fitur tersedia setelah syarat hari terpenuhi.
- Jika backend menyediakan jumlah hari yang masih kurang, informasi tersebut boleh ditampilkan. Jangan menampilkan hitungan perkiraan jika datanya tidak tersedia.

### Kondisi 2 — Syarat hari terpenuhi

- Tombol menjadi aktif.
- Saat ditekan, sistem menjalankan proses generate Paspor SLIKU.
- Sistem memuat **preview dokumen PDF**.
- Jika proses generate atau pemuatan preview gagal, tampilkan pesan gagal dan sediakan aksi coba lagi; jangan menampilkan status berhasil sebelum preview benar-benar tersedia.

### Isi dokumen menurut User Story

Paspor SLIKU merupakan laporan/resume finansial yang berisi:
- Ringkasan skor kesehatan usaha.
- Tren skor/kondisi finansial.

Rincian konten, periode tren, format halaman, dan metadata PDF perlu mengikuti spesifikasi dokumen Paspor SLIKU jika sudah tersedia. Jangan menambahkan data atau klaim finansial yang belum disediakan sistem.

---

## 6. Acceptance Criteria yang relevan

1. **Given** pengguna berada di halaman US-17(1), **when** pengguna memilih card Skor Kesehatan, **then** sistem membuka US-18 — Detail 5 Faktor Skor.
2. **Given** pengguna berada di US-17(1), **when** syarat hari belum terpenuhi, **then** tombol Buat Paspor SLIKU terlihat tetapi tidak dapat ditekan dan preview PDF belum dibuka.
3. **Given** tombol Buat Paspor ditekan, **when** syarat hari terpenuhi, **then** preview dokumen PDF berhasil dimuat.
4. **Given** pengguna berada di US-17(1), **then** hanya menu Credit Scoring yang ditandai aktif di sidebar.
5. **Given** penyesuaian US-20 diterapkan, **then** struktur utama US-17(1), card skor, Confidence, Grade, dan Detail Penilaian tetap dipertahankan; hanya tombol aksi Detail Penilaian yang diganti.
6. **Given** pengguna membuka halaman Credit Scoring, **then** tidak ada menu sidebar baru bernama Paspor SLIKU.

---

## 7. Arahan implementasi untuk Vibe Code

1. Jadikan desain US-17(1) yang sudah disetujui sebagai basis. Jangan membangun ulang halaman dari nol.
2. Jangan mengubah layout utama, urutan card, ukuran area, palet warna, tipografi, ilustrasi, atau shell SLIKU kecuali diperlukan untuk mengganti tombol.
3. Pastikan hanya **Credit Scoring** yang aktif/highlight pada sidebar. Beranda harus tampil normal/tidak aktif.
4. Buat seluruh area card **Skor Kesehatan** dapat diklik dan arahkan ke route/halaman US-18.
5. Ganti tombol **Lihat Detail** pada card Detail Penilaian menjadi **Buat Paspor SLIKU** di posisi yang sama.
6. Hubungkan tombol dengan alur US-20: validasi syarat hari, generate dokumen, lalu tampilkan preview PDF.
7. Jangan menambahkan menu sidebar atau card Paspor baru.
8. Jangan menghapus akses ke US-18; akses tersebut sekarang melalui card Skor Kesehatan.
9. Jangan mengarang jumlah minimum hari. Ambil dari aturan/config/backend setelah ditentukan.
10. Pertahankan desain responsif dan komponen global SLIKU yang sudah digunakan.

---

## 8. Ringkasan keputusan

| Keputusan | Hasil |
|---|---|
| Halaman yang disesuaikan | US-17(1) — Credit Scoring |
| Fitur yang ditambahkan | Akses Generate Paspor SLIKU (US-20) |
| Posisi tombol | Menggantikan tombol “Lihat Detail” di card Detail Penilaian |
| Akses US-18 | Klik card Skor Kesehatan |
| Aksi tombol Paspor | Membuka proses generate dan preview PDF jika syarat hari terpenuhi |
| Sidebar aktif | Hanya Credit Scoring |
| Menu sidebar baru | Tidak ada |
| Perubahan layout | Minimal; pertahankan desain US-17(1) yang disetujui |
| Jumlah hari minimum | Belum ditentukan; jangan diasumsikan |
