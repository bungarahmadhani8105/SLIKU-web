# Wireframe US-07 --- Edit Detail Profil Usaha

**Produk:** SLIKU\
**Fitur:** Profil Usaha\
**User Story:** US-07 --- Edit Detail Profil Usaha\
**Prioritas:** Could *(sesuai brief di percakapan; file user story
terlampir mencantumkan Must)*\
**Ukuran:** S

------------------------------------------------------------------------

## 1. Tujuan halaman

Memungkinkan pemilik UMKM memperbarui detail profil usaha agar data yang
tersimpan di aplikasi SLIKU tetap akurat dan up-to-date.

Halaman edit menampilkan data usaha yang sudah tersimpan sebelumnya
(*pre-filled form*). Pengguna dapat mengubah data identitas dan, bila
diperlukan, mengunggah ulang dokumen legalitas.

### Acceptance Criteria

1.  Ketika halaman edit profil dibuka, sistem menampilkan form yang
    sudah terisi dengan data usaha saat ini.
2.  Jika pengguna mengosongkan kolom wajib dan menekan Simpan, sistem
    menolak perubahan serta menampilkan pesan **"Kolom wajib tidak boleh
    kosong"**.
3.  Jika data yang diperbarui valid dan pengguna menekan **Simpan
    Perubahan**, sistem memperbarui data, menampilkan notifikasi
    **"Profil berhasil diperbarui"**, lalu mengarahkan pengguna kembali
    ke halaman detail Profil Usaha.

------------------------------------------------------------------------

## 2. Wireframe low-fidelity

``` text
┌──────────────────────────┬─────────────────────────────────────────────────────────────────────────────┐
│                          │  Profil Usaha                                      🔔    Warung Maju  ﹀    │
│        LOGO SLIKU         ├─────────────────────────────────────────────────────────────────────────────┤
│                          │                                                                             │
│  🏠  Beranda             │  Beranda  >  Profil Usaha  >  Edit Profil                                  │
│                          │                                                                             │
│  ▦   Daily Closing       │  Edit Detail Profil Usaha                                                  │
│                          │  Perbarui informasi usaha agar data profilmu selalu akurat.                │
│  ▣   Profil Usaha        │                                                                             │
│      (menu aktif)        │  ┌──────────────────────────────────────┐  ┌──────────────────────────────┐ │
│                          │  │  IDENTITAS USAHA                     │  │  LEGALITAS USAHA             │ │
│  ◷   Riwayat             │  │                                      │  │                              │ │
│                          │  │  Nama Usaha *                        │  │  Jenis Dokumen *             │ │
│  ▥   Credit Scoring      │  │  [ Warung Maju___________________ ]  │  │  [● NIB]       [○ SKU]       │ │
│                          │  │                                      │  │                              │ │
│                          │  │  Alamat Usaha *                      │  │  Nomor Legalitas *           │ │
│                          │  │  [ Jl. Contoh No. 10____________ ]  │  │  [ 1234567890123__________ ] │ │
│                          │  │  [ _____________________________ ]  │  │                              │ │
│                          │  │                                      │  │  Dokumen Legalitas *         │ │
│                          │  │  Lokasi Usaha *    Lama Usaha *      │  │  ┌────────────────────────┐  │ │
│                          │  │  [ Jakarta____ ]  [ 1–3 tahun  ﹀ ]  │  │  │ 📄 dokumen-nib.pdf      │  │ │
│                          │  │                                      │  │  │ Dokumen tersimpan       │  │ │
│                          │  │                                      │  │  │ [Ganti Dokumen]         │  │ │
│                          │  └──────────────────────────────────────┘  │  └────────────────────────┘  │ │
│                          │                                            │                              │ │
│                          │                                            └──────────────────────────────┘ │
│                          │                                                                             │
│                          │  * Kolom wajib diisi.                                                      │
│                          │                                     [Batal] [Simpan Perubahan]             │
│                          │                                                                             │
│  ───────────────────     │                                                                             │
│  ◉ Warung Maju           │                                                                             │
│    UMKM                  │                                                                             │
│  ⇥ Keluar                │                                                                             │
└──────────────────────────┴─────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe ini menggambarkan struktur dan hierarki halaman. Nilai data
di dalam input hanya contoh untuk menunjukkan pola pre-filled form.*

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
                                                  berada di area Profil
                                                  Usaha.

  Riwayat                 Menu navigasi           Menu menuju halaman
                                                  Riwayat.

  Credit Scoring          Menu navigasi           Menu menuju fitur
                                                  Credit Scoring.

  Profil Warung Maju      Area akun               Menampilkan nama usaha
                                                  dan kategori UMKM.

  Keluar                  Aksi                    Mengakhiri sesi
                                                  pengguna.
  -----------------------------------------------------------------------

### B. Header dan breadcrumb

-   **Judul header:** Profil Usaha.
-   **Notifikasi:** Ikon lonceng dengan indikator notifikasi.
-   **Pemilih akun:** Warung Maju dengan dropdown.
-   **Breadcrumb:** Beranda \> Profil Usaha \> Edit Profil.

### C. Judul halaman

-   **Judul utama:** Edit Detail Profil Usaha.
-   **Deskripsi:** Perbarui informasi usaha agar data profilmu selalu
    akurat.

### D. Kartu Identitas Usaha

Form ditampilkan dalam keadaan sudah terisi menggunakan data yang saat
ini tersimpan.

  -------------------------------------------------------------------------
  Field            Komponen                          Wajib Perilaku
  ---------------- ----------------- --------------------- ----------------
  Nama Usaha       Text input                           Ya Menampilkan nama
                                                           usaha yang
                                                           tersimpan dan
                                                           dapat diedit.

  Alamat Usaha     Textarea                             Ya Menampilkan
                                                           alamat lengkap
                                                           yang tersimpan
                                                           dan dapat
                                                           diedit.

  Lokasi Usaha     Text input /                         Ya Menampilkan
                   pemilih lokasi                          lokasi usaha
                                                           saat ini dan
                                                           dapat
                                                           diperbarui.

  Lama Usaha       Dropdown/select                      Ya Menampilkan
                                                           pilihan yang
                                                           saat ini
                                                           tersimpan dan
                                                           dapat diubah.
  -------------------------------------------------------------------------

**Catatan:** Nama, alamat, dan dokumen legalitas disebut secara
eksplisit dalam user story terlampir. Lokasi dan lama usaha
dipertahankan dari form identitas pada desain US-05B agar pengalaman
edit konsisten dengan data profil sebelumnya.

### E. Kartu Legalitas Usaha

  ------------------------------------------------------------------------
  Field            Komponen                         Wajib Perilaku
  ---------------- ---------------- --------------------- ----------------
  Jenis Dokumen    Radio /                             Ya Menampilkan
                   segmented choice                       jenis dokumen
                                                          tersimpan,
                                                          misalnya NIB
                                                          atau SKU.

  Nomor Legalitas  Text input                          Ya Menampilkan
                                                          nomor legalitas
                                                          saat ini dan
                                                          dapat diedit.

  Dokumen          File attachment                     Ya Menampilkan
  Legalitas        / upload                               dokumen
                                                          tersimpan;
                                                          pengguna dapat
                                                          menggantinya
                                                          dengan dokumen
                                                          baru.
  ------------------------------------------------------------------------

**State dokumen:** - Default: nama file yang tersimpan ditampilkan. -
Ganti dokumen: membuka pemilih file atau area unggah. - File baru
dipilih: tampilkan nama file baru dan pilihan untuk
mengganti/membatalkan pilihan. - Validasi file: ikuti ketentuan unggahan
legalitas yang berlaku pada form US-05B.

### F. Area aksi

  -----------------------------------------------------------------------
  Tombol                  Tipe                    Fungsi
  ----------------------- ----------------------- -----------------------
  Batal                   Sekunder / outline      Membatalkan proses edit
                                                  dan kembali ke halaman
                                                  sebelumnya/detail
                                                  profil.

  Simpan Perubahan        Primer                  Memvalidasi dan
                                                  menyimpan perubahan
                                                  profil.
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## 4. Alur interaksi pengguna

Alur berikut mengikuti user flow US-07 yang dilampirkan:

1.  Pengguna membuka halaman **Profil Usaha**.
2.  Pengguna menekan tombol **Edit Profil**.
3.  Sistem menampilkan form edit dengan data lama yang sudah terisi.
4.  Pengguna mengubah data identitas dan/atau mengunggah ulang dokumen
    legalitas.
5.  Pengguna menekan **Simpan Perubahan**.
6.  Sistem memeriksa apakah form valid dan field wajib tidak kosong.
7.  Jika tidak valid, sistem menampilkan pesan error dan pengguna
    kembali memperbaiki form.
8.  Jika valid, sistem memperbarui data di database.
9.  Sistem menampilkan notifikasi **"Profil berhasil diperbarui"**.
10. Sistem mengarahkan pengguna kembali ke halaman detail Profil Usaha.

``` mermaid
flowchart TD
    A([Mulai]) --> B[Buka Halaman Profil Usaha]
    B --> C[Klik Edit Profil]
    C --> D[Tampilkan Form dengan Data Lama]
    D --> E[Ubah Data Identitas / Unggah Ulang Dokumen]
    E --> F[Klik Simpan Perubahan]
    F --> G{Form Valid dan Field Wajib Terisi?}
    G -- Tidak --> H[Tampilkan Error Validasi]
    H --> E
    G -- Ya --> I[Update Data di Database]
    I --> J[Tampilkan Profil Berhasil Diperbarui]
    J --> K[Kembali ke Detail Profil]
```

------------------------------------------------------------------------

## 5. State dan validasi

  -----------------------------------------------------------------------
  Kondisi                             Perilaku UI
  ----------------------------------- -----------------------------------
  Halaman pertama dibuka              Semua field menampilkan data yang
                                      tersimpan saat ini.

  Pengguna mengubah field             Nilai baru tampil pada input; data
                                      lama belum ditimpa sebelum
                                      penyimpanan berhasil.

  Field wajib dikosongkan             Tandai field terkait dan tampilkan
                                      pesan **"Kolom wajib tidak boleh
                                      kosong"**.

  Format data tidak valid             Tampilkan pesan validasi yang
                                      spesifik di dekat field terkait.

  Dokumen diganti                     Tampilkan nama file baru sebelum
                                      perubahan disimpan.

  Sedang menyimpan                    Tombol menampilkan loading dan
                                      mencegah submit berulang.

  Simpan berhasil                     Tampilkan notifikasi **"Profil
                                      berhasil diperbarui"** dan arahkan
                                      pengguna ke detail profil.

  Simpan gagal                        Tampilkan pesan kegagalan dan
                                      pertahankan perubahan yang sudah
                                      dimasukkan agar pengguna dapat
                                      mencoba kembali.

  Pengguna memilih Batal              Kembali tanpa menerapkan perubahan
                                      yang belum disimpan.
  -----------------------------------------------------------------------

### Aturan validasi minimum

-   Field wajib tidak boleh kosong.
-   Validasi dilakukan ketika pengguna menekan **Simpan Perubahan**.
-   Pesan error ditempatkan dekat field yang bermasalah.
-   Sistem tidak boleh menimpa data lama jika validasi gagal atau proses
    penyimpanan gagal.

------------------------------------------------------------------------

## 6. Spesifikasi visual dan konsistensi dengan US-05B / US-06

  -----------------------------------------------------------------------
  Elemen                              Acuan desain
  ----------------------------------- -----------------------------------
  Sidebar                             Teal gelap, posisi dan struktur
                                      sama dengan halaman sebelumnya.

  Header                              Latar cream, judul di kiri,
                                      notifikasi dan akun di kanan.

  Background                          Cream hangat dengan dekorasi lembut
                                      khas SLIKU.

  Warna utama                         Rhino / teal gelap untuk teks,
                                      ikon, dan tombol primer.

  Warna pendukung                     Barley / cream, Neptune, dan Light
                                      Olive.

  Card                                Putih, sudut membulat, bayangan
                                      lembut.

  Input                               Border tipis, sudut membulat, label
                                      di atas field.

  Ikon                                Outline sederhana dengan warna
                                      teal.

  Maskot Ciku                         Mengikuti gaya dan penempatan
                                      ilustrasi pada rangkaian onboarding
                                      SLIKU.

  Tombol primer                       Teal gelap dengan teks putih.

  Tombol sekunder                     Latar cream/transparan dengan
                                      outline.

  Tipografi                           Mengikuti keluarga font dan skala
                                      tipografi desain sebelumnya.
  -----------------------------------------------------------------------

**Prinsip konsistensi:** US-07 adalah halaman lanjutan dalam web SLIKU.
Pertahankan komponen global, grid, jarak, warna, bentuk card, input,
tombol, dan gaya ilustrasi dari US-05B/US-06. Perubahan utama hanya pada
konteks halaman menjadi mode edit, data yang sudah terisi, dan aksi
**Simpan Perubahan**.

------------------------------------------------------------------------

## 7. Rekomendasi responsif

  -----------------------------------------------------------------------
  Perangkat                           Susunan
  ----------------------------------- -----------------------------------
  Desktop                             Sidebar penuh; kartu Identitas
                                      Usaha dan Legalitas Usaha
                                      berdampingan.

  Tablet                              Sidebar dipadatkan; dua kartu dapat
                                      ditumpuk jika lebar tidak
                                      mencukupi.

  Mobile                              Sidebar menjadi navigasi ringkas;
                                      seluruh field disusun satu kolom;
                                      tombol aksi full-width atau
                                      vertikal.
  -----------------------------------------------------------------------

Urutan konten pada layar kecil: 1. Header dan breadcrumb. 2. Judul dan
deskripsi. 3. Kartu Identitas Usaha. 4. Kartu Legalitas Usaha. 5.
Catatan field wajib. 6. Batal dan Simpan Perubahan.

------------------------------------------------------------------------

## 8. Rekomendasi UX untuk handoff developer

-   Gunakan data profil yang tersimpan sebagai nilai awal setiap field.
-   Bedakan state data awal, data yang diubah, dan data yang sudah
    berhasil disimpan.
-   Berikan indikator perubahan bila dibutuhkan, tetapi jangan membuat
    pengguna harus mengisi ulang data yang tidak berubah.
-   Tampilkan file legalitas yang sedang tersimpan dan sediakan aksi
    yang jelas untuk menggantinya.
-   Jangan menimpa data lama sampai proses validasi dan penyimpanan
    berhasil.
-   Setelah sukses, tampilkan notifikasi dan arahkan pengguna kembali ke
    detail profil.
-   Pastikan seluruh kontrol dapat digunakan dengan keyboard dan
    memiliki label aksesibel.
-   Sediakan state hover, focus, error, loading, dan success.

------------------------------------------------------------------------

## 9. Hal yang perlu dikonfirmasi

Poin berikut belum ditentukan secara lengkap oleh user story dan user
flow:

1.  Apakah pengguna boleh mengubah jenis legalitas dari NIB menjadi SKU
    atau sebaliknya?
2.  Apakah dokumen lama tetap berlaku jika pengguna tidak mengunggah
    dokumen baru?
3.  Apakah perubahan lokasi menggunakan input teks, autocomplete, atau
    pemilih peta?
4.  Apakah perubahan profil memerlukan verifikasi ulang?
5.  Apakah tombol Batal langsung kembali atau perlu dialog konfirmasi
    jika ada perubahan yang belum disimpan?
6.  Apakah ada field target usaha lain yang perlu diedit? User story
    singkat menyebut "target atau lokasi", sedangkan file user story
    terlampir menyebut nama, alamat, dan dokumen legalitas.

------------------------------------------------------------------------

**Dokumen:** Wireframe US-07 --- Edit Detail Profil Usaha\
**Jenis:** Low-fidelity wireframe dan spesifikasi interaksi\
**Sumber kebutuhan:** User flow US-07 dan user story US-07 yang
dilampirkan; struktur form identitas/legalitas mengikuti desain SLIKU
sebelumnya.
