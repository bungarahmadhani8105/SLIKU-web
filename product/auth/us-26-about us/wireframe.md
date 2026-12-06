# US-26: Halaman Tentang Kami (About Us) — Wireframe dan Handoff

**Prioritas:** Could | **Ukuran:** S | **Untuk:** Vibe Coder (dan QA)
**Sumber:** desain UI US-26 (landscape 16:9, sudah memuat foto tim), user story, user flow.

Dokumen ini menjelaskan struktur halaman, perilaku komponen, dan alur pengguna sesuai desain. Warna, font, dan ukuran detail mengikuti desain dan brand guideline SLIKU (font Plus Jakarta Sans). Wireframe di bawah hanya menunjukkan struktur.

---

## 1. Ringkasan

Halaman informasi statis yang menjawab pertanyaan pengunjung: "Siapa di balik SLIKU, dan kenapa saya boleh percaya?" Halaman ini publik (tanpa login), berisi cerita latar belakang, 1 visi, 3 misi, dan profil 5 anggota tim. Tidak ada form atau input. Satu-satunya ajakan bertindak di halaman ini adalah tautan **Hubungi kami**.

---

## 2. Alur pengguna (disesuaikan dengan desain)

```mermaid
flowchart TD
    A([Pengguna di web SLIKU]) --> B[Klik menu 'Tentang Kami' di navbar]
    B --> C[Halaman Tentang Kami dimuat:<br/>Hero + Cerita + Visi + Misi + Tim + CTA]
    C --> D[Membaca Cerita Kami]
    D --> E[Membaca Visi dan Misi]
    E --> F[Scroll ke Tim Kami:<br/>5 kartu foto, nama, peran]
    F --> G{Ingin lanjut?}
    G -- 'Hubungi kami' --> H([Halaman Kontak])
    G -- Menu navbar --> I([Beranda / FAQ / Kontak / Masuk])
    G -- Tidak --> J([Menutup halaman])
```

**Penjelasan langkah demi langkah**

1. **Akses.** Pengguna menekan **Tentang Kami** di navbar. Menu ini tampil sebelum dan sesudah login. Saat di halaman ini, menu ditandai aktif (teks tebal dan garis bawah).
2. **Tampilan awal.** Hero menampilkan judul "Tentang Kami", subjudul, dan maskot Ciku. Di bawahnya terdapat satu kartu putih besar berisi seluruh konten.
3. **Membaca cerita (kolom kiri).** Tiga paragraf yang menjelaskan masalah UMKM, asal SLIKU, dan keyakinan tim.
4. **Visi dan Misi (kolom kanan).** Satu pernyataan visi dalam kotak, lalu tiga misi bernomor.
5. **Tim Kami.** Pengguna menggulir ke baris bawah kartu untuk melihat 5 anggota tim: foto, nama, dan peran.
6. **Tindak lanjut.** Di bawah kartu ada pill "Masih ingin mengenal kami lebih jauh? **Hubungi kami**" yang mengarah ke halaman Kontak. Pengguna juga bisa pindah halaman lewat navbar atau menutup halaman.

**Tabel routing (nama rute adalah placeholder, samakan dengan routing aplikasi)**

| Aksi | Tujuan |
|---|---|
| Klik "Tentang Kami" di navbar | `/tentang-kami` |
| Klik "Hubungi kami" (pill bawah) | `/kontak` |
| Klik Beranda / FAQ / Kontak di navbar | halaman masing-masing |
| Klik "Masuk" (kanan atas, belum login) | `/masuk` |

---

## 3. Struktur halaman (urutan dari atas ke bawah)

| # | Section | Isi |
|---|---|---|
| 1 | Navbar | Logo, 4 menu (Beranda, Tentang Kami, FAQ, Kontak), tombol Masuk |
| 2 | Hero | Ikon, judul, subjudul, maskot Ciku, daun dekoratif |
| 3 | Kartu konten (kiri) | Cerita Kami |
| 3 | Kartu konten (kanan) | Visi, lalu Misi |
| 4 | Kartu konten (bawah) | Tim Kami (5 kartu anggota) |
| 5 | CTA pill | Teks ajakan dan tautan Hubungi kami |

Catatan: desain ini tidak memiliki footer.

---

## 4. Wireframe desktop (lebar 1200 px ke atas)

```
+------------------------------------------------------------------------------+
| [S] SLIKU   Beranda  Tentang Kami*  FAQ  Kontak                  [ Masuk > ] |  NAVBAR (* aktif)
+------------------------------------------------------------------------------+
|  (daun)                                                         (daun)       |
|   (o)   Tentang Kami                                       +------------+    |  HERO
|  ikon   Mengenal lebih dekat SLIKU dan orang-orang         |   Ciku     |    |
|         di baliknya.                                       +------------+    |
+==============================================================================+
| +--------------------------------------------------------------------------+ |
| | (o) Cerita Kami                    | (o) Visi                            | |
| |  Paragraf 1 ...                    |  +--------------------------------+ | |
| |  Paragraf 2 ...                    |  | (o) | Membuat setiap usaha ... | | |
| |  Paragraf 3 ...                    |  +--------------------------------+ | |
| |                                    | (o) Misi                            | |
| |                                    |  (1) Memudahkan pencatatan ...      | |
| |                                    |  (2) Mengubah catatan ...           | |
| |                                    |  (3) Menjaga kendali penuh ...      | |
| |--------------------------------------------------------------------------| |
| | (o) Tim Kami                                                             | |
| | +--------+ +--------+ +--------+ +--------+ +--------+                   | |
| | | (foto) | | (foto) | | (foto) | | (foto) | | (foto) |   foto bulat 1:1   | |
| | | Nama   | | Nama   | | Nama   | | Nama   | | Nama   |                    | |
| | |[Peran] | |[Peran] | |[Peran] | |[Peran] | |[Peran] |   chip peran       | |
| | +--------+ +--------+ +--------+ +--------+ +--------+                   | |
| +--------------------------------------------------------------------------+ |
|        +----------------------------------------------------------+          |
|        | (headset) Masih ingin mengenal kami lebih jauh? | Hubungi kami -> |  |  CTA PILL
|        +----------------------------------------------------------+          |
+------------------------------------------------------------------------------+
```

## 5. Wireframe mobile (di bawah 768 px) — rekomendasi, tidak ada di desain

Desain hanya menampilkan versi desktop. Untuk mobile, kolom kiri dan kanan ditumpuk menjadi satu kolom, dan tim tampil 2 kolom.

```
+------------------------------+
| [S] SLIKU               [=]  |  NAVBAR (menu jadi hamburger)
+------------------------------+
|  Tentang Kami         [Ciku] |
|  Mengenal lebih dekat ...    |  HERO (Ciku lebih kecil)
+==============================+
| +--------------------------+ |
| | (o) Cerita Kami          | |
| |  Paragraf 1              | |
| |  Paragraf 2              | |
| |  Paragraf 3              | |
| | (o) Visi                 | |
| |  [ Membuat setiap ... ]  | |
| | (o) Misi                 | |
| |  (1) ...                 | |
| |  (2) ...                 | |
| |  (3) ...                 | |
| | (o) Tim Kami             | |
| |  +--------+ +--------+   | |
| |  | (foto) | | (foto) |   | |
| |  | Nama   | | Nama   |   | |
| |  |[Peran] | |[Peran] |   | |
| |  +--------+ +--------+   | |
| |  +--------+ +--------+   | |
| |  | ...    | | ...    |   | |
| |  +--------+ +--------+   | |
| |       +--------+         | |
| |       | (foto) |  kartu 5 di tengah
| |       +--------+         | |
| +--------------------------+ |
|  Masih ingin mengenal kami   |  CTA PILL (susun vertikal)
|  lebih jauh?                 |
|  Hubungi kami ->             |
+------------------------------+
```

---

## 6. Spesifikasi komponen

### 6.1 Navbar
- Isi: logo SLIKU (ikon S + teks), menu **Beranda, Tentang Kami, FAQ, Kontak**, tombol **Masuk** di kanan.
- Menu aktif (Tentang Kami): teks tebal dan garis bawah berwarna teal. Beri `aria-current="page"`.
- Sticky di atas saat scroll (rekomendasi).
- Setelah login: tombol Masuk diganti menu profil. Desain kondisi ini belum final, ikuti navbar sesudah login yang sudah ada.

### 6.2 Hero
- Ikon (orang banyak) dalam lingkaran, `<h1>` **"Tentang Kami"**, subjudul *"Mengenal lebih dekat SLIKU dan orang-orang di baliknya."*
- Ilustrasi Ciku di kanan. Satu Ciku per layar, tidak menutupi elemen interaktif.
- Latar mint dengan daun dekoratif (elemen visual saja).

### 6.3 Kartu konten
- Satu wadah putih/krem berujung membulat dengan bayangan halus, menimpa bagian bawah hero.
- Setiap sub-bagian memiliki **judul section**: ikon dalam lingkaran hijau teal + judul tebal.
- Desktop: baris atas 2 kolom (Cerita di kiri, Visi+Misi di kanan), baris bawah selebar kartu (Tim Kami).

### 6.4 Cerita Kami
`<h2>` "Cerita Kami", diikuti 3 paragraf (teks lengkap di bagian 7). Teks mengalir di kolom kiri tanpa pemotongan atau "baca selengkapnya".

### 6.5 Visi
- `<h2>` "Visi", lalu satu kotak mint berujung membulat: ikon target dalam lingkaran, garis pemisah vertikal, dan **pernyataan visi** (teks tebal).
- Tepat **1** pernyataan.

### 6.6 Misi
- `<h2>` "Misi", lalu 3 baris bernomor 1–3. Setiap baris: badge angka hijau + teks misi, dengan border tipis dan sudut membulat.
- Tepat **3** poin. Gunakan `<ol>`.

### 6.7 Tim Kami
- `<h2>` "Tim Kami", lalu **5 kartu anggota** dalam satu baris (desktop). Setiap kartu:
  1. **Foto profil** bulat dengan cincin tipis putus-putus di tepinya (sesuai desain).
  2. **Nama** (tebal, rata tengah).
  3. **Chip peran** (latar mint, teks kecil).
- Urutan tetap seperti di tabel bagian 7.
- Foto harus tetap 1:1, tidak ditarik, dan wajah tidak terpotong (lihat bagian 8).

### 6.8 CTA pill
- Pill mint di tengah: ikon headset, teks *"Masih ingin mengenal kami lebih jauh?"*, pembatas vertikal, tautan tebal bergaris bawah **"Hubungi kami"** dengan ikon panah.
- Tautan membuka halaman **Kontak**.

---

## 7. Konten final (sumber kebenaran: user story)

**Judul:** Tentang Kami
**Subjudul:** Mengenal lebih dekat SLIKU dan orang-orang di baliknya.

**Cerita Kami**

1. Banyak pelaku UMKM menjalankan usaha yang sehat, tetapi sulit membuktikannya. Catatan keuangan tersebar di buku tulis, struk, atau hanya tersimpan di ingatan. Saat butuh modal, lembaga pembiayaan meminta bukti yang rapi, dan di situlah banyak usaha kecil tersandung.
2. Kami adalah Mahasiswa Universitas Indonesia yang melihat masalah ini di lingkungan sekitar kami. Dari sanalah SLIKU lahir: aplikasi sederhana yang mengajak pemilik usaha mencatat sedikit setiap hari, lalu mengubahnya menjadi skor, grade, dan Paspor SLIKU yang bisa dibagikan dengan aman.
3. Kami percaya kamu tidak perlu menjadi akuntan untuk punya rekam jejak keuangan yang kuat. Kamu hanya perlu konsisten, dan SLIKU membantu sisanya.

**Visi**
Membuat setiap usaha kecil punya bukti kelayakan yang mudah dibuat dan dapat dipercaya.

**Misi**
1. Memudahkan pencatatan keuangan harian bagi pelaku UMKM.
2. Mengubah catatan sederhana menjadi penilaian usaha yang mudah dipahami.
3. Menjaga kendali penuh atas data tetap di tangan pemilik usaha.

**Tim Kami**

| No | Nama | Peran | Berkas foto |
|---|---|---|---|
| 1 | Bunga Rahmadhani | Vibe Coder | `foto-bunga` (dari desain) |
| 2 | Natasya Nurul Aini | System Analyst | `foto-natasya` |
| 3 | Amira Meutia Dewi | UI/UX | `foto-amira` |
| 4 | Fathia Kurnia Yasmin | Scrum Master | `foto-fathia` |
| 5 | Nurul Nayla Rahmadani | QA Tester | `foto-nayla` |

**Pill bawah:** Masih ingin mengenal kami lebih jauh? | Hubungi kami

**Tidak ditampilkan di halaman:** catatan internal di user story seperti "(Foto tersedia)", "(Pastikan aset foto sudah dilampirkan)", dan catatan penutup tentang resolusi foto. Itu hanya checklist untuk tim.

---

## 8. Foto profil (AC4)

- Bentuk bulat dengan rasio **1:1**. Gunakan `aspect-ratio: 1 / 1`, `object-fit: cover`, dan `object-position: center top` agar wajah tidak terpotong.
- Siapkan sumber foto minimal 400×400 px, wajah di tengah, pencahayaan seragam.
- Ukuran tampilan: sekitar 84 px (desktop, sesuai desain) dan minimal 80 px di mobile.
- Kartu tidak boleh menyempit sampai foto berubah menjadi oval. Atur lebar kartu, bukan lebar foto.
- Atribut `alt`: "Foto [Nama], [Peran]". Gunakan `loading="lazy"` dan sertakan `width` dan `height` untuk mencegah layout bergeser.
- **Fallback bila foto gagal dimuat:** tampilkan lingkaran mint dengan ikon orang (sama seperti placeholder di desain).

---

## 9. Logika dan perilaku

1. **Halaman publik.** `/tentang-kami` tidak memakai auth guard. Pengguna belum login maupun sudah login bisa membukanya.
2. **Konten statis.** Tidak ada input, form, atau panggilan API untuk konten. Teks boleh ditulis langsung di front-end.
3. **Tidak ada CTA bercabang.** Berbeda dengan US-27, halaman ini tidak punya perilaku yang bergantung pada status login. Tautan "Hubungi kami" selalu ke Kontak.
4. **State interaktif:** hover dan focus pada menu navbar, tombol Masuk, dan tautan Hubungi kami (focus ring terlihat).
5. **Kartu tim bersifat informatif.** Tidak bisa diklik dan tidak membuka detail.
6. **Animasi (opsional):** kartu muncul bertahap saat di-scroll. Hormati `prefers-reduced-motion`.

---

## 10. Responsif (rekomendasi, karena desain hanya desktop)

| Lebar layar | Tata letak konten | Tim Kami |
|---|---|---|
| 1200 px ke atas | 2 kolom (Cerita kiri, Visi+Misi kanan) | 5 kolom dalam satu baris |
| 768–1199 px | 1 kolom: Cerita, Visi, Misi ditumpuk | 3 kolom (3 + 2, baris kedua rata tengah) |
| Di bawah 768 px | 1 kolom, navbar jadi hamburger, Ciku diperkecil | 2 kolom (2 + 2 + 1, kartu kelima di tengah) |

Aturan umum: urutan konten tidak berubah di ukuran layar mana pun, foto tidak pernah terpotong atau terdistorsi, dan teks tidak terpotong.

---

## 11. Aksesibilitas
- Satu `<h1>` ("Tentang Kami"), dan `<h2>` untuk Cerita Kami, Visi, Misi, Tim Kami.
- Misi memakai `<ol>`. Daftar tim memakai `<ul>` dengan 5 `<li>`.
- Ikon dekoratif diberi `aria-hidden="true"`. Ilustrasi Ciku memakai `alt=""` bila murni dekoratif.
- Kontras teks terhadap latar minimal WCAG AA. Area tap minimal 44 px di mobile.

---

## 12. Pemetaan Acceptance Criteria dan skenario uji

| AC | Skenario uji | Hasil yang diharapkan |
|---|---|---|
| AC1 | Klik "Tentang Kami" di navbar (sebelum dan sesudah login) | Halaman berjudul "Tentang Kami" tampil, memuat Cerita, Visi, Misi, Tim Kami |
| AC2 | Lihat bagian Visi dan Misi | Tampil tepat 1 visi dan 3 misi, tertata jelas dan mudah dipindai |
| AC3 | Scroll ke Tim Kami | Tampil 5 kartu dengan foto, nama, dan peran sesuai tabel bagian 7, dalam urutan yang sama |
| AC4 | Ubah lebar layar dari desktop ke mobile | Susunan tim menyesuaikan (5, 3+2, 2+2+1 kolom), foto tetap bulat 1:1 dan wajah tidak terpotong |
| Tambahan | Buka `/tentang-kami` lewat URL tanpa login | Halaman tetap tampil |
| Tambahan | Klik "Hubungi kami" | Pindah ke halaman Kontak |
| Tambahan | Klik menu navbar lain | Pindah ke halaman terkait, menu aktif berpindah |

---

## 13. Hal yang perlu dikonfirmasi sebelum atau saat implementasi

1. **Navbar konsisten.** Navbar desain ini hanya memiliki Beranda, Tentang Kami, FAQ, Kontak. Desain US-27 menambahkan menu **Cara Kerja**. Implementasikan satu komponen navbar bersama supaya semua halaman publik konsisten, lalu putuskan apakah Cara Kerja ikut tampil di halaman ini.
2. **Tidak ada footer.** AC1 dan user flow menyebut "navigasi atau footer", tetapi desain tidak punya footer. Akses lewat navbar sudah memenuhi AC1. Bila nanti ada footer, tambahkan tautan Tentang Kami di sana.
3. **Langkah lanjutan di user flow.** User flow menyebut kelanjutan ke "Daftar" atau "Cara Kerja SLIKU", sedangkan desain hanya menyediakan navbar dan "Hubungi kami". Jika ingin ada ajakan mendaftar di halaman ini, itu perlu ditambahkan ke desain terlebih dahulu.
4. **Navbar sesudah login.** Desain hanya menunjukkan kondisi sebelum login. Ikuti implementasi navbar sesudah login yang sudah ada.
5. **Nama rute.** `/tentang-kami`, `/kontak`, `/masuk` hanyalah placeholder. Samakan dengan routing aplikasi.
6. **Penulisan teks.** Di user story tertulis "Mahasiswa Universitas Indonesia" dengan huruf M kapital di tengah kalimat. Konfirmasi apakah mau diganti "mahasiswa". Wireframe ini mengikuti teks user story apa adanya.
7. **Cincin foto.** Cincin putus-putus di sekeliling foto berasal dari gaya placeholder. Konfirmasi dengan UI/UX apakah dipertahankan pada foto final.

---

## 14. Daftar aset yang dibutuhkan
- Logo SLIKU (ikon S dan wordmark), file asli dari brand guideline (jangan diubah bentuk atau warnanya).
- Ilustrasi Ciku (PNG transparan). Ciku di desain ini berwarna cyan seperti US-25 dan US-27, sedangkan brand guideline menetapkan teal gelap, jadi konfirmasi versi yang dipakai.
- 5 foto tim rasio 1:1 (lihat bagian 8).
- Ikon section (buku, mata, target, orang banyak), ikon headset, dan ikon panah (satu set ikon garis yang konsisten, misalnya Lucide).
- Daun dekoratif latar (PNG/SVG, boleh diganti gradien sederhana bila tidak tersedia).
- Font: Plus Jakarta Sans (cadangan Helvetica atau Arial).
