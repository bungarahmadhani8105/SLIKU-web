# Design US-24 (1) --- Dropdown Menu Akun: Izin Akses Data

## 1. Informasi Design

-   **Nama design:** Design US-24 (1)
-   **Fitur terkait:** US-24 --- Manajemen Akses di Consent Wallet
-   **Prioritas US-24:** Must
-   **Ukuran US-24:** M
-   **Bagian aplikasi:** Beranda / Dashboard (US-05A)
-   **Titik akses:** Dropdown akun **"Warung Maju"** di pojok kanan atas
-   **Tujuan design ini:** Menyediakan akses menuju fitur pengelolaan
    izin berbagi Paspor SLIKU tanpa mengubah struktur utama Dashboard.

> **Catatan untuk Vibe Coder:** Design US-24 (1) hanya mencakup tampilan
> Dashboard ketika dropdown akun dibuka. Ini merupakan pintu masuk
> menuju halaman Manajemen Akses di design US-24 berikutnya, bukan
> tampilan daftar penerima atau proses pencabutan akses.

------------------------------------------------------------------------

## 2. Konsep dan Alur Navigasi

Pengguna memulai dari halaman **Beranda / Dashboard US-05A**. Untuk
membuka pengelolaan izin akses Paspor SLIKU, pengguna menekan nama usaha
**"Warung Maju"** pada bagian kanan atas header.

Sistem kemudian menampilkan dropdown akun. Di dalam dropdown tersedia
pilihan **"Izin Akses Data"**. Ketika pilihan tersebut ditekan, pengguna
diarahkan ke halaman Manajemen Akses US-24 (design lanjutan).

### User flow singkat

``` text
Beranda / Dashboard US-05A
          |
          v
Pengguna menekan dropdown "Warung Maju"
          |
          v
Dropdown menu akun ditampilkan
          |
          v
Pengguna memilih "Izin Akses Data"
          |
          v
Masuk ke halaman Manajemen Akses US-24
(design lanjutan / US-24 berikutnya)
```

------------------------------------------------------------------------

## 3. Struktur Layout

### A. Halaman dasar --- Dashboard US-05A

Dashboard tetap menggunakan layout yang sudah ada. Tidak ada perubahan
pada konten utama maupun navigasi sidebar.

Elemen yang tetap dipertahankan:

1.  **Sidebar kiri**
    -   Logo SLIKU.
    -   Beranda.
    -   Credit Scoring.
    -   Profil Usaha.
    -   Riwayat.
    -   Pengaturan (jika sudah menjadi bagian dari versi Dashboard yang
        digunakan).
    -   Area profil pengguna dan tombol Keluar di bagian bawah, sesuai
        desain Dashboard acuan.
2.  **Header atas**
    -   Judul halaman: **Dashboard**.
    -   Ikon notifikasi.
    -   Nama usaha **Warung Maju**.
    -   Ikon chevron untuk membuka/menutup dropdown.
3.  **Konten Dashboard**
    -   Sapaan pengguna.
    -   Kartu Kelengkapan Profil Usaha.
    -   Kartu Daily Closing Hari Ini.
    -   Kartu Integrasi Data.
    -   Kartu Ringkasan Aktivitas.
    -   Kartu Akses Cepat.

**Penting:** Jangan memindahkan fitur Izin Akses Data ke sidebar atau ke
dalam section Credit Scoring. Aksesnya berada di dropdown akun pada
halaman Beranda, sesuai konsep yang disepakati.

### B. Dropdown akun --- kondisi terbuka

Dropdown muncul tepat di bawah area nama usaha **"Warung Maju"** pada
pojok kanan atas.

Urutan isi dropdown:

  -----------------------------------------------------------------------
  Urutan                  Elemen                  Keterangan
  ----------------------- ----------------------- -----------------------
  1                       Identitas akun          Ikon usaha, nama
                                                  "Warung Maju", dan
                                                  keterangan "Akun UMKM"

  2                       Profil Akun             Menu untuk membuka
                                                  profil akun

  3                       Izin Akses Data         Menu untuk menuju
                                                  pengelolaan izin
                                                  berbagi Paspor SLIKU

  4                       Pengaturan              Menu pengaturan
                                                  akun/aplikasi

  5                       Keluar                  Menu untuk keluar dari
                                                  akun

  6                       Teks bantuan            "Kelola izin berbagi
                                                  Paspor SLIKU Anda."
  -----------------------------------------------------------------------

Menu **"Izin Akses Data"** menggunakan ikon perisai dengan tanda centang
agar maknanya berkaitan dengan keamanan dan izin data.

**Jangan menambahkan badge atau label "Baru"** pada menu Izin Akses
Data. Semua menu ditampilkan dengan gaya visual normal dan konsisten.

------------------------------------------------------------------------

## 4. Wireframe --- Dashboard dengan Dropdown Akun Terbuka

``` text
┌──────────────────────────────────────────────────────────────────────────────┐
│ LOGO SLIKU     Dashboard                         🔔    Warung Maju     ▾     │
│                                                       ┌────────────────────┐ │
│                                                       │  🏪  Warung Maju   │ │
│                                                       │      Akun UMKM     │ │
│                                                       ├────────────────────┤ │
│                                                       │  ♙  Profil Akun    │ │
│                                                       │                    │ │
│                                                       │  ◈  Izin Akses Data│ │
│                                                       │                    │ │
│                                                       │  ⚙  Pengaturan     │ │
│                                                       │                    │ │
│                                                       │  ⇥  Keluar         │ │
│                                                       ├────────────────────┤ │
│                                                       │ Kelola izin berbagi│ │
│                                                       │ Paspor SLIKU Anda. │ │
│                                                       └────────────────────┘ │
├────────────────┬─────────────────────────────────────────────────────────────┤
│                │                                                             │
│  BERANDA       │  Selamat pagi, pengguna!                                    │
│                │  Yuk, pantau perkembangan usahamu hari ini.                 │
│  Credit        │                                                             │
│  Scoring       │  ┌────────────────────┐  ┌────────────────────────────────┐ │
│                │  │ Kelengkapan Profil │  │ Daily Closing Hari Ini         │ │
│  Profil Usaha  │  │ Usaha              │  │                                │ │
│                │  │                    │  │ Total Pemasukan                 │ │
│  Riwayat       │  │ Progress profil    │  │ Ringkasan transaksi             │ │
│                │  └────────────────────┘  └────────────────────────────────┘ │
│  Pengaturan    │                                                             │
│                │  ┌────────────────────┐  ┌────────────────┐ ┌─────────────┐ │
│                │  │ Integrasi Data     │  │ Ringkasan      │ │ Akses Cepat │ │
│                │  │                    │  │ Aktivitas      │ │             │ │
│                │  └────────────────────┘  └────────────────┘ └─────────────┘ │
│                │                                                             │
└────────────────┴─────────────────────────────────────────────────────────────┘
```

*Wireframe di atas menggambarkan posisi dan hierarki elemen, bukan
ukuran pixel final. Tampilan Dashboard di belakang dropdown harus
mengikuti desain US-05A yang sudah disetujui.*

------------------------------------------------------------------------

## 5. Detail Interaksi

### Kondisi 1 --- Dropdown tertutup

-   Nama usaha **"Warung Maju"** tampil di kanan atas header.
-   Ikon chevron mengarah ke bawah.
-   Dropdown belum terlihat.

### Kondisi 2 --- Pengguna menekan "Warung Maju"

-   Dropdown akun terbuka tepat di bawah area nama usaha.
-   Halaman Dashboard tetap berada di belakang dropdown.
-   Dropdown menampilkan identitas akun dan daftar menu sesuai urutan
    pada bagian 3B.
-   Ikon chevron berubah arah untuk menunjukkan dropdown sedang terbuka.

### Kondisi 3 --- Pengguna memilih "Izin Akses Data"

-   Dropdown tertutup.
-   Sistem mengarahkan pengguna ke halaman Manajemen Akses US-24.
-   Halaman tujuan akan dijelaskan pada design US-24 berikutnya.
-   Jangan menampilkan daftar penerima atau tombol "Cabut Akses" pada
    design US-24 (1) ini.

### Kondisi 4 --- Pengguna menekan area di luar dropdown

-   Dropdown tertutup.
-   Pengguna tetap berada di Dashboard US-05A.

------------------------------------------------------------------------

## 6. Panduan Visual dan Brand Consistency

Ikuti desain Dashboard SLIKU US-05A yang telah diberikan sebagai acuan.

-   **Warna utama:** teal tua / hijau kebiruan untuk sidebar dan elemen
    utama.
-   **Warna pendukung:** mint dan hijau lembut untuk highlight.
-   **Latar:** krem terang sesuai tampilan Dashboard.
-   **Dropdown:** putih, sudut membulat, bayangan lembut, dan jarak
    antar-menu yang rapi.
-   **Tipografi:** gunakan jenis dan hierarki font yang sama dengan
    Dashboard SLIKU.
-   **Ikon:** gunakan ikon outline yang konsisten dengan ikon menu
    lainnya.
-   **Highlight menu:** "Izin Akses Data" boleh diberi latar mint lembut
    sebagai penekanan visual, tetapi tanpa badge "Baru".
-   **Maskot dan dekorasi:** pertahankan elemen Dashboard yang sudah
    ada; dropdown tidak perlu menambahkan maskot baru.

------------------------------------------------------------------------

## 7. Batasan Implementasi

1.  Jangan membuat section baru di sidebar untuk Izin Akses Data.
2.  Jangan meletakkan akses Izin Akses Data di dalam halaman Credit
    Scoring.
3.  Jangan mengubah susunan kartu, konten, atau layout utama Dashboard
    US-05A.
4.  Jangan menambahkan badge "Baru" atau label sejenis.
5.  Jangan membuat halaman daftar penerima, detail izin, atau dialog
    pencabutan akses di design ini.
6.  Menu **"Izin Akses Data"** harus menjadi navigasi menuju halaman
    Manajemen Akses US-24 yang akan dibuat pada design selanjutnya.
7.  Pastikan dropdown dapat ditutup dengan menekan kembali nama usaha
    atau area di luar dropdown.

------------------------------------------------------------------------

## 8. Ringkasan untuk Vibe Coder

Implementasikan satu kondisi tambahan pada Dashboard US-05A: **dropdown
akun "Warung Maju" dalam keadaan terbuka**.

Tambahkan item menu **"Izin Akses Data"** di antara **"Profil Akun"**
dan **"Pengaturan"**. Gunakan ikon perisai/keamanan dan highlight mint
lembut. Tidak boleh ada badge "Baru".

Ketika item tersebut dipilih, arahkan pengguna ke halaman Manajemen
Akses US-24 yang akan didefinisikan melalui design lanjutan. Seluruh
tampilan Dashboard dan sidebar harus tetap mengikuti desain US-05A yang
telah disetujui.
