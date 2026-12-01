# Wireframe US-25 --- Halaman FAQ

**Produk:** SLIKU\
**Prioritas:** Should\
**T-shirt size:** S\
**Jenis halaman:** Halaman publik / sebelum pengguna login

## 1. Konsep desain

Halaman FAQ dibuat sebagai satu halaman mandiri yang dapat diakses tanpa
login melalui tautan Bantuan/FAQ pada area publik SLIKU.

Gunakan identitas visual SLIKU yang sudah ada: - Warna utama teal/navy
untuk logo, judul, dan elemen navigasi. - Latar terang dan kartu putih
agar teks mudah dibaca. - Accordion dengan sudut membulat, garis pemisah
halus, dan jarak yang konsisten. - Tipografi dan ikon mengikuti brand
guideline SLIKU. - Tidak menggunakan sidebar aplikasi setelah login.

Wireframe ini menjelaskan satu halaman dengan dua state: **State
Default** dan **State Expanded**.

## 2. Struktur halaman

``` text
┌──────────────────────────────────────────────────────────────────┐
│ SLIKU                                         Beranda     Kontak  │
├──────────────────────────────────────────────────────────────────┤
│                                                                  │
│                 Pertanyaan yang Sering Diajukan                  │
│                                                                  │
│ Belum menemukan jawaban yang kamu cari? Cek di sini dulu.        │
│ Kalau masih bingung, hubungi kami lewat halaman Kontak.          │
│                                                                  │
│ ┌──────────────────────────────────────────────────────────────┐ │
│ │ 1. Apa itu SLIKU?                                         [+] │ │
│ ├──────────────────────────────────────────────────────────────┤ │
│ │ 2. Siapa yang cocok menggunakan SLIKU?                   [+] │ │
│ ├──────────────────────────────────────────────────────────────┤ │
│ │ 3. Apa itu Paspor SLIKU?                                  [+] │ │
│ ├──────────────────────────────────────────────────────────────┤ │
│ │ 4. Apa itu Daily Closing dan bagaimana caranya?           [+] │ │
│ ├──────────────────────────────────────────────────────────────┤ │
│ │ 5. Bagaimana skor dan grade dihitung?                     [+] │ │
│ ├──────────────────────────────────────────────────────────────┤ │
│ │ 6. Apa itu level Data Confidence?                         [+] │ │
│ ├──────────────────────────────────────────────────────────────┤ │
│ │ 7. Apakah skor SLIKU menjamin pembiayaan disetujui?        [+] │ │
│ ├──────────────────────────────────────────────────────────────┤ │
│ │ 8. Apakah data saya aman?                                  [+] │ │
│ ├──────────────────────────────────────────────────────────────┤ │
│ │ 9. Bagaimana cara membagikan dan mencabut izin akses data? [+] │ │
│ ├──────────────────────────────────────────────────────────────┤ │
│ │ 10. Apa itu Rencana Perbaikan 30 Hari?                     [+] │ │
│ ├──────────────────────────────────────────────────────────────┤ │
│ │ 11. Saya lupa kata sandi, bagaimana?                       [+] │ │
│ └──────────────────────────────────────────────────────────────┘ │
│                                                                  │
├──────────────────────────────────────────────────────────────────┤
│ SLIKU     Tentang Kami     Kontak     Kebijakan Privasi           │
└──────────────────────────────────────────────────────────────────┘
```

### Elemen halaman

1.  **Header publik:** logo SLIKU serta tautan Beranda dan Kontak. Tidak
    ada sidebar dashboard.
2.  **Judul:** "Pertanyaan yang Sering Diajukan".
3.  **Pengantar:** "Belum menemukan jawaban yang kamu cari? Cek di sini
    dulu. Kalau masih bingung, hubungi kami lewat halaman Kontak."
    -   Frasa **halaman Kontak** merupakan tautan menuju halaman Kontak
        SLIKU.
4.  **Daftar FAQ:** 11 pertanyaan dalam urutan yang telah ditentukan.
    Setiap baris dapat diklik; ikon `+` berarti tertutup dan berubah
    menjadi `−` ketika terbuka.
5.  **Footer:** tautan publik yang relevan seperti Tentang Kami, Kontak,
    dan Kebijakan Privasi.

## 3. State Default --- Semua pertanyaan tertutup

Kondisi pertama ketika halaman FAQ dibuka. Semua jawaban disembunyikan.

``` text
┌───────────────────────────────────────────────────────────────┐
│ SLIKU                                      Beranda     Kontak  │
├───────────────────────────────────────────────────────────────┤
│                                                               │
│             Pertanyaan yang Sering Diajukan                   │
│                                                               │
│ Belum menemukan jawaban yang kamu cari? Cek di sini dulu.     │
│ Kalau masih bingung, hubungi kami lewat halaman Kontak.       │
│                                                               │
│ ┌───────────────────────────────────────────────────────────┐ │
│ │ 1. Apa itu SLIKU?                                     [+] │ │
│ ├───────────────────────────────────────────────────────────┤ │
│ │ 2. Siapa yang cocok menggunakan SLIKU?               [+] │ │
│ ├───────────────────────────────────────────────────────────┤ │
│ │ 3. Apa itu Paspor SLIKU?                              [+] │ │
│ ├───────────────────────────────────────────────────────────┤ │
│ │ 4. Apa itu Daily Closing dan bagaimana caranya?       [+] │ │
│ ├───────────────────────────────────────────────────────────┤ │
│ │ 5. Bagaimana skor dan grade dihitung?                 [+] │ │
│ ├───────────────────────────────────────────────────────────┤ │
│ │ 6. Apa itu level Data Confidence?                     [+] │ │
│ ├───────────────────────────────────────────────────────────┤ │
│ │ 7. Apakah skor SLIKU menjamin pembiayaan disetujui?    [+] │ │
│ ├───────────────────────────────────────────────────────────┤ │
│ │ 8. Apakah data saya aman?                              [+] │ │
│ ├───────────────────────────────────────────────────────────┤ │
│ │ 9. Bagaimana cara membagikan dan mencabut izin akses  [+] │ │
│ │    data?                                                   │ │
│ ├───────────────────────────────────────────────────────────┤ │
│ │ 10. Apa itu Rencana Perbaikan 30 Hari?                 [+] │ │
│ ├───────────────────────────────────────────────────────────┤ │
│ │ 11. Saya lupa kata sandi, bagaimana?                   [+] │ │
│ └───────────────────────────────────────────────────────────┘ │
└───────────────────────────────────────────────────────────────┘
```

**Perilaku:** - Semua accordion tertutup ketika halaman pertama kali
dimuat. - Pengguna dapat mengklik baris pertanyaan mana pun. - Jawaban
tidak ditampilkan sampai pertanyaan dipilih.

## 4. State Expanded --- Salah satu pertanyaan terbuka

Contoh: pengguna mengklik pertanyaan nomor 1, "Apa itu SLIKU?". Jawaban
tampil tepat di bawah pertanyaannya.

``` text
┌───────────────────────────────────────────────────────────────┐
│ SLIKU                                      Beranda     Kontak  │
├───────────────────────────────────────────────────────────────┤
│                                                               │
│             Pertanyaan yang Sering Diajukan                   │
│                                                               │
│ Belum menemukan jawaban yang kamu cari? Cek di sini dulu.     │
│ Kalau masih bingung, hubungi kami lewat halaman Kontak.       │
│                                                               │
│ ┌───────────────────────────────────────────────────────────┐ │
│ │ 1. Apa itu SLIKU?                                     [−] │ │
│ │                                                           │ │
│ │ SLIKU adalah aplikasi yang membantu pelaku UMKM mencatat  │ │
│ │ keuangan usaha setiap hari, lalu mengubahnya menjadi skor │ │
│ │ kesehatan usaha. Skor ini bisa kamu jadikan bukti saat    │ │
│ │ mengajukan pembiayaan.                                    │ │
│ ├───────────────────────────────────────────────────────────┤ │
│ │ 2. Siapa yang cocok menggunakan SLIKU?               [+] │ │
│ ├───────────────────────────────────────────────────────────┤ │
│ │ 3. Apa itu Paspor SLIKU?                              [+] │ │
│ ├───────────────────────────────────────────────────────────┤ │
│ │ 4. Apa itu Daily Closing dan bagaimana caranya?       [+] │ │
│ ├───────────────────────────────────────────────────────────┤ │
│ │ 5. Bagaimana skor dan grade dihitung?                 [+] │ │
│ ├───────────────────────────────────────────────────────────┤ │
│ │ 6. Apa itu level Data Confidence?                     [+] │ │
│ ├───────────────────────────────────────────────────────────┤ │
│ │ 7. Apakah skor SLIKU menjamin pembiayaan disetujui?    [+] │ │
│ ├───────────────────────────────────────────────────────────┤ │
│ │ 8. Apakah data saya aman?                              [+] │ │
│ ├───────────────────────────────────────────────────────────┤ │
│ │ 9. Bagaimana cara membagikan dan mencabut izin akses  [+] │ │
│ │    data?                                                   │ │
│ ├───────────────────────────────────────────────────────────┤ │
│ │ 10. Apa itu Rencana Perbaikan 30 Hari?                 [+] │ │
│ ├───────────────────────────────────────────────────────────┤ │
│ │ 11. Saya lupa kata sandi, bagaimana?                   [+] │ │
│ └───────────────────────────────────────────────────────────┘ │
└───────────────────────────────────────────────────────────────┘
```

**Perilaku accordion yang disarankan:** - Klik pertanyaan tertutup untuk
membuka jawabannya. - Gunakan pola **satu pertanyaan terbuka dalam satu
waktu**. Ketika pertanyaan lain dibuka, jawaban yang sebelumnya terbuka
ditutup. - Klik pertanyaan yang sedang terbuka untuk menutup
jawabannya. - Tinggi item menyesuaikan panjang jawaban; teks tidak
dipotong. - Pola ini berlaku untuk semua 11 pertanyaan. State Expanded
di atas hanya contoh untuk pertanyaan nomor 1.

## 5. Konten FAQ

Masukkan pertanyaan dan jawaban berikut ke accordion. Pertahankan urutan
serta redaksinya.

### 1. Apa itu SLIKU?

SLIKU adalah aplikasi yang membantu pelaku UMKM mencatat keuangan usaha
setiap hari, lalu mengubahnya menjadi skor kesehatan usaha. Skor ini
bisa kamu jadikan bukti saat mengajukan pembiayaan.

### 2. Siapa yang cocok menggunakan SLIKU?

Pemilik usaha kecil dan menengah yang ingin merapikan catatan keuangan
dan membangun rekam jejak usaha, termasuk yang belum punya pembukuan
formal.

### 3. Apa itu Paspor SLIKU?

Paspor SLIKU adalah ringkasan profil dan kondisi keuangan usahamu. Kamu
bisa membagikannya lewat tautan kepada pihak yang kamu pilih, misalnya
pemberi pembiayaan. Kamu yang menentukan siapa yang boleh melihat dan
data apa saja yang ditampilkan.

### 4. Apa itu Daily Closing dan bagaimana caranya?

Daily Closing adalah pencatatan penutup harian untuk empat angka utama
usahamu: **\[isi keempat angka sesuai aplikasi\]**.

Caranya: buka Beranda, pilih Daily Closing, isi angka hari itu, unggah
bukti jika ada, lalu simpan dan konfirmasi. Cukup beberapa menit setiap
hari.

**Catatan wajib sebelum produksi:** placeholder
`[isi keempat angka sesuai aplikasi]` harus diganti dengan empat
parameter yang benar-benar digunakan pada fitur Daily Closing SLIKU.
Jangan menebak nama parameternya.

### 5. Bagaimana skor dan grade dihitung?

Skor dihitung dari lima faktor yang mencerminkan kondisi usahamu.
Rincian tiap faktor bisa kamu lihat di halaman Skor. Grade adalah
penilaian ringkas dari skor tersebut supaya mudah dipahami.

### 6. Apa itu level Data Confidence?

Level ini menunjukkan seberapa lengkap dan dapat dipercaya data di balik
skormu. Semakin rutin kamu mencatat dan melampirkan bukti, semakin
tinggi tingkat kepercayaannya.

### 7. Apakah skor SLIKU menjamin pembiayaan disetujui?

Tidak. Skor dan Paspor SLIKU membantu menunjukkan kondisi usahamu dengan
lebih jelas, tetapi keputusan pembiayaan sepenuhnya ada pada pihak
pemberi pembiayaan.

### 8. Apakah data saya aman?

Data usahamu hanya digunakan untuk tujuan yang dijelaskan di Kebijakan
Privasi. Pihak lain hanya bisa melihat datamu jika kamu memberi izin
lewat fitur consent, dan izin itu bisa kamu cabut kapan saja.

### 9. Bagaimana cara membagikan dan mencabut izin akses data?

Untuk membagikan: buat tautan Paspor, tentukan data apa yang boleh
dilihat, lalu setujui izinnya.

Untuk mencabut: buka Consent Wallet, pilih izin yang aktif, lalu cabut
aksesnya.

### 10. Apa itu Rencana Perbaikan 30 Hari?

Panduan langkah praktis untuk meningkatkan skor usahamu selama 30 hari,
disusun berdasarkan faktor yang masih lemah.

### 11. Saya lupa kata sandi, bagaimana?

Di halaman Masuk, pilih Lupa Kata Sandi, masukkan email yang terdaftar,
lalu ikuti petunjuk yang dikirim ke email tersebut.

## 6. Alur penggunaan untuk Vibe Coder

1.  Pengunjung membuka halaman FAQ dari tautan Bantuan/FAQ di area
    publik SLIKU.
2.  Sistem menampilkan judul, pengantar, tautan Kontak, dan 11
    pertanyaan.
3.  Semua pertanyaan tampil tertutup pada pemuatan awal (**State
    Default**).
4.  Pengunjung mengklik salah satu pertanyaan.
5.  Sistem menampilkan jawaban yang sesuai tepat di bawah pertanyaan
    tersebut (**State Expanded**).
6.  Jika pengunjung membuka pertanyaan lain, jawaban sebelumnya ditutup
    dan jawaban yang baru dipilih ditampilkan.
7.  Jika pengunjung mengklik pertanyaan yang sedang terbuka, jawabannya
    ditutup kembali.
8.  Jika pengunjung mengklik tautan **halaman Kontak**, sistem
    mengarahkan ke halaman Kontak SLIKU.
9.  Halaman FAQ dapat dibaca tanpa login.

### Logika accordion (pseudocode)

``` text
Saat halaman FAQ dibuka:
    semua pertanyaan = tertutup

Saat pertanyaan diklik:
    jika pertanyaan tersebut sedang terbuka:
        tutup pertanyaan tersebut
    jika pertanyaan tersebut sedang tertutup:
        tutup pertanyaan lain
        buka pertanyaan yang dipilih
```

## 7. Catatan implementasi

-   Buat **satu halaman FAQ** dengan dua state, bukan dua halaman
    terpisah.
-   Pastikan semua 11 pertanyaan tersedia dan urutannya sama dengan
    dokumen ini.
-   Setiap pertanyaan harus menampilkan jawaban yang sesuai.
-   Accordion dapat digunakan dengan mouse maupun keyboard.
-   Tautan **halaman Kontak** harus menuju halaman Kontak SLIKU yang
    sebenarnya.
-   Halaman responsif untuk desktop, tablet, dan mobile.
-   Pada mobile, tampilkan daftar dalam satu kolom dengan area klik yang
    nyaman.
-   Jawaban boleh terdiri dari beberapa paragraf; tinggi item mengikuti
    isi.
-   Jangan tampilkan placeholder Daily Closing pada versi produksi.
-   Jangan menambahkan fitur pencarian, kategori FAQ, atau fitur lain
    yang tidak diminta dalam US-25 tanpa persetujuan.

## 8. Pemetaan Acceptance Criteria

  -----------------------------------------------------------------------
  Acceptance Criteria                 Implementasi
  ----------------------------------- -----------------------------------
  Halaman menampilkan judul,          Struktur halaman dan daftar
  pengantar, dan 11 pertanyaan        accordion

  Klik pertanyaan menampilkan jawaban State Expanded dan logika accordion

  Klik tautan "halaman Kontak" menuju Tautan pada teks pengantar
  halaman Kontak                      

  Placeholder empat angka Daily       Konfirmasi empat parameter Daily
  Closing dilengkapi                  Closing sebelum produksi
  -----------------------------------------------------------------------

**Status konten:** Seluruh 11 pertanyaan dan jawaban telah dimasukkan
sesuai materi yang diberikan. Jawaban nomor 4 masih memiliki placeholder
yang wajib dilengkapi setelah empat parameter Daily Closing
dikonfirmasi.
