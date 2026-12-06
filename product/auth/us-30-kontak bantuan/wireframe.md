# US-30: Halaman Kontak / Bantuan — Wireframe dan Handoff

**Prioritas:** Should | **Ukuran:** S | **Untuk:** Vibe Coder (dan QA)
**Sumber:** Desain UI US-30 (PNG, landscape 16:9), User Story, User Flow.

Dokumen ini menjelaskan struktur halaman, perilaku formulir dan validasi, alur pengguna, serta *edge cases* dari desain halaman **Kontak / Bantuan ("Butuh Bantuan?")**. Warna, font, dan ukuran detail mengikuti desain dan brand guideline SLIKU (font **Plus Jakarta Sans**). Wireframe ASCII di bawah menunjukkan struktur tata letak tanpa memerlukan file gambar terpisah.

## 1. Ringkasan

Halaman bantuan publik (dapat diakses tanpa login) bagi pelaku UMKM atau pengunjung SLIKU yang mengalami kendala atau memiliki pertanyaan lanjutan di luar halaman FAQ. Halaman ini menampilkan judul **"Butuh Bantuan?"**, teks pengantar dengan tautan cepat ke **Pertanyaan yang Sering Diajukan (FAQ)**, informasi kontak resmi (`sliku@gmail.com`) beserta estimasi waktu balasan (**1 x 24 jam kerja**), serta formulir pengiriman pesan (*Nama*, *Email*, dan *Pesan*).

## 2. Alur pengguna

```
flowchart TD
    A([Pengguna di aplikasi / web SLIKU]) --> B{Dari mana akses dibuka?}
    B -- Menu 'Kontak' di Navbar --> C[Halaman Kontak / Bantuan dimuat<br/>Judul 'Butuh Bantuan?' + Info + Form]
    B -- Tautan 'Hubungi kami' di bawah halaman / Footer --> C
    B -- Tautan rujukan dari halaman FAQ (US-25) --> C

    C --> D{Aksi Pengguna?}
    D -- Klik tautan 'Pertanyaan yang Sering Diajukan' --> E([Arahkan ke halaman FAQ /faq])
    D -- Klik email sliku@gmail.com --> F([Buka aplikasi email ke sliku@gmail.com])
    D -- Isi & klik 'Kirim Pesan' --> G{Validasi Nama, Email, Pesan}

    G -- Tidak valid / kosong --> H[Tampilkan pesan error di kolom terkait<br/>& cegah pengiriman form]
    H --> D

    G -- Valid semua --> I[Proses pengiriman pesan<br/>& kosongkan kembali kolom form]
    I --> J[Tampilkan notifikasi sukses:<br/>'Terima kasih! Pesanmu sudah kami terima<br/>dan akan segera kami balas.']
    J --> K([Selesai])
```

**Penjelasan langkah demi langkah**

1. **Titik Masuk (Entry Point).** Pengguna membuka halaman **Kontak / Bantuan** melalui menu **Kontak** di *navbar*, tautan **Hubungi kami** pada *banner* bantuan di bagian bawah halaman (seperti pada Kebijakan Privasi / Syarat dan Ketentuan), *footer* situs, atau tautan rujukan dari halaman FAQ.
2. **Tampilan Awal.** Sistem memuat halaman dengan judul **Butuh Bantuan?**, teks pengantar yang memuat tautan ke **Pertanyaan yang Sering Diajukan**, kartu informasi kontak di kiri (`sliku@gmail.com` dan `1 x 24 jam kerja`), serta kartu formulir **Hubungi Kami** di kanan.
3. **Alternatif Bantuan Cepat.** Pengguna dapat mengklik tautan **Pertanyaan yang Sering Diajukan** untuk mengecek jawaban mandiri di halaman FAQ (US-25), atau mengklik alamat email `sliku@gmail.com` untuk membuka aplikasi email bawaan perangkat.
4. **Pengisian & Validasi Formulir.** Pengguna mengisi kolom **Nama**, **Email**, dan **Pesan**, lalu menekan tombol **Kirim Pesan**. Jika ada kolom yang kosong atau format email tidak valid, sistem menampilkan pesan error pada kolom terkait dan mencegah pengiriman.
5. **Konfirmasi Sukses.** Jika semua kolom valid dan pengiriman berhasil, sistem mengosongkan kembali isian formulir dan menampilkan notifikasi sukses: *"Terima kasih! Pesanmu sudah kami terima dan akan segera kami balas."*

**Tabel routing & perilaku tautan**

| Aksi | Kondisi | Tujuan / Perilaku |
|---|---|---|
| Klik menu "Kontak" di Navbar | Semua pengguna | Navigasi ke `/kontak` (status menu aktif: tebal & garis bawah) |
| Klik "Hubungi kami" di banner bawah / footer | Semua pengguna | Navigasi ke `/kontak` |
| Klik tautan "Pertanyaan yang Sering Diajukan" di pengantar | Semua pengguna | Navigasi ke `/faq` (halaman FAQ / US-25) |
| Klik `sliku@gmail.com` | Semua pengguna | Membuka klien email (`mailto:sliku@gmail.com`) |
| Submit formulir valid | Semua input valid | Kirim pesan, reset form, tampilkan pesan sukses |
| Klik "Masuk >" di Navbar | Belum login | Navigasi ke `/masuk` |

## 3. Struktur halaman (urutan dari atas ke bawah)

| # | Section | Isi |
|---|---|---|
| 1 | Navbar | Logo SLIKU, 4 menu navigasi (`Kontak` aktif), tombol `Masuk >` |
| 2 | Hero / Header Band | Ikon percakapan, judul `Butuh Bantuan?`, teks pengantar + tautan FAQ, maskot Ciku |
| 3 | Main Content (2 Kartu) | Kartu kiri: **Kontak Kami** (email & waktu respon); Kartu kanan: **Hubungi Kami** (form Nama, Email, Pesan, tombol Kirim Pesan) |
| 4 | Help Banner (Bawah) | Banner kapsul *"Masih ada pertanyaan tentang datamu? \| **Hubungi kami** →"* |

## 4. Wireframe desktop (lebar 1280 px ke atas)

```
+----------------------------------------------------------------------------------+
| [S] SLIKU   Beranda   Tentang Kami   FAQ   Kontak*                   [ Masuk > ] |  NAVBAR (* aktif)
+----------------------------------------------------------------------------------+
| (daun dekoratif)                                             (daun dekoratif)    |
|   (o)   Butuh Bantuan?                                           +----------+   |
|  ikon   Punya pertanyaan atau butuh bantuan? Tim kami siap...     |   Ciku   |   |  HERO
|         ...bisa membaca [Pertanyaan yang Sering Diajukan (FAQ)].  +----------+   |
+==================================================================================+
|  +------------------------+     +----------------------------------------------+ |
|  | Kontak Kami            |     | Hubungi Kami                                 | |
|  |                        |     |                                              | |
|  | [✉️] Email:            |     | Nama                                         | |
|  |      sliku@gmail.com   |     | +------------------------------------------+ | |
|  |                        |     | |                                          | | |
|  | [🕒] Waktu Respon:     |     | +------------------------------------------+ | |
|  |      1 x 24 jam kerja  |     | Email                                        | |
|  |                        |     | +------------------------------------------+ | |  MAIN CONTENT
|  | Kami akan berusaha     |     | |                                          | | |  (2 KARTU)
|  | menjawab pesanmu       |     | +------------------------------------------+ | |
|  | secepat mungkin.       |     | Pesan                                        | |
|  |                        |     | +------------------------------------------+ | |
|  | [ikon] [ikon] [ikon]   |     | |                                          | | |
|  |                        |     | |                                          | | |
|  |                        |     | +------------------------------------------+ | |
|  |                        |     | [           Kirim Pesan  ➤           ]     | |
|  +------------------------+     +----------------------------------------------+ |
|                                                                                  |
|          +------------------------------------------------------------+          |
|          |  🎧  Masih ada pertanyaan tentang datamu? | Hubungi kami → |          |  HELP BANNER
|          +------------------------------------------------------------+          |
| (daun dekoratif)                                             (daun dekoratif)    |
+----------------------------------------------------------------------------------+
```

## 5. Wireframe mobile (di bawah 768 px) — rekomendasi, tidak ada di desain

Desain hanya menampilkan versi desktop. Untuk tampilan mobile, dua kartu disusun vertikal dan tombol kirim menyesuaikan lebar kontainer.

```
+----------------------------------+
| [S] SLIKU                   [=]  |  NAVBAR (hamburger menu)
+----------------------------------+
|  (o) Butuh Bantuan?       [Ciku] |  HERO
|  Tim kami siap membantu...       |
|  [Pertanyaan yang Sering...]     |
+==================================+
| +------------------------------+ |
| | Kontak Kami                  | |
| | [✉️] Email: sliku@gmail.com  | |
| | [🕒] Waktu Respon:           | |
| |      1 x 24 jam kerja        | |  KARTU 1 (ATAS)
| | Kami akan berusaha menjawab... | |
| | [ikon] [ikon] [ikon]         | |
| +------------------------------+ |
|                                  |
| +------------------------------+ |
| | Hubungi Kami                 | |
| | Nama                         | |
| | [                          ] | |
| | Email                        | |
| | [                          ] | |  KARTU 2 (BAWAH)
| | Pesan                        | |
| | [                          ] | |
| | [      Kirim Pesan  ➤      ] | |
| +------------------------------+ |
|                                  |
| +------------------------------+ |
| | 🎧 Masih ada pertanyaan?     | |  HELP BANNER
| |    Hubungi kami →            | |
| +------------------------------+ |
+----------------------------------+
```

## 6. Spesifikasi komponen

### 6.1 Navbar
- Isi: logo SLIKU (ikon S + teks), menu **Beranda, Tentang Kami, FAQ, Kontak**, dan tombol **Masuk >** di kanan.
- Menu **Kontak** ditandai aktif (teks tebal dan garis bawah, `aria-current="page"`).
- Setelah login: tombol **Masuk** diganti menu profil sesuai navbar global aplikasi.

### 6.2 Hero / Header Band
- Latar krem/hijau lembut dengan daun dekoratif di sudut.
- Ikon percakapan di dalam lingkaran hijau di kiri, diikuti judul `<h1>` **"Butuh Bantuan?"** dan teks pengantar.
- Teks pengantar memuat tautan ke halaman FAQ (**Pertanyaan yang Sering Diajukan**).
- Ilustrasi maskot **Ciku** di sisi kanan atas.

### 6.3 Kartu Informasi Kontak (Kiri)
- Wadah kartu putih berujung membulat.
- Judul kartu: **"Kontak Kami"**.
- Menampilkan:
  - **Email:** `sliku@gmail.com` (harus berupa tautan `mailto:sliku@gmail.com` agar dapat diklik langsung).
  - **Waktu Respon:** `1 x 24 jam kerja`.
  - Kalimat penjelas singkat mengenai komitmen balasan tim.
  - Ikon sosial/kanal pendukung di bagian bawah kartu.

### 6.4 Kartu Formulir Hubungi Kami (Kanan)
- Wadah kartu putih berujung membulat.
- Judul kartu: **"Hubungi Kami"**.
- Terdiri dari 3 kolom input wajib:
  1. **Nama** *(input teks, wajib diisi)*
  2. **Email** *(input email, wajib diisi & format email valid)*
  3. **Pesan** *(textarea, wajib diisi)*
- Tombol aksi utama: **Kirim Pesan** (dengan ikon panah/kirim).

### 6.5 Banner Bantuan Bawah
- Banner kapsul di bagian bawah halaman: *"Masih ada pertanyaan tentang datamu? | **Hubungi kami** →"*.

## 7. Logika dan perilaku

1. **Halaman publik.** `/kontak` dapat diakses tanpa login maupun saat sudah login.
2. **Validasi formulir saat submit:**
   - **Nama:** jika kosong (`trim() === ""`), tampilkan pesan error di bawah kolom Nama dan cegah submit.
   - **Email:** jika kosong atau tidak memenuhi format email valid, tampilkan pesan error di bawah kolom Email dan cegah submit.
   - **Pesan:** jika kosong (`trim() === ""`), tampilkan pesan error di bawah kolom Pesan dan cegah submit.
   - Gunakan `noValidate` pada elemen `<form>` bila ingin menampilkan pesan error kustom yang konsisten secara visual dan aksesibel.
3. **State pengiriman & sukses:**
   - Saat proses kirim berjalan (jika memakai API/submit async), tampilkan *loading state* pada tombol agar tidak terjadi pengiriman ganda.
   - Setelah berhasil terkirim, **kosongkan kembali seluruh kolom** (`Nama`, `Email`, `Pesan`) dan tampilkan pesan sukses persis:
     > `"Terima kasih! Pesanmu sudah kami terima dan akan segera kami balas."`
4. **Tautan email & FAQ:**
   - Klik `sliku@gmail.com` memicu `mailto:sliku@gmail.com`.
   - Klik tautan **Pertanyaan yang Sering Diajukan** mengarahkan ke halaman FAQ (`/faq`).

## 8. Responsif (rekomendasi, karena desain hanya desktop)

| Lebar layar | Susunan kartu | Catatan |
|---|---|---|
| 1024 px ke atas | 2 kolom berdampingan (Kontak Kami di kiri, Hubungi Kami di kanan) | Seperti desain |
| Di bawah 1024 px (tablet & mobile) | 2 kartu ditumpuk vertikal (1 kolom), tombol kirim penuh/rapi | Navbar jadi hamburger pada `< 768 px`, banner bawah membungkus rapi |

## 9. Aksesibilitas
- Gunakan satu `<h1>` ("Butuh Bantuan?") dan heading terstruktur (`<h2>` pada judul kartu).
- Setiap input (`Nama`, `Email`, `Pesan`) harus terhubung dengan `<label>` yang jelas (`htmlFor`/`id`).
- Pesan error validasi dihubungkan dengan `aria-describedby` dan `aria-invalid="true"` pada kolom yang bermasalah.
- Notifikasi sukses menggunakan `role="status"` atau `aria-live="polite"` agar terbaca pembaca layar.
- Kontras teks minimal WCAG AA dan area klik/tap minimal 44 px.

## 10. Pemetaan Acceptance Criteria dan skenario uji

| AC | Skenario uji | Hasil yang diharapkan |
|---|---|---|
| AC1 | Buka halaman Kontak / Bantuan lewat navbar, footer, atau tautan FAQ | Muncul judul "Butuh Bantuan?", teks pengantar dengan tautan FAQ, email `sliku@gmail.com`, waktu balasan `1 x 24 jam kerja`, dan form (Nama, Email, Pesan) |
| AC2 | Klik tautan "Pertanyaan yang Sering Diajukan" pada teks pengantar | Pengguna diarahkan ke halaman FAQ (US-25) |
| AC3 | Kosongkan salah satu/semua kolom (Nama, Email, Pesan) atau isi format email tidak valid, lalu klik Kirim Pesan | Muncul pesan error pada kolom terkait dan formulir tidak terkirim |
| AC4 | Isi Nama, Email, dan Pesan secara valid, lalu klik Kirim Pesan | Pesan diproses, kolom form kembali kosong, dan muncul notifikasi `"Terima kasih! Pesanmu sudah kami terima dan akan segera kami balas."` |
| Tambahan | Klik tautan email `sliku@gmail.com` | Membuka aplikasi/klien email bawaan dengan tujuan `sliku@gmail.com` |

## 11. Hal yang perlu dikonfirmasi sebelum atau saat implementasi
1. **Endpoint / integrasi pengiriman form.** Konfirmasikan apakah pengiriman pesan menggunakan API *backend* tertentu, layanan pihak ketiga, atau simulasi/handler khusus di aplikasi.
2. **Ikon media sosial/kanal di kartu kiri.** Pastikan ikon-ikon kecil di bawah kartu "Kontak Kami" mengarah ke tautan resmi SLIKU atau hanya bersifat informatif sesuai arahan tim.
3. **Nama rute.** Samakan placeholder rute (`/kontak`, `/faq`, `/masuk`) dengan routing aplikasi SLIKU.

## 12. Daftar aset yang dibutuhkan
- Logo SLIKU (ikon S + wordmark) sesuai brand guideline.
- Ilustrasi maskot Ciku (PNG transparan) dan daun dekoratif latar (PNG/SVG).
- Ikon UI (amplop/email, jam/waktu respon, percakapan, kirim/panah, headset) dari set ikon konsisten (misalnya Lucide).
- Font: **Plus Jakarta Sans** (cadangan Helvetica atau Arial).