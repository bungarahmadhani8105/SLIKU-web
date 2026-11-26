# Wireframe US-08 --- Update Foto Profil / Logo Usaha

**Produk:** SLIKU\
**Fitur:** Profil Usaha\
**User Story:** US-08 --- Update Foto Profil / Logo Usaha\
**Prioritas:** Could *(brief percakapan; file user story terlampir
mencantumkan Should)*\
**Ukuran:** S

------------------------------------------------------------------------

## 1. Tujuan halaman

Memungkinkan pemilik UMKM mengunggah, mengganti, atau menghapus foto
profil/logo usaha agar tampilan akun dan Paspor SLIKU lebih personal,
profesional, dan mudah dikenali.

### User Story

Sebagai pemilik UMKM, saya ingin mengunggah logo usaha saya, agar
tampilan Paspor SLIKU saya terlihat lebih profesional.

### Acceptance Criteria dari brief

> Given ikon foto ditekan, When gambar (.jpg/.png) diunggah, Then foto
> profil berubah.

### Ketentuan dari user story terlampir

-   Format yang diterima: JPG atau PNG.
-   Ukuran maksimal: 2 MB.
-   File dengan format tidak valid atau ukuran lebih dari 2 MB ditolak.
-   Pesan error: **"Format foto harus JPG/PNG dan maksimal 2MB"**.
-   Setelah upload berhasil, foto profil langsung diperbarui tanpa perlu
    refresh halaman.
-   Jika pengguna memilih **Hapus Foto**, foto dihapus dan tampilan
    kembali menggunakan avatar/logo default.

------------------------------------------------------------------------

## 2. Wireframe low-fidelity

``` text
┌──────────────────────────┬─────────────────────────────────────────────────────────────────────────────┐
│                          │  Profil Usaha                                      🔔    Warung Maju  ﹀    │
│        LOGO SLIKU         ├─────────────────────────────────────────────────────────────────────────────┤
│                          │                                                                             │
│  🏠  Beranda             │  Beranda  >  Profil Usaha                                                  │
│                          │                                                                             │
│  ▦   Daily Closing       │  Foto Profil & Logo Usaha                                                  │
│                          │  Perbarui foto profil atau logo usahamu agar Paspor SLIKU terlihat         │
│  ▣   Profil Usaha        │  lebih profesional.                                                        │
│      (menu aktif)        │                                                                             │
│                          │  ┌───────────────────────────────────────────────────────────────────────┐  │
│  ◷   Riwayat             │  │  [ikon toko]  Foto Profil / Logo Usaha                                 │  │
│                          │  │                                                                       │  │
│  ▥   Credit Scoring      │  │    ┌──────────────────┐     Warung Maju                                │  │
│                          │  │    │                  │     Logo usaha saat ini                         │  │
│                          │  │    │   PREVIEW LOGO   │     Gunakan foto yang jelas agar usaha mudah   │  │
│                          │  │    │                  │     dikenali.                                  │  │
│                          │  │    └──────────◉───────┘                                               │  │
│                          │  │          kamera      [⇧ Ubah Foto]       [▤ Hapus Foto]                │  │
│                          │  │                                                                       │  │
│                          │  │                  Format JPG atau PNG • Maks. 2 MB                      │  │
│                          │  │  ───────────────────────────────────────────────────────────────────  │  │
│                          │  │                                                                       │  │
│                          │  │  [thumbnail]   logo-warung.jpg                           [Ganti Foto] │  │
│                          │  │               1,4 MB                                                  │  │
│                          │  │                                                                       │  │
│                          │  │  [✓] Foto akan langsung diperbarui setelah berhasil diunggah.        │  │
│                          │  └───────────────────────────────────────────────────────────────────────┘  │
│                          │                                                                             │
│                          │                                            [Batal] [Simpan Perubahan →]   │
│                          │                                                                             │
│  ───────────────────     │                                                                             │
│  ◉ Warung Maju           │
│    UMKM                  │
│  ⇥ Keluar                │
└──────────────────────────┴─────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe menggambarkan struktur dan hierarki halaman. Nama file,
ukuran file, dan logo di atas hanya contoh.*

------------------------------------------------------------------------

## 3. Struktur komponen

### A. Sidebar navigasi

  -----------------------------------------------------------------------
  Elemen                  Tipe                    Keterangan
  ----------------------- ----------------------- -----------------------
  Logo SLIKU              Brand                   Tetap di bagian atas
                                                  sidebar.

  Beranda                 Menu navigasi           Menu menuju halaman
                                                  Beranda.

  Daily Closing           Menu navigasi           Menu menuju fitur Daily
                                                  Closing.

  Profil Usaha            Menu aktif              Menandai pengguna
                                                  sedang berada di area
                                                  Profil Usaha.

  Riwayat                 Menu navigasi           Menu menuju halaman
                                                  Riwayat.

  Credit Scoring          Menu navigasi           Menu menuju fitur
                                                  Credit Scoring.

  Akun Warung Maju        Area akun               Menampilkan nama usaha
                                                  dan kategori UMKM.

  Keluar                  Aksi                    Mengakhiri sesi
                                                  pengguna.
  -----------------------------------------------------------------------

### B. Header dan breadcrumb

-   **Judul header:** Profil Usaha.
-   **Notifikasi:** Ikon lonceng dengan indikator notifikasi.
-   **Pemilih akun:** Warung Maju dengan dropdown.
-   **Breadcrumb:** Beranda \> Profil Usaha.

### C. Judul halaman

-   **Judul utama:** Foto Profil & Logo Usaha.
-   **Deskripsi:** Perbarui foto profil atau logo usahamu agar Paspor
    SLIKU terlihat lebih profesional.

### D. Card Foto Profil / Logo Usaha

  -----------------------------------------------------------------------
  Elemen                  Komponen                Fungsi
  ----------------------- ----------------------- -----------------------
  Ikon section            Icon dalam lingkaran    Penanda area Foto
                                                  Profil / Logo Usaha.

  Preview foto/logo       Image/avatar            Menampilkan foto yang
                                                  sedang digunakan.

  Nama usaha              Text                    Menampilkan nama usaha,
                                                  misalnya Warung Maju.

  Keterangan              Helper text             Menjelaskan penggunaan
                                                  gambar sebagai logo
                                                  usaha.

  Ubah Foto               Button / file picker    Membuka pemilih file
                                                  dari perangkat.

  Hapus Foto              Button                  Menghapus foto dan
                                                  mengembalikan
                                                  avatar/logo default.

  Ketentuan file          Helper text             Menampilkan format
                                                  JPG/PNG dan maksimal 2
                                                  MB.
  -----------------------------------------------------------------------

### E. Informasi file

  -----------------------------------------------------------------------
  Elemen                  Komponen                Fungsi
  ----------------------- ----------------------- -----------------------
  Thumbnail               Image preview           Menampilkan pratinjau
                                                  file tersimpan atau
                                                  dipilih.

  Nama file               Text                    Menampilkan nama file,
                                                  misalnya
                                                  `logo-warung.jpg`.

  Ukuran file             Text                    Menampilkan ukuran
                                                  file, misalnya 1,4 MB.

  Ganti Foto              Button                  Membuka pemilih file
                                                  untuk memilih gambar
                                                  lain.
  -----------------------------------------------------------------------

### F. Pesan status

> Foto akan langsung diperbarui setelah berhasil diunggah.

Pesan ini menjelaskan bahwa foto akan diperbarui setelah upload
berhasil.

### G. Area aksi

  -----------------------------------------------------------------------
  Tombol                  Tipe                    Fungsi
  ----------------------- ----------------------- -----------------------
  Batal                   Sekunder / outline      Membatalkan proses dan
                                                  kembali ke halaman
                                                  Profil Usaha.

  Simpan Perubahan        Primer                  Ditampilkan pada desain
                                                  visual. Perilaku tombol
                                                  perlu diselaraskan
                                                  dengan user flow
                                                  tertulis yang
                                                  menyatakan foto
                                                  langsung diperbarui
                                                  setelah upload
                                                  berhasil.
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## 4. Alur interaksi berdasarkan user flow terlampir

File `user_flow_us_08.md` menjelaskan dua aksi dari halaman Profil:

1.  Pengguna membuka halaman Profil.
2.  Pengguna menekan ikon kamera/foto profil.
3.  Sistem menampilkan pilihan aksi: **Hapus Foto** atau **Unggah Foto
    Baru**.
4.  Jika pengguna memilih **Hapus Foto**:
    -   Sistem menghapus file dari storage.
    -   Sistem mengosongkan referensi foto di database.
    -   Sistem menampilkan avatar/logo default.
    -   Proses selesai.
5.  Jika pengguna memilih **Unggah Foto Baru**:
    -   Pengguna memilih file gambar dari perangkat.
    -   Sistem memvalidasi format dan ukuran.
6.  Jika file tidak valid:
    -   Sistem menampilkan error **"Format/Ukuran Tidak Sesuai"**.
    -   Pengguna memilih file kembali.
7.  Jika file valid:
    -   Sistem mengunggah file ke cloud storage/server.
    -   Sistem memperbarui URL foto di database.
    -   UI menampilkan foto baru tanpa perlu refresh.
    -   Proses selesai.

``` mermaid
flowchart TD
    A([Mulai]) --> B[Buka Halaman Profil]
    B --> C[Klik Ikon Kamera / Foto Profil]
    C --> D{Pilih Aksi}
    D -- Hapus Foto --> E[Hapus File di Storage]
    E --> F[Null-kan Referensi Foto di Database]
    F --> G[Tampilkan Avatar Default]
    G --> M([Selesai])
    D -- Unggah Foto Baru --> H[Pilih File Gambar]
    H --> I{Format JPG/PNG dan Ukuran Maks. 2 MB?}
    I -- Tidak --> J[Tampilkan Error Format/Ukuran]
    J --> H
    I -- Ya --> K[Upload ke Storage]
    K --> L[Update URL Foto di Database]
    L --> N[Tampilkan Foto Baru di UI]
    N --> M
```

------------------------------------------------------------------------

## 5. State dan validasi

  -----------------------------------------------------------------------
  State                   Kondisi                 Perilaku UI
  ----------------------- ----------------------- -----------------------
  Default                 Pengguna sudah memiliki Tampilkan foto saat
                          foto                    ini, nama file, dan
                                                  ukuran file.

  Default tanpa foto      Belum ada foto          Tampilkan avatar/logo
                          tersimpan               default.

  Memilih file            File picker dibuka      Pengguna memilih JPG
                                                  atau PNG dari
                                                  perangkat.

  File valid              Format benar dan ukuran Lanjutkan proses
                          maksimal 2 MB           upload.

  Format tidak valid      File bukan JPG/PNG      Tolak file dan
                                                  tampilkan pesan error.

  Ukuran terlalu besar    File lebih dari 2 MB    Tolak file dan
                                                  tampilkan pesan error.

  Upload berlangsung      File sedang dikirim ke  Tampilkan indikator
                          storage                 loading/progress.

  Upload berhasil         File tersimpan dan URL  Tampilkan foto baru
                          database diperbarui     langsung di UI.

  Upload gagal            File gagal dikirim atau Tampilkan pesan gagal
                          penyimpanan gagal       dan pertahankan foto
                                                  lama.

  Hapus foto              Pengguna mengonfirmasi  Hapus file, kosongkan
                          hapus                   referensi database, dan
                                                  tampilkan avatar
                                                  default.
  -----------------------------------------------------------------------

### Pesan validasi dan feedback

**Format atau ukuran tidak sesuai:**

> Format foto harus JPG/PNG dan maksimal 2MB.

**Upload berhasil:**

> Foto / Logo Berhasil Diubah.

**Hapus foto berhasil:**

> Foto profil berhasil dihapus.

*Pesan sukses upload mengikuti diagram user flow visual. Pesan sukses
penghapusan merupakan rekomendasi microcopy untuk feedback pengguna.*

------------------------------------------------------------------------

## 6. Spesifikasi visual agar konsisten dengan US-05B, US-06, dan US-07

  -----------------------------------------------------------------------
  Elemen                              Acuan
  ----------------------------------- -----------------------------------
  Sidebar                             Teal gelap, posisi dan struktur
                                      sama dengan halaman sebelumnya.

  Header                              Latar cream, judul di kiri,
                                      notifikasi dan akun di kanan.

  Background                          Cream hangat dengan dekorasi lembut
                                      khas SLIKU.

  Warna utama                         Rhino / teal gelap untuk teks,
                                      ikon, dan tombol.

  Warna pendukung                     Barley / cream, Neptune, dan Light
                                      Olive.

  Card utama                          Putih, rounded corner, shadow
                                      lembut.

  Preview foto                        Bentuk lingkaran dengan border
                                      lembut; tombol kamera berada di
                                      tepi bawah/samping.

  Tombol Ubah Foto                    Outline teal dengan ikon upload.

  Tombol Hapus Foto                   Outline teal dengan ikon trash.

  Informasi file                      Thumbnail kecil, nama file, ukuran
                                      file, dan aksi ganti.

  Pesan status                        Latar hijau lembut dengan ikon
                                      status.

  Maskot Ciku                         Mengikuti gaya dan penempatan
                                      ilustrasi halaman SLIKU sebelumnya.

  Tombol primer                       Teal gelap dengan teks putih.

  Tipografi                           Mengikuti keluarga font dan skala
                                      tipografi desain sebelumnya.
  -----------------------------------------------------------------------

**Prinsip konsistensi:** Pertahankan sidebar, header, akun, background,
maskot, warna, tipografi, card, radius, dan gaya tombol dari US-05B
sampai US-07. Perubahan utama US-08 adalah konten card yang berfokus
pada preview dan pengelolaan foto/logo.

------------------------------------------------------------------------

## 7. Rekomendasi responsif

  -----------------------------------------------------------------------
  Perangkat                           Susunan
  ----------------------------------- -----------------------------------
  Desktop                             Sidebar penuh; satu card utama
                                      lebar dengan preview foto di kiri
                                      dan informasi/aksi di kanan.

  Tablet                              Sidebar dipadatkan; preview dan
                                      informasi tetap berdampingan jika
                                      ruang cukup.

  Mobile                              Sidebar menjadi navigasi ringkas;
                                      preview berada di atas informasi;
                                      tombol Ubah Foto dan Hapus Foto
                                      disusun vertikal atau full-width.
  -----------------------------------------------------------------------

Urutan konten pada layar kecil: 1. Header dan breadcrumb. 2. Judul dan
deskripsi. 3. Card Foto Profil / Logo Usaha. 4. Preview foto/logo. 5.
Tombol Ubah Foto dan Hapus Foto. 6. Ketentuan file. 7. Informasi file.
8. Pesan status. 9. Tombol aksi jika alur produk memang memerlukan
konfirmasi simpan.

------------------------------------------------------------------------

## 8. Rekomendasi UX dan handoff developer

-   Gunakan file picker yang menerima format JPG dan PNG.
-   Validasi format dan ukuran file sebelum upload ke storage.
-   Batas ukuran file adalah 2 MB.
-   Tampilkan preview gambar yang dipilih sebelum atau selama proses
    upload sesuai keputusan alur final.
-   Tampilkan indikator proses upload agar pengguna mengetahui file
    sedang diproses.
-   Foto baru dianggap berhasil digunakan setelah file tersimpan dan
    referensi foto di database berhasil diperbarui.
-   Jika upload gagal, jangan menghapus foto lama.
-   Setelah berhasil, perbarui foto pada seluruh area UI yang
    menampilkan foto profil, termasuk area akun dan Paspor SLIKU bila
    relevan.
-   Aksi hapus sebaiknya memiliki konfirmasi agar foto tidak terhapus
    secara tidak sengaja.
-   Setelah foto dihapus, tampilkan avatar/logo default.
-   Pastikan kontrol dapat diakses melalui keyboard dan memiliki label
    yang jelas.

------------------------------------------------------------------------

## 9. Hal yang perlu dikonfirmasi sebelum implementasi

Terdapat perbedaan antara file user flow tertulis dan diagram visual
yang dilampirkan:

1.  **Upload langsung atau tombol Simpan:** file `user_flow_us_08.md`
    menyatakan setelah file valid, sistem langsung upload ke storage,
    memperbarui URL di database, dan menampilkan foto baru. Diagram
    visual dan mockup desain menampilkan preview/crop serta tombol
    **Simpan** atau **Simpan Perubahan**. Tim perlu menetapkan satu pola
    final.
2.  **Preview dan crop:** diagram visual menyebut preview dan crop,
    tetapi file user flow Markdown tidak mencantumkannya. Fitur ini
    perlu dikonfirmasi sebagai kebutuhan.
3.  **Pilihan aksi:** file user flow Markdown memiliki pilihan **Hapus
    Foto** atau **Unggah Foto Baru** setelah ikon kamera ditekan.
    Pastikan pola ini digunakan pada interaksi final.
4.  **Prioritas:** brief percakapan menyebut Could, sedangkan file user
    story terlampir menyebut Should.
5.  **Cakupan foto:** konfirmasi apakah foto yang diubah digunakan untuk
    avatar akun, logo usaha pada Paspor SLIKU, atau keduanya.

------------------------------------------------------------------------

**Dokumen:** Wireframe US-08 --- Update Foto Profil / Logo Usaha\
**Jenis:** Low-fidelity wireframe dan spesifikasi interaksi\
**Acuan kebutuhan:** `user_flow_us_08.md`, `user_story_us_08.md`, dan
desain visual US-08.
