# Wireframe US-10 --- Unggah Bukti & Simulasi OCR

**Produk:** SLIKU\
**Modul:** Daily Closing / Tambah Transaksi\
**User Story:** US-10 --- Unggah Bukti & Simulasi OCR\
**Prioritas:** Should\
**Ukuran:** L\
**Sprint:** Sprint 3\
**Jenis dokumen:** Low-fidelity wireframe dan spesifikasi interaksi

------------------------------------------------------------------------

## 1. Tujuan fitur

Memungkinkan pengguna UMKM melampirkan foto nota atau struk transaksi
sebagai bukti pendukung. Sistem menjalankan simulasi OCR untuk membaca
**Nominal Transaksi** dan **Tanggal Nota**, lalu meminta pengguna
memeriksa atau mengoreksi hasil sebelum menyimpan bukti.

Setelah pengguna mengonfirmasi dan menyimpan bukti, status **Data
Confidence** diperbarui dari **V1 (Catatan Mandiri / Tanpa Bukti)**
menjadi **V2 (Dengan Bukti)**.

### User Story

Sebagai pengguna UMKM, saya ingin mengunggah foto nota atau struk
transaksi agar sistem OCR dapat membaca serta mengekstrak informasinya
secara otomatis dan menaikkan status Data Confidence catatan saya ke
level **V2 (Dengan Bukti)**, sehingga rekam jejak keuangan usaha saya
memiliki kredibilitas lebih tinggi untuk penilaian kelayakan pembiayaan.

### Acceptance Criteria

1.  Ketika pengguna berada pada tahap input transaksi atau rekonsiliasi
    Daily Closing (lanjutan US-09) dan memilih opsi unggah bukti, lalu
    mengunggah foto nota dengan format JPG/PNG dan ukuran maksimal 5 MB,
    sistem menampilkan indikator pemrosesan dan layar pratinjau hasil
    ekstraksi simulasi OCR berupa Nominal Transaksi dan Tanggal Nota
    untuk dikonfirmasi.
2.  Pada layar konfirmasi, pengguna dapat menyetujui hasil pembacaan
    atau mengoreksi nominal/tanggal secara manual. Setelah menekan
    **Konfirmasi & Simpan Bukti**, sistem menyimpan file gambar beserta
    metadata OCR dan memperbarui Data Confidence dari V1 menjadi V2.
3.  Jika format tidak didukung, ukuran melebihi batas, atau foto tidak
    terbaca oleh modul simulasi OCR, sistem menampilkan peringatan yang
    jelas serta memberikan opsi unggah ulang atau melanjutkan pencatatan
    pada level V1 (Tanpa Bukti).

### Batasan MVP

Ekstraksi OCR pada tahap MVP menggunakan **rule-based mock parser** yang
menyimulasikan pembacaan `extracted_amount` dan `extracted_date`.
Pengguna tetap harus mengonfirmasi hasilnya (*human-in-the-loop*).

------------------------------------------------------------------------

## 2. Konteks dan titik masuk

US-10 merupakan kelanjutan dari pencatatan US-09 atau proses tambah
transaksi. Fitur ini bukan dashboard baru. Pertahankan kerangka
dashboard SLIKU dan navigasi yang sudah digunakan pada US-05B sampai
US-09.

**Titik masuk:** - Dari form Daily Closing US-09, pengguna memilih
**Unggah Foto Nota** / **Unggah Bukti**. - Atau dari tahap input
transaksi / tambah transaksi, pengguna memilih opsi unggah bukti.

**Breadcrumb yang disarankan untuk konteks Daily Closing:**

`Beranda > Daily Closing > Unggah Bukti`

------------------------------------------------------------------------

## 3. Wireframe low-fidelity --- halaman unggah bukti

``` text
┌──────────────────────────┬─────────────────────────────────────────────────────────────────────────────┐
│                          │  Daily Closing                                  🔔    Warung Maju  ﹀       │
│        LOGO SLIKU         ├─────────────────────────────────────────────────────────────────────────────┤
│                          │                                                                             │
│  🏠  Beranda             │  Beranda  >  Daily Closing  >  Unggah Bukti                                 │
│                          │                                                                             │
│  ▦   Daily Closing       │  Unggah Bukti Transaksi                                                     │
│      (menu aktif)        │  Lampirkan foto nota agar catatan keuanganmu memiliki bukti pendukung.     │
│                          │                                                                             │
│  ▣   Profil Usaha        │  [ikon dokumen] Daily Closing • Langkah 2                                   │
│                          │                                                                             │
│  ◷   Riwayat             │  ┌────────────────────────────────────────────────────────────────────────┐ │
│                          │  │ [ikon gambar] Bukti Transaksi                                         │ │
│  ▥   Credit Scoring      │  │                                                                        │ │
│                          │  │ ┌──────────────────────────────┐  ┌─────────────────────────────────┐ │ │
│                          │  │ │                              │  │ [thumbnail nota]                │ │ │
│                          │  │ │          [ikon upload]       │  │ nota-belanja.jpg                │ │ │
│                          │  │ │ Seret foto nota ke sini      │  │ 2,4 MB                           │ │ │
│                          │  │ │ atau pilih file              │  │ [✓ Siap diproses]          [×]   │ │ │
│                          │  │ │ JPG, JPEG, PNG • Maks. 5 MB  │  └─────────────────────────────────┘ │ │
│                          │  │ └──────────────────────────────┘                                      │ │
│                          │  │                                                                        │ │
│                          │  │                  [ Proses dengan OCR ]                                  │ │
│                          │  └────────────────────────────────────────────────────────────────────────┘ │
│                          │                                                                             │
│                          │  ┌────────────────────────────────────────────────────────────────────────┐ │
│                          │  │ [ikon scan] Konfirmasi Hasil Pembacaan OCR                             │ │
│                          │  │                                                                        │ │
│                          │  │ ┌───────────────────────┐  ┌──────────────────────────┐                │ │
│                          │  │ │                       │  │ [Hasil simulasi OCR]     │                │ │
│                          │  │ │                       │  │                          │                │ │
│                          │  │ │    PREVIEW FOTO       │  │ Nominal Transaksi        │                │ │
│                          │  │ │       NOTA            │  │ ┌──────────────────────┐ │                │ │
│                          │  │ │                       │  │ │ Rp │ 125.000         │ │                │ │
│                          │  │ │                       │  │ └──────────────────────┘ │                │ │
│                          │  │ │                       │  │                          │                │ │
│                          │  │ └───────────────────────┘  │ Tanggal Nota             │                │ │
│                          │  │                            │ ┌──────────────────────┐ │                │ │
│                          │  │                            │ │ [kalender] 22/11/2026│ │                │ │
│                          │  │                            │ └──────────────────────┘ │                │ │
│                          │  │                            └──────────────────────────┘                │ │
│                          │  │                                                                        │ │
│                          │  │ ┌────────────────────────────────────────────────────────────────────┐ │ │
│                          │  │ │ [i] Periksa kembali data sebelum disimpan. Kamu bisa mengubah     │ │ │
│                          │  │ │     hasil pembacaan jika kurang tepat.                             │ │ │
│                          │  │ │                                                                    │ │ │
│                          │  │ │   V1 • Catatan Mandiri       →       V2 • Dengan Bukti             │ │ │
│                          │  │ │                                                                    │ │ │
│                          │  │ │        [Unggah Ulang]     [✓ Konfirmasi & Simpan Bukti]             │ │ │
│                          │  │ └────────────────────────────────────────────────────────────────────┘ │ │
│                          │  └────────────────────────────────────────────────────────────────────────┘ │
│                          │                                                                             │
│                          │  [i] Jika gambar tidak dapat dibaca, kamu bisa mengunggah foto lain atau  │
│                          │      melanjutkan pencatatan tanpa bukti (V1).                              │
│                          │                                                                             │
│  ───────────────────     │                                                                             │
│  ◉ Warung Maju           │
│    UMKM                  │
│  ⇥ Keluar                │
└──────────────────────────┴─────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe menunjukkan susunan elemen. Nama file, nominal, tanggal, dan
thumbnail merupakan data ilustrasi.*

**Catatan state:** Bagian konfirmasi OCR ditampilkan setelah proses OCR
selesai. Sebelum itu, area tersebut dapat disembunyikan atau menampilkan
placeholder proses. Jangan tampilkan hasil ekstraksi sebelum sistem
menyelesaikan simulasi OCR.

------------------------------------------------------------------------

## 4. Anatomi dan komponen UI

### A. Kerangka dashboard

  -----------------------------------------------------------------------
  Elemen                  Tipe                    Keterangan
  ----------------------- ----------------------- -----------------------
  Logo SLIKU              Brand                   Tetap di bagian atas
                                                  sidebar.

  Beranda                 Menu navigasi           Menu menuju dashboard
                                                  utama.

  Daily Closing           Menu aktif              Menandai pengguna
                                                  berada pada alur Daily
                                                  Closing.

  Profil Usaha            Menu navigasi           Menu menuju profil
                                                  usaha.

  Riwayat                 Menu navigasi           Menu menuju riwayat
                                                  pencatatan.

  Credit Scoring          Menu navigasi           Menu menuju fitur
                                                  Credit Scoring.

  Akun Warung Maju        Area akun               Menampilkan nama usaha
                                                  dan kategori UMKM.

  Keluar                  Aksi                    Mengakhiri sesi
                                                  pengguna.

  Header                  Header global           Judul Daily Closing,
                                                  notifikasi, dan pemilih
                                                  akun.

  Breadcrumb              Navigasi lokasi         Beranda \> Daily
                                                  Closing \> Unggah
                                                  Bukti.
  -----------------------------------------------------------------------

### B. Judul halaman

-   **Judul:** Unggah Bukti Transaksi.
-   **Deskripsi:** Lampirkan foto nota agar catatan keuanganmu memiliki
    bukti pendukung.
-   **Penanda langkah:** Daily Closing • Langkah 2.

Penanda langkah menunjukkan bahwa unggah bukti merupakan kelanjutan dari
proses pencatatan Daily Closing US-09.

### C. Card Bukti Transaksi

  -----------------------------------------------------------------------
  Elemen                  Komponen                Fungsi
  ----------------------- ----------------------- -----------------------
  Ikon dan judul          Section heading         Menandai area unggah
                                                  bukti.

  Dropzone                Area upload             Menerima file dengan
                                                  drag-and-drop atau
                                                  pemilihan file.

  Pilih file              File picker             Membuka galeri/file
                                                  perangkat.

  Ketentuan format        Helper text             Menampilkan JPG, JPEG,
                                                  PNG dan maksimal 5 MB.

  Thumbnail               Image preview           Menampilkan gambar nota
                                                  yang dipilih.

  Nama file               Text                    Menampilkan nama file.

  Ukuran file             Text                    Menampilkan ukuran
                                                  file.

  Status file             Status label            Menunjukkan file siap
                                                  diproses.

  Hapus pilihan           Icon button             Menghapus file yang
                                                  sedang dipilih sebelum
                                                  proses.

  Proses dengan OCR       Primary button          Memulai simulasi OCR
                                                  setelah file lolos
                                                  validasi.
  -----------------------------------------------------------------------

### D. Card Konfirmasi Hasil Pembacaan OCR

Card ini ditampilkan setelah simulasi OCR selesai.

  -----------------------------------------------------------------------
  Elemen                  Komponen                Fungsi
  ----------------------- ----------------------- -----------------------
  Preview nota            Image preview           Menampilkan foto bukti
                                                  yang diunggah.

  Label hasil             Status label            Menunjukkan data
                                                  berasal dari hasil
                                                  simulasi OCR.

  Nominal Transaksi       Input nominal           Menampilkan
                                                  `extracted_amount`;
                                                  dapat dikoreksi manual.

  Tanggal Nota            Date input              Menampilkan
                                                  `extracted_date`; dapat
                                                  dikoreksi manual.

  Informasi konfirmasi    Helper text             Mengingatkan pengguna
                                                  memeriksa hasil sebelum
                                                  disimpan.

  Indikator V1            Status label            Menunjukkan kondisi
                                                  data sebelum bukti
                                                  dikonfirmasi.

  Indikator V2            Status label            Menunjukkan level Data
                                                  Confidence setelah
                                                  bukti berhasil
                                                  dikonfirmasi dan
                                                  disimpan.

  Unggah Ulang            Secondary button        Mengulang pemilihan
                                                  foto nota.

  Konfirmasi & Simpan     Primary button          Menyimpan gambar dan
  Bukti                                           metadata OCR serta
                                                  mengubah Data
                                                  Confidence menjadi V2.
  -----------------------------------------------------------------------

### E. Informasi bantuan

Teks bantuan di bagian bawah:

> Jika gambar tidak dapat dibaca, kamu bisa mengunggah foto lain atau
> melanjutkan pencatatan tanpa bukti (V1).

Teks ini memberikan alternatif yang secara eksplisit disebutkan pada
Acceptance Criteria.

------------------------------------------------------------------------

## 5. Alur interaksi berdasarkan user_flow_us_10.md

1.  Pengguna memulai dari form US-09 atau menu Tambah Transaksi.
2.  Pengguna memilih **Unggah Foto Nota**.
3.  Pengguna memilih dan mengunggah foto nota/struk dalam format JPG,
    JPEG, atau PNG.
4.  Sistem memvalidasi format dan ukuran file maksimal 5 MB.
5.  Jika file tidak valid, sistem menampilkan error **Format/Ukuran
    Tidak Sesuai** dan pengguna diminta memilih ulang.
6.  Jika file valid, sistem menjalankan simulasi OCR untuk mengekstrak:
    -   Nominal Transaksi (`extracted_amount`).
    -   Tanggal Nota (`extracted_date`).
7.  Sistem menampilkan foto nota dan form konfirmasi hasil OCR.
8.  Pengguna memeriksa hasil OCR:
    -   Jika sesuai, pengguna melanjutkan konfirmasi.
    -   Jika perlu koreksi, pengguna mengubah nominal atau tanggal
        secara manual.
9.  Pengguna menekan **Konfirmasi & Simpan Bukti**.
10. Sistem menyimpan gambar bukti dan metadata OCR ke database.
11. Sistem memperbarui Data Confidence dari V1 menjadi V2.
12. Proses selesai dan pengguna melanjutkan ke tahap Simpan Rekonsiliasi
    US-11.

``` mermaid
flowchart TD
    A([Mulai dari US-09 / Tambah Transaksi]) --> B[Pilih & Unggah Foto Nota]
    B --> C{Format JPG/JPEG/PNG dan ukuran maks. 5 MB?}
    C -- Tidak --> D[Tampilkan Error Format/Ukuran Tidak Sesuai]
    D --> B
    C -- Ya --> E[Tampilkan Indikator Pemrosesan]
    E --> F[Simulasi OCR: Ekstraksi Nominal dan Tanggal]
    F --> G[Tampilkan Preview Nota dan Hasil OCR]
    G --> H{Hasil OCR Sudah Sesuai?}
    H -- Perlu Koreksi --> I[Edit Nominal / Tanggal Manual]
    I --> J[Konfirmasi & Simpan Bukti]
    H -- Sesuai --> J
    J --> K[Simpan Gambar dan Metadata OCR]
    K --> L[Update Data Confidence V1 menjadi V2]
    L --> M([Selesai / Lanjut ke US-11])
```

------------------------------------------------------------------------

## 6. State dan validasi

  -----------------------------------------------------------------------
  State                   Kondisi                 Perilaku UI
  ----------------------- ----------------------- -----------------------
  Belum ada file          Pengguna baru membuka   Tampilkan dropzone dan
                          halaman                 ketentuan file.

  Memilih file            File picker atau        Tampilkan file yang
                          drag-and-drop digunakan dipilih setelah
                                                  diterima.

  File valid              Format JPG/JPEG/PNG dan Tampilkan thumbnail,
                          ukuran maksimal 5 MB    nama file, ukuran, dan
                                                  status siap diproses.

  Format tidak valid      Ekstensi file tidak     Tampilkan peringatan
                          didukung                format tidak sesuai dan
                                                  minta unggah ulang.

  Ukuran terlalu besar    File lebih dari 5 MB    Tampilkan peringatan
                                                  ukuran file melebihi
                                                  batas dan minta unggah
                                                  ulang.

  Siap diproses           File valid telah        Aktifkan tombol Proses
                          dipilih                 dengan OCR.

  Memproses OCR           Simulasi OCR sedang     Tampilkan
                          berjalan                loading/progress dan
                                                  cegah proses ganda.

  OCR berhasil            Nominal dan tanggal     Tampilkan preview foto
                          berhasil diekstrak      dan form konfirmasi
                                                  berisi dua field hasil
                                                  OCR.

  Koreksi manual          Pengguna mengubah hasil Izinkan edit nominal
                          OCR                     dan tanggal sebelum
                                                  konfirmasi.

  OCR gagal dibaca        Foto tidak terbaca oleh Tampilkan pesan gagal
                          modul simulasi          dan pilihan unggah
                                                  ulang atau lanjut tanpa
                                                  bukti (V1).

  Konfirmasi simpan       Pengguna menyetujui     Simpan file dan
                          hasil OCR               metadata hasil OCR.

  Berhasil disimpan       File dan metadata       Perbarui Data
                          berhasil disimpan       Confidence menjadi V2
                                                  dan tampilkan feedback
                                                  sukses.

  Gagal menyimpan         Penyimpanan file atau   Tampilkan pesan gagal;
                          metadata gagal          jangan menampilkan
                                                  status V2 sebelum
                                                  penyimpanan berhasil.

  Lanjut tanpa bukti      Pengguna memilih        Pertahankan status V1
                          melanjutkan tanpa       dan lanjutkan alur
                          lampiran                pencatatan.
  -----------------------------------------------------------------------

### Pesan validasi dan feedback

**Format tidak didukung:**

> Format file tidak sesuai. Gunakan JPG, JPEG, atau PNG.

**Ukuran file terlalu besar:**

> Ukuran foto nota maksimal 5 MB. Silakan pilih file lain.

**Sedang memproses:**

> Sedang membaca nota. Mohon tunggu sebentar.

**OCR tidak dapat membaca foto:**

> Foto nota tidak dapat dibaca. Silakan unggah foto lain atau lanjutkan
> pencatatan tanpa bukti (V1).

**Hasil OCR perlu diperiksa:**

> Periksa kembali data sebelum disimpan. Kamu bisa mengubah hasil
> pembacaan jika kurang tepat.

**Berhasil dikonfirmasi:**

> Bukti berhasil disimpan. Data Confidence meningkat menjadi V2 (Dengan
> Bukti).

*Microcopy di atas merupakan rancangan teks UI yang mengikuti kondisi
dan istilah pada dokumen kebutuhan.*

------------------------------------------------------------------------

## 7. Wireframe kondisi khusus

### A. Kondisi file tidak valid

``` text
┌──────────────────────────────────────────────────────────────────────────────┐
│  [ikon gambar] Bukti Transaksi                                               │
│                                                                              │
│  ┌────────────────────────────────────────────────────────────────────────┐  │
│  │                     [ikon upload]                                       │  │
│  │               Seret foto nota ke sini                                  │  │
│  │                    atau pilih file                                      │  │
│  │              JPG, JPEG, PNG • Maks. 5 MB                                │  │
│  └────────────────────────────────────────────────────────────────────────┘  │
│                                                                              │
│  ┌────────────────────────────────────────────────────────────────────────┐  │
│  │ [!] Format/Ukuran Tidak Sesuai                                          │  │
│  │ Format file harus JPG, JPEG, atau PNG dan ukuran maksimal 5 MB.        │  │
│  │                                                [Pilih File Ulang]       │  │
│  └────────────────────────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────────────────────────┘
```

### B. Kondisi sedang memproses OCR

``` text
┌──────────────────────────────────────────────────────────────────────────────┐
│  [ikon scan] Memproses Foto Nota                                             │
│                                                                              │
│                   [thumbnail foto nota]                                     │
│                                                                              │
│                   Sedang membaca nota...                                    │
│                   Mengekstrak nominal dan tanggal                            │
│                                                                              │
│                   [==========------]                                        │
│                                                                              │
│              Mohon tunggu, jangan tutup halaman ini.                        │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Progress bar dapat berupa indikator animasi jika durasi pemrosesan
tidak dapat diperkirakan.*

### C. Kondisi OCR gagal dibaca

``` text
┌──────────────────────────────────────────────────────────────────────────────┐
│  [!] Foto Nota Tidak Dapat Dibaca                                            │
│                                                                              │
│  Sistem belum dapat membaca nominal dan tanggal dari foto ini.               │
│  Pastikan foto tidak buram, terpotong, atau terlalu gelap.                    │
│                                                                              │
│  [Unggah Foto Lain]              [Lanjutkan Tanpa Bukti (V1)]                │
└──────────────────────────────────────────────────────────────────────────────┘
```

------------------------------------------------------------------------

## 8. Spesifikasi visual agar konsisten dengan SLIKU

  -----------------------------------------------------------------------
  Elemen                              Acuan desain
  ----------------------------------- -----------------------------------
  Sidebar                             Teal gelap dengan struktur navigasi
                                      yang sama seperti halaman SLIKU
                                      sebelumnya.

  Menu aktif                          Daily Closing memakai highlight
                                      hijau-teal lembut.

  Header                              Latar cream, judul Daily Closing di
                                      kiri, notifikasi dan akun di kanan.

  Background                          Cream hangat dengan dekorasi lembut
                                      khas SLIKU.

  Warna utama                         Teal gelap untuk teks, ikon, dan
                                      tombol primer.

  Warna pendukung                     Cream, hijau lembut, dan aksen
                                      biru-teal.

  Card                                Putih, rounded corner, shadow
                                      lembut.

  Dropzone                            Border putus-putus biru-teal, sudut
                                      rounded, ikon upload di tengah.

  Preview nota                        Gambar dalam frame dengan sudut
                                      rounded dan ukuran cukup untuk
                                      diperiksa.

  Input OCR                           Gaya input mengikuti field
                                      nominal/tanggal di modul SLIKU.

  Label OCR                           Badge hijau lembut dengan teks
                                      "Hasil simulasi OCR".

  Data Confidence                     Status V1 dan V2 ditampilkan
                                      sebagai dua label yang terhubung
                                      dengan panah.

  Status error                        Gunakan aksen merah lembut dan teks
                                      yang menjelaskan tindakan
                                      berikutnya.

  Status sukses                       Gunakan aksen hijau lembut.

  Tombol primer                       Teal gelap dengan teks putih.

  Tombol sekunder                     Outline teal dengan latar
                                      putih/cream.

  Tipografi                           Ikuti keluarga font dan skala
                                      tipografi desain SLIKU sebelumnya.

  Maskot/dekorasi                     Pertahankan gaya ilustrasi dan
                                      dekorasi dari dashboard SLIKU;
                                      jangan membuat identitas visual
                                      baru.
  -----------------------------------------------------------------------

**Prinsip konsistensi:** US-10 tetap berada di dalam dashboard SLIKU
yang sama. Jangan mengubah struktur sidebar, header, warna, tipografi,
bentuk card, radius, atau gaya tombol. Perubahan hanya pada konten
halaman untuk mendukung proses unggah bukti dan konfirmasi OCR.

------------------------------------------------------------------------

## 9. Rekomendasi responsive

  -----------------------------------------------------------------------
  Perangkat                           Susunan
  ----------------------------------- -----------------------------------
  Desktop                             Sidebar penuh; area upload pada
                                      bagian atas; preview nota, form
                                      OCR, dan panel Data Confidence
                                      ditampilkan berdampingan.

  Tablet                              Sidebar dipadatkan; area upload
                                      tetap penuh; preview dan form OCR
                                      dapat disusun dua kolom jika ruang
                                      mencukupi.

  Mobile                              Sidebar menjadi navigasi ringkas;
                                      dropzone, preview, input OCR,
                                      status Data Confidence, dan tombol
                                      disusun vertikal.
  -----------------------------------------------------------------------

Urutan konten mobile: 1. Header dan breadcrumb. 2. Judul dan deskripsi.
3. Penanda langkah Daily Closing. 4. Area unggah bukti. 5. Informasi
file terpilih. 6. Tombol Proses dengan OCR. 7. Indikator pemrosesan. 8.
Preview foto nota. 9. Input Nominal Transaksi. 10. Input Tanggal Nota.
11. Informasi Data Confidence V1 → V2. 12. Tombol Unggah Ulang dan
Konfirmasi & Simpan Bukti. 13. Bantuan untuk kondisi foto tidak terbaca.

------------------------------------------------------------------------

## 10. Rekomendasi UX dan handoff developer

-   Terima ekstensi JPG, JPEG, dan PNG sesuai user flow dan Trello Card.
-   Batasi ukuran file maksimal 5 MB.
-   Lakukan validasi berkas sebelum memulai simulasi OCR.
-   Tampilkan indikator pemrosesan setelah pengguna menekan **Proses
    dengan OCR**.
-   Pada MVP, simulasi OCR menggunakan rule-based mock parser.
-   Field hasil OCR harus dapat diedit sebelum disimpan.
-   Field yang ditampilkan dari hasil ekstraksi adalah
    `extracted_amount` dan `extracted_date`.
-   Simpan file bukti dan metadata OCR setelah pengguna menekan
    **Konfirmasi & Simpan Bukti**.
-   Status V2 hanya boleh ditampilkan setelah penyimpanan berhasil.
-   Jika OCR gagal, pengguna harus memiliki dua pilihan: unggah ulang
    atau lanjut tanpa bukti pada V1.
-   Jika pengguna memilih lanjut tanpa bukti, jangan menaikkan Data
    Confidence menjadi V2.
-   Hindari menghilangkan foto atau hasil koreksi pengguna jika proses
    penyimpanan gagal.
-   Pastikan preview foto cukup jelas untuk membantu pengguna memeriksa
    nota.
-   Berikan label yang jelas pada field nominal dan tanggal agar hasil
    OCR mudah dikoreksi.

------------------------------------------------------------------------

## 11. Hal yang perlu diperhatikan sebelum implementasi

1.  **Keterkaitan dengan US-09 dan US-11:** US-10 adalah pengayaan bukti
    pada pencatatan Daily Closing atau transaksi, dan setelah selesai
    berlanjut ke tahap simpan rekonsiliasi US-11.
2.  **Titik masuk:** Pastikan tombol Unggah Foto Nota tersedia pada
    tahap input transaksi atau rekonsiliasi Daily Closing sesuai
    konteks.
3.  **Format dan ukuran:** Gunakan batas JPG/JPEG/PNG, maksimal 5 MB.
    Jangan menggunakan batas 2 MB dari fitur foto profil US-08 karena
    kebutuhan US-10 berbeda.
4.  **Koreksi manual:** Nominal dan tanggal harus bisa diedit sebelum
    konfirmasi.
5.  **Status Data Confidence:** V1 berubah menjadi V2 hanya setelah
    bukti dan metadata berhasil disimpan.
6.  **Jalur tanpa bukti:** Jika file tidak valid atau foto tidak
    terbaca, pengguna dapat mengunggah ulang atau melanjutkan pada level
    V1.
7.  **OCR adalah simulasi:** Jangan menampilkan klaim bahwa sistem telah
    menjalankan OCR produksi/AI sesungguhnya pada MVP; gunakan istilah
    simulasi OCR sesuai kebutuhan.

------------------------------------------------------------------------

**Dokumen:** Wireframe US-10 --- Unggah Bukti & Simulasi OCR\
**Acuan utama:** `user_flow_us_10.md` dan `trello_card_us_10.md`\
**Acuan visual:** Desain dashboard SLIKU US-09 dan desain visual US-10.
