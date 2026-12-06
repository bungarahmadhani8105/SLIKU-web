# US-28: Halaman Kebijakan Privasi — Wireframe dan Handoff

**Prioritas:** Must | **Ukuran:** S | **Untuk:** Vibe Coder (dan QA)
**Sumber:** desain UI US-28 (PNG, landscape 16:9), wireframe state buka-tutup, user story.

Dokumen ini menjelaskan struktur halaman, perilaku interaktif (*accordion*), alur pengguna, dan *edge cases* dari desain. Warna, font, dan ukuran detail mengikuti desain dan brand guideline SLIKU (font Plus Jakarta Sans). Wireframe ASCII di bawah menunjukkan struktur tata letak tanpa memerlukan file gambar terpisah.

---

## 1. Ringkasan

Halaman legal publik (dapat diakses tanpa login) yang menjelaskan bagaimana SLIKU mengumpulkan, menggunakan, menyimpan, dan melindungi data pengguna. Halaman ini menyajikan **9 poin kebijakan** dalam format daftar *accordion* interaktif yang dapat dibuka-tutup satu per satu maupun secara massal, dilengkapi informasi tanggal pembaruan terakhir dan akses cepat menuju halaman kontak.

---

## 2. Alur pengguna

```mermaid
flowchart TD
    A([Pengguna di web SLIKU]) --> B[Klik 'Kebijakan Privasi'<br/>dari Footer / Halaman Daftar]
    B --> C[Halaman Kebijakan Privasi dimuat<br/>State A: Semua 9 poin TERTUTUP]
    C --> D{Aksi Pengguna?}
    D -- Klik salah satu baris poin --> E[Baris tersebut terbuka / tertutup<br/>State B: Multi-expand diizinkan]
    D -- Klik tombol 'Buka semua' --> F[Semua 9 poin terbuka<br/>Tombol berubah jadi 'Tutup semua'<br/>State C]
    F -- Klik tombol 'Tutup semua' --> C
    E -- Klik link di dalam isi poin --> G([Arahkan ke Consent Wallet /<br/>Buka aplikasi Email])
    D -- Klik 'Hubungi kami' di bawah --> H([Halaman Kontak])
    D -- Klik menu di Navbar --> I([Pindah ke halaman terkait])
```

**Penjelasan langkah demi langkah**

1. **Akses.** Pengguna mengakses halaman Kebijakan Privasi (melalui tautan di *footer* global, formulir pendaftaran, atau URL langsung). Halaman dapat diakses baik sebelum maupun sesudah login.
2. **Tampilan Awal (State A).** Halaman dimuat dengan menampilkan Hero (*header* judul dan *chip* tanggal pembaruan) serta wadah daftar berisi **9 poin kebijakan dalam keadaan tertutup semua**.
3. **Eksplorasi Per Poin (State B).** Pengguna mengetuk/mengklik baris poin mana saja untuk membaca detail isinya. Pengguna dapat membuka lebih dari satu poin secara bersamaan.
4. **Eksplorasi Massal (State C).** Pengguna dapat menekan tombol **Buka semua** di kanan atas daftar untuk langsung membuka seluruh 9 poin sekaligus (tombol otomatis berubah menjadi **Tutup semua**).
5. **Interaksi Tautan Internal.** Di dalam poin terbuka tertentu terdapat tautan kontekstual (seperti **Consent Wallet** pada poin 4 dan alamat email **sliku@gmail.com** pada poin 9) yang dapat diklik.
6. **Bantuan Lanjutan.** Jika masih memiliki pertanyaan, pengguna dapat menekan tautan **Hubungi kami** pada banner di bagian bawah halaman.

**Tabel routing (nama rute adalah placeholder, samakan dengan routing aplikasi)**

| Aksi | Kondisi | Tujuan |
|---|---|---|
| Buka halaman Kebijakan Privasi | Semua pengguna | `/kebijakan-privasi` |
| Klik tautan "Consent Wallet" (dalam Poin 4) | Sudah login | `/consent-wallet` (atau halaman pengaturan privasi) |
| Klik tautan "Consent Wallet" (dalam Poin 4) | Belum login | `/masuk` (dengan redirect kembali) |
| Klik "sliku@gmail.com" (dalam Poin 9) | Semua pengguna | `mailto:sliku@gmail.com` |
| Klik "Hubungi kami" (banner bawah) | Semua pengguna | `/kontak` |
| Klik "Masuk" (navbar kanan atas) | Belum login | `/masuk` |

---

## 3. Struktur halaman (urutan dari atas ke bawah)

| # | Section | Isi |
|---|---|---|
| 1 | Navbar | Logo SLIKU, 4 menu navigasi, tombol Masuk |
| 2 | Hero | Ikon perisai gembok, judul halaman, chip tanggal diperbarui, maskot Ciku |
| 3 | Content Card (Accordion) | Instruksi baca, tombol global "Buka semua", dan 9 baris accordion kebijakan |
| 4 | Help Banner (Footer CTA) | Ikon headset, teks pertanyaan, dan tautan "Hubungi kami" |

---

## 4. Wireframe desktop (lebar 1280 px ke atas)

```
+----------------------------------------------------------------------------------+
| [S] SLIKU   Beranda   Tentang Kami   FAQ   Kontak                    [ Masuk > ] |  NAVBAR
+----------------------------------------------------------------------------------+
| (daun dekoratif)                                             (daun dekoratif)    |
|   (o)   Kebijakan Privasi                                         +----------+   |
|  ikon   [📅 Terakhir diperbarui: 30 November 2026]                |   Ciku   |   |  HERO
|                                                                   +----------+   |
+==================================================================================+
| +------------------------------------------------------------------------------+ |
| | Ketuk poin untuk membaca isinya.                            [ v Buka semua ] | |  HEADER LIST
| |                                                                              | |
| | +--------------------------------------------------------------------------+ | |
| | | (1)  Pendahuluan                                                     [+] | | |  CLOSED ITEM
| | +--------------------------------------------------------------------------+ | |
| | | (2)  Data yang Kami Kumpulkan                                        [+] | | |
| | +--------------------------------------------------------------------------+ | |
| | | (3)  Tujuan Penggunaan Data                                          [+] | | |
| | +--------------------------------------------------------------------------+ | |
| | | (4)  Berbagi Data dan Persetujuan (Consent)                          [+] | | |
| | +--------------------------------------------------------------------------+ | |
| | +--------------------------------------------------------------------------+ | |
| | | (5)  Penyimpanan dan Keamanan                                        [-] | | |  OPEN ITEM
| | |      Data disimpan di server cloud terenkripsi milik penyedia layanan    | | |  (Contoh State B)
| | |      infrastruktur pihak ketiga selama akunmu aktif dan paling lama 30   | | |
| | |      hari setelah akun dihapus. Kami menerapkan langkah pengamanan...    | | |
| | |      [☁️ Server cloud terenkripsi (pihak ketiga)] [📅 Disimpan maks...] | | |
| | +--------------------------------------------------------------------------+ | |
| | +--------------------------------------------------------------------------+ | |
| | | (6)  Hak Kamu                                                        [+] | | |
| | +--------------------------------------------------------------------------+ | |
| | | (7)  Anak di Bawah Umur                                              [+] | | |
| | +--------------------------------------------------------------------------+ | |
| | | (8)  Perubahan Kebijakan                                             [+] | | |
| | +--------------------------------------------------------------------------+ | |
| | | (9)  Hubungi Kami                                                    [+] | | |
| | +--------------------------------------------------------------------------+ | |
| +------------------------------------------------------------------------------+ |
|                                                                                  |
|          +------------------------------------------------------------+          |
|          |  🎧  Masih ada pertanyaan tentang datamu? | Hubungi kami → |          |  HELP BANNER
|          +------------------------------------------------------------+          |
| (daun dekoratif)                                             (daun dekoratif)    |
+----------------------------------------------------------------------------------+
```

## 5. Wireframe mobile (di bawah 768 px) — rekomendasi, tidak ada di desain

Desain hanya menampilkan versi desktop. Untuk tampilan mobile, elemen header daftar disusun vertikal/rapi dan padding kartu disesuaikan agar teks mudah dibaca.

```
+----------------------------------+
| [S] SLIKU                   [=]  |  NAVBAR (hamburger menu)
+----------------------------------+
|  (o) Kebijakan Privasi    [Ciku] |  HERO
|  [📅 Terakhir diperbarui: ...]   |
+==================================+
| +------------------------------+ |
| | Ketuk poin untuk membaca     | |
| | isinya.                      | |
| | [ v Buka semua ]             | |  TOMBOL FULL-WIDTH / RATA KIRI
| |                              | |
| | +--------------------------+ | |
| | | (1) Pendahuluan      [+] | | |
| | +--------------------------+ | |
| | :                          : | |
| | +--------------------------+ | |
| | | (5) Penyimpanan dan  [-] | | |
| | |     Keamanan             | | |
| | |     Data disimpan di...  | | |
| | |     [☁️ Server cloud...] | | |
| | |     [📅 Disimpan maks..] | | |
| | +--------------------------+ | |
| | :                          : | |
| | +--------------------------+ | |
| | | (9) Hubungi Kami     [+] | | |
| | +--------------------------+ | |
| +------------------------------+ |
|                                  |
| +------------------------------+ |
| | 🎧 Masih ada pertanyaan?     | |  HELP BANNER (2 baris)
| |    Hubungi kami →            | |
| +------------------------------+ |
+----------------------------------+
```

---

## 6. Spesifikasi komponen

### 6.1 Navbar
- Isi: logo SLIKU (ikon S + teks), menu **Beranda, Tentang Kami, FAQ, Kontak**, dan tombol pill **Masuk >** di sisi kanan.
- Karena halaman Kebijakan Privasi diakses dari *footer* atau alur pendaftaran, tidak ada item menu navbar yang ditandai aktif (`aria-current`).
- Setelah login: tombol **Masuk** diganti dengan menu profil pengguna (ikuti komponen navbar global setelah login).

### 6.2 Hero
- Statis di semua *state* buka-tutup.
- Latar belakang bernuansa krem/hijau lembut dengan aksen daun dekoratif di sudut kiri dan kanan atas.
- Berisi:
  1. Ikon perisai bergembok berwarna hijau di dalam lingkaran putih.
  2. Judul `<h1>`: **"Kebijakan Privasi"** (tebal, warna hijau gelap/navy).
  3. *Chip/Badge* putih membulat di bawah judul: ikon kalender + teks **"Terakhir diperbarui: 30 November 2026"**.
  4. Ilustrasi maskot **Ciku** (tupai) di sisi kanan atas, duduk tepat di atas tepi kontainer putih.

### 6.3 Header Daftar & Tombol Kontrol Global
- Berada di bagian paling atas di dalam wadah kartu putih utama.
- Sisi kiri: teks petunjuk *"Ketuk poin untuk membaca isinya."*
- Sisi kanan: tombol pill dengan *border* hijau dan ikon panah ganda/chevron: **`Buka semua`** (berubah dinamis menjadi **`Tutup semua`**).

### 6.4 Item Accordion Kebijakan (9 Poin Tetap)
Setiap baris poin memiliki dua keadaan visual:
- **Keadaan Tertutup (Default):**
  - Latar belakang krem/abu sangat muda (`#FBFBF9`), *border* tipis netral, sudut membulat.
  - Sisi kiri: lingkaran hijau solid berisi angka putih (`1` s.d. `9`), diikuti judul poin (tebal).
  - Sisi kanan: ikon tanda tambah (**`+`**).
- **Keadaan Terbuka (Expanded):**
  - Latar belakang berubah menjadi **putih bersih (`#FFFFFF`)** dengan ***border* hijau tegas** (seperti terlihat pada Poin 5 di gambar desain).
  - Sisi kanan: ikon berubah menjadi tanda kurang (**`−`**).
  - Area konten muncul di bawah judul, sejajar dengan tepi kiri teks judul (menjorok masuk melewati badge nomor).

**Daftar Poin & Elemen Khusus di Dalamnya:**

| No | Judul Poin | Elemen Khusus di Dalam Konten |
|---|---|---|
| 1 | Pendahuluan | Paragraf teks penjelasan umum. |
| 2 | Data yang Kami Kumpulkan | Paragraf teks / daftar jenis data yang dikumpulkan. |
| 3 | Tujuan Penggunaan Data | Paragraf teks / daftar tujuan pemrosesan data. |
| 4 | Berbagi Data dan Persetujuan (Consent) | Paragraf teks + **tautan interaktif `Consent Wallet`** (hanya terlihat dan bisa diklik saat poin 4 terbuka). |
| 5 | Penyimpanan dan Keamanan | Paragraf penjelasan penyimpanan data + **2 *badge/chip* informasi** berlatar hijau muda di bawah paragraf:<br>1. `[ikon cloud] Server cloud terenkripsi (pihak ketiga)`<br>2. `[ikon kalender] Disimpan maks. 30 hari setelah akun dihapus` |
| 6 | Hak Kamu | Paragraf teks mengenai hak pengguna atas datanya. |
| 7 | Anak di Bawah Umur | Paragraf teks batasan usia pengguna. |
| 8 | Perubahan Kebijakan | Paragraf teks mekanisme pembaruan kebijakan. |
| 9 | Hubungi Kami | Paragraf teks kontak + **tautan email interaktif `sliku@gmail.com`** (hanya terlihat dan bisa diklik saat poin 9 terbuka). |

### 6.5 Help Banner (Footer CTA)
- Berada di bagian bawah di luar kartu putih utama, rata tengah.
- Wadah berbentuk pil/kapsul berlatar krem kehijauan lembut.
- Isi: ikon *headset*, teks *"Masih ada pertanyaan tentang datamu?"*, garis pemisah vertikal tipis (`|`), dan tautan **"Hubungi kami →"** (tebal, bergaris bawah, dengan ikon panah kanan).

---

## 7. Logika dan perilaku (State Management)

1. **PENTING — State Awal (Initial Load / State A):**
   - Saat halaman pertama kali dimuat, **semua 9 poin wajib dalam keadaan TERTUTUP (`openItems = []`)**.
   - Gambar desain yang memperlihatkan Poin 5 terbuka hanyalah contoh visual untuk *State B* (tampilan baris saat dibuka). **Jangan di-*hardcode* terbuka saat halaman dimuat.**
2. **Area Klik Baris:**
   - Mengklik **di mana saja pada area header baris** (baik pada lingkaran angka, judul teks, area kosong tengah, maupun ikon `+`/`−`) akan men-*toggle* buka/tutup baris tersebut.
   - Mengklik area teks isi paragraf di dalam baris yang sedang terbuka **tidak boleh** menutup baris tersebut (agar pengguna bisa menyeleksi/menyalin teks atau mengklik tautan di dalamnya).
3. **Multi-Expand (Independen):**
   - Pengguna dapat membuka beberapa poin sekaligus (misalnya poin 1, 4, dan 5 terbuka bersamaan). Membuka satu poin tidak menutup poin lainnya.
4. **Sinkronisasi Tombol Global ("Buka semua" / "Tutup semua"):**
   ```javascript
   // Logika penentuan label tombol global:
   const isAllOpen = openItems.length === 9;
   const buttonLabel = isAllOpen ? "Tutup semua" : "Buka semua";

   // Logika saat tombol global diklik:
   function handleToggleAll() {
     if (isAllOpen) {
       setOpenItems([]); // Tutup semua (kembali ke State A)
     } else {
       setOpenItems([1, 2, 3, 4, 5, 6, 7, 8, 9]); // Buka semua (State C)
     }
   }
   ```
   - *Catatan:* Jika pengguna membuka 8 poin secara manual lalu membuka poin ke-9 secara manual, label tombol harus otomatis berubah menjadi **"Tutup semua"** karena kondisi `openItems.length === 9` terpenuhi. Sebaliknya, jika semua terbuka lalu pengguna menutup 1 poin saja, tombol otomatis kembali menjadi **"Buka semua"**.
5. **Visibilitas Tautan Internal:**
   - Tautan `Consent Wallet` (Poin 4) dan `sliku@gmail.com` (Poin 9) tidak boleh muncul di layar atau menerima fokus *keyboard* (`Tab`) saat baris poin induknya dalam keadaan tertutup.

---

## 8. Responsif (rekomendasi, karena desain hanya desktop)

| Lebar layar | Penyesuaian Tata Letak |
|---|---|
| 1280 px ke atas | Sesuai desain: kartu kontainer di tengah (max-width ~1120px), maskot Ciku di kanan atas kartu, header daftar 1 baris (kiri instruksi, kanan tombol). |
| 768–1279 px | Kartu kontainer menyesuaikan lebar layar dengan margin samping 24–32 px. Maskot Ciku diperkecil proporsional agar tidak bertabrakan dengan judul. |
| Di bawah 768 px | - Navbar berubah menjadi menu hamburger.<br>- Maskot Ciku diperkecil atau diposisikan di samping judul.<br>- Header daftar disusun vertikal (teks instruksi di atas, tombol `Buka semua` di bawahnya).<br>- *Badge* informasi pada Poin 5 (`Server cloud...` dan `Disimpan maks...`) bertumpuk ke bawah (*flex-wrap*).<br>- Help banner di bagian bawah menyesuaikan menjadi 2 baris rata tengah jika layar terlalu sempit. |

---

## 9. Aksesibilitas
- Gunakan satu `<h1>` untuk judul **"Kebijakan Privasi"**.
- Setiap header baris accordion menggunakan elemen `<button type="button">` di dalam heading (misal `<h2>` atau `<h3>`) dengan atribut:
  - `aria-expanded="true"` (saat terbuka) atau `aria-expanded="false"` (saat tertutup).
  - `aria-controls="panel-poin-{nomor}"` yang terhubung ke kontainer konten masing-masing.
- Ikon `+`, `−`, dan daun dekoratif diberi `aria-hidden="true"`.
- Pastikan seluruh accordion dan tombol **Buka semua / Tutup semua** dapat dioperasikan sepenuhnya menggunakan *keyboard* (`Tab` untuk navigasi, `Enter` atau `Space` untuk membuka/menutup).
- Area sentuh (*tap target*) header baris minimal tinggi `48px` di semua ukuran layar.

---

## 10. Pemetaan Acceptance Criteria dan skenario uji

| AC | Skenario uji | Hasil yang diharapkan |
|---|---|---|
| AC1 | Buka halaman Kebijakan Privasi pertama kali (State A) | Judul, tanggal pembaruan, tombol "Buka semua", dan 9 poin tampil. **Semua 9 poin dalam keadaan tertutup.** |
| AC2 | Klik di mana saja pada header Poin 5 (State B) | Poin 5 terbuka, border berubah hijau tegas, latar putih, ikon `+` jadi `−`, isi dan 2 chip info tampil. Poin lain tetap tertutup. |
| AC3 | Buka Poin 1, 2, dan 5 secara bersamaan | Ketiga poin terbuka bersamaan tanpa saling menutup. Tombol global tetap bertuliskan "Buka semua". |
| AC4 | Klik tombol "Buka semua" (State C) | Seluruh 9 poin langsung terbuka sekaligus. Label tombol berubah menjadi "Tutup semua". |
| AC5 | Saat semua terbuka, klik "Tutup semua" | Seluruh 9 poin langsung tertutup kembali. Label tombol kembali menjadi "Buka semua". |
| AC6 | Buka semua poin manual satu per satu hingga ke-9 terbuka | Saat poin terakhir dibuka, label tombol global otomatis berubah menjadi "Tutup semua". |
| AC7 | Cek tautan "Consent Wallet" (Poin 4) dan email (Poin 9) | Tidak terlihat/terakses saat poin tertutup; terlihat dan dapat diklik saat poin dibuka. |
| AC8 | Klik tautan "Hubungi kami" di banner bawah | Pengguna diarahkan ke halaman Kontak (`/kontak`). |

---

## 11. Hal yang perlu dikonfirmasi sebelum atau saat implementasi

1. **Naskah Lengkap Poin 1–4 dan 6–9:** Gambar desain dan wireframe hanya menampilkan isi lengkap untuk **Poin 5 (Penyimpanan dan Keamanan)**, serta menyebutkan adanya tautan *Consent Wallet* di Poin 4 dan *sliku@gmail.com* di Poin 9. Tim produk/legal perlu melampirkan naskah final untuk kedelapan poin lainnya agar tidak menggunakan *lorem ipsum*.
2. **Tujuan Tautan "Consent Wallet" (Poin 4):** Pastikan rute tujuan tautan ini sudah tersedia. Jika fitur *Consent Wallet* memerlukan login, tentukan apakah pengguna publik diarahkan ke halaman login terlebih dahulu atau ditampilkan modal penjelasan.
3. **Konsistensi Menu Navbar:** Pada desain US-27 terdapat menu **Cara Kerja** di navbar, sedangkan pada desain US-28 ini menu navbar hanya menampilkan **Beranda, Tentang Kami, FAQ, Kontak**. Gunakan komponen Navbar global terbaru agar konsisten di seluruh aplikasi.
4. **Footer Global:** Desain menampilkan *Help Banner* ("Masih ada pertanyaan tentang datamu? | Hubungi kami"), namun tidak menampilkan *footer link* standar (`Tentang Kami | FAQ | Kontak`) seperti di US-27. Konfirmasi apakah *Help Banner* ini menggantikan *footer* di halaman ini atau perlu ditambahkan *footer* standar di bawahnya.

---

## 12. Daftar aset yang dibutuhkan
- **Logo SLIKU** (ikon S + wordmark) dari brand guideline.
- **Ilustrasi Maskot Ciku** pose duduk/menoleh (PNG transparan) sesuai desain US-28.
- **Ikon UI (Lucide / set ikon garis konsisten):**
  - Perisai gembok (Hero)
  - Kalender (Chip tanggal diperbarui & chip retensi data Poin 5)
  - Cloud / awan (Chip server terenkripsi Poin 5)
  - Chevron ganda / panah bawah-atas (Tombol Buka/Tutup semua)
  - Plus (`+`) dan Minus (`−`) untuk indikator accordion
  - Headset & panah kanan (`→`) untuk Help Banner bawah
- **Daun dekoratif latar** (PNG/SVG transparan untuk sudut kiri & kanan).
- **Font:** Plus Jakarta Sans (Regular, Medium, SemiBold, Bold).