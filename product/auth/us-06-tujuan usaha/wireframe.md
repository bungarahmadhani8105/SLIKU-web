# Wireframe US-06 --- Tujuan Penggunaan

**Produk:** SLIKU\
**Fitur:** Onboarding / Profil Usaha\
**User Story:** US-06 --- Tentukan Tujuan Penggunaan\
**Prioritas:** Must\
**Ukuran:** S

------------------------------------------------------------------------

## 1. Tujuan halaman

Memberikan kesempatan kepada pemilik UMKM untuk memilih tujuan utama
menggunakan SLIKU agar sistem dapat menyusun rekomendasi Jalur Perbaikan
yang sesuai dengan kebutuhan usaha.

**Acceptance Criteria**

> Given form tujuan terbuka, When opsi dipilih dan disimpan, Then setup
> profil 100% selesai.

**Aturan utama:** Pengguna harus memilih minimal satu tujuan sebelum
melanjutkan. Pengguna dapat memilih lebih dari satu tujuan.

------------------------------------------------------------------------

## 2. Wireframe low-fidelity

``` text
┌──────────────────────────┬─────────────────────────────────────────────────────────────────────────────┐
│                          │  Tujuan Penggunaan                              🔔     Warung Maju  ﹀       │
│        LOGO SLIKU         ├─────────────────────────────────────────────────────────────────────────────┤
│                          │                                                                             │
│  🏠  Beranda             │  Beranda  >  Tujuan Penggunaan                                              │
│                          │                                                                             │
│  ▦   Daily Closing       │  Apa tujuan utama menggunakan SLIKU?                                       │
│                          │  Pilih satu atau lebih tujuan agar kami bisa memberikan rekomendasi         │
│  ▣   Profil Usaha        │  Jalur Perbaikan yang sesuai dengan kebutuhan usahamu.                      │
│      (menu aktif)        │                                                                             │
│                          │  ● Identitas & Legalitas ─── [2 Tujuan Penggunaan] ─── ○ 3 Selesai          │
│  ◷   Riwayat             │    selesai                 aktif                                           │
│                          │                                                                             │
│  ▥   Credit Scoring      │  ┌───────────────────────────────────────────────────────────────────────┐  │
│                          │  │  ◎  Pilih tujuan penggunaanmu                                          │  │
│                          │  │     Kamu bisa memilih lebih dari satu.                                  │  │
│                          │  │                                                                       │  │
│                          │  │  ┌──────────────────┐ ┌──────────────────┐ ┌──────────────────┐       │  │
│                          │  │  │             □    │ │             □    │ │             □    │       │  │
│                          │  │  │                  │ │                  │ │                  │       │  │
│                          │  │  │  [ikon dompet]   │ │  [ikon bank]     │ │  [ikon stok]     │       │  │
│                          │  │  │                  │ │                  │ │                  │       │  │
│                          │  │  │ Pencatatan       │ │ Pengajuan Kredit │ │ Manajemen Stok   │       │  │
│                          │  │  │ Keuangan Harian  │ │                  │ │                  │       │  │
│                          │  │  │                  │ │ Mempersiapkan    │ │ Memantau          │       │  │
│                          │  │  │ Mencatat         │ │ kondisi dan      │ │ persediaan barang│       │  │
│                          │  │  │ pemasukan dan    │ │ informasi usaha  │ │ agar operasional │       │  │
│                          │  │  │ pengeluaran      │ │ sebelum          │ │ lebih teratur.   │       │  │
│                          │  │  │ usaha dengan     │ │ mengajukan       │ │                  │       │  │
│                          │  │  │ lebih rapi.      │ │ pembiayaan.      │ │                  │       │  │
│                          │  │  └──────────────────┘ └──────────────────┘ └──────────────────┘       │  │
│                          │  │                                                                       │  │
│                          │  │  (i) Pilih minimal satu tujuan, ya. Pilihanmu membantu kami           │  │
│                          │  │      menyusun rekomendasi yang lebih relevan.                         │  │
│                          │  └───────────────────────────────────────────────────────────────────────┘  │
│                          │                                                                             │
│                          │  (i) Pilih minimal satu tujuan untuk melanjutkan.                           │
│                          │                                        [Kembali] [Simpan & Lanjutkan →]     │
│                          │                                                                             │
│  ───────────────────     │                                                                             │
│  ◉ Warung Maju           │                                                                             │
│    UMKM                  │                                                                             │
│  ⇥ Keluar                │                                                                             │
└──────────────────────────┴─────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe ini menggambarkan susunan dan hierarki elemen, bukan ukuran
piksel final.*

------------------------------------------------------------------------

## 3. Struktur komponen

### A. Sidebar navigasi

  -----------------------------------------------------------------------
  Elemen                  Tipe                    Perilaku / keterangan
  ----------------------- ----------------------- -----------------------
  Logo SLIKU              Brand                   Tetap berada di bagian
                                                  atas sidebar.

  Beranda                 Menu navigasi           Membuka halaman
                                                  Beranda.

  Daily Closing           Menu navigasi           Membuka fitur Daily
                                                  Closing.

  Profil Usaha            Menu navigasi aktif     Menandai pengguna masih
                                                  berada dalam alur
                                                  profil usaha.

  Riwayat                 Menu navigasi           Membuka halaman
                                                  Riwayat.

  Credit Scoring          Menu navigasi           Membuka halaman Credit
                                                  Scoring.

  Akun Warung Maju        Profil akun             Menampilkan nama usaha
                                                  dan kategori UMKM.

  Keluar                  Aksi navigasi           Mengakhiri sesi
                                                  pengguna.
  -----------------------------------------------------------------------

### B. Header halaman

  Elemen          Isi / fungsi
  --------------- -------------------------------------------
  Judul halaman   Tujuan Penggunaan
  Notifikasi      Ikon lonceng dengan indikator notifikasi.
  Pemilih akun    Warung Maju dengan dropdown.
  Breadcrumb      Beranda \> Tujuan Penggunaan

### C. Judul dan deskripsi

-   **Judul utama:** Apa tujuan utama menggunakan SLIKU?
-   **Deskripsi:** Pilih satu atau lebih tujuan agar kami bisa
    memberikan rekomendasi Jalur Perbaikan yang sesuai dengan kebutuhan
    usahamu.

### D. Stepper onboarding

  Tahap                       Status pada halaman US-06
  --------------------------- ---------------------------
  1\. Identitas & Legalitas   Selesai
  2\. Tujuan Penggunaan       Aktif
  3\. Selesai                 Belum aktif

Stepper memperlihatkan bahwa pengguna telah menyelesaikan pengisian
identitas dan legalitas, sedang memilih tujuan penggunaan, dan akan
menyelesaikan setup profil setelah menyimpan pilihan.

### E. Kartu pilihan tujuan

Area pilihan berada di dalam satu card utama. Terdapat tiga kartu
pilihan yang ditampilkan sejajar pada desktop.

  -----------------------------------------------------------------------
  Tujuan                  Deskripsi pada kartu    Ikon konseptual
  ----------------------- ----------------------- -----------------------
  Pencatatan Keuangan     Mencatat pemasukan dan  Dompet / keuangan
  Harian                  pengeluaran usaha       
                          dengan lebih rapi.      

  Pengajuan Kredit        Mempersiapkan kondisi   Gedung bank
                          dan informasi usaha     
                          sebelum mengajukan      
                          pembiayaan.             

  Manajemen Stok          Memantau persediaan     Kotak / persediaan
                          barang agar operasional 
                          lebih teratur.          
  -----------------------------------------------------------------------

**Perilaku pilihan:** - Setiap kartu merupakan area klik yang dapat
dipilih. - Checkbox menunjukkan status pilihan. - Pilihan bersifat
multi-select; lebih dari satu kartu dapat aktif bersamaan. - Kartu
terpilih memiliki pembeda visual yang jelas, misalnya border lebih
tegas, latar lembut, dan checkbox tercentang. - Kartu yang tidak dipilih
tetap menggunakan tampilan netral. - Status pilihan tidak boleh hanya
dibedakan melalui warna.

### F. Pesan bantuan

Pesan di dalam card:

> Pilih minimal satu tujuan, ya. Pilihanmu membantu kami menyusun
> rekomendasi yang lebih relevan.

Pesan di bagian bawah halaman:

> Pilih minimal satu tujuan untuk melanjutkan.

Pesan bantuan menjelaskan alasan pemilihan tujuan. Pesan bawah berfungsi
sebagai instruksi validasi sebelum pengguna melanjutkan.

### G. Tombol aksi

  -----------------------------------------------------------------------
  Tombol                  Tipe                    Fungsi
  ----------------------- ----------------------- -----------------------
  Kembali                 Sekunder / outline      Kembali ke tahap
                                                  Identitas & Legalitas.

  Simpan & Lanjutkan      Primer                  Menyimpan tujuan yang
                                                  dipilih dan
                                                  menyelesaikan setup
                                                  profil.
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## 4. Alur interaksi

1.  Pengguna menyelesaikan tahap Identitas & Legalitas.
2.  Sistem membuka halaman Tujuan Penggunaan.
3.  Stepper menampilkan tahap 1 sebagai selesai, tahap 2 sebagai aktif,
    dan tahap 3 sebagai belum aktif.
4.  Pengguna membaca penjelasan tujuan penggunaan.
5.  Pengguna memilih satu atau beberapa kartu tujuan.
6.  Sistem memperbarui status checkbox dan tampilan kartu sesuai
    pilihan.
7.  Pengguna menekan **Simpan & Lanjutkan**.
8.  Sistem memvalidasi bahwa minimal satu tujuan telah dipilih.
9.  Jika valid, sistem menyimpan pilihan tujuan.
10. Setelah penyimpanan berhasil, setup profil ditandai 100% selesai
    sesuai Acceptance Criteria US-06.

------------------------------------------------------------------------

## 5. State dan validasi

  -----------------------------------------------------------------------
  Kondisi                             Perilaku UI yang disarankan
  ----------------------------------- -----------------------------------
  Belum ada pilihan                   Semua kartu belum terpilih;
                                      tampilkan instruksi untuk memilih
                                      minimal satu tujuan.

  Satu tujuan dipilih                 Checkbox pada kartu terkait
                                      tercentang; tombol lanjut dapat
                                      digunakan.

  Beberapa tujuan dipilih             Semua kartu terpilih menampilkan
                                      state aktif; pilihan lainnya tetap
                                      dapat ditambahkan atau dilepas.

  Pengguna menekan Simpan tanpa       Jangan simpan; tampilkan pesan
  pilihan                             validasi yang jelas di area
                                      pilihan.

  Sedang menyimpan                    Tampilkan loading pada tombol dan
                                      cegah pengiriman berulang.

  Penyimpanan berhasil                Tandai setup profil 100% selesai.

  Penyimpanan gagal                   Tampilkan pesan kegagalan dan
                                      pertahankan pilihan pengguna agar
                                      dapat mencoba kembali.
  -----------------------------------------------------------------------

**Catatan:** Acceptance Criteria menyatakan bahwa setelah opsi dipilih
dan disimpan, setup profil menjadi 100% selesai. Detail halaman tujuan
setelah penyimpanan tidak ditentukan dalam user story.

------------------------------------------------------------------------

## 6. Spesifikasi visual agar konsisten dengan US-05B

  -----------------------------------------------------------------------
  Elemen visual                       Acuan
  ----------------------------------- -----------------------------------
  Sidebar                             Warna teal gelap, logo dan menu
                                      dengan posisi yang sama seperti
                                      US-05B.

  Header                              Latar cream, judul halaman di kiri,
                                      notifikasi dan akun di kanan.

  Background                          Cream hangat dengan aksen dekoratif
                                      lembut.

  Warna utama                         Rhino / teal gelap untuk teks
                                      utama, ikon, dan tombol primer.

  Warna pendukung                     Barley / cream untuk latar; Neptune
                                      dan Light Olive untuk aksen.

  Card utama                          Putih, sudut membulat, bayangan
                                      lembut.

  Kartu pilihan                       Putih dengan border tipis; state
                                      terpilih harus terlihat jelas.

  Ikon                                Gaya outline sederhana dengan warna
                                      teal.

  Maskot                              Ciku sebagai elemen ilustrasi
                                      pendukung di area atas.

  Tombol primer                       Teal gelap dengan teks putih.

  Tombol sekunder                     Latar transparan/cream dengan
                                      border teal.

  Tipografi                           Mengikuti keluarga font dan skala
                                      tipografi dari US-05B.
  -----------------------------------------------------------------------

**Prinsip konsistensi:** US-06 merupakan kelanjutan halaman US-05B.
Komponen global seperti sidebar, header, akun, latar, maskot, bentuk
card, dan gaya tombol dipertahankan. Perubahan hanya dilakukan pada
konten halaman, status stepper, dan komponen pemilihan tujuan.

------------------------------------------------------------------------

## 7. Rekomendasi responsif

  -----------------------------------------------------------------------
  Perangkat                           Susunan
  ----------------------------------- -----------------------------------
  Desktop                             Tiga kartu tujuan sejajar dalam
                                      satu baris. Sidebar tampil penuh.

  Tablet                              Kartu dapat disusun dua kolom, lalu
                                      satu kartu pada baris berikutnya.

  Mobile                              Kartu disusun satu kolom dan mudah
                                      dipilih dengan sentuhan. Sidebar
                                      menjadi navigasi ringkas. Tombol
                                      aksi disusun vertikal atau
                                      full-width.
  -----------------------------------------------------------------------

Urutan konten pada layar kecil: 1. Header dan breadcrumb. 2. Judul dan
deskripsi. 3. Stepper. 4. Judul area pilihan dan instruksi. 5. Kartu
tujuan. 6. Pesan bantuan. 7. Tombol Kembali dan Simpan & Lanjutkan.

------------------------------------------------------------------------

## 8. Catatan untuk developer dan QA

-   Implementasikan pilihan tujuan sebagai multi-select, bukan radio
    button, karena pengguna diperbolehkan memilih lebih dari satu.
-   Pastikan seluruh area kartu dapat diklik, bukan hanya checkbox
    kecil.
-   Pastikan checkbox dapat dioperasikan menggunakan keyboard.
-   Gunakan label aksesibel yang sesuai untuk setiap pilihan.
-   Simpan seluruh pilihan yang dipilih pengguna.
-   Validasi minimal satu pilihan dilakukan sebelum penyimpanan.
-   Tampilkan feedback untuk proses loading, berhasil, dan gagal.
-   Setelah penyimpanan berhasil, status setup profil harus menjadi 100%
    selesai sesuai Acceptance Criteria.
-   Pertahankan konsistensi komponen bersama dengan halaman US-05B.

------------------------------------------------------------------------

## 9. Hal yang belum ditentukan dalam user story

Poin berikut perlu dikonfirmasi kepada tim produk sebelum implementasi
final:

1.  Apakah pilihan tujuan dapat diedit kembali setelah setup profil
    selesai?
2.  Apakah rekomendasi Jalur Perbaikan langsung ditampilkan setelah
    penyimpanan atau pada halaman berikutnya?
3.  Apakah setiap tujuan yang dipilih memicu rekomendasi yang berbeda
    atau dapat digabungkan?
4.  Apakah ada tujuan tambahan di luar tiga pilihan yang ditampilkan
    pada desain?

------------------------------------------------------------------------

**Dokumen:** Wireframe US-06 --- Tujuan Penggunaan\
**Jenis:** Low-fidelity wireframe dan catatan interaksi UI/UX\
**Acuan visual:** Halaman US-05B Profil Usaha dan desain revisi US-06.
