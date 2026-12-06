# US-27: Halaman Cara Kerja SLIKU — Wireframe dan Handoff

**Prioritas:** Could | **Ukuran:** S | **Untuk:** Vibe Coder (dan QA)
**Sumber:** desain UI US-27 (PNG, landscape 16:9), user story, user flow.

Dokumen ini menjelaskan struktur halaman, perilaku komponen, dan alur pengguna dari desain. Warna, font, dan ukuran detail mengikuti desain dan brand guideline SLIKU (font Plus Jakarta Sans). Wireframe di bawah hanya menunjukkan struktur.

---

## 1. Ringkasan

Halaman edukasi statis yang menjawab pertanyaan calon pengguna: "Kalau saya pakai SLIKU, apa yang akan saya lakukan dari awal sampai akhir?" Halaman ini publik (tanpa login) dan hanya punya satu aksi utama: tombol **Mulai Sekarang**, yang tujuannya bergantung pada status login.

---

## 2. Alur pengguna

```mermaid
flowchart TD
    A([Pengguna di web SLIKU]) --> B[Klik menu 'Cara Kerja' di navbar]
    B --> C[Halaman Cara Kerja dimuat:<br/>Hero + Langkah 1-7 + CTA]
    C --> D[Pengguna membaca dan scroll<br/>Langkah 1 sampai 7]
    D --> E{Klik 'Mulai Sekarang'?}
    E -- Ya --> F{Sudah login?}
    F -- Belum --> G([Halaman Registrasi])
    F -- Sudah --> H([Beranda / Dashboard])
    E -- Tidak --> I([Pindah ke Beranda / Tentang Kami / FAQ / Kontak<br/>atau menutup halaman])
```

**Penjelasan langkah demi langkah**

1. **Akses.** Pengguna menekan **Cara Kerja** di navbar. Item menu ini tampil sebelum dan sesudah login, dan saat di halaman ini ia ditandai aktif (teks tebal dan garis bawah).
2. **Tampilan awal.** Hero memuat judul, teks pengantar, dan tombol **Mulai Sekarang** (CTA 1) sehingga CTA sudah terlihat tanpa scroll.
3. **Eksplorasi.** Pengguna menggulir ke section "Perjalananmu Bersama SLIKU" dan membaca 7 langkah berurutan.
4. **Ajakan.** Di bagian bawah ada band "Siap memulai perjalananmu?" dengan tombol **Mulai Sekarang** (CTA 2).
5. **Percabangan.** CTA 1 dan CTA 2 memakai logika yang sama:
   - Belum login: ke halaman **Registrasi**.
   - Sudah login: ke **Beranda / Dashboard**.
6. **Alternatif.** Jika belum mau mendaftar, pengguna pindah lewat navbar atau footer, atau menutup halaman.

**Tabel routing (nama rute adalah placeholder, samakan dengan routing aplikasi)**

| Aksi | Kondisi | Tujuan |
|---|---|---|
| Klik "Cara Kerja" di navbar | Semua pengguna | `/cara-kerja` |
| Klik "Mulai Sekarang" (CTA 1 atau 2) | Belum login | `/daftar` |
| Klik "Mulai Sekarang" (CTA 1 atau 2) | Sudah login | `/beranda` (Dashboard) |
| Klik "Masuk" (kanan atas) | Belum login | `/masuk` |
| Klik Beranda / Tentang Kami / FAQ / Kontak | Semua | halaman masing-masing |

---

## 3. Struktur halaman (urutan dari atas ke bawah)

| # | Section | Isi |
|---|---|---|
| 1 | Navbar | Logo, 5 menu, tombol Masuk |
| 2 | Hero | Ikon, judul, pengantar, CTA 1, maskot Ciku |
| 3 | Journey | Judul section, subjudul, 7 kartu langkah dengan garis penghubung |
| 4 | CTA band | Judul ajakan, subjudul, CTA 2 |
| 5 | Footer link | Tentang Kami, FAQ, Kontak |

---

## 4. Wireframe desktop (lebar 1280 px ke atas)

```
+------------------------------------------------------------------------------+
| [S] SLIKU   Beranda  Cara Kerja*  Tentang Kami  FAQ  Kontak       [ Masuk > ] |  NAVBAR (* aktif)
+------------------------------------------------------------------------------+
|  (daun dekoratif)                                       (daun dekoratif)     |
|   (o)   Cara Kerja SLIKU                                +----------------+   |
|  ikon   Dari catatan harian sampai bukti usaha yang     |                |   |  HERO
|         bisa dipercaya, begini perjalananmu bersama     |  Ciku memegang |   |
|         SLIKU.                                          |  peta          |   |
|         [ Mulai Sekarang -> ]   <- CTA 1                |                |   |
|                                                         +----------------+   |
+==============================================================================+
|  (o)  Perjalananmu Bersama SLIKU                                             |  JOURNEY
|       Ikuti 7 langkah mudah untuk membangun rekam jejak keuangan usahamu.    |
|                                                                              |
|   (1)------(2)------(3)------(4)------(5)------(6)------(7)   <- garis       |
|  +------++------++------++------++------++------++------+                     |
|  |[ikon]||[ikon]||[ikon]||[ikon]||[ikon]||[ikon]||[ikon]|                     |
|  |Judul ||Judul ||Judul ||Judul ||Judul ||Judul ||Judul |                     |
|  |Desk. ||Desk. ||Desk. ||Desk. ||Desk. ||Desk. ||Desk. |                     |
|  +------++------++------++------++------++------++------+                     |
|                                                                              |
|  +------------------------------------------------------------------------+  |
|  |  Siap memulai perjalananmu?          |   [ Mulai Sekarang -> ] <- CTA 2|  |  CTA BAND
|  |  Mulai bangun rekam jejak ...        |                                 |  |
|  +------------------------------------------------------------------------+  |
|                    Tentang Kami  |  FAQ  |  Kontak                           |  FOOTER LINK
+------------------------------------------------------------------------------+
```

## 5. Wireframe mobile (di bawah 768 px) — rekomendasi, tidak ada di desain

Desain hanya menampilkan versi desktop. Untuk mobile, ubah 7 kartu menjadi **timeline vertikal** (garis di kiri, kartu ditumpuk).

```
+------------------------------+
| [S] SLIKU               [=]  |  NAVBAR (menu jadi hamburger)
+------------------------------+
|  Cara Kerja SLIKU     [Ciku] |
|  Dari catatan harian sampai  |  HERO (Ciku lebih kecil)
|  bukti usaha ...             |
|  [ Mulai Sekarang -> ]       |
+==============================+
|  Perjalananmu Bersama SLIKU  |  JOURNEY
|  Ikuti 7 langkah mudah ...   |
|                              |
|  (1)  +--------------------+ |
|   |   | [ikon] Daftar      | |
|   |   | Buat akun dalam... | |
|  (2)  +--------------------+ |
|   |   | [ikon] Kenalkan... | |
|   :   +--------------------+ |
|  (7)  +--------------------+ |
|       | [ikon] Bagikan ... | |
|       +--------------------+ |
+------------------------------+
|  Siap memulai perjalananmu?  |  CTA BAND (susun vertikal)
|  Mulai bangun rekam jejak... |
|  [ Mulai Sekarang -> ]       |
|  Tentang Kami | FAQ | Kontak |
+------------------------------+
```

---

## 6. Spesifikasi komponen

### 6.1 Navbar
- Isi: logo SLIKU (ikon S + teks), menu **Beranda, Cara Kerja, Tentang Kami, FAQ, Kontak**, tombol **Masuk** di kanan.
- Menu aktif: teks tebal dan garis bawah (di halaman ini: Cara Kerja). Beri `aria-current="page"`.
- Sticky di atas saat scroll (rekomendasi).
- Setelah login: tombol Masuk diganti menu profil. Desain untuk keadaan ini belum final, jadi ikuti navbar sesudah login yang sudah ada.

### 6.2 Hero
- Ikon dalam lingkaran putih, lalu `<h1>` **"Cara Kerja SLIKU"**.
- Pengantar: *"Dari catatan harian sampai bukti usaha yang bisa dipercaya, begini perjalananmu bersama SLIKU."*
- **CTA 1:** tombol pill utama **"Mulai Sekarang"** dengan ikon panah.
- Ilustrasi maskot Ciku di kanan (aksesori peta). Hanya satu Ciku per layar dan tidak boleh menutupi tombol.
- Latar mint dengan daun dekoratif (elemen visual saja, bukan konten).

### 6.3 Section Journey
- Wadah kartu putih besar dengan sudut atas membulat, menimpa bagian bawah hero.
- Judul `<h2>` **"Perjalananmu Bersama SLIKU"** dengan ikon di lingkaran hijau, subjudul *"Ikuti 7 langkah mudah untuk membangun rekam jejak keuangan usahamu."*
- Berisi **7 kartu langkah** (lihat 6.4), dihubungkan garis horizontal yang melewati badge nomor.

### 6.4 Kartu langkah (7 buah, urutan tetap)
Setiap kartu terdiri dari:
1. **Badge nomor** (1–7) di atas kartu, di atas garis penghubung.
2. **Ikon** dalam kotak mint berujung membulat.
3. **Judul** (tebal, bisa 1–2 baris).
4. **Deskripsi** (teks biasa, 3–4 baris).

| No | Judul | Deskripsi | Ikon (di desain) |
|---|---|---|---|
| 1 | Daftar | Buat akun dalam hitungan menit. Kamu cukup menyiapkan email dan kata sandi. | user-plus |
| 2 | Kenalkan Usahamu | Isi identitas dan legalitas usaha, lalu pilih tujuan penggunaanmu. Ini membantu SLIKU memahami usahamu. | toko |
| 3 | Catat Setiap Hari | Lakukan Daily Closing di akhir hari dan unggah bukti transaksi bila ada. Cukup beberapa menit, tetapi dampaknya besar dalam jangka panjang. | kalender |
| 4 | Lihat Skor dan Grade | Setelah data terkumpul, kamu bisa melihat skor, grade, dan tren arus kas 30 harimu. | grafik naik |
| 5 | Perbaiki dengan Rencana 30 Hari | Ikuti langkah-langkah praktis untuk menaikkan skor, mulai dari faktor yang paling perlu diperbaiki. | checklist |
| 6 | Buat Paspor SLIKU | Rangkum profil dan kondisi usahamu dalam satu Paspor yang rapi dan siap dibagikan. | kartu ID |
| 7 | Bagikan dengan Izinmu | Pilih siapa yang boleh melihat, tentukan data apa saja, dan cabut aksesnya kapan pun kamu mau. | share |

Catatan: teks di desain dipersingkat pada beberapa kartu. Teks lengkap di tabel ini mengikuti user story. Gunakan teks user story sebagai sumber kebenaran, dan beri tahu UI/UX bila kartu jadi terlalu panjang.

### 6.5 CTA band
- Pill besar berlatar mint: judul **"Siap memulai perjalananmu?"**, subjudul *"Mulai bangun rekam jejak keuangan usahamu bersama SLIKU."*, pembatas vertikal, lalu **CTA 2** "Mulai Sekarang" dengan ikon panah.
- Perilaku CTA 2 **sama persis** dengan CTA 1.

### 6.6 Footer link
Teks sejajar: **Tentang Kami | FAQ | Kontak**, dipisah garis tegak. Tidak ada copyright atau elemen lain di desain.

---

## 7. Logika dan perilaku

1. **Halaman publik.** `/cara-kerja` tidak memakai auth guard. Pengguna belum login maupun sudah login bisa membukanya.
2. **CTA sadar-login.** Saat tombol diklik, baca status login (session/token) pada saat itu, lalu arahkan:
   ```
   onClick("Mulai Sekarang"):
     if (!isAuthenticated)  -> navigate("/daftar")
     else                   -> navigate("/beranda")   // Dashboard
   ```
   Jika session kedaluwarsa atau tidak terbaca, perlakukan sebagai **belum login**.
3. **Label tombol tetap** "Mulai Sekarang" untuk kedua kondisi (sesuai AC).
4. **CTA 1 dan CTA 2** memakai satu handler yang sama.
5. **Konten statis.** Tidak ada input, form, atau panggilan API untuk konten. Seluruh teks bisa ditulis langsung di front-end.
6. **State tombol:** hover (warna sedikit lebih gelap), focus (outline terlihat), active/pressed. Tidak ada state loading karena hanya navigasi.
7. **Animasi (opsional, rekomendasi):** kartu langkah muncul bertahap saat di-scroll. Hormati `prefers-reduced-motion`.

---

## 8. Responsif (rekomendasi, karena desain hanya desktop)

| Lebar layar | Susunan langkah | Catatan |
|---|---|---|
| 1280 px ke atas | 7 kolom dalam satu baris, garis penghubung horizontal | Seperti desain |
| 768–1279 px | Grid 4 kolom di baris pertama, 3 kolom di baris kedua rata tengah | Garis penghubung per baris atau disembunyikan |
| Di bawah 768 px | Timeline vertikal, garis di kiri, kartu ditumpuk 1 kolom | Navbar jadi hamburger, CTA band disusun vertikal |

Aturan umum: urutan langkah tidak boleh berubah di ukuran layar mana pun, dan teks tidak boleh terpotong.

---

## 9. Aksesibilitas
- Gunakan satu `<h1>` ("Cara Kerja SLIKU") dan `<h2>` untuk section Journey.
- Daftar langkah memakai `<ol>` dengan 7 `<li>`.
- Badge nomor memuat teks terbaca pembaca layar, misalnya "Langkah 1", meskipun tampilan visualnya hanya angka (lihat pertanyaan terbuka no. 1).
- Ikon dekoratif diberi `aria-hidden="true"`. Ilustrasi Ciku memakai `alt` singkat atau `alt=""` bila murni dekoratif.
- Kontras teks terhadap latar minimal WCAG AA. Tombol punya area tap minimal 44 px di mobile.

---

## 10. Pemetaan Acceptance Criteria dan skenario uji

| AC | Skenario uji | Hasil yang diharapkan |
|---|---|---|
| AC1 | Buka halaman lewat menu Cara Kerja (sebelum dan sesudah login) | Muncul judul "Cara Kerja SLIKU", pengantar, 7 langkah berurutan, dan tombol "Mulai Sekarang" |
| AC2 | Scroll dari atas ke bawah di desktop dan mobile | Nomor (Langkah 1–7), judul, dan deskripsi terlihat jelas, berurutan, tidak terpotong |
| AC3 | Belum login, klik "Mulai Sekarang" (CTA 1 dan CTA 2) | Diarahkan ke halaman Registrasi |
| AC4 | Sudah login, klik "Mulai Sekarang" (CTA 1 dan CTA 2) | Diarahkan ke Beranda / Dashboard |
| Tambahan | Buka `/cara-kerja` langsung lewat URL tanpa login | Halaman tetap tampil (tidak di-redirect ke login) |
| Tambahan | Klik menu navbar lain dari halaman ini | Pindah ke halaman terkait, menu aktif berpindah |

---

## 11. Hal yang perlu dikonfirmasi sebelum atau saat implementasi

1. **Label "Langkah N".** AC2 menyebut nomor urut "Langkah 1 hingga Langkah 7", tapi desain hanya menampilkan angka di badge. Usulan: tetap tampilkan angka, tambahkan teks "Langkah N" yang tersembunyi secara visual (untuk pembaca layar dan pengujian), atau tambahkan label kecil di kartu. Mohon UI/UX memutuskan.
2. **Navbar konsisten.** Navbar di desain ini punya menu **Cara Kerja**, sedangkan desain US-25 (FAQ) dan US-26 (Tentang Kami) belum memilikinya. Implementasikan satu komponen navbar bersama supaya semua halaman publik konsisten.
3. **Nama rute.** `/daftar`, `/masuk`, `/beranda` hanyalah placeholder. Samakan dengan routing aplikasi.
4. **Navbar sesudah login.** Desain hanya menunjukkan kondisi sebelum login. Belum ada desain final untuk pengguna yang sudah login, jadi ikuti implementasi yang ada.
5. **Footer.** Footer di desain hanya memuat Tentang Kami, FAQ, dan Kontak. Tidak ada Beranda atau Cara Kerja. Cek apakah itu disengaja.
6. **Panjang teks kartu.** Beberapa deskripsi di user story lebih panjang daripada teks di desain. Pastikan tinggi kartu fleksibel (jangan tinggi tetap).

---

## 12. Daftar aset yang dibutuhkan
- Logo SLIKU (ikon S dan wordmark), file asli dari brand guideline (jangan diubah bentuk atau warnanya).
- Ilustrasi Ciku pose memegang peta (PNG transparan). Ciku di desain ini berwarna cyan, sedangkan brand guideline menetapkan Ciku teal gelap, jadi konfirmasi versi yang dipakai.
- 7 ikon langkah (set ikon garis yang konsisten, misalnya Lucide) plus 2 ikon section (hero dan Journey).
- Daun dekoratif latar (PNG/SVG, boleh diganti dengan gradien sederhana jika tidak tersedia).
- Font: Plus Jakarta Sans (cadangan Helvetica atau Arial).
