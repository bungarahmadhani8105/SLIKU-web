# SLIKU --- US-05A: Dashboard Home

**Prioritas:** Must\
**Ukuran:** M\
**Platform:** Website\
**Orientasi:** Landscape / Desktop\
**Tujuan:** Menjadi halaman utama setelah pengguna berhasil login,
menampilkan ringkasan kondisi usaha, status Daily Closing hari ini, dan
akses cepat ke fitur utama.

------------------------------------------------------------------------

## 1. Struktur halaman

``` text
┌──────────────────────────────────────────────────────────────────────────────────────────────┐
│ SIDEBAR                         │ TOP BAR                                                     │
│                                 │ Dashboard                 Notifikasi     Nama Usaha  ▼      │
│  [Logo SLIKU]                   ├────────────────────────────────────────────────────────────┤
│                                 │                                                            │
│  [⌂] Beranda                    │  Selamat pagi, [Nama Pengguna]!                             │
│  [▦] Daily Closing              │  Yuk, pantau perkembangan usahamu hari ini.                 │
│  [▤] Profil Usaha               │                                      [Ilustrasi Ciku]       │
│  [◷] Riwayat                    │                                                            │
│  [▥] Credit Scoring             ├──────────────────────────────┬─────────────────────────────┤
│                                 │ KELENGKAPAN PROFIL USAHA     │ DAILY CLOSING HARI INI      │
│                                 │                              │                             │
│                                 │ [Ikon]  Profil Usaha         │ [Ikon]  Tanggal              │
│                                 │                              │         [Status]            │
│                                 │ [Progress bar] 80%           │                             │
│                                 │                              │ Total Pemasukan             │
│                                 │ Lengkapi data usaha agar     │ Rp xxx.xxx                  │
│                                 │ analisis lebih akurat.       │                             │
│                                 │                              │ Pengeluaran   │ Selisih     │
│                                 │ [Lengkapi Profil  →]         │ Rp xxx.xxx    │ Rp xxx.xxx  │
│                                 │                              │                             │
│                                 │                              │ [Mulai Daily Closing  →]    │
│                                 ├──────────────────────────────┼─────────────────────────────┤
│                                 │ RINGKASAN AKTIVITAS          │ AKSES CEPAT                 │
│                                 │                              │                             │
│                                 │ [Filter: Minggu Ini  ▼]      │ [Daily Closing] [Profil]    │
│                                 │                              │ [Riwayat]       [Credit     │
│                                 │       Grafik aktivitas       │                 Scoring]   │
│                                 │                              │                             │
│                                 │ Pencatatan minggu ini        │                             │
│                                 └──────────────────────────────┴─────────────────────────────┤
│                                 │ Profil pengguna / UMKM                         Keluar     │
└─────────────────────────────────┴────────────────────────────────────────────────────────────┘
```

> Wireframe ini merupakan rancangan struktur dan hierarki konten, bukan
> tampilan visual final. Angka, nama pengguna, dan nama usaha
> menggunakan data contoh.

------------------------------------------------------------------------

## 2. Detail komponen

### A. Sidebar navigasi

  -----------------------------------------------------------------------
  Komponen                Keterangan              Aksi
  ----------------------- ----------------------- -----------------------
  Logo SLIKU              Identitas aplikasi      Klik untuk kembali ke
                                                  Beranda

  Beranda                 Menu halaman utama dan  Membuka Dashboard Home
                          aktif saat ini          

  Daily Closing           Menu pencatatan         Membuka halaman Daily
                          transaksi harian        Closing

  Profil Usaha            Menu data dan identitas Membuka Profil Usaha
                          usaha                   

  Riwayat                 Menu catatan aktivitas  Membuka Riwayat
                          sebelumnya              

  Credit Scoring          Menu informasi          Membuka Credit Scoring
                          penilaian kesehatan     
                          usaha                   

  Profil pengguna         Menampilkan nama usaha  Membuka opsi akun
                          dan jenis pengguna      

  Keluar                  Aksi keluar dari akun   Menjalankan proses
                                                  logout
  -----------------------------------------------------------------------

### B. Top bar

  -----------------------------------------------------------------------
  Komponen                Keterangan              Aksi
  ----------------------- ----------------------- -----------------------
  Judul halaman           Dashboard               Penanda halaman aktif

  Notifikasi              Ikon pemberitahuan      Membuka daftar
                                                  notifikasi

  Nama usaha              Nama usaha yang sedang  Membuka menu akun /
                          digunakan               pilihan usaha
  -----------------------------------------------------------------------

### C. Greeting / sapaan pengguna

-   Judul: **Selamat pagi, \[Nama Pengguna\]!**
-   Deskripsi: "Yuk, pantau perkembangan usahamu hari ini."
-   Ilustrasi: Maskot Ciku dalam pose menyapa.
-   Nama pengguna menyesuaikan akun yang sedang login.

### D. Kartu kelengkapan profil usaha

-   Judul: **Kelengkapan Profil Usaha**
-   Ikon: Checklist / profil usaha.
-   Progress bar: Menunjukkan persentase kelengkapan profil.
-   Teks pendukung: "Sedikit lagi! Lengkapi data usaha agar analisis
    kesehatan usahamu lebih akurat."
-   Tombol utama: **Lengkapi Profil**.

**Interaksi:** - Persentase dan status mengikuti data profil pengguna. -
Jika profil belum lengkap, tombol mengarahkan pengguna ke US-05B. - Jika
profil sudah lengkap, tampilkan status lengkap dan arahkan ke halaman
profil saat tombol ditekan.

### E. Kartu Daily Closing hari ini

-   Judul: **Daily Closing Hari Ini**
-   Tanggal: Tanggal berjalan.
-   Status: Belum diselesaikan / Dalam proses / Selesai.
-   Total pemasukan sementara.
-   Total pengeluaran.
-   Selisih pemasukan dan pengeluaran.
-   Tombol utama: **Mulai Daily Closing**.

**Interaksi:** - Nilai ringkasan mengambil data pencatatan pada tanggal
berjalan. - Jika belum ada pencatatan, tampilkan nilai awal Rp0 dan
status yang sesuai. - Tombol mengarahkan pengguna ke fitur Daily
Closing. - Setelah pengguna menyimpan Daily Closing, ringkasan di
Dashboard diperbarui.

### F. Ringkasan aktivitas

-   Judul: **Ringkasan Aktivitas**.
-   Filter periode: Minggu Ini.
-   Grafik batang: Menampilkan ringkasan aktivitas pencatatan
    berdasarkan hari.
-   Label sumbu dan nilai mengikuti data aktual.
-   Keterangan: **Pencatatan minggu ini**.

### G. Akses cepat (Quick Actions)

Empat kartu pintasan ditampilkan dalam satu area:

  Pintasan         Deskripsi                  Tujuan
  ---------------- -------------------------- ------------------------
  Daily Closing    Catat transaksi harian     Halaman Daily Closing
  Profil Usaha     Kelola data usaha          Halaman Profil Usaha
  Riwayat          Lihat catatan sebelumnya   Halaman Riwayat
  Credit Scoring   Pantau kesehatan usaha     Halaman Credit Scoring

Setiap kartu memiliki ikon, judul, deskripsi singkat, dan indikator
panah untuk menunjukkan bahwa kartu dapat dipilih.

------------------------------------------------------------------------

## 3. Alur interaksi

``` text
Pengguna berhasil login (US-02)
             │
             ▼
Sistem memvalidasi sesi masuk
             │
             ▼
      Dashboard Home (US-05A)
             │
     ┌───────┼───────────┬──────────────┐
     ▼       ▼           ▼              ▼
  Profil  Daily       Riwayat       Credit
  Usaha   Closing                    Scoring
     │       │
     ▼       ▼
 Jika belum  Pengguna mengisi
 lengkap     pencatatan harian
     │       │
     ▼       ▼
   US-05B   Simpan
             │
             ▼
     Kembali ke Dashboard
             │
             ▼
   Ringkasan diperbarui
```

------------------------------------------------------------------------

## 4. Kondisi tampilan (UI states)

  -----------------------------------------------------------------------
  Kondisi                             Tampilan yang diharapkan
  ----------------------------------- -----------------------------------
  Profil belum lengkap                Progress bar sesuai persentase dan
                                      tombol "Lengkapi Profil"

  Profil sudah lengkap                Status profil lengkap; tombol dapat
                                      diarahkan ke halaman Profil Usaha

  Belum ada Daily Closing             Nilai pemasukan, pengeluaran, dan
                                      selisih ditampilkan Rp0; status
                                      belum diselesaikan

  Daily Closing sedang dikerjakan     Status menyesuaikan progres
                                      pencatatan

  Daily Closing selesai               Status selesai dan nilai ringkasan
                                      terbaru ditampilkan

  Data aktivitas belum tersedia       Tampilkan empty state dengan arahan
                                      untuk mulai mencatat transaksi

  Data berhasil diperbarui            Dashboard menampilkan data terbaru
                                      setelah pengguna kembali
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## 5. Pemetaan Acceptance Criteria

  -----------------------------------------------------------------------
  Acceptance Criteria                 Implementasi pada wireframe
  ----------------------------------- -----------------------------------
  Setelah login berhasil, pengguna    Dashboard menjadi halaman awal
  diarahkan ke Dashboard Home         setelah validasi sesi

  Menampilkan status kelengkapan      Kartu Kelengkapan Profil Usaha
  profil                              

  Profil belum lengkap dapat          Tombol "Lengkapi Profil"
  diarahkan ke US-05B                 

  Menampilkan ringkasan Daily Closing Kartu Daily Closing Hari Ini
  hari ini                            

  Menampilkan akses cepat ke fitur    Area Quick Actions dan Sidebar
  utama                               

  Data ringkasan diperbarui setelah   Dashboard mengambil dan menampilkan
  aktivitas disimpan                  data terbaru saat dimuat kembali

  Pengguna dapat kembali ke Beranda   Menu Beranda pada Sidebar
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## 6. Panduan visual

Mengacu pada Brand Guideline SLIKU:

  -----------------------------------------------------------------------
  Elemen                              Spesifikasi
  ----------------------------------- -----------------------------------
  Warna utama (Rhino)                 `#0D3243`

  Latar utama (Barley)                `#FFF5D1`

  Aksen hijau (Neptune)               `#8EBD9D`

  Aksen olive (Light Olive)           `#B4BD62`

  Warna peringatan                    `#B4472F`

  Font utama                          Plus Jakarta Sans

  Font cadangan                       Helvetica / Arial

  Gaya komponen                       Kartu dengan sudut membulat, jarak
                                      antarbagian konsisten, dan hierarki
                                      informasi jelas

  Maskot                              Ciku, satu ilustrasi per layar dan
                                      tidak menutupi tombol utama
  -----------------------------------------------------------------------

**Catatan:** Gunakan logo resmi SLIKU tanpa mengubah proporsi atau
warnanya. Ciku berfungsi sebagai pendamping yang ramah dan membimbing,
bukan sebagai elemen yang mengganggu aktivitas utama.

------------------------------------------------------------------------

## 7. Catatan untuk implementasi

1.  Nama pengguna, nama usaha, tanggal, persentase profil, dan nominal
    transaksi harus bersifat dinamis.
2.  Data Daily Closing pada Dashboard harus konsisten dengan data yang
    tersimpan pada fitur Daily Closing.
3.  Tombol dan kartu pintasan harus memiliki area klik yang jelas.
4.  Status profil dan Daily Closing harus mudah dibedakan secara visual,
    tidak hanya mengandalkan warna.
5.  Setelah pengguna menyimpan perubahan di fitur lain dan kembali ke
    Beranda, data ringkasan harus dimuat ulang agar sesuai dengan
    kondisi terbaru.
6.  Pada ukuran layar yang lebih kecil, Sidebar dapat diubah menjadi
    navigasi ringkas dan susunan kartu menjadi satu kolom.
