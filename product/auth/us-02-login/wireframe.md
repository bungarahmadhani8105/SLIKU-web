# Wireframe --- Halaman Login SLIKU

## 1. Ringkasan

**Nama halaman:** Login SLIKU\
**Tujuan:** Memungkinkan pengguna masuk ke akun SLIKU menggunakan nomor
HP atau email yang sudah terdaftar.\
**Variasi tampilan pada referensi:** - **State default:** Form login
tanpa pesan kesalahan. - **State error:** Form login menampilkan pesan
ketika kredensial tidak cocok.

## 2. Struktur halaman

``` text
┌──────────────────────────────────────────────────────────────────────────────┐
│ HEADER                                                                        │
│ [Logo SLIKU]  │  Know Your Limits. Unlock your growth.                       │
├──────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  AREA KONTEN / BACKGROUND KREM                                               │
│                                                                              │
│  ┌─────────────────────────────┐       ┌──────────────────────────────────┐  │
│  │                             │       │ Masuk ke SLIKU                   │  │
│  │ Selamat Datang              │       │ Pakai nomor HP atau email yang   │  │
│  │ di SLIKU                    │       │ terdaftar.                       │  │
│  │                             │       │                                  │  │
│  │ Masuk ke akun Anda untuk    │       │ [ Nomor HP ]       [ Email ]     │  │
│  │ mulai mencatat keuangan     │       │                                  │  │
│  │ usaha Anda.                 │       │ Nomor HP                         │  │
│  │                             │       │ [ +62 │ 812 3456 7890          ] │  │
│  │       [Ilustrasi maskot     │       │                                  │  │
│  │        tupai + laptop]      │       │ Kata Sandi                       │  │
│  │                             │       │ [ •••••••••••••••          ◉ ] │  │
│  │                             │       │                                  │  │
│  │                             │       │ [Lupa kata sandi?] [ Masuk → ]   │  │
│  │                             │       │                                  │  │
│  │                             │       │ Belum punya akun? [Daftar]       │  │
│  └─────────────────────────────┘       └──────────────────────────────────┘  │
│                                                                              │
└──────────────────────────────────────────────────────────────────────────────┘
```

## 3. Komponen UI

### A. Header

-   Logo/wordmark **SLIKU** di sisi kiri.
-   Garis pemisah vertikal.
-   Tagline: *Know Your Limits. Unlock your growth.*
-   Background biru teal gelap.
-   Dekorasi bentuk organik warna hijau mint di sisi kanan.

### B. Panel sambutan (kiri)

-   Judul: **Selamat Datang di SLIKU**
-   Deskripsi: "Masuk ke akun Anda untuk mulai mencatat keuangan usaha
    Anda."
-   Ilustrasi maskot tupai berwarna teal yang menggunakan laptop.
-   Background krem dengan dekorasi tanaman/bentuk organik di bagian
    bawah.

### C. Kartu login (kanan)

-   Kartu putih dengan sudut membulat.
-   Judul: **Masuk ke SLIKU**
-   Deskripsi: "Pakai nomor HP atau email yang terdaftar."
-   Tab metode login:
    -   **Nomor HP** --- aktif secara default.
    -   **Email** --- alternatif metode login.
-   Field nomor HP:
    -   Prefix negara `+62`.
    -   Input nomor telepon.
-   Field kata sandi:
    -   Input password tersembunyi.
    -   Tombol ikon mata untuk tampil/sembunyikan password.
-   Link **Lupa kata sandi?**
-   Tombol utama **Masuk →**
-   Footer: "Belum punya akun? Daftar"

## 4. State dan perilaku

### State 1 --- Default

``` text
┌──────────────────────────────────────────────┐
│ Masuk ke SLIKU                               │
│ Pakai nomor HP atau email yang terdaftar.    │
│                                              │
│ [ Nomor HP (aktif) ]       [ Email ]         │
│ Nomor HP                                     │
│ [ +62 │ 812 3456 7890                    ]   │
│ Kata Sandi                                   │
│ [ •••••••••••••••                       ◉ ]  │
│                                              │
│ Lupa kata sandi?             [ Masuk → ]     │
│ Belum punya akun? Daftar                    │
└──────────────────────────────────────────────┘
```

-   Tab **Nomor HP** aktif.
-   Form menampilkan input nomor HP dan kata sandi.
-   Tidak ada pesan validasi/error.
-   Tombol **Masuk** menjadi aksi utama.

### State 2 --- Kredensial tidak cocok

``` text
┌──────────────────────────────────────────────┐
│ Masuk ke SLIKU                               │
│ Pakai nomor HP atau email yang terdaftar.    │
│                                              │
│ [ Nomor HP (aktif) ]       [ Email ]         │
│ Nomor HP                                     │
│ [ +62 │ 812 3456 7890                    ]   │
│ Kata Sandi                                   │
│ [ •••••••••••••••                       ◉ ]  │
│                                              │
│ ! Kredensial tidak cocok. Periksa nomor HP   │
│   dan kata sandimu.                          │
│                                              │
│ Lupa kata sandi?             [ Masuk → ]     │
│ Belum punya akun? Daftar                    │
└──────────────────────────────────────────────┘
```

-   Pesan error muncul di bawah field kata sandi.
-   Pesan menggunakan latar merah muda pucat, teks merah, dan ikon
    peringatan.
-   Teks error: **"Kredensial tidak cocok. Periksa nomor HP dan kata
    sandimu."**
-   Field dan tombol tetap terlihat agar pengguna dapat memperbaiki
    input dan mencoba kembali.

## 5. Alur interaksi

1.  Pengguna membuka halaman login.
2.  Pengguna memilih metode login: **Nomor HP** atau **Email**.
3.  Sistem menampilkan field sesuai metode yang dipilih.
4.  Pengguna mengisi identitas akun dan kata sandi.
5.  Pengguna dapat menekan ikon mata untuk melihat/menyembunyikan kata
    sandi.
6.  Pengguna menekan **Masuk**.
7.  Jika data valid, pengguna diarahkan ke halaman utama aplikasi.
8.  Jika data tidak cocok, sistem menampilkan pesan error pada kartu
    login.
9.  Pengguna dapat memilih **Lupa kata sandi?** untuk pemulihan akun
    atau **Daftar** untuk membuat akun baru.

## 6. Panduan visual

  Elemen         Arahan
  -------------- ------------------------------------------
  Warna utama    Biru teal gelap
  Warna latar    Krem / ivory
  Warna aksen    Hijau mint
  Kartu form     Putih, sudut membulat
  Tombol utama   Biru teal gelap, teks putih
  Tab aktif      Biru teal gelap, teks putih
  Tab nonaktif   Putih, outline teal
  Pesan error    Latar merah muda pucat, teks merah
  Tipografi      Sans-serif, judul tebal dan mudah dibaca

## 7. Catatan layout responsif

-   **Desktop:** gunakan layout dua kolom; panel sambutan di kiri dan
    kartu login di kanan.
-   **Tablet:** pertahankan dua kolom jika ruang mencukupi; kurangi
    ukuran ilustrasi dan jarak antarkolom.
-   **Mobile:** susun vertikal; header di atas, panel sambutan/ilustrasi
    dibuat lebih ringkas, lalu kartu login memenuhi lebar layar dengan
    margin yang konsisten.
-   Pastikan seluruh field, tab, link, dan tombol tetap mudah disentuh
    pada layar kecil.
-   Ilustrasi dan dekorasi latar tidak boleh menutupi atau mengganggu
    keterbacaan form.

## 8. Catatan implementasi

-   Gunakan label permanen di atas input, bukan placeholder sebagai
    satu-satunya label.
-   Validasi input di sisi klien untuk format nomor HP/email dan field
    wajib.
-   Validasi kredensial tetap dilakukan di sisi server.
-   Jangan menampilkan atau menyimpan kata sandi dalam bentuk teks
    biasa.
-   Pesan error sebaiknya spesifik secukupnya tanpa membocorkan apakah
    suatu nomor/email terdaftar.
-   Sediakan indikator fokus keyboard dan kontras warna yang memadai.
