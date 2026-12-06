# US-31: Footer dan Navigasi — Wireframe dan Handoff

**Prioritas:** Must | **Ukuran:** S | **Untuk:** Vibe Coder (dan QA)
**Sumber:** Desain UI US-31 (JPG, landscape 16:9), User Story, User Flow.

Dokumen ini menjelaskan struktur komponen global **Navigasi Utama (Header/Navbar)** dan **Footer**, tata letak responsif (desktop, tablet, dan mobile), perilaku tautan, serta *edge cases* untuk memastikan konsistensi navigasi di seluruh halaman web dan aplikasi **SLIKU**. Warna, font, dan ukuran detail mengikuti desain dan *brand guideline* SLIKU (font **Plus Jakarta Sans**). Wireframe ASCII di bawah menunjukkan struktur tata letak tanpa memerlukan file gambar terpisah.

## 1. Ringkasan

Komponen global yang tampil secara konsisten di seluruh halaman aplikasi maupun situs publik SLIKU (baik sebelum maupun sesudah *login*). Komponen **Navigasi Utama (Navbar)** memuat logo SLIKU, 5 menu utama (*Beranda*, *Cara Kerja*, *FAQ*, *Tentang Kami*, *Kontak*), dan tombol aksi akun (*Masuk / Daftar* atau profil pengguna). Sementara itu, **Footer** memuat identitas SLIKU beserta tagline resmi **"SLIKU: Know Your Limits. Unlock Your Growth"**, seluruh **7 tautan navigasi** yang dikelompokkan secara rapi, informasi kontak pendukung, serta teks hak cipta **"© 2026 SLIKU. Seluruh hak dilindungi."**.

## 2. Alur pengguna

```mermaid
flowchart TD
    A([Mulai: Pengguna berada di halaman mana pun di SLIKU]) --> B{Pilih area navigasi}
    
    B -- Navigasi Atas / Header --> C[Klik menu pada Navbar / Drawer Mobile]
    B -- Footer Bawah Halaman --> D[Scroll ke bawah dan lihat Footer<br/>Tagline + 7 Tautan + Hak Cipta]
    
    C --> E{Pilih tautan tujuan atau aksi akun}
    D --> E
    
    E -- Beranda --> F([Halaman Beranda / Dashboard])
    E -- Cara Kerja --> G([Halaman Cara Kerja SLIKU / US-27])
    E -- FAQ --> H([Halaman FAQ / US-25])
    E -- Tentang Kami --> I([Halaman Tentang Kami / US-26])
    E -- Kebijakan Privasi --> J([Halaman Kebijakan Privasi / US-28])
    E -- Syarat & Ketentuan --> K([Halaman Syarat dan Ketentuan / US-29])
    E -- Kontak --> L([Halaman Kontak & Bantuan / US-30])
    E -- Masuk / Daftar atau Profil --> M([Halaman Autentikasi / Menu Profil Pengguna])
```

**Penjelasan langkah demi langkah**

1. **Titik Masuk (Entry Point).** Pengguna berada di halaman mana pun di dalam web atau aplikasi SLIKU (baik berstatus pengunjung *guest* maupun pengguna yang sudah *login*) dan ingin berpindah ke halaman utama, informasi, bantuan, atau dokumen legal.
2. **Akses Komponen Navigasi:**
   - **Melalui Navigasi Atas (Navbar):** Pengguna melihat menu horizontal di bagian atas layar pada tampilan desktop, atau menekan tombol ikon *hamburger* untuk membuka *drawer* navigasi pada tampilan mobile/layar sempit.
   - **Melalui Footer:** Pengguna menggulir layar ke bagian paling bawah halaman untuk melihat identitas brand, tagline resmi, daftar 7 tautan lengkap, informasi kontak, dan keterangan hak cipta.
3. **Pemilihan Tautan / Aksi.** Pengguna menekan salah satu dari 7 tautan navigasi (*Beranda*, *Cara Kerja*, *FAQ*, *Tentang Kami*, *Kebijakan Privasi*, *Syarat dan Ketentuan*, atau *Kontak*) maupun tombol aksi akun.
4. **Pengalihan Halaman.** Sistem mengarahkan pengguna secara langsung ke halaman tujuan yang sesuai (US-25 hingga US-30 maupun Beranda/Autentikasi) tanpa *broken link* (error 404) dan memperbarui indikator menu aktif pada *Navbar*.

**Tabel routing & perilaku tautan**

| Aksi | Lokasi Komponen | Tujuan / Perilaku |
|---|---|---|
| Klik Logo **SLIKU** | Navbar & Footer | Navigasi ke halaman utama (`/`) |
| Klik **"Beranda"** | Navbar & Footer | Navigasi ke `/` (atau `/dashboard` sesuai konfigurasi aplikasi) |
| Klik **"Cara Kerja"** | Navbar & Footer | Navigasi ke halaman Cara Kerja (`/cara-kerja` / US-27) |
| Klik **"FAQ"** | Navbar & Footer | Navigasi ke halaman FAQ (`/faq` / US-25) |
| Klik **"Tentang Kami"** | Navbar & Footer | Navigasi ke halaman Tentang Kami (`/tentang-kami` / US-26) |
| Klik **"Kebijakan Privasi"** | Footer | Navigasi ke halaman Kebijakan Privasi (`/kebijakan-privasi` / US-28) |
| Klik **"Syarat dan Ketentuan"** | Footer | Navigasi ke halaman Syarat dan Ketentuan (`/syarat-dan-ketentuan` / US-29) |
| Klik **"Kontak"** | Navbar & Footer | Navigasi ke halaman Kontak & Bantuan (`/kontak` / US-30) |
| Klik **"Masuk / Daftar"** | Navbar (belum login) | Navigasi ke halaman masuk/daftar (`/masuk`) |
| Klik **Profil Pengguna** | Navbar (sudah login) | Membuka menu dropdown profil / navigasi ke halaman profil pengguna |

## 3. Struktur komponen global (urutan dari atas ke bawah)

| # | Section | Isi |
|---|---|---|
| 1 | Header / Navbar | Logo SLIKU di kiri, 5 menu navigasi utama (*Beranda*, *Cara Kerja*, *FAQ*, *Tentang Kami*, *Kontak*) dengan penanda halaman aktif, serta tombol aksi akun (*Masuk / Daftar* atau *Profil Pengguna*) di kanan. |
| 2 | Area Konten Halaman | Slot dinamis untuk konten masing-masing halaman (US-25 hingga US-30, Beranda, dll.). |
| 3 | Footer Utama | Kontainer blok hijau tua (*deep forest/teal green*) kontras dengan sudut membulat/tegas di bagian bawah halaman, berisi 4 kolom informasi: Identitas & Tagline, Halaman Utama, Legal & Informasi, dan Hubungi Kami. |
| 4 | Footer Bottom Bar | Garis pembatas tipis di dalam footer dengan teks hak cipta `"© 2026 SLIKU. Seluruh hak dilindungi."` di kiri dan tautan ringkas di kanan. |

## 4. Wireframe desktop (lebar 1280 px ke atas)

```
+------------------------------------------------------------------------------------+
| [S] SLIKU    Beranda*   Cara Kerja   FAQ   Tentang Kami   Kontak   [Masuk / Daftar]|  HEADER / NAVBAR
+------------------------------------------------------------------------------------+
|                                                                                    |
|                         [ Konten Halaman Aktif SLIKU ]                             |  PAGE CONTENT
|                                                                                    |
+====================================================================================+
|  +------------------------------------------------------------------------------+  |
|  | [S] SLIKU                Halaman Utama      Legal & Informasi   Hubungi Kami |  |
|  |                                                                              |  |
|  | SLIKU: Know Your Limits. Beranda            Kebijakan Privasi   Email:       |  |  FOOTER UTAMA
|  | Unlock Your Growth       Cara Kerja         Syarat & Ketentuan  sliku@gmail  |  |  (Blok Hijau Tua
|  |                          FAQ                Kontak              Waktu Respon:|  |   Kontras Tinggi)
|  | Pahami batasan finansial Tentang Kami                           1x24 jam     |  |
|  | mu dan temukan jalan...                                         Chat Bantuan |  |
|  | [🐦] [✈️] [📷] [💼]                                                          |  |
|  | ---------------------------------------------------------------------------- |  |
|  | © 2026 SLIKU. Seluruh hak dilindungi.    Keamanan Terjamin • Syarat • Privasi|  |  BOTTOM BAR
|  +------------------------------------------------------------------------------+  |
+------------------------------------------------------------------------------------+
```
*(Catatan: tanda `*` pada menu Navbar menandakan indikator halaman yang sedang aktif.)*

## 5. Wireframe mobile (di bawah 768 px) — spesifikasi responsif AC2 & AC4

Untuk menjaga agar susunan tautan dan teks tidak tumpang tindih atau terpotong pada layar sempit, *Navbar* diringkas menggunakan menu *hamburger/drawer* dan kolom *Footer* disusun vertikal (1 kolom).

```
+----------------------------------+
| [S] SLIKU       [Masuk]   [ = ]  |  NAVBAR MOBILE (Tertutup)
+----------------------------------+
| +------------------------------+ |
| | [S] SLIKU               [ X ]| |
| |------------------------------| |
| | > Beranda*                   | |
| |   Cara Kerja                 | |  DRAWER NAVIGASI
| |   FAQ                        | |  (Saat tombol [=] diklik)
| |   Tentang Kami               | |
| |   Kontak                     | |
| |------------------------------| |
| | [      Masuk / Daftar      ] | |
| +------------------------------+ |
+==================================+
|                                  |
|     [ Konten Halaman Mobile ]    |
|                                  |
+==================================+
| +------------------------------+ |
| | [S] SLIKU                    | |
| | SLIKU: Know Your Limits.     | |
| | Unlock Your Growth           | |
| | Pahami batasan finansial...  | |
| | [🐦] [✈️] [📷] [💼]          | |
| |                              | |
| | Halaman Utama                | |
| | • Beranda                    | |  FOOTER MOBILE
| | • Cara Kerja                 | |  (Susunan Vertikal
| | • FAQ                        | |   1 Kolom)
| | • Tentang Kami               | |
| |                              | |
| | Legal & Informasi            | |
| | • Kebijakan Privasi          | |
| | • Syarat dan Ketentuan       | |
| | • Kontak                     | |
| |                              | |
| | Hubungi Kami                 | |
| | • Email: sliku@gmail.com     | |
| | • Waktu Respon: 1x24 jam     | |
| |------------------------------| |
| | © 2026 SLIKU.                | |
| | Seluruh hak dilindungi.      | |
| +------------------------------+ |
+----------------------------------+
```

## 6. Spesifikasi komponen

### 6.1 Navigasi Utama (Header / Navbar)
- **Tata letak:** Posisi tetap/konsisten di bagian paling atas setiap halaman (`<header>` dan `<nav aria-label="Navigasi Utama">`).
- **Elemen kiri:** Logo SLIKU (ikon `S` + teks wordmark **SLIKU**) yang dapat diklik menuju halaman Beranda.
- **Elemen tengah (5 Menu Utama):**
  1. **Beranda**
  2. **Cara Kerja**
  3. **FAQ**
  4. **Tentang Kami**
  5. **Kontak**
- **Indikator halaman aktif:** Tautan yang sesuai dengan rute saat ini diberi gaya aktif yang jelas (teks tebal/kontras tinggi serta garis bawah atau *pill* lembut) dan atribut `aria-current="page"`.
- **Elemen kanan (Aksi Akun):**
  - **Sebelum login (*Guest*):** Tombol kapsul/membulat **Masuk / Daftar**.
  - **Sesudah login (*Authenticated*):** Tombol/chip **Profil Pengguna** (menampilkan avatar/inisial dan nama singkat pengguna dengan opsi dropdown akun & keluar).
- **Mobile Drawer (`< 768 px`):** Menampilkan logo di kiri serta tombol ikon *hamburger* (`aria-expanded="false/true"`) di kanan. Saat dibuka, menampilkan daftar 5 menu utama dan tombol aksi akun secara vertikal dengan area sentuh minimal `44 x 44 px`.

### 6.2 Footer Terstruktur & Lengkap
- **Visual & Kontras:** Menggunakan kontainer blok hijau tua (`#1B4338` / `#1E463B`) di atas latar krem hangat (`#F7F3E8`) agar batas antara isi halaman dan bagian kaki halaman terlihat tegas dan tidak menyaru dengan konten di atasnya.
- **Kolom 1 — Identitas Brand & Tagline:**
  - Logo **SLIKU** versi terang/putih.
  - Tagline resmi wajib: **"SLIKU: Know Your Limits. Unlock Your Growth"**.
  - Deskripsi singkat brand dan deretan ikon media sosial/kanal resmi.
- **Kolom 2 — Halaman Utama (4 Tautan):**
  1. **Beranda**
  2. **Cara Kerja**
  3. **FAQ**
  4. **Tentang Kami**
- **Kolom 3 — Legal & Informasi (3 Tautan):**
  5. **Kebijakan Privasi**
  6. **Syarat dan Ketentuan**
  7. **Kontak**
  *(Seluruh 7 tautan navigasi wajib pada Acceptance Criteria 1 & 3 terakomodasi penuh dalam Kolom 2 dan Kolom 3).*
- **Kolom 4 — Hubungi Kami (Bantuan Cepat):**
  - Menampilkan `Email: sliku@gmail.com` (`mailto:sliku@gmail.com`), `Waktu Respon: 1 x 24 jam kerja`, dan tautan cepat ke halaman kontak.
- **Baris Hak Cipta (Bottom Bar):**
  - Dipisahkan oleh garis horizontal tipis semi-transparan.
  - Menampilkan teks wajib: **"© 2026 SLIKU. Seluruh hak dilindungi."**.

## 7. Logika dan perilaku

1. **Konsistensi Global (Wrapper Layout).** Komponen `Navbar` dan `Footer` dirender melalui *layout wrapper* utama aplikasi sehingga otomatis muncul di semua halaman (baik halaman publik maupun halaman setelah *login*).
2. **Deteksi Rute Aktif.** *Navbar* membaca *pathname* rute aktif saat ini untuk menandai menu yang relevan (`Beranda`, `Cara Kerja`, `FAQ`, `Tentang Kami`, atau `Kontak`). Jika pengguna berada di halaman legal (`Kebijakan Privasi` atau `Syarat dan Ketentuan`), tidak ada menu utama *Navbar* yang dipaksa aktif.
3. **Pengelolaan State Autentikasi.**
   - Jika sesi pengguna tidak ditemukan (*guest*), tombol kanan pada *Navbar* menampilkan **Masuk / Daftar**.
   - Jika sesi pengguna aktif (*logged in*), tombol kanan berubah menjadi **Profil Pengguna** tanpa menghilangkan atau menggeser posisi 5 menu utama maupun isi *Footer*.
4. **Perilaku Drawer Mobile.**
   - Menekan tombol *hamburger* membuka panel *drawer*.
   - Menekan salah satu tautan di dalam *drawer*, menekan tombol tutup (`X`), menekan tombol `Escape`, atau mengklik area luar (*backdrop*) akan menutup *drawer* secara otomatis.
5. **Integritas Tautan (Zero 404).** Seluruh 7 tautan pada *Footer* dan 5 tautan pada *Navbar* harus terhubung ke rute halaman valid (US-25 sampai US-30 serta Beranda) dan melakukan *scroll* ke bagian paling atas halaman (`window.scrollTo(0, 0)`) saat berpindah halaman.

## 8. Responsif (desktop, tablet, dan mobile)

| Lebar layar | Perilaku Navbar | Perilaku Footer |
|---|---|---|
| **Desktop (`1024 px` ke atas)** | Logo di kiri, 5 menu horizontal di tengah, tombol akun di kanan dalam satu baris rapi. | 4 kolom sejajar (Brand/Tagline, Halaman Utama, Legal & Informasi, Hubungi Kami) + baris hak cipta di bawah. |
| **Tablet (`768 px – 1023 px`)** | Logo di kiri, 5 menu dengan jarak *spacing* adaptif (atau *drawer* bila ruang sempit), tombol akun di kanan tanpa terpotong. | Grid 2x2 kolom (Baris 1: Brand/Tagline & Halaman Utama; Baris 2: Legal & Informasi & Hubungi Kami) + baris hak cipta. |
| **Mobile (`di bawah 768 px`)** | Logo di kiri dan tombol *hamburger* di kanan; 5 menu + tombol akun diakses lewat *drawer* vertikal. | Susunan 1 kolom vertikal dari atas ke bawah dengan jarak antar bagian yang lega dan teks hak cipta rata kiri/tengah tanpa terpotong. |

## 9. Aksesibilitas
- Gunakan elemen semantik HTML5: `<header>`, `<nav aria-label="Navigasi Utama">`, `<main>`, dan `<footer>`.
- Berikan label navigasi yang jelas pada kelompok tautan di *footer* (`<nav aria-label="Navigasi Footer">`).
- Sertakan tautan *Skip to main content* di bagian paling atas halaman untuk pengguna keyboard dan pembaca layar.
- Pada tampilan mobile, tombol *hamburger* wajib memiliki `aria-label="Buka menu navigasi"` dan atribut `aria-expanded` yang diperbarui secara dinamis.
- Pastikan rasio kontras teks putih/krem terang di atas latar hijau tua pada *footer* memenuhi standar minimal **WCAG AA** (`>= 4.5:1`).
- Pastikan seluruh tautan dan tombol memiliki area klik/tap minimal `44 x 44 px` dan indikator fokus (`:focus-visible`) yang terlihat jelas.

## 10. Pemetaan Acceptance Criteria dan skenario uji

| AC | Skenario uji | Hasil yang diharapkan |
|---|---|---|
| **AC1** | Buka halaman mana pun (sebelum maupun sesudah login) lalu *scroll* ke bagian bawah layar (*Footer*) | Menampilkan brand/tagline `"SLIKU: Know Your Limits. Unlock Your Growth"`, seluruh 7 tautan navigasi (*Beranda*, *Cara Kerja*, *FAQ*, *Tentang Kami*, *Kebijakan Privasi*, *Syarat dan Ketentuan*, *Kontak*), dan teks hak cipta `"© 2026 SLIKU. Seluruh hak dilindungi."` |
| **AC2** | Muat halaman pada tampilan desktop dan mobile, lalu periksa komponen *Navbar* | Desktop menampilkan 5 menu utama dan tombol akun (*Masuk / Daftar* atau profil) dengan rapi; Mobile menampilkan menu *hamburger/drawer* yang dapat dibuka-tutup dan mengakses seluruh menu utama serta tombol akun |
| **AC3** | Klik satu per satu seluruh 7 tautan di *Footer* dan 5 tautan di *Navbar* | Pengguna diarahkan ke halaman tujuan masing-masing (Beranda dan US-25 hingga US-30) dengan sukses tanpa error 404 (*broken link*) |
| **AC4** | Ubah ukuran viewport / uji pada perangkat mobile (`360px`), tablet (`768px`), dan desktop (`1280px+`) | Susunan tautan, tombol, dan teks pada *Navbar* maupun *Footer* menyesuaikan tata letak layar secara rapi tanpa tumpang tindih atau terpotong |

## 11. Hal yang perlu dikonfirmasi sebelum atau saat implementasi
1. **Nama rute final aplikasi.** Pastikan path URL untuk seluruh 7 tautan (`/`, `/cara-kerja`, `/faq`, `/tentang-kami`, `/kebijakan-privasi`, `/syarat-dan-ketentuan`, `/kontak`) sudah selaras dengan konfigurasi router di proyek utama.
2. **Tampilan status sudah login pada Navbar.** Konfirmasikan isi dropdown pada tombol **Profil Pengguna** saat pengguna sudah masuk (misalnya tautan ke *Dashboard*, *Profil Saya*, dan *Keluar*).
3. **Tautan media sosial di Footer.** Konfirmasikan URL resmi kanal sosial media SLIKU atau apakah ikon tersebut sementara diarahkan ke halaman `/kontak`.

## 12. Daftar aset yang dibutuhkan
- Logo **SLIKU** versi utama (untuk *Navbar* latar terang) dan versi terang/monokrom putih (untuk *Footer* latar hijau tua).
- Ikon UI konsisten (misalnya Lucide Icons): ikon menu *hamburger*, tombol tutup (`X`), ikon amplop (*email*), jam (*waktu respon*), panah/akun, serta ikon media sosial.
- Font: **Plus Jakarta Sans** (cadangan Helvetica atau Arial).