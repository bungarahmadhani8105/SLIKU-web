# Wireframe US-09 --- Input Daily Closing (4 Angka Utama)

**Produk:** SLIKU\
**Modul:** Daily Closing\
**Prioritas:** Must\
**Ukuran (T-Shirt Size):** M\
**Jenis dokumen:** Low-fidelity wireframe dan spesifikasi interaksi

------------------------------------------------------------------------

## 1. Tujuan fitur

Membantu pemilik UMKM mencatat empat angka utama keuangan harian dalam
satu form ringkas, sehingga proses tutup buku dapat dilakukan dengan
cepat tanpa harus memahami akuntansi yang rumit.

### User Story

Sebagai pengguna (pemilik UMKM), saya ingin memasukkan 4 angka utama
keuangan harian saya (kas awal, pemasukan, pengeluaran, dan kas akhir)
pada saat tutup toko, agar saya bisa melacak arus kas harian tanpa harus
mengerti akuntansi yang rumit.

### Acceptance Criteria dari user story

1.  Jika pengguna memasukkan karakter selain angka (huruf/simbol) pada
    kolom nominal, sistem menolak input tersebut dan hanya menerima
    format angka.
2.  Setelah keempat angka utama diisi dan tombol **Hitung/Simpan**
    ditekan, sistem menghitung `(Kas Awal + Pemasukan) - Pengeluaran`.
3.  Jika hasil hitungan sama dengan Kas Akhir Aktual, sistem menampilkan
    pesan **"Saldo Balance/Sesuai"** dan menyimpan data.
4.  Jika hasil hitungan berbeda dengan Kas Akhir Aktual, sistem
    menampilkan peringatan **"Ada Selisih RpX"** dan meminta pengguna
    memberikan catatan opsional sebelum data diizinkan untuk disimpan.

### Definisi empat angka utama

  -----------------------------------------------------------------------
  Field                   Definisi                Contoh keterangan pada
                                                  UI
  ----------------------- ----------------------- -----------------------
  Kas Awal                Jumlah uang/modal       Saldo kas sebelum mulai
                          kembalian di laci kasir berjualan
                          atau rekening pada pagi 
                          hari sebelum mulai      
                          berjualan.              

  Pemasukan               Total seluruh uang      Total penjualan tunai
                          masuk dari hasil jualan dan QRIS hari ini
                          sepanjang hari, baik    
                          tunai maupun melalui    
                          QRIS.                   

  Pengeluaran             Total uang yang keluar  Total uang yang keluar
                          atau digunakan pada     hari ini
                          hari itu, misalnya      
                          untuk membeli bahan     
                          baku, membayar galon,   
                          atau bensin.            

  Kas Akhir Aktual        Jumlah uang fisik riil  Uang fisik dan saldo
                          di laci kasir dan saldo rekening saat tutup
                          rekening pada malam     
                          hari saat warung tutup. 
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## 2. Wireframe low-fidelity --- kondisi awal

``` text
┌──────────────────────────┬──────────────────────────────────────────────────────────────────────────────┐
│                          │  Daily Closing                                  🔔     Warung Maju  ﹀       │
│        LOGO SLIKU         ├──────────────────────────────────────────────────────────────────────────────┤
│                          │                                                                              │
│  🏠  Beranda             │  Beranda  >  Daily Closing                                                  │
│                          │                                                                              │
│  ▦   Daily Closing       │  Catat Keuangan Harianmu                         [◷ Estimasi waktu < 1 menit]│
│      (menu aktif)        │  Masukkan 4 angka utama untuk menutup catatan keuangan hari ini.             │
│                          │                                                                              │
│  ▣   Profil Usaha        │  ┌────────────────────────────────────────────────────────────────────────┐  │
│                          │  │  [ikon kalkulator]  4 Angka Utama                                      │  │
│  ◷   Riwayat             │  │                                                                        │  │
│                          │  │  ┌─────────────────────────────┐  ┌─────────────────────────────────┐  │  │
│  ▥   Credit Scoring      │  │  │ [ikon kas] Kas Awal          │  │ [ikon pemasukan] Pemasukan       │  │  │
│                          │  │  │ Saldo kas sebelum mulai     │  │ Total penjualan tunai dan QRIS   │  │  │
│                          │  │  │ berjualan                   │  │ hari ini                         │  │  │
│                          │  │  │ ┌─────────────────────────┐ │  │ ┌─────────────────────────────┐ │  │  │
│                          │  │  │ │ Rp │ Masukkan nominal   │ │  │ │ Rp │ Masukkan nominal       │ │  │  │
│                          │  │  │ └─────────────────────────┘ │  │ └─────────────────────────────┘ │  │  │
│                          │  │  └─────────────────────────────┘  └─────────────────────────────────┘  │  │
│                          │  │                                                                        │  │
│                          │  │  ┌─────────────────────────────┐  ┌─────────────────────────────────┐  │  │
│                          │  │  │ [ikon keluar] Pengeluaran  │  │ [ikon dompet] Kas Akhir Aktual    │  │  │
│                          │  │  │ Total uang yang keluar     │  │ Uang fisik dan saldo rekening    │  │  │
│                          │  │  │ hari ini                   │  │ saat tutup                       │  │  │
│                          │  │  │ ┌─────────────────────────┐ │  │ ┌─────────────────────────────┐ │  │  │
│                          │  │  │ │ Rp │ Masukkan nominal   │ │  │ │ Rp │ Masukkan nominal       │ │  │  │
│                          │  │  │ └─────────────────────────┘ │  │ └─────────────────────────────┘ │  │  │
│                          │  │  └─────────────────────────────┘  └─────────────────────────────────┘  │  │
│                          │  │                                                                        │  │
│                          │  │  ┌────────────────────────────────────────────────────────────────┐  │  │
│                          │  │  │ [ikon kalkulator] Ringkasan Perhitungan                         │  │  │
│                          │  │  │                                                                │  │  │
│                          │  │  │ Kas Awal + Pemasukan - Pengeluaran                              │  │  │
│                          │  │  │                                                                │  │  │
│                          │  │  │ Perkiraan Kas Akhir:                                            │  │  │
│                          │  │  │ Akan dihitung setelah data diisi dan tombol Simpan Rekap ditekan│  │  │
│                          │  │  └────────────────────────────────────────────────────────────────┘  │  │
│                          │  │                                                                        │  │
│                          │  │  (i) Hasil perhitungan akan dibandingkan dengan Kas Akhir Aktual.     │  │
│                          │  └────────────────────────────────────────────────────────────────────────┘  │
│                          │                                                                              │
│                          │  (i) Pastikan nominal sudah sesuai sebelum menyimpan.                       │
│                          │                                           [Batal] [Simpan Rekap →]          │
│                          │                                                                              │
│  ───────────────────     │                                                                              │
│  ◉ Warung Maju           │
│    UMKM                  │
│  ⇥ Keluar                │
└──────────────────────────┴──────────────────────────────────────────────────────────────────────────────┘
```

*Wireframe ini menggambarkan susunan dan hierarki elemen, bukan ukuran
piksel final. Nama usaha dan nominal merupakan contoh.*

------------------------------------------------------------------------

## 3. Anatomi dan komponen UI

### A. Sidebar navigasi

  -----------------------------------------------------------------------
  Elemen                  Tipe                    Keterangan
  ----------------------- ----------------------- -----------------------
  Logo SLIKU              Brand                   Identitas aplikasi di
                                                  bagian atas sidebar.

  Beranda                 Menu navigasi           Menu menuju dashboard
                                                  utama.

  Daily Closing           Menu aktif              Menandai pengguna
                                                  sedang berada di fitur
                                                  pencatatan tutup buku
                                                  harian.

  Profil Usaha            Menu navigasi           Menu menuju profil
                                                  usaha.

  Riwayat                 Menu navigasi           Menu untuk melihat
                                                  catatan sebelumnya.

  Credit Scoring          Menu navigasi           Menu menuju fitur
                                                  penilaian kredit.

  Akun Warung Maju        Area akun               Menampilkan nama usaha
                                                  dan kategori UMKM.

  Keluar                  Aksi                    Mengakhiri sesi
                                                  pengguna.
  -----------------------------------------------------------------------

### B. Header dan breadcrumb

-   **Judul header:** Daily Closing.
-   **Notifikasi:** Ikon lonceng dengan indikator notifikasi.
-   **Pemilih akun:** Warung Maju dengan ikon dropdown.
-   **Breadcrumb:** Beranda \> Daily Closing.

### C. Judul halaman

-   **Judul utama:** Catat Keuangan Harianmu.
-   **Deskripsi:** Masukkan 4 angka utama untuk menutup catatan keuangan
    hari ini.
-   **Estimasi waktu:** Estimasi waktu \< 1 menit.

### D. Card 4 Angka Utama

Card utama menjadi fokus halaman. Pada desktop, empat field ditampilkan
dalam grid 2 kolom × 2 baris.

  -----------------------------------------------------------------------
  Field             Komponen          Placeholder       Keterangan
  ----------------- ----------------- ----------------- -----------------
  Kas Awal          Input nominal     Masukkan nominal  Saldo kas sebelum
                                                        mulai berjualan.

  Pemasukan         Input nominal     Masukkan nominal  Total penjualan
                                                        tunai dan QRIS
                                                        hari ini.

  Pengeluaran       Input nominal     Masukkan nominal  Total uang yang
                                                        keluar hari ini.

  Kas Akhir Aktual  Input nominal     Masukkan nominal  Uang fisik dan
                                                        saldo rekening
                                                        saat tutup.
  -----------------------------------------------------------------------

**Ketentuan input:** - Setiap input menggunakan prefix mata uang
**Rp**. - Hanya menerima angka. - Huruf dan simbol selain format nominal
ditolak. - Format tampilan nominal dapat menggunakan pemisah ribuan agar
mudah dibaca. - Keempat angka diisi oleh pengguna sebelum proses
hitung/simpan.

### E. Ringkasan Perhitungan

Diletakkan di bawah empat input dalam card/area dengan aksen hijau
lembut.

  -----------------------------------------------------------------------
  Elemen                              Isi / fungsi
  ----------------------------------- -----------------------------------
  Judul                               Ringkasan Perhitungan

  Rumus                               Kas Awal + Pemasukan - Pengeluaran

  Perkiraan Kas Akhir                 Menampilkan hasil kalkulasi setelah
                                      tombol Hitung/Simpan ditekan dan
                                      input valid.

  Keterangan                          Hasil perhitungan dibandingkan
                                      dengan Kas Akhir Aktual.
  -----------------------------------------------------------------------

Rumus sistem:

`Perkiraan Kas Akhir = Kas Awal + Pemasukan - Pengeluaran`

Perbandingan:

`Selisih = Kas Akhir Aktual - Perkiraan Kas Akhir`

Nilai selisih ditampilkan sebagai nominal rupiah. User story tidak
menetapkan apakah tanda selisih harus ditampilkan sebagai
positif/negatif atau sebagai nilai absolut; format tersebut perlu
disepakati saat implementasi.

### F. Area aksi

  -----------------------------------------------------------------------
  Tombol                  Tipe                    Fungsi
  ----------------------- ----------------------- -----------------------
  Batal                   Sekunder / outline      Membatalkan pengisian
                                                  dan kembali ke halaman
                                                  sebelumnya.

  Simpan Rekap            Primer                  Memvalidasi empat
                                                  nominal, menjalankan
                                                  kalkulasi, dan
                                                  melanjutkan ke hasil
                                                  perbandingan.
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## 4. Alur interaksi berdasarkan user_flow_us_09.md

Alur berikut mengikuti urutan pada file user flow:

1.  Pengguna membuka menu **Catat Harian / Daily Closing**.
2.  Sistem menampilkan form empat angka utama: Kas Awal, Pemasukan,
    Pengeluaran, dan Kas Akhir Aktual.
3.  Pengguna mengisi keempat nominal.
4.  Pengguna menekan tombol **Simpan Rekap**.
5.  Sistem memeriksa apakah input valid dan hanya berisi angka.
6.  Jika tidak valid, sistem menampilkan error validasi dan pengguna
    kembali memperbaiki input.
7.  Jika valid, sistem menghitung `Kas Awal + Pemasukan - Pengeluaran`.
8.  Sistem membandingkan hasil perhitungan dengan Kas Akhir Aktual.
9.  Jika sama, sistem menampilkan status **Balance / Sesuai**.
10. Jika berbeda, sistem menampilkan peringatan **Ada Selisih** dan
    memberi opsi untuk memperbaiki angka atau menambahkan catatan
    selisih.
11. Pengguna mengonfirmasi penyimpanan.
12. Sistem menyimpan data ke database.
13. Sistem mengarahkan pengguna ke Dashboard / Riwayat.

``` mermaid
flowchart TD
    A([Mulai]) --> B[Buka Menu Catat Harian / Daily Closing]
    B --> C[Input 4 Angka Utama]
    C --> D[Klik Simpan Rekap]
    D --> E{Input valid dan hanya angka?}
    E -- Tidak --> F[Tampilkan Error Validasi]
    F --> C
    E -- Ya --> G[Hitung Kas Awal + Pemasukan - Pengeluaran]
    G --> H{Sama dengan Kas Akhir Aktual?}
    H -- Ya --> I[Tampilkan Status Balance / Sesuai]
    H -- Tidak --> J[Tampilkan Peringatan Ada Selisih]
    J --> K[Perbaiki Angka atau Tambah Catatan Selisih]
    K --> L[Konfirmasi Simpan]
    I --> M[Simpan Data ke Database]
    L --> M
    M --> N[Arahkan ke Dashboard / Riwayat]
```

------------------------------------------------------------------------

## 5. Wireframe kondisi hasil --- Balance / Sesuai

Kondisi ini muncul jika hasil perhitungan sama dengan Kas Akhir Aktual.

``` text
┌──────────────────────────────────────────────────────────────────────────────┐
│  [ikon kalkulator] Ringkasan Perhitungan                                     │
│                                                                              │
│  Kas Awal + Pemasukan - Pengeluaran          Perkiraan Kas Akhir             │
│  Rp 500.000 + Rp 1.500.000 - Rp 700.000      Rp 1.300.000                    │
│                                                                              │
│  ┌────────────────────────────────────────────────────────────────────────┐  │
│  │  [✓] SALDO BALANCE / SESUAI                                             │  │
│  │  Kas Akhir Aktual sesuai dengan hasil perhitungan.                     │  │
│  └────────────────────────────────────────────────────────────────────────┘  │
│                                                                              │
│                                             [Kembali] [Konfirmasi Simpan]    │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Angka hanya contoh untuk menjelaskan state.*

**Perilaku:** - Tampilkan nominal hasil perhitungan. - Tampilkan nominal
Kas Akhir Aktual. - Tampilkan status **Saldo Balance / Sesuai**. -
Pengguna dapat mengonfirmasi penyimpanan. - Setelah penyimpanan
berhasil, arahkan pengguna ke Dashboard / Riwayat.

------------------------------------------------------------------------

## 6. Wireframe kondisi hasil --- Ada Selisih

Kondisi ini muncul jika hasil perhitungan tidak sama dengan Kas Akhir
Aktual.

``` text
┌──────────────────────────────────────────────────────────────────────────────┐
│  [ikon kalkulator] Ringkasan Perhitungan                                     │
│                                                                              │
│  Kas Awal + Pemasukan - Pengeluaran          Perkiraan Kas Akhir             │
│  Rp 500.000 + Rp 1.500.000 - Rp 700.000      Rp 1.300.000                    │
│                                                                              │
│  Kas Akhir Aktual                            Rp 1.250.000                    │
│                                                                              │
│  ┌────────────────────────────────────────────────────────────────────────┐  │
│  │  [!] ADA SELISIH Rp50.000                                               │  │
│  │  Kas Akhir Aktual berbeda dari hasil perhitungan.                      │  │
│  └────────────────────────────────────────────────────────────────────────┘  │
│                                                                              │
│  Apa ada hal yang ingin kamu catat terkait selisih ini? (Opsional)           │
│  ┌────────────────────────────────────────────────────────────────────────┐  │
│  │  Tambahkan catatan selisih...                                           │  │
│  │                                                                        │  │
│  └────────────────────────────────────────────────────────────────────────┘  │
│                                                                              │
│  [Perbaiki Angka]                                  [Konfirmasi Simpan]      │
└──────────────────────────────────────────────────────────────────────────────┘
```

*Angka dan contoh catatan hanya ilustrasi.*

**Perilaku:** - Tampilkan perkiraan kas akhir dari rumus. - Tampilkan
Kas Akhir Aktual yang dimasukkan pengguna. - Tampilkan peringatan **Ada
Selisih RpX**. - Sediakan opsi **Perbaiki Angka** agar pengguna dapat
kembali ke form. - Sediakan kolom **Catatan Selisih** yang bersifat
opsional. - Setelah pengguna melanjutkan/konfirmasi, simpan data sesuai
alur user flow.

**Catatan penting:** User story menyatakan catatan bersifat opsional,
tetapi data tidak diizinkan disimpan sebelum pengguna memberikan catatan
opsional ketika terjadi selisih. Frasa ini perlu ditafsirkan bersama
product owner: apakah pengguna boleh menyimpan tanpa catatan, atau
catatan sebenarnya wajib saat selisih. Wireframe mempertahankan label
opsional sesuai user story dan menyediakan konfirmasi simpan sesuai user
flow.

------------------------------------------------------------------------

## 7. State dan validasi

  -----------------------------------------------------------------------
  State                   Kondisi                 Perilaku UI
  ----------------------- ----------------------- -----------------------
  Default                 Form baru dibuka        Empat input kosong dan
                                                  ringkasan belum
                                                  dihitung.

  Input nominal           Pengguna mengetik angka Sistem menerima angka
                                                  dan menampilkan format
                                                  rupiah.

  Input non-angka         Pengguna mengetik       Sistem menolak karakter
                          huruf/simbol yang tidak tersebut atau
                          diizinkan               menampilkan error
                                                  validasi.

  Belum lengkap           Satu atau lebih angka   Tampilkan validasi pada
                          belum diisi saat Simpan field yang belum diisi
                          Rekap ditekan           jika seluruh angka
                                                  diwajibkan.

  Input valid             Keempat nominal valid   Sistem menjalankan
                          dan hanya angka         perhitungan.

  Balance                 Hasil hitung sama       Tampilkan status
                          dengan Kas Akhir Aktual Balance / Sesuai.

  Ada selisih             Hasil hitung berbeda    Tampilkan nominal
                          dengan Kas Akhir Aktual selisih dan area
                                                  catatan opsional.

  Perbaiki angka          Pengguna memilih        Kembalikan pengguna ke
                          kembali ke form         empat input agar dapat
                                                  mengubah nominal.

  Konfirmasi simpan       Pengguna melanjutkan    Simpan data ke
                          setelah hasil           database.
                          ditampilkan             

  Berhasil disimpan       Database berhasil       Arahkan ke Dashboard /
                          menyimpan data          Riwayat.

  Gagal menyimpan         Terjadi kegagalan       Tampilkan pesan gagal
                          penyimpanan             dan pertahankan input
                                                  agar pengguna tidak
                                                  kehilangan data.
  -----------------------------------------------------------------------

### Contoh microcopy validasi

-   Input harus berupa angka.
-   Masukkan nominal Kas Awal.
-   Masukkan nominal Pemasukan.
-   Masukkan nominal Pengeluaran.
-   Masukkan nominal Kas Akhir Aktual.
-   Ada Selisih RpX.
-   Saldo Balance / Sesuai.
-   Rekap Daily Closing berhasil disimpan.
-   Rekap gagal disimpan. Silakan coba kembali.

*Pesan untuk field kosong dan kegagalan penyimpanan merupakan
rekomendasi UX; kondisi yang diwajibkan secara eksplisit oleh user story
adalah penolakan karakter non-angka, status Balance, dan peringatan
selisih.*

------------------------------------------------------------------------

## 8. Spesifikasi visual agar konsisten dengan desain SLIKU sebelumnya

  -----------------------------------------------------------------------
  Elemen                              Acuan desain
  ----------------------------------- -----------------------------------
  Sidebar                             Teal gelap dengan struktur navigasi
                                      yang sama seperti halaman SLIKU
                                      sebelumnya.

  Menu aktif                          Daily Closing menggunakan highlight
                                      hijau-teal lembut.

  Header                              Latar cream, judul halaman di kiri,
                                      notifikasi dan akun di kanan.

  Breadcrumb                          Beranda \> Daily Closing.

  Background                          Cream hangat dengan dekorasi lembut
                                      khas SLIKU.

  Warna utama                         Teal gelap untuk teks, ikon, dan
                                      tombol primer.

  Warna pendukung                     Cream, hijau lembut, dan aksen
                                      biru-teal.

  Card utama                          Putih, rounded corner, shadow
                                      lembut.

  Grid input                          Dua kolom pada desktop, dua baris.

  Input nominal                       Border tipis, rounded corner,
                                      prefix Rp di sisi kiri.

  Ikon field                          Ikon sederhana dengan aksen hijau
                                      lembut.

  Ringkasan perhitungan               Area/card dengan latar hijau-cream
                                      lembut dan border putus-putus
                                      halus.

  Status Balance                      Gunakan indikator sukses yang jelas
                                      dan teks "Saldo Balance / Sesuai".

  Status Selisih                      Gunakan indikator peringatan dan
                                      nominal selisih yang mudah
                                      ditemukan.

  Tombol primer                       Teal gelap dengan teks putih.

  Tombol sekunder                     Outline teal dengan latar
                                      cream/putih.

  Tipografi                           Ikuti keluarga font dan skala
                                      tipografi desain SLIKU sebelumnya.

  Maskot/dekorasi                     Pertahankan gaya ilustrasi dan
                                      dekorasi yang digunakan pada
                                      halaman dashboard SLIKU; jangan
                                      membuat identitas visual baru.
  -----------------------------------------------------------------------

**Prinsip konsistensi:** Pertahankan bentuk sidebar, header, akun,
background, warna, tipografi, card, radius, dan gaya tombol dari desain
US-05B sampai US-08. Pada US-09, perubahan utamanya adalah menu aktif
Daily Closing dan konten form pencatatan keuangan.

------------------------------------------------------------------------

## 9. Rekomendasi responsive

  -----------------------------------------------------------------------
  Perangkat                           Susunan
  ----------------------------------- -----------------------------------
  Desktop                             Sidebar penuh; empat input dalam
                                      grid 2 × 2; ringkasan di bawah
                                      form.

  Tablet                              Sidebar dipadatkan; grid 2 kolom
                                      jika lebar cukup, atau 1 kolom pada
                                      ruang terbatas.

  Mobile                              Sidebar menjadi navigasi ringkas;
                                      semua input disusun satu kolom;
                                      ringkasan dan tombol aksi berada di
                                      bawah input.
  -----------------------------------------------------------------------

Urutan konten pada mobile: 1. Header dan breadcrumb. 2. Judul dan
deskripsi. 3. Estimasi waktu. 4. Input Kas Awal. 5. Input Pemasukan. 6.
Input Pengeluaran. 7. Input Kas Akhir Aktual. 8. Ringkasan perhitungan.
9. Status Balance / Ada Selisih. 10. Catatan selisih jika diperlukan.
11. Tombol Batal / Simpan Rekap atau Konfirmasi Simpan.

------------------------------------------------------------------------

## 10. Rekomendasi UX dan handoff developer

-   Gunakan input nominal yang hanya menerima angka.
-   Tampilkan prefix **Rp** pada setiap field.
-   Gunakan pemformatan ribuan yang konsisten untuk memudahkan pembacaan
    nominal.
-   Rumus kalkulasi harus mengikuti ketentuan:
    `Kas Awal + Pemasukan - Pengeluaran`.
-   Bandingkan hasil kalkulasi dengan Kas Akhir Aktual.
-   Tampilkan status Balance jika kedua nilai sama.
-   Jika berbeda, tampilkan nominal selisih dan sediakan mekanisme
    memperbaiki angka atau menambahkan catatan.
-   Jangan menyimpan data sebelum validasi dan proses perbandingan
    selesai.
-   Berikan feedback yang jelas ketika data berhasil disimpan.
-   Setelah berhasil, arahkan pengguna ke Dashboard / Riwayat sesuai
    user flow.
-   Pertahankan nilai input ketika pengguna kembali untuk memperbaiki
    angka.
-   Hindari menambahkan field keuangan lain di luar empat angka utama
    tanpa persetujuan product owner.

------------------------------------------------------------------------

## 11. Hal yang perlu dikonfirmasi sebelum implementasi

1.  **Catatan selisih opsional atau wajib:** user story menyebut catatan
    opsional, tetapi juga menyatakan data belum diizinkan disimpan
    sebelum pengguna memberikan catatan opsional. Product owner perlu
    memastikan apakah pengguna boleh menyimpan selisih tanpa catatan.
2.  **Waktu kalkulasi:** user flow menyatakan sistem menghitung setelah
    tombol Simpan Rekap ditekan. Ringkasan pada desain awal dapat
    menampilkan rumus terlebih dahulu, sedangkan nilai hasil ditampilkan
    setelah validasi dan kalkulasi.
3.  **Format nominal:** tentukan apakah nilai nol diperbolehkan untuk
    setiap field dan bagaimana format angka negatif ditangani. User
    story hanya menyebut input angka.
4.  **Definisi selisih:** tentukan apakah UI menampilkan selisih sebagai
    nilai absolut atau membedakan kondisi kas aktual lebih besar/kecil
    dari perkiraan.
5.  **Tujuan setelah simpan:** user flow menyebut Dashboard / Riwayat.
    Pastikan tujuan akhir yang dipilih untuk implementasi.

------------------------------------------------------------------------

**Dokumen:** Wireframe US-09 --- Input Daily Closing (4 Angka Utama)\
**Acuan:** `user_story_us_09.md`, `user_flow_us_09.md`, catatan definisi
4 angka utama dari partner, dan desain visual US-09.
