# Wireframe US-13 --- Hubungkan Sumber Data Digital (Simulasi)

## 1. Informasi Fitur

  Item          Detail
  ------------- -------------------------------------------------
  User Story    US-13: Hubungkan Sumber Data Digital (Simulasi)
  Prioritas     Could
  Ukuran        M
  Entry point   Beranda US-05A → card/akses Integrasi Data

**User Story:** Sebagai pengguna, saya ingin menyimulasikan koneksi data
QRIS/POS, agar saya tahu data saya bisa mencapai level V3
(Terverifikasi).

**Acceptance Criteria:** Given menu integrasi dipilih, When pengguna
menyetujui akses QRIS (dummy), Then status berubah menjadi **Aktif**.

## 2. Prinsip Konsistensi UI

-   Sidebar tetap: **Beranda, Daily Closing, Profil Usaha, Riwayat,
    Credit Scoring**.
-   Jangan menambahkan menu Integrasi ke sidebar.
-   Halaman ini dibuka dari card/akses **Integrasi Data** di Beranda
    US-05A.
-   Pertahankan header atas, breadcrumb, palet cream--teal, kartu putih
    rounded, aksen hijau untuk status berhasil, dan ilustrasi maskot
    SLIKU.
-   Struktur dashboard US-05A tidak perlu dirombak.

## 3. User Flow

``` text
[Beranda US-05A]
       |
       v
[Klik card/akses "Integrasi Data"]
       |
       v
[Halaman Integrasi Sumber Data Digital]
       |
       v
[Tampilkan QRIS, Aplikasi Kasir/POS, Mutasi Rekening]
       |
       v
[Pilih QRIS → klik "Hubungkan"]
       |
       v
[Modal Persetujuan Otorisasi Simulasi]
       |
       +---- Tidak setuju ----> [Batal] → [Kembali ke daftar]
       |
       +---- Setuju ----------> [Proses simulasi otorisasi / dummy API]
                                      |
                                      v
                              [Koneksi berhasil]
                                      |
                                      v
                          [Status QRIS menjadi Aktif]
                                      |
                                      v
                        [Data Confidence menjadi V3]
                                      |
                                      v
                              [Selesai / Beranda]
```

Jika proses gagal atau tertunda, tampilkan pesan gagal/tertunda.
Pengguna dapat mencoba lagi atau kembali ke daftar sumber data.

## 4. Struktur Halaman

### A. Sidebar (tetap)

``` text
┌──────────────────────────┐
│          SLIKU           │
│                          │
│  ◉ Beranda               │
│  ◯ Daily Closing         │
│  ◯ Profil Usaha          │
│  ◯ Riwayat               │
│  ◯ Credit Scoring        │
│                          │
│  ──────────────────────  │
│  ○ Warung Maju           │
│    UMKM                  │
│  ⇥ Keluar                │
└──────────────────────────┘
```

Tidak ada item sidebar baru. Pengguna masuk ke halaman ini melalui
Beranda.

### B. Header dan pengantar

``` text
┌─────────────────────────────────────────────────────────────────────┐
│ Integrasi Sumber Data Digital                 🔔   Warung Maju  ﹀   │
├─────────────────────────────────────────────────────────────────────┤
│ 🏠 Beranda  >  Integrasi Data Digital                                │
│                                                                     │
│ Hubungkan Sumber Data Digital                       [Ilustrasi      │
│ Tingkatkan kepercayaan data usaha Anda hingga V3     maskot SLIKU]  │
│ dengan menghubungkan QRIS, POS, atau rekening bank.                 │
└─────────────────────────────────────────────────────────────────────┘
```

### C. Informasi manfaat

``` text
┌─────────────────────────────────────────────────────────────────────┐
│ 🛡 Setelah terhubung, Data Confidence usaha Anda dapat meningkat    │
│    ke level V3 (Terverifikasi).                                      │
└─────────────────────────────────────────────────────────────────────┘
```

Panel ini bersifat informatif. Jangan menyatakan V3 sudah aktif sebelum
koneksi berhasil.

### D. Daftar sumber data digital

``` text
Daftar Sumber Data Digital

┌──────────────────────┐  ┌──────────────────────┐  ┌──────────────────────┐
│ [Logo QRIS]          │  │ [Ikon POS]           │  │ [Ikon Bank]          │
│ QRIS Merchant        │  │ Aplikasi Kasir / POS │  │ Mutasi Rekening      │
│ Sinkronisasi transaksi│ │ Sinkronisasi data    │  │ Hubungkan rekening  │
│ QRIS usaha Anda      │  │ dari aplikasi kasir  │  │ bank usaha           │
│                      │  │                      │  │                      │
│ [Belum terhubung]    │  │ [Belum terhubung]    │  │ [Belum terhubung]    │
│ [   Hubungkan   ]    │  │ [   Hubungkan   ]    │  │ [   Hubungkan   ]    │
└──────────────────────┘  └──────────────────────┘  └──────────────────────┘
```

  -----------------------------------------------------------------------
  Elemen            QRIS Merchant     Aplikasi Kasir /  Mutasi Rekening
                                      POS               
  ----------------- ----------------- ----------------- -----------------
  Deskripsi         Sinkronisasi      Sinkronisasi data Hubungkan
                    transaksi QRIS    dari aplikasi     rekening bank
                    usaha Anda        kasir Anda        usaha untuk data
                                                        transaksi

  Status awal       Belum terhubung   Belum terhubung   Belum terhubung

  Aksi              Hubungkan         Hubungkan         Hubungkan
  -----------------------------------------------------------------------

**Batasan scope:** Acceptance Criteria secara eksplisit menguji
persetujuan akses QRIS (dummy). QRIS adalah alur utama yang wajib
berfungsi pada prototipe. POS dan Mutasi Rekening dapat ditampilkan
sebagai opsi sumber data lain; jangan mengasumsikan integrasi nyata atau
alur backend untuk keduanya jika belum ditentukan.

## 5. Detail Interaksi QRIS

### A. Kondisi awal --- Belum terhubung

-   Card QRIS menampilkan status **Belum terhubung**.
-   Tombol utama bertuliskan **Hubungkan**.
-   V3 belum ditampilkan sebagai status aktif.
-   Klik **Hubungkan** membuka modal persetujuan.

### B. Modal persetujuan otorisasi simulasi

``` text
                 ┌──────────────────────────────────────┐
                 │  Hubungkan QRIS Merchant          ✕ │
                 │                                      │
                 │  Anda akan menghubungkan sumber data │
                 │  QRIS untuk simulasi sinkronisasi    │
                 │  transaksi usaha.                   │
                 │                                      │
                 │  Sumber data : QRIS Merchant         │
                 │  Jenis akses : Simulasi / Dummy      │
                 │                                      │
                 │  Dengan melanjutkan, Anda menyetujui │
                 │  simulasi otorisasi akses data QRIS. │
                 │                                      │
                 │  [Batal]       [Setujui & Hubungkan] │
                 └──────────────────────────────────────┘
```

-   **Batal:** tutup modal, tetap di halaman daftar integrasi, status
    tetap Belum terhubung.
-   **Setujui & Hubungkan:** jalankan proses simulasi otorisasi (dummy
    API).

### C. Kondisi proses

``` text
                 ┌──────────────────────────────────────┐
                 │       Menghubungkan QRIS...          │
                 │                                      │
                 │       [ indikator loading ]          │
                 │                                      │
                 │  Sistem sedang memproses simulasi    │
                 │  otorisasi sumber data QRIS.         │
                 └──────────────────────────────────────┘
```

Selama proses berlangsung, cegah pengguna mengirim persetujuan berulang
kali.

### D. Kondisi berhasil --- Aktif

``` text
┌──────────────────────┐
│ [Logo QRIS]     ✓Aktif│
│ QRIS Merchant        │
│ Sinkronisasi transaksi│
│ QRIS usaha Anda      │
│                      │
│ ┌──────────────────┐ │
│ │ ✓ Terhubung      │ │
│ │   dengan sukses! │ │
│ │ Aktif sejak      │ │
│ │ [tanggal, waktu] │ │
│ └──────────────────┘ │
│                      │
│ Data Confidence      │
│ [ V3 – Terverifikasi]│
│                      │
│ [ Putuskan Koneksi ] │
└──────────────────────┘
```

Setelah persetujuan berhasil: 1. Ubah status QRIS dari **Belum
terhubung** menjadi **Aktif**. 2. Tampilkan notifikasi **"QRIS berhasil
terhubung!"**. 3. Tampilkan badge **V3 -- Terverifikasi** pada card
QRIS. 4. Tampilkan waktu koneksi jika tersedia dari sistem. 5. Jangan
otomatis mengubah status POS dan Mutasi Rekening.

### E. Kondisi gagal / tertunda

``` text
                 ┌──────────────────────────────────────┐
                 │  Koneksi belum berhasil              │
                 │                                      │
                 │  Simulasi otorisasi gagal atau       │
                 │  tertunda. Silakan coba kembali.    │
                 │                                      │
                 │  [Kembali ke Daftar] [Coba Lagi]     │
                 └──────────────────────────────────────┘
```

-   Status QRIS tetap **Belum terhubung**.
-   Jangan tampilkan V3 sebagai status aktif.
-   **Coba Lagi** mengulangi proses persetujuan/koneksi.
-   **Kembali ke Daftar** menutup pesan dan menampilkan daftar sumber
    data.

## 6. Ringkasan State UI

  ------------------------------------------------------------------------
  State             Status QRIS        Data Confidence   Tampilan / aksi
  ----------------- ------------------ ----------------- -----------------
  Initial           Belum terhubung    Belum V3          Tombol Hubungkan

  Modal terbuka     Belum terhubung    Belum V3          Batal / Setujui &
                                                         Hubungkan

  Processing        Menghubungkan...   Belum V3          Loading, aksi
                                                         sementara
                                                         dinonaktifkan

  Success           Aktif              V3 --             Notifikasi
                                       Terverifikasi     sukses, tombol
                                                         Putuskan Koneksi

  Failed / Pending  Belum terhubung    Belum V3          Pesan
                                                         gagal/tertunda,
                                                         Coba Lagi
  ------------------------------------------------------------------------

## 7. Panel Manfaat Integrasi

``` text
┌─────────────────────────────────────────────────────────────────────┐
│ [Ikon grafik]   Manfaat Integrasi Data Digital                      │
│                                                                     │
│                 ✓ Naik ke level V3 (Terverifikasi)                  │
│                 ✓ Data lebih akurat dan terpercaya                 │
│                 ✓ Mendukung penilaian kelayakan pembiayaan          │
│                                                    [Ilustrasi nota] │
└─────────────────────────────────────────────────────────────────────┘
```

Panel bersifat informatif dan tidak menambahkan alur aksi baru.

## 8. Navigasi Keluar

-   Breadcrumb **Beranda** mengembalikan pengguna ke dashboard US-05A.
-   Setelah proses berhasil, pengguna dapat tetap berada di halaman
    integrasi untuk melihat status **Aktif**.
-   Sediakan cara kembali ke Beranda tanpa menambah item sidebar baru.
-   Jika pengguna memilih selesai dari flow, arahkan kembali ke Beranda
    US-05A.

## 9. Catatan Implementasi untuk Vibe Coder

1.  Jangan ubah sidebar global. Gunakan lima menu yang sudah ada.
2.  Entry point halaman adalah card/akses **Integrasi Data** di Beranda
    US-05A.
3.  Tidak perlu membuat menu Integrasi di sidebar.
4.  QRIS adalah alur utama US-13. Implementasikan simulasi otorisasi
    dummy, bukan koneksi API QRIS sungguhan.
5.  Status hanya menjadi **Aktif** setelah pengguna menyetujui dan
    simulasi koneksi menghasilkan status berhasil.
6.  V3 hanya ditampilkan sebagai status aktif setelah koneksi berhasil.
    Jangan tampilkan V3 pada kondisi awal, batal, gagal, atau tertunda.
7.  Pertahankan state koneksi agar status Aktif tetap terlihat ketika
    pengguna kembali ke halaman.
8.  Tombol **Putuskan Koneksi** adalah kontrol tambahan pada status
    aktif. Jika dibuat, tampilkan dialog konfirmasi sebelum mengubah
    status menjadi belum terhubung.
9.  Desktop: tiga card sumber data sejajar. Layar kecil: susun satu
    kolom dengan urutan QRIS, POS, Mutasi Rekening.
10. Gunakan pola visual SLIKU sebelumnya: header, breadcrumb, card
    rounded, tombol teal, badge status, palet cream--teal--hijau.

## 10. Checklist Acceptance Criteria

-   [ ] Pengguna dapat membuka halaman integrasi dari Beranda.
-   [ ] Halaman menampilkan daftar sumber data digital.
-   [ ] QRIS memiliki tombol Hubungkan.
-   [ ] Klik Hubungkan menampilkan modal persetujuan otorisasi simulasi.
-   [ ] Klik Batal menutup modal tanpa mengubah status.
-   [ ] Klik Setujui & Hubungkan menjalankan simulasi otorisasi dummy.
-   [ ] Jika simulasi berhasil, status QRIS berubah menjadi **Aktif**.
-   [ ] Setelah berhasil, Data Confidence menampilkan **V3 --
    Terverifikasi**.
-   [ ] Jika simulasi gagal/tertunda, status tidak berubah menjadi Aktif
    dan pengguna mendapat pesan yang sesuai.
-   [ ] Sidebar tetap hanya berisi Beranda, Daily Closing, Profil Usaha,
    Riwayat, dan Credit Scoring.

------------------------------------------------------------------------

**Acuan:** User Story US-13, Acceptance Criteria, user flow US-13, pola
visual dashboard SLIKU US-05A, dan desain halaman integrasi yang telah
disepakati.
