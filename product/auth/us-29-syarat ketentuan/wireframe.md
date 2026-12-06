# US-29: Halaman Syarat dan Ketentuan — Wireframe dan Handoff

**Prioritas:** Must | **Ukuran:** S | **Untuk:** Vibe Coder (dan QA)
**Sumber:** Desain UI US-29 (Konsep Daftar Isi & Panel Baca Dua Kolom), User Story, User Flow.

Dokumen ini menjelaskan struktur halaman, perilaku navigasi *anchor* (Daftar Isi), naskah lengkap 10 pasal ketentuan, alur pengguna, dan responsivitas berdasarkan desain UI US-29. Warna, font, dan ukuran detail mengikuti desain dan brand guideline SLIKU (font **Plus Jakarta Sans**). Wireframe ASCII di bawah menunjukkan struktur tata letak tanpa memerlukan file gambar terpisah.

> **Catatan Penting untuk Developer / Vibe Coder:** Teks isi di dalam gambar mockup UI hanyalah *placeholder* visual. Gunakan **naskah resmi 10 pasal** pada **Bagian 6.4** di bawah ini sebagai sumber kebenaran (*source of truth*) untuk konten halaman.

---

## 1. Ringkasan

Halaman dokumen legal publik (dapat diakses tanpa login) yang menjelaskan hak, kewajiban, batasan layanan, dan sifat informatif dari skor/Paspor SLIKU bagi pelaku UMKM. Halaman ini menggunakan tata letak **Daftar Isi (Table of Contents) di sisi kiri** yang terhubung langsung ke **Panel Baca Dua Kolom di sisi kanan** berisi seluruh 10 pasal ketentuan, dilengkapi tanggal pembaruan terakhir (`30 November 2026`) dan tautan kontak.

---

## 2. Alur pengguna

```mermaid
flowchart TD
    A([Pengguna di aplikasi / web SLIKU]) --> B{Dari mana akses dibuka?}
    B -- Footer / Menu Pengaturan --> C[Halaman Syarat & Ketentuan dimuat<br/>di tab saat ini / rute /syarat-ketentuan]
    B -- Halaman Registrasi / Daftar --> D[Terbuka di tab baru / modal<br/>agar data form registrasi tidak hilang]
    
    C --> E[Tampil Hero + Daftar Isi Kiri +<br/>10 Pasal di Panel Baca Kanan]
    D --> E
    
    E --> F{Interaksi Pengguna?}
    F -- Klik item di Daftar Isi kiri --> G[Smooth scroll ke pasal tujuan &<br/>highlight aktif berpindah]
    F -- Scroll manual panel baca --> H[Scroll-spy otomatis memperbarui<br/>highlight aktif di Daftar Isi]
    F -- Klik email sliku@gmail.com di Poin 10 --> I([Membuka aplikasi email ke sliku@gmail.com])
    F -- Klik 'Hubungi kami' di Help Banner --> J([Arahkan ke halaman Kontak /kontak])
    F -- Selesai membaca dari Registrasi --> K([Tutup tab/modal & centang persetujuan daftar])
```

**Penjelasan langkah demi langkah**

1. **Titik Masuk (Entry Point):** Pengguna menekan tautan **Syarat dan Ketentuan** dari bagian *Footer* situs, menu Pengaturan Akun, atau teks persetujuan di halaman Registrasi/Daftar.
2. **Proteksi Data Registrasi:** Khusus jika diklik dari halaman **Registrasi/Daftar**, tautan **wajib** dibuka di tab baru (`target="_blank" rel="noopener noreferrer"`) atau dalam bentuk modal/drawer agar isian formulir pendaftaran pengguna tidak terhapus.
3. **Tampilan Dokumen:** Halaman dimuat dengan menampilkan Hero (*header* judul, ikon palu sidang/legal, *chip* tanggal `30 November 2026`, maskot Ciku), kartu **Daftar Isi** di kiri, dan kartu **Panel Baca 10 Pasal** di kanan.
4. **Navigasi Cepat & Membaca:** Pengguna dapat menggulir halaman secara alami untuk membaca seluruh pasal, atau mengklik nomor pasal pada **Daftar Isi** di sisi kiri untuk melompat (*smooth scroll*) langsung ke pasal yang diinginkan.
5. **Tindak Lanjut:** Pengguna dapat mengklik email `sliku@gmail.com` pada poin 10 atau mengklik tautan **Hubungi kami** pada *Help Banner* di bagian bawah halaman.

**Tabel routing & perilaku tautan**

| Aksi | Asal / Kondisi | Perilaku / Tujuan |
|---|---|---|
| Klik "Syarat dan Ketentuan" | Dari Footer / Pengaturan | Navigasi ke `/syarat-ketentuan` |
| Klik "Syarat dan Ketentuan" | Dari Halaman Registrasi (`/daftar`) | Buka `/syarat-ketentuan` di **tab baru** (`target="_blank"`) agar state form tidak hilang |
| Klik item `1` s.d. `10` di Daftar Isi | Di halaman `/syarat-ketentuan` | *Smooth scroll* ke `#pasal-{nomor}` dan set item menjadi aktif |
| Klik `sliku@gmail.com` (Poin 10) | Semua pengguna | `mailto:sliku@gmail.com` |
| Klik "Hubungi kami" (Help Banner) | Semua pengguna | Navigasi ke `/kontak` |
| Klik menu Navbar | Semua pengguna | Navigasi ke halaman masing-masing (`/beranda`, `/tentang-kami`, `/faq`, `/kontak`, `/masuk`) |

---

## 3. Struktur halaman (urutan dari atas ke bawah)

| # | Section | Isi |
|---|---|---|
| 1 | Navbar | Logo SLIKU, 4 menu navigasi (`Beranda`, `Tentang Kami`, `FAQ`, `Kontak`), tombol `Masuk >` |
| 2 | Hero | Ikon palu sidang (legal) dalam lingkaran hijau, judul `Syarat dan Ketentuan`, chip tanggal diperbarui, maskot Ciku |
| 3 | Main Content (2 Kolom) | **Kolom Kiri:** Kartu sticky `DAFTAR ISI` (poin 1–10).<br>**Kolom Kanan:** Kartu putih besar berisi 10 pasal ketentuan yang ditata dalam 2 sub-kolom baca (`1–5` di kiri, `6–10` di kanan). |
| 4 | Help Banner | Banner kapsul rata tengah dengan ikon headset, teks pertanyaan, dan tautan `Hubungi kami →` |

---

## 4. Wireframe desktop (lebar 1280 px ke atas)

```
+----------------------------------------------------------------------------------+
| [S] SLIKU   Beranda   Tentang Kami   FAQ   Kontak                    [ Masuk > ] |  NAVBAR
+----------------------------------------------------------------------------------+
| (daun dekoratif)                                             (daun dekoratif)    |
|   (⚖️)  Syarat dan Ketentuan                                       +----------+   |
|  ikon   [📅 Terakhir diperbarui: 30 November 2026]                |   Ciku   |   |  HERO
|                                                                   +----------+   |
+==================================================================================+
| +---------------------+  +-----------------------------------------------------+ |
| | DAFTAR ISI          |  | 1. Penerimaan Ketentuan     6. Berbagi Paspor       | |
| |                     |  | Dengan membuat akun dan     Kamu yang menentukan    | |
| | [1. Penerimaan   ]  |  | menggunakan SLIKU, kamu...  pihak penerima dan...   | |
| |  2. Tentang Layanan |  |                                                     | |
| |  3. Akun Pengguna   |  | 2. Tentang Layanan          7. Penggunaan yang      | |
| |  4. Keakuratan Data |  | SLIKU membantu pelaku          Dilarang             | |
| |  5. Batasan Skor... |  | usaha mencatat keuangan...  Kamu dilarang mema-...  | |
| |  6. Berbagi Paspor  |  |                                                     | |
| |  7. Penggunaan...   |  | 3. Akun Pengguna            8. Penghentian Akun     | |
| |  8. Penghentian...  |  | Kamu bertanggung jawab...   Kamu dapat menghapus... | |
| |  9. Perubahan...    |  |                                                     | |
| | 10. Kontak          |  | 4. Keakuratan Data          9. Perubahan Ketentuan  | |
| |                     |  | Skor dan Paspor SLIKU...    Ketentuan dapat dipe-...  | |
| |                     |  |                                                     | |
| |                     |  | 5. Batasan Skor & Paspor    10. Kontak              | |
| |                     |  | Skor, grade, dan Paspor...  Pertanyaan tentang...   | |
| |                     |  |                             sliku@gmail.com         | |
| +---------------------+  +-----------------------------------------------------+ |
|   (Sidebar Sticky)                         (Panel Baca 2 Sub-Kolom)              |
|                                                                                  |
|        +----------------------------------------------------------------+        |
|        |  🎧  Ada pertanyaan tentang syarat dan ketentuan kami?         |        |  HELP BANNER
|        |      Hubungi kami →                                            |        |
|        +----------------------------------------------------------------+        |
| (daun dekoratif)                                             (daun dekoratif)    |
+----------------------------------------------------------------------------------+
```

## 5. Wireframe mobile (di bawah 768 px) — rekomendasi, tidak ada di desain

Desain hanya menampilkan versi desktop. Untuk tampilan mobile, tata letak berubah menjadi **satu kolom vertikal** agar teks mudah dibaca tanpa harus menggeser layar secara horizontal, dengan navigasi Daftar Isi yang ringkas di bagian atas.

```
+----------------------------------+
| [S] SLIKU                   [=]  |  NAVBAR (hamburger menu)
+----------------------------------+
| (⚖️) Syarat dan Ketentuan [Ciku] |  HERO
| [📅 Terakhir diperbarui: ...]    |
+==================================+
| +------------------------------+ |
| | DAFTAR ISI (Scroll/Dropdown) | |  NAVIGASI CEPAT MOBILE
| | [1. Penerimaan] [2. Tentang] | |  (Horizontal pills / accordion)
| +------------------------------+ |
|                                  |
| +------------------------------+ |
| | 1. Penerimaan Ketentuan      | |  PANEL BACA 1 KOLOM
| | Dengan membuat akun dan...   | |
| |                              | |
| | 2. Tentang Layanan           | |
| | SLIKU membantu pelaku...     | |
| | :                            | |
| | :                            | |
| | 10. Kontak                   | |
| | Pertanyaan tentang ketentuan | |
| | ini dapat dikirim ke         | |
| | sliku@gmail.com.             | |
| +------------------------------+ |
|                                  |
| +------------------------------+ |
| | 🎧 Ada pertanyaan tentang    | |  HELP BANNER
| |    syarat dan ketentuan?     | |
| |    Hubungi kami →            | |
| +------------------------------+ |
+----------------------------------+
```

---

## 6. Spesifikasi komponen

### 6.1 Navbar & Posisi Halaman dalam Arsitektur Informasi
- Isi: logo SLIKU (ikon S + teks), menu **Beranda, Tentang Kami, FAQ, Kontak**, dan tombol pill **Masuk >** di sisi kanan.
- **Posisi Halaman:** Halaman *Syarat dan Ketentuan* termasuk kategori halaman legal (sejajar dengan *Kebijakan Privasi*), sehingga **tidak berada di dalam menu utama Navbar**. Pengguna mengaksesnya melalui *Footer*, halaman *Registrasi/Daftar*, atau menu *Pengaturan Akun*. Oleh karena itu, tidak ada menu Navbar yang diberi status aktif (`aria-current`).
- Setelah login: tombol **Masuk** diganti dengan menu profil pengguna (ikuti komponen navbar global setelah login).

### 6.2 Hero
- Latar belakang bernuansa krem/hijau lembut dengan aksen daun dekoratif di sudut kiri dan kanan atas.
- Berisi:
  1. Ikon **palu sidang (gavel)** berwarna putih di dalam lingkaran hijau tua (`#3B6E52`).
  2. Judul `<h1>`: **"Syarat dan Ketentuan"** (tebal, warna hijau gelap/navy).
  3. *Chip/Badge* putih membulat di bawah judul: ikon kalender + teks **"Terakhir diperbarui: 30 November 2026"**.
  4. Ilustrasi maskot **Ciku** (tupai) di sisi kanan atas, duduk tepat di atas tepi kanan kartu panel baca.

### 6.3 Sidebar Daftar Isi (Kolom Kiri)
- Kartu putih membulat dengan *shadow* lembut di sisi kiri (lebar ~260–280 px pada layar desktop).
- Menggunakan perilaku CSS `position: sticky; top: 96px;` agar tetap terlihat saat pengguna menggulir panel baca yang panjang.
- Header kecil berhuruf kapital: **`DAFTAR ISI`**.
- Berisi daftar tombol/tautan untuk **10 pasal** (`1. Penerimaan Ketentuan` hingga `10. Kontak`).
- **State Aktif:** Item yang sedang dibaca atau baru diklik memiliki latar belakang pill hijau lembut (`#D5E5DA`), sudut membulat, dan teks hijau gelap semi-tebal. Item tidak aktif berlatar transparan dengan efek *hover* abu-abu/hijau sangat tipis.

### 6.4 Panel Baca Utama & Naskah Resmi 10 Pasal (Kolom Kanan)
- Kartu putih besar dengan sudut membulat dan *shadow* lembut.
- Pada layar desktop (`>= 1024 px`), konten dibagi menjadi **2 sub-kolom seimbang** (grid `2 kolom` dengan jarak antar kolom ~32–40 px):
  - **Sub-kolom Kiri:** Poin 1 sampai Poin 5.
  - **Sub-kolom Kanan:** Poin 6 sampai Poin 10.
- Setiap poin memiliki struktur:
  - Judul pasal (`<h3>`, font tebal, ukuran ~16–18 px, warna gelap): `{Nomor}. {Judul Pasal}`
  - Paragraf isi (`<p>`, font reguler, ukuran ~14–15 px, warna abu gelap `#374151`, *line-height* `1.6` agar nyaman dibaca).

**Naskah Lengkap Resmi (Gunakan teks persis di bawah ini):**

| No | Judul Pasal | Isi Ketentuan (Teks Final) |
|---|---|---|
| **1** | **Penerimaan Ketentuan** | Dengan membuat akun dan menggunakan SLIKU, kamu menyatakan telah membaca dan menyetujui syarat dan ketentuan ini. |
| **2** | **Tentang Layanan** | SLIKU membantu pelaku usaha mencatat keuangan, melihat skor kesehatan usaha, dan membuat Paspor SLIKU. SLIKU bukan lembaga keuangan dan tidak memberikan pinjaman. |
| **3** | **Akun Pengguna** | Kamu bertanggung jawab menjaga kerahasiaan kata sandi dan seluruh aktivitas di akunmu. Satu akun digunakan untuk satu usaha. |
| **4** | **Keakuratan Data** | Skor dan Paspor SLIKU bergantung pada data yang kamu masukkan. Kamu bertanggung jawab memastikan data dan bukti yang diunggah benar dan tidak menyesatkan. |
| **5** | **Batasan Skor dan Paspor** | Skor, grade, dan Paspor SLIKU bersifat informatif. Semua itu bukan jaminan persetujuan pembiayaan atau keputusan kredit. Keputusan akhir sepenuhnya ada pada pihak pemberi pembiayaan. |
| **6** | **Berbagi Paspor** | Kamu yang menentukan pihak penerima dan ruang lingkup data yang dibagikan. Kamu dapat mencabut izin kapan saja. Setelah dicabut, pihak penerima tidak lagi dapat mengakses Paspormu lewat SLIKU. |
| **7** | **Penggunaan yang Dilarang** | Kamu dilarang memasukkan data palsu, menggunakan akun orang lain, atau mengganggu keamanan dan kinerja layanan. |
| **8** | **Penghentian Akun** | Kamu dapat menghapus akunmu kapan saja. Kami dapat menangguhkan akun yang melanggar ketentuan ini. |
| **9** | **Perubahan Ketentuan** | Ketentuan dapat diperbarui sewaktu-waktu. Penggunaan yang berlanjut setelah perubahan berarti kamu menyetujui versi terbaru. |
| **10** | **Kontak** | Pertanyaan tentang ketentuan ini dapat dikirim ke **`sliku@gmail.com`**. *(Catatan: `sliku@gmail.com` wajib berupa tautan `<a href="mailto:sliku@gmail.com">` yang ditebalkan/bergaris bawah).* |

### 6.5 Help Banner (Bagian Bawah)
- Berada di bagian bawah di luar kartu utama, rata tengah.
- Wadah berbentuk pil/kapsul berlatar krem kehijauan lembut.
- Isi: ikon *headset*, teks *"Ada pertanyaan tentang syarat dan ketentuan kami?"*, diikuti tautan **"Hubungi kami →"** (tebal, bergaris bawah, mengarah ke `/kontak`).

---

## 7. Logika dan perilaku

1. **Navigasi Anchor Smooth Scroll:**
   - Saat pengguna mengklik salah satu item di **Daftar Isi** (misal: `5. Batasan Skor dan Paspor`), halaman menggulir secara halus (`scroll-behavior: smooth`) menuju elemen pasal terkait dengan *offset* atas (`scroll-margin-top: 100px`) agar judul pasal tidak tertutup oleh Navbar.
2. **Scroll-Spy (Sinkronisasi Highlight Otomatis):**
   - Gunakan `IntersectionObserver` untuk mendeteksi pasal mana yang sedang berada di area baca pengguna, lalu secara otomatis memindahkan *highlight* pill hijau pada **Daftar Isi** di sebelah kiri.
   - Secara *default* saat halaman pertama dimuat, item **`1. Penerimaan Ketentuan`** dalam keadaan aktif (*highlighted*).
3. **Proteksi State Halaman Registrasi (Acceptance Criteria 2):**
   - Pada komponen halaman Registrasi/Daftar, tautan menuju *Syarat dan Ketentuan* harus menggunakan `target="_blank" rel="noopener noreferrer"` (atau membuka komponen *Modal/Drawer*), sehingga pengguna yang sedang mengisi formulir pendaftaran tidak kehilangan data yang sudah diketik.
4. **Tautan Email Interaktif (Acceptance Criteria 3):**
   - Pada poin ke-10, teks `sliku@gmail.com` dibungkus tag `<a href="mailto:sliku@gmail.com">sliku@gmail.com</a>` agar otomatis membuka aplikasi email bawaan perangkat pengguna.

---

## 8. Responsif

| Lebar layar | Penyesuaian Tata Letak |
|---|---|
| **1280 px ke atas (Desktop)** | Sesuai desain: Sidebar Daftar Isi di kiri (`sticky`), Panel Baca di kanan dengan **2 sub-kolom** (`1–5` di kiri, `6–10` di kanan). |
| **768 – 1279 px (Tablet)** | Sidebar Daftar Isi tetap di kiri (lebar diperkecil ~220 px), Panel Baca di kanan diubah menjadi **1 kolom** agar lebar baris teks tetap ideal dibaca. |
| **Di bawah 768 px (Mobile)** | - Navbar berubah menjadi menu hamburger.<br>- Maskot Ciku diperkecil proporsional di samping judul Hero.<br>- Sidebar Daftar Isi diubah menjadi *collapsible accordion* ("Daftar Isi ▾") atau *horizontal scrollable pills* di bagian atas kartu.<br>- Panel Baca tampil **1 kolom vertikal** berurutan dari poin 1 hingga 10.<br>- Help banner menyesuaikan menjadi 2 baris rata tengah. |

---

## 9. Aksesibilitas
- Gunakan satu `<h1>` untuk judul **"Syarat dan Ketentuan"**, `<h2>` (atau `aria-label="Daftar Isi"`) pada elemen `<nav>` di sidebar kiri, dan `<h3>` untuk setiap judul pasal (`1` s.d. `10`).
- Pada item Daftar Isi yang sedang aktif, tambahkan atribut `aria-current="location"` (atau `aria-current="true"`).
- Elemen daun dekoratif dan ikon pendukung diberi `aria-hidden="true"`.
- Tautan `sliku@gmail.com` dan `Hubungi kami` memiliki indikator fokus (`focus-visible`) yang jelas dan kontras warna teks memenuhi standar WCAG AA.

---

## 10. Pemetaan Acceptance Criteria dan skenario uji

| AC | Skenario uji | Hasil yang diharapkan |
|---|---|---|
| **AC1** | Klik tautan "Syarat dan Ketentuan" dari Footer, Pengaturan, atau Registrasi | Halaman tampil dengan tanggal pembaruan **"Terakhir diperbarui: 30 November 2026"** serta seluruh **10 poin ketentuan** lengkap dan terstruktur sesuai naskah. |
| **AC2** | Isi sebagian form di halaman Registrasi, lalu klik tautan "Syarat dan Ketentuan" | Halaman Syarat & Ketentuan terbuka di tab baru (atau modal) **tanpa menghapus** data formulir yang sedang diisi pengguna. |
| **AC3** | Klik tautan `sliku@gmail.com` pada poin ke-10 (Kontak) | Sistem membuka aplikasi/klien email bawaan perangkat dengan alamat tujuan otomatis terisi `sliku@gmail.com`. |
| **AC4** | Buka halaman di desktop dan mobile, gulir dari poin 1 hingga 10, serta uji klik Daftar Isi | Tata letak tipografi dan spasi antarpoin rapi, tidak terpotong, dan klik pada Daftar Isi mengarahkan layar ke pasal yang sesuai. |

---

## 11. Hal yang perlu dikonfirmasi sebelum atau saat implementasi

1. **Konsistensi Footer Global:** Pada desain US-29 ini, bagian bawah menampilkan *Help Banner* ("Ada pertanyaan tentang syarat dan ketentuan kami? Hubungi kami →"). Pastikan *Footer* global aplikasi (di halaman lain seperti Beranda/Tentang Kami/FAQ) sudah menyertakan tautan **Syarat dan Ketentuan** dan **Kebijakan Privasi** sebagai titik masuk utama pengguna.
2. **Mekanisme Buka dari Halaman Registrasi:** Konfirmasi dengan tim *frontend* apakah tautan di halaman Registrasi akan menggunakan `target="_blank"` (tab baru) atau komponen *Modal/Slide-over Drawer* (keduanya memenuhi AC2, namun `target="_blank"` memungkinkan penggunaan langsung halaman penuh ini tanpa membuat komponen modal terpisah).
3. **Konsistensi Navbar:** Pastikan komponen Navbar yang digunakan seragam dengan halaman publik SLIKU lainnya (logo SLIKU, menu navigasi, tombol `Masuk >`).

---

## 12. Daftar aset yang dibutuhkan
- **Logo SLIKU** (ikon S + wordmark) dari brand guideline.
- **Ilustrasi Maskot Ciku** pose duduk/menoleh (PNG transparan) di sisi kanan Hero.
- **Ikon UI (Lucide / set ikon garis konsisten):**
  - Palu sidang / `Gavel` atau `Scale` (Hero)
  - Kalender / `Calendar` (Chip tanggal pembaruan)
  - Headset / `Headphones` dan panah kanan / `ArrowRight` (Help Banner)
- **Daun dekoratif latar** (PNG/SVG transparan untuk sudut kiri & kanan).
- **Font:** Plus Jakarta Sans (Regular, Medium, SemiBold, Bold).