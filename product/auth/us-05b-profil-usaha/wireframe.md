# Wireframe --- Profil Usaha

> **Halaman:** Profil Usaha\
> **Tujuan utama:** Membantu pemilik UMKM melengkapi identitas usaha dan
> mengunggah dokumen legalitas agar profil dapat divalidasi.\
> **Tipe wireframe:** Low-fidelity, disusun berdasarkan struktur dan
> hierarki pada desain referensi.

------------------------------------------------------------------------

## 1. Struktur halaman

``` text
┌──────────────────────┬──────────────────────────────────────────────────────────────────────────────┐
│                      │  Profil Usaha                                      Notifikasi   Warung Maju │
│       LOGO SLIKU      ├──────────────────────────────────────────────────────────────────────────────┤
│                      │  Beranda  >  Profil Usaha                                                   │
│  ┌────────────────┐  │                                                                              │
│  │ Beranda        │  │  Lengkapi Identitas Usahamu                                                  │
│  │ Daily Closing  │  │  Isi informasi usaha dan unggah dokumen legalitas agar profilmu tervalidasi.│
│  │ Profil Usaha   │  │                                                                              │
│  │ Riwayat        │  │  [1 Identitas & Legalitas] ───── [2 Terverifikasi]                           │
│  │ Credit Scoring │  │                                                                              │
│  │                │  │  ┌───────────────────────────────┐  ┌──────────────────────────────────────┐ │
│  │                │  │  │  IDENTITAS USAHA              │  │  LEGALITAS USAHA                     │ │
│  │                │  │  │                               │  │                                      │ │
│  │                │  │  │  Nama Usaha *                 │  │  Jenis Dokumen *                     │ │
│  │                │  │  │  [_________________________]  │  │  [● NIB]       [○ SKU]               │ │
│  │                │  │  │                               │  │                                      │ │
│  │                │  │  │  Alamat Usaha *               │  │  Nomor Legalitas *                  │ │
│  │                │  │  │  [_________________________]  │  │  [_______________________________]  │ │
│  │                │  │  │  [_________________________]  │  │                                      │ │
│  │                │  │  │                               │  │  Unggah Dokumen *                   │ │
│  │                │  │  │  Lokasi Usaha *  Lama Usaha * │  │  ┌────────────────────────────────┐ │ │
│  │                │  │  │  [____________] [__________⌄] │  │  │       Ikon unggah                │ │ │
│  │                │  │  │                               │  │  │ Seret file atau pilih file       │ │ │
│  │                │  │  │                               │  │  │ PDF, JPG, PNG • Maks. 5 MB       │ │ │
│  │                │  │  └───────────────────────────────┘  │  └────────────────────────────────┘ │ │
│  │                │  │                                     └──────────────────────────────────────┘ │
│  │                │  │                                                                              │
│  │  Akun UMKM     │  │  (i) Kolom bertanda * wajib diisi.           [Batal] [Simpan & Lanjutkan →]  │
│  │  Keluar        │  │                                                                              │
└──────────────────────┴──────────────────────────────────────────────────────────────────────────────┘
```

------------------------------------------------------------------------

## 2. Anatomi dan komponen UI

### A. Sidebar navigasi

  -----------------------------------------------------------------------
  Elemen                  Tipe                    Keterangan
  ----------------------- ----------------------- -----------------------
  Logo SLIKU              Brand                   Identitas aplikasi,
                                                  berada di bagian atas
                                                  sidebar.

  Beranda                 Menu navigasi           Menu menuju halaman
                                                  utama.

  Daily Closing           Menu navigasi           Menu pencatatan
                                                  penutupan harian.

  Profil Usaha            Menu aktif              Menandai halaman yang
                                                  sedang dibuka.

  Riwayat                 Menu navigasi           Menu untuk melihat
                                                  riwayat aktivitas.

  Credit Scoring          Menu navigasi           Menu menuju fitur
                                                  penilaian kredit.

  Profil pengguna         Area akun               Menampilkan nama usaha
                                                  dan kategori akun UMKM.

  Keluar                  Aksi                    Mengakhiri sesi
                                                  pengguna.
  -----------------------------------------------------------------------

### B. Header dan konteks halaman

-   **Judul halaman:** Profil Usaha.
-   **Notifikasi:** Ikon lonceng dengan indikator notifikasi baru.
-   **Pemilih akun:** Nama usaha aktif, yaitu Warung Maju, dengan ikon
    dropdown.
-   **Breadcrumb:** Beranda \> Profil Usaha.
-   **Judul utama:** Lengkapi Identitas Usahamu.
-   **Deskripsi:** Isi informasi usaha dan unggah dokumen legalitas agar
    profilmu tervalidasi.

### C. Indikator tahapan

  -----------------------------------------------------------------------
  Tahap                   Status pada desain      Fungsi
  ----------------------- ----------------------- -----------------------
  1\. Identitas &         Aktif                   Tahap pengisian data
  Legalitas                                       usaha dan dokumen.

  2\. Terverifikasi       Belum aktif             Tahap setelah proses
                                                  validasi berhasil.
  -----------------------------------------------------------------------

### D. Kartu Identitas Usaha

  -------------------------------------------------------------------------
  Field            Komponen                          Wajib Placeholder /
                                                           opsi
  ---------------- ----------------- --------------------- ----------------
  Nama Usaha       Text input                           Ya Contoh: Warung
                                                           Maju

  Alamat Usaha     Textarea                             Ya Masukkan alamat
                                                           lengkap usaha

  Lokasi Usaha     Text input dengan                    Ya Contoh: Jakarta
                   ikon lokasi                             Selatan

  Lama Usaha       Dropdown/select                      Ya Pilih lama usaha
  -------------------------------------------------------------------------

### E. Kartu Legalitas Usaha

  -------------------------------------------------------------------------
  Field            Komponen                          Wajib Keterangan
  ---------------- ----------------- --------------------- ----------------
  Jenis Dokumen    Radio/segmented                      Ya Pilihan NIB atau
                   choice                                  SKU; NIB
                                                           terpilih pada
                                                           desain.

  Nomor Legalitas  Text input                           Ya Placeholder
                                                           menyesuaikan
                                                           pilihan dokumen,
                                                           misalnya
                                                           Masukkan nomor
                                                           NIB.

  Unggah Dokumen   File upload /                        Ya Menerima PDF,
                   drag and drop                           JPG, PNG dengan
                                                           ukuran maksimal
                                                           5 MB.
  -------------------------------------------------------------------------

### F. Area aksi

-   **Catatan wajib isi:** "Kolom bertanda \* wajib diisi."
-   **Batal:** Membatalkan pengisian atau kembali tanpa melanjutkan.
-   **Simpan & Lanjutkan:** Menyimpan data dan melanjutkan ke tahap
    berikutnya.

------------------------------------------------------------------------

## 3. Alur interaksi yang disarankan

1.  Pengguna membuka menu **Profil Usaha**.
2.  Sistem menampilkan tahap **Identitas & Legalitas** sebagai tahap
    aktif.
3.  Pengguna mengisi nama, alamat, lokasi, dan lama usaha.
4.  Pengguna memilih jenis dokumen legalitas: **NIB** atau **SKU**.
5.  Label/placeholder nomor legalitas menyesuaikan jenis dokumen yang
    dipilih.
6.  Pengguna memasukkan nomor legalitas.
7.  Pengguna mengunggah dokumen melalui drag-and-drop atau pemilih file.
8.  Sistem memvalidasi field wajib, tipe file, dan ukuran file.
9.  Jika valid, pengguna menekan **Simpan & Lanjutkan**.
10. Sistem menyimpan data dan mengarahkan pengguna ke proses/tahap
    verifikasi.

### Validasi dan feedback yang direkomendasikan

-   Field wajib yang kosong menampilkan pesan error di dekat field
    terkait.
-   Format atau ukuran file yang tidak didukung menampilkan pesan yang
    menjelaskan ketentuan unggahan.
-   Saat unggahan berlangsung, tampilkan nama file dan status/progress.
-   Setelah unggahan berhasil, sediakan aksi untuk mengganti atau
    menghapus file.
-   Tombol **Simpan & Lanjutkan** memiliki state loading saat proses
    penyimpanan.
-   Jika penyimpanan gagal, tampilkan pesan error dan pertahankan data
    yang sudah diisi.
-   Jika pengguna memilih **Batal** setelah mengubah data, pertimbangkan
    dialog konfirmasi agar perubahan tidak hilang tanpa sengaja.

------------------------------------------------------------------------

## 4. Hierarki visual

1.  **Navigasi global:** Sidebar gelap di sisi kiri.
2.  **Konteks halaman:** Header, breadcrumb, dan judul halaman.
3.  **Progres:** Stepper dua tahap di bawah deskripsi.
4.  **Konten utama:** Dua kartu berdampingan dengan bobot visual setara.
    -   Kartu kiri: Identitas Usaha.
    -   Kartu kanan: Legalitas Usaha.
5.  **Aksi halaman:** Catatan field wajib di kiri bawah dan tombol aksi
    di kanan bawah.

### Catatan layout

-   Sidebar menggunakan lebar tetap pada desktop.
-   Area konten menggunakan dua kolom dengan jarak antar-kartu yang
    konsisten.
-   Kedua kartu memiliki tinggi visual yang seimbang.
-   Label field ditempatkan di atas input.
-   Tanda bintang merah digunakan untuk field wajib.
-   Tombol utama **Simpan & Lanjutkan** dibuat paling menonjol.

------------------------------------------------------------------------

## 5. Perilaku responsif yang disarankan

  -----------------------------------------------------------------------
  Ukuran layar                        Rekomendasi
  ----------------------------------- -----------------------------------
  Desktop                             Sidebar penuh; dua kartu
                                      ditampilkan berdampingan.

  Tablet                              Sidebar dapat dipadatkan; kartu
                                      tetap dua kolom jika ruang
                                      mencukupi, selain itu ditumpuk.

  Mobile                              Sidebar berubah menjadi navigasi
                                      ringkas; kartu ditampilkan satu
                                      kolom. Tombol aksi dibuat
                                      full-width atau ditata vertikal.
  -----------------------------------------------------------------------

Pada layar kecil, urutan konten yang disarankan: 1. Header dan
breadcrumb. 2. Judul dan deskripsi. 3. Stepper. 4. Kartu Identitas
Usaha. 5. Kartu Legalitas Usaha. 6. Catatan wajib isi dan tombol aksi.

------------------------------------------------------------------------

## 6. Catatan UX untuk pengembangan

-   Pastikan pilihan NIB/SKU mengubah konteks placeholder dan label
    nomor legalitas secara konsisten.
-   Jelaskan batas unggahan tepat di area upload: **PDF, JPG, PNG •
    Maks. 5 MB**.
-   Buat area upload dapat digunakan dengan drag-and-drop maupun klik.
-   Berikan state visual untuk hover, focus, selected, disabled, error,
    loading, dan success.
-   Pastikan seluruh input memiliki label yang jelas dan dapat diakses
    keyboard.
-   Jangan hanya mengandalkan warna untuk menunjukkan error atau status
    aktif.
-   Konfirmasi perilaku tombol **Batal** dan tujuan setelah **Simpan &
    Lanjutkan** dengan aturan produk.

------------------------------------------------------------------------

## 7. Asumsi dan hal yang perlu dikonfirmasi

Hal berikut tidak dijelaskan secara eksplisit oleh desain visual dan
perlu dikonfirmasi ke tim produk:

-   Daftar opsi pada dropdown **Lama Usaha**.
-   Apakah **Lokasi Usaha** berupa teks bebas, autocomplete, atau
    pemilih lokasi.
-   Format nomor legalitas dan aturan validasi khusus untuk NIB maupun
    SKU.
-   Apakah unggahan dokumen wajib satu file atau dapat lebih dari satu.
-   Apakah tombol **Batal** mengosongkan form, kembali ke halaman
    sebelumnya, atau membatalkan perubahan.
-   Apakah tahap verifikasi dilakukan otomatis atau melalui pemeriksaan
    manual.

------------------------------------------------------------------------

*Dokumen ini merupakan interpretasi wireframe low-fidelity dari desain
referensi, bukan spesifikasi final perilaku sistem.*
