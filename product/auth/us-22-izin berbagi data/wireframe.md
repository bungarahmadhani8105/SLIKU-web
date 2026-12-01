# Wireframe US-22 --- Setujui Izin Berbagi Data (Consent)

## 1. Informasi Fitur

-   **User Story ID:** US-22
-   **Nama Fitur:** Setujui Izin Berbagi Data (Consent)
-   **Prioritas:** Must
-   **Ukuran:** M
-   **Jenis Tampilan:** Pop-up / modal konfirmasi
-   **Titik Masuk:** Dari pop-up Bagikan pada US-21 setelah pengguna
    menekan tombol **Bagikan**.
-   **Halaman Induk:** Halaman Paspor SLIKU pada alur berbagi dokumen.

### User Story

Sebagai pengguna, saya ingin memberikan persetujuan sebelum data Paspor
SLIKU dibagikan, agar penggunaan dan pembagian data dilakukan dengan
persetujuan saya.

> Catatan: Deskripsi di atas merangkum tujuan alur Consent US-22.
> Gunakan redaksi User Story resmi pada backlog apabila tersedia.

## 2. Hubungan dengan US-21

US-22 merupakan kelanjutan langsung dari US-21, bukan halaman atau menu
baru.

Alur: 1. Pengguna berada pada halaman Paspor SLIKU. 2. Pengguna menekan
**Bagikan Paspor** sehingga pop-up pengaturan ruang lingkup berbagi
US-21 terbuka. 3. Pengguna memilih penerima, jenis data, dan batas waktu
akses. 4. Pengguna menekan tombol **Bagikan** pada pop-up US-21. 5.
Sistem menampilkan pop-up persetujuan Consent US-22. 6. Pengguna
menyetujui atau membatalkan proses. 7. Jika disetujui, sistem menyimpan
data consent dan melanjutkan proses pembagian Paspor SLIKU.

**Penting untuk implementasi:** tombol **Bagikan** pada US-21 tidak
langsung membuat tautan. Tombol tersebut terlebih dahulu membuka pop-up
Consent US-22. Proses berbagi dilanjutkan setelah persetujuan berhasil
disimpan.

## 3. Tujuan dan Ruang Lingkup

US-22 berfokus pada pengambilan persetujuan eksplisit dari pengguna
sebelum proses pembagian data diteruskan.

Wireframe ini hanya mencakup pop-up Consent. Tidak membuat halaman baru,
tidak mengubah halaman Paspor SLIKU, dan tidak menambahkan item sidebar.

## 4. Struktur Wireframe

``` text
┌──────────────────────────────────────────────────────────┐
│                  OVERLAY GELAP                            │
│                                                          │
│       ┌──────────────────────────────────────────┐       │
│       │                                    [ X ] │       │
│       │                                          │       │
│       │          [Ikon Shield / Lock]             │       │
│       │                                          │       │
│       │    Persetujuan Penggunaan Data           │       │
│       │             Paspor SLIKU                 │       │
│       │                                          │       │
│       │  Sebelum melanjutkan, mohon baca dan     │       │
│       │  setujui pernyataan penggunaan data      │       │
│       │  berikut:                                │       │
│       │                                          │       │
│       │  ┌────────────────────────────────────┐  │       │
│       │  │ [ikon] Tujuan Pemrosesan Data      │  │       │
│       │  │ Data digunakan untuk membuat      │  │       │
│       │  │ dan/atau membagikan resume         │  │       │
│       │  │ finansial usaha.                   │  │       │
│       │  │                                    │  │       │
│       │  │ [ikon] Cakupan Data                │  │       │
│       │  │ Data yang dibagikan mengikuti     │  │       │
│       │  │ jenis data yang dipilih pada      │  │       │
│       │  │ pengaturan US-21.                  │  │       │
│       │  │                                    │  │       │
│       │  │ [ikon] Hak Pengguna                │  │       │
│       │  │ Pengguna dapat mengelola atau     │  │       │
│       │  │ mencabut izin berbagi sesuai      │  │       │
│       │  │ ketentuan yang berlaku.           │  │       │
│       │  └────────────────────────────────────┘  │       │
│       │                                          │       │
│       │  [ ] Saya telah membaca dan menyetujui   │       │
│       │      penggunaan data sesuai pernyataan  │       │
│       │      di atas.                            │       │
│       │                                          │       │
│       │  ┌────────────────────────────────────┐  │       │
│       │  │       Setujui & Lanjutkan          │  │       │
│       │  │             DISABLED               │  │       │
│       │  └────────────────────────────────────┘  │       │
│       │                                          │       │
│       │                  Batal                   │       │
│       └──────────────────────────────────────────┘       │
│                                                          │
│        Halaman Paspor SLIKU tetap di belakang            │
└──────────────────────────────────────────────────────────┘
```

## 5. Detail Komponen UI

  -----------------------------------------------------------------------
  No.                     Komponen                Isi / Fungsi
  ----------------------- ----------------------- -----------------------
  1                       Modal container         Wadah utama pop-up,
                                                  berada di tengah layar

  2                       Tombol tutup (X)        Menutup modal dan
                                                  membatalkan proses
                                                  consent

  3                       Ikon ilustrasi          Ikon shield/lock
                                                  sebagai representasi
                                                  keamanan data

  4                       Judul                   "Persetujuan Penggunaan
                                                  Data Paspor SLIKU"

  5                       Deskripsi               Penjelasan singkat agar
                                                  pengguna membaca
                                                  pernyataan sebelum
                                                  melanjutkan

  6                       Informasi tujuan        Menjelaskan tujuan
                                                  pemrosesan/penggunaan
                                                  data

  7                       Informasi cakupan       Menjelaskan bahwa
                                                  cakupan data mengikuti
                                                  pilihan pada US-21

  8                       Informasi hak pengguna  Menjelaskan hak
                                                  pengguna terkait izin
                                                  berbagi

  9                       Checkbox persetujuan    Persetujuan harus
                                                  dilakukan secara aktif
                                                  oleh pengguna

  10                      Tombol utama            "Setujui & Lanjutkan";
                                                  nonaktif sebelum
                                                  checkbox dicentang

  11                      Tombol sekunder         "Batal"; membatalkan
                                                  proses dan menutup
                                                  modal
  -----------------------------------------------------------------------

## 6. Perilaku dan State Interaksi

### State A --- Modal pertama kali dibuka

-   Modal muncul di tengah layar.
-   Halaman Paspor SLIKU di belakang diberi overlay gelap transparan.
-   Checkbox dalam keadaan **belum dicentang** secara default.
-   Tombol **Setujui & Lanjutkan** dalam keadaan **disabled**.
-   Pengguna dapat membaca pernyataan, menutup modal, atau memilih
    Batal.

``` text
Checkbox: [ ] Belum dicentang
Tombol utama: Setujui & Lanjutkan — DISABLED
```

### State B --- Pengguna mencentang persetujuan

-   Checkbox berubah menjadi dicentang.
-   Tombol utama berubah menjadi aktif.
-   Pengguna dapat melanjutkan proses dengan menekan tombol utama.

``` text
Checkbox: [✓] Disetujui
Tombol utama: Setujui & Lanjutkan — ENABLED
```

### State C --- Pengguna menekan Batal atau X

-   Modal ditutup.
-   Proses pembagian tidak diteruskan.
-   Pengguna kembali ke konteks pengaturan berbagi US-21.
-   Pilihan penerima, jenis data, dan batas waktu yang telah diisi pada
    US-21 sebaiknya tetap dipertahankan agar pengguna tidak perlu
    mengulang pengaturan.

### State D --- Pengguna menekan Setujui & Lanjutkan

-   Sistem memvalidasi bahwa checkbox persetujuan telah dicentang.
-   Sistem menyimpan catatan persetujuan.
-   Jika penyimpanan berhasil, sistem meneruskan proses pembagian sesuai
    konfigurasi US-21.
-   Jika penyimpanan gagal, tampilkan pesan kegagalan dan opsi **Coba
    Lagi**. Jangan menampilkan status berhasil atau meneruskan proses
    berbagi sebelum penyimpanan consent berhasil.

## 7. Alur Proses US-22

``` text
Mulai dari pop-up pengaturan berbagi US-21
                  |
                  v
Pengguna menekan tombol "Bagikan"
                  |
                  v
Sistem menampilkan pop-up Consent US-22
                  |
                  v
Sistem menampilkan pernyataan persetujuan
dan checkbox dalam keadaan kosong
                  |
                  v
Apakah checkbox dicentang?
        |                         |
      Tidak                      Ya
        |                         |
        v                         v
Tombol utama tetap          Tombol utama aktif
disabled                         |
        |                         v
Pengguna dapat membaca     Pengguna menekan
atau membatalkan           "Setujui & Lanjutkan"
        |                         |
        |                         v
        |                  Sistem menyimpan
        |                  data consent
        |                         |
        |                 Apakah penyimpanan
        |                    berhasil?
        |                    |         |
        |                   Tidak      Ya
        |                    |         |
        |                    v         v
        |                Tampilkan   Lanjutkan proses
        |                pesan gagal berbagi US-21
        |                dan Coba Lagi
        |
        v
Batal / tutup modal
        |
        v
Kembali ke pengaturan berbagi US-21
```

## 8. Data Persetujuan

Saat pengguna menyetujui, sistem perlu menyimpan bukti persetujuan yang
relevan. Detail teknis dan kebijakan retensi perlu dikonfirmasi dengan
tim produk/backend.

Data yang dapat dicatat: - Identitas pengguna. - Identitas atau
referensi Paspor SLIKU yang akan dibagikan. - Konfigurasi berbagi dari
US-21: penerima, jenis data, dan masa akses. - Status persetujuan. -
Waktu persetujuan. - Versi teks/pernyataan consent yang disetujui.

Informasi teknis tambahan seperti IP address atau user-agent hanya
diterapkan apabila memang menjadi kebutuhan kebijakan dan implementasi
sistem.

## 9. Validasi dan Pesan Sistem

  Kondisi                     Perilaku sistem
  --------------------------- --------------------------------------------
  Checkbox belum dicentang    Tombol utama tetap disabled
  Checkbox dicentang          Tombol utama menjadi enabled
  Pengguna menekan Batal      Modal ditutup, proses berbagi dibatalkan
  Pengguna menekan X          Modal ditutup, proses berbagi dibatalkan
  Consent berhasil disimpan   Lanjutkan proses berbagi US-21
  Consent gagal disimpan      Tampilkan pesan gagal dan tombol Coba Lagi

Contoh pesan kegagalan: \> Persetujuan belum berhasil disimpan. Silakan
coba kembali.

## 10. Acceptance Criteria dan Pemetaan

User Flow US-22 yang diberikan menggambarkan aturan berikut:

1.  Sistem menampilkan pop-up/form konfirmasi persetujuan.
2.  Sistem menampilkan teks pernyataan dan checkbox.
3.  Tombol **Buat/Bagikan** pada kondisi awal nonaktif.
4.  Jika checkbox belum dicentang, tombol tetap nonaktif.
5.  Jika checkbox dicentang, tombol menjadi aktif.
6.  Jika pengguna membatalkan, form ditutup dan proses dibatalkan.
7.  Jika pengguna menekan tombol aktif, sistem menyimpan data consent
    dan waktu persetujuan ke database.
8.  Setelah penyimpanan, sistem melanjutkan proses pembuatan/pembagian
    Paspor SLIKU.

**Pemetaan ke desain:** tombol pada modal menggunakan label **Setujui &
Lanjutkan** agar jelas bahwa tindakan ini memberikan persetujuan
sekaligus meneruskan proses. Jika diperlukan kesesuaian literal dengan
flow/backlog, label dapat diganti menjadi **Buat/Bagikan** tanpa
mengubah perilaku.

## 11. Panduan Visual untuk Vibe Code

### Konsistensi dengan desain SLIKU dan US-21

-   Buat **modal saja**, bukan halaman baru.
-   Modal berada di tengah viewport.
-   Pertahankan halaman Paspor SLIKU US-21 di belakang modal.
-   Gunakan overlay gelap transparan pada halaman belakang.
-   Gunakan modal putih/warm white, rounded corner, dan shadow lembut.
-   Gunakan warna dark teal, teal, mint, dan hijau sesuai desain SLIKU.
-   Gunakan ikon shield/lock dengan gaya outline atau ilustrasi yang
    serasi.
-   Gunakan tipografi, ukuran heading, radius, dan gaya tombol yang
    konsisten dengan US-21.
-   Pertahankan sidebar dan header; jangan menambahkan menu baru.
-   Pastikan modal responsif dan kontennya dapat discroll jika tinggi
    layar terbatas.
-   Checkbox harus kosong secara default dan tidak boleh dicentang
    otomatis.

### Komponen yang disarankan

-   `ConsentModal`
-   `ConsentInformationSection`
-   `ConsentCheckbox`
-   `ConsentPrimaryButton`
-   `ConsentCancelButton`

### State minimum

-   `isConsentChecked`: boolean, default `false`.
-   `isSavingConsent`: boolean, default `false`.
-   `consentSaveError`: pesan error atau kosong.

Aturan tombol: - `isConsentChecked === false` → tombol utama disabled. -
`isConsentChecked === true` dan tidak sedang menyimpan → tombol utama
enabled. - Saat penyimpanan berlangsung → tampilkan loading dan cegah
pengiriman ganda.

## 12. Batasan Implementasi

-   Jangan membuat menu sidebar baru untuk US-22.
-   Jangan mengubah struktur halaman Paspor SLIKU US-20/US-21.
-   Jangan langsung membuat tautan berbagi ketika tombol Bagikan di
    US-21 ditekan; tampilkan Consent US-22 terlebih dahulu.
-   Jangan menganggap consent berhasil hanya karena checkbox dicentang.
    Persetujuan harus dikirim dan berhasil disimpan.
-   Jangan meneruskan pembagian apabila penyimpanan consent gagal.
-   Jangan mengubah pilihan konfigurasi US-21 ketika pengguna menutup
    modal Consent.

------------------------------------------------------------------------

**Ringkasan untuk Vibe Code:** US-22 adalah modal persetujuan yang
dipanggil dari tombol **Bagikan** pada pop-up US-21. Tampilkan
pernyataan penggunaan data, checkbox persetujuan yang default-nya
kosong, tombol utama disabled sebelum checkbox dicentang, serta tombol
Batal dan X. Setelah pengguna menyetujui dan sistem berhasil menyimpan
consent, lanjutkan proses berbagi menggunakan konfigurasi yang telah
dipilih pada US-21.
