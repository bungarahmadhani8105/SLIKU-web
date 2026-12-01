# Wireframe US-24 (2) --- Izin Akses Data

## 1. Informasi Fitur

-   **User Story:** US-24 --- Manajemen Akses di Consent Wallet
-   **Prioritas:** Must
-   **Ukuran:** M
-   **Lokasi fitur:** Beranda → Dropdown nama usaha "Warung Maju" →
    "Izin Akses Data"
-   **Bentuk tampilan:** Modal/pop-up di atas halaman Beranda, bukan
    halaman baru dan bukan menu sidebar.
-   **Keterkaitan:** Melanjutkan US-24 (1), yaitu pilihan "Izin Akses
    Data" yang muncul ketika pengguna menekan dropdown nama usaha.

### Tujuan

Pengguna dapat melihat pihak yang memiliki akses ke Paspor SLIKU dan
mencabut akses pihak tertentu. Setelah pencabutan dikonfirmasi, tautan
Paspor SLIKU milik penerima tersebut tidak dapat digunakan lagi.

------------------------------------------------------------------------

## 2. Struktur Wireframe

### A. Halaman Beranda sebagai latar belakang

-   Halaman Beranda tetap tampil seperti desain US-05A.
-   Sidebar, header, kartu dashboard, dan ilustrasi tidak berubah.
-   Ketika modal dibuka, halaman Beranda diberi overlay gelap.
-   Jangan memindahkan fitur ini ke sidebar atau ke bagian Credit
    Scoring.

### B. Modal utama: "Izin Akses Data"

**Header modal** - Ikon perisai/keamanan. - Judul: **Izin Akses Data** -
Deskripsi: "Kelola pihak yang memiliki izin untuk melihat Paspor SLIKU
Anda." - Tombol `X` untuk menutup modal.

**Informasi singkat** - Panel informasi: "Kontrol akses Paspor SLIKU" -
Keterangan: "Anda dapat melihat dan mencabut izin akses kapan saja."

**Ringkasan akses** - Total Penerima: jumlah seluruh penerima yang
tercatat. - Akses Aktif: jumlah penerima yang tautannya masih aktif. -
Angka harus berasal dari data sistem, bukan angka contoh yang ditulis
permanen.

**Daftar penerima**

Setiap baris/kartu penerima menampilkan: - Nama pihak penerima, misalnya
nama BPR atau bank. - Jenis data yang diizinkan, misalnya "Hanya Skor"
atau "Ringkasan Data". - Masa akses yang diberikan, misalnya "7 Hari"
atau "14 Hari". - Status akses, misalnya "Aktif" atau "Dicabut". -
Tombol **Cabut Akses** untuk penerima yang masih aktif.

Tombol "Cabut Akses" hanya tersedia/aktif pada penerima dengan status
**Aktif**. Untuk penerima yang sudah dicabut, tampilkan status "Dicabut"
dan jangan tampilkan tombol pencabutan aktif.

**Bagian bawah modal** - Tombol **Tutup** untuk menutup modal dan
kembali ke Beranda.

### C. Dialog konfirmasi pencabutan

Dialog ini muncul setelah pengguna menekan tombol **Cabut Akses** pada
salah satu penerima.

Isi dialog: - Ikon peringatan. - Judul: **Cabut Izin Akses?** - Pesan
yang menyebut nama penerima yang dipilih, misalnya: "Apakah Anda yakin
ingin mencabut akses Paspor SLIKU untuk BPR Sejahtera?" - Penjelasan:
"Setelah dicabut, pihak tersebut tidak dapat lagi membuka tautan Paspor
SLIKU Anda." - Tombol **Batal**. - Tombol **Ya, Cabut Akses**.

Dialog konfirmasi harus menampilkan nama penerima yang benar-benar
dipilih pengguna. Jangan selalu menggunakan nama contoh.

### D. Kondisi setelah pencabutan berhasil

Setelah pengguna menekan **Ya, Cabut Akses** dan sistem berhasil
memprosesnya: - Dialog konfirmasi ditutup. - Status penerima berubah
dari **Aktif** menjadi **Dicabut**. - Tautan unik Paspor SLIKU untuk
penerima tersebut dinonaktifkan. - Jumlah **Akses Aktif** berkurang
satu. - Jumlah **Total Penerima** tetap menunjukkan seluruh penerima
yang tercatat, termasuk yang sudah dicabut. - Tombol "Cabut Akses" pada
penerima tersebut tidak lagi tersedia. - Tampilkan notifikasi sukses:
**"Akses berhasil dicabut."** - Catat aktivitas pencabutan ke audit log
sesuai alur sistem.

Jika sistem gagal memproses pencabutan: - Jangan mengubah status menjadi
"Dicabut". - Tampilkan pesan gagal, misalnya **"Akses gagal dicabut.
Silakan coba lagi."** - Sediakan tindakan **Coba Lagi**. - Tautan tetap
aktif sampai pencabutan benar-benar berhasil.

### E. Kondisi belum ada penerima (Empty State)

Jika pengguna belum pernah membagikan Paspor SLIKU atau belum ada
penerima yang tercatat: - Tetap tampilkan modal "Izin Akses Data". -
Bagian ringkasan menunjukkan Total Penerima **0** dan Akses Aktif
**0**. - Tampilkan empty state: **"Belum ada pihak yang memiliki akses
Paspor SLIKU."** - Jangan tampilkan daftar penerima atau tombol "Cabut
Akses". - Sediakan tombol **Tutup**.

------------------------------------------------------------------------

## 3. Alur Penggunaan dari Awal sampai Selesai

### Alur utama

1.  Pengguna berada di halaman **Beranda**.
2.  Pengguna menekan dropdown nama usaha **"Warung Maju"** di pojok
    kanan atas.
3.  Sistem menampilkan menu dropdown, termasuk pilihan **"Izin Akses
    Data"**.
4.  Pengguna memilih **"Izin Akses Data"**.
5.  Sistem menampilkan modal utama **Izin Akses Data** di atas halaman
    Beranda.
6.  Sistem mengambil data penerima dan status akses dari database.
7.  Sistem menampilkan ringkasan jumlah penerima, jumlah akses aktif,
    serta daftar penerima.
8.  Pengguna memilih salah satu penerima yang berstatus **Aktif**, lalu
    menekan **Cabut Akses**.
9.  Sistem menampilkan dialog konfirmasi yang menyebut nama penerima
    terpilih.
10. Pengguna memilih salah satu tindakan:
    -   **Batal:** dialog konfirmasi ditutup. Tidak ada perubahan pada
        akses. Pengguna tetap berada di modal Izin Akses Data.
    -   **Ya, Cabut Akses:** sistem memproses pencabutan akses penerima
        tersebut.
11. Jika berhasil, sistem menonaktifkan tautan unik penerima, menyimpan
    status pencabutan, mencatat audit log, lalu memperbarui daftar dan
    ringkasan.
12. Sistem menampilkan notifikasi **"Akses berhasil dicabut."**
13. Pengguna dapat mencabut akses penerima lain, menutup modal, atau
    kembali menggunakan halaman Beranda.

### Diagram alur singkat

``` text
Beranda
  |
  v
Tekan dropdown “Warung Maju”
  |
  v
Pilih “Izin Akses Data”
  |
  v
Modal Izin Akses Data terbuka
  |
  v
Sistem memuat daftar penerima
  |
  +---- Tidak ada penerima ----> Tampilkan Empty State
  |                                  |
  |                                  v
  |                                Tutup
  |
  +---- Ada penerima -------> Tampilkan daftar penerima
                                 |
                                 v
                       Pilih “Cabut Akses”
                                 |
                                 v
                       Dialog konfirmasi tampil
                                 |
                    +------------+------------+
                    |                         |
                  Batal                Ya, Cabut Akses
                    |                         |
                    v                         v
             Tutup dialog              Sistem memproses
             Akses tetap aktif                |
                                              v
                                      Apakah berhasil?
                                       /           \
                                     Tidak          Ya
                                      |              |
                                      v              v
                                Tampilkan gagal   Nonaktifkan tautan
                                + Coba Lagi       Simpan status REVOKED
                                                  Catat audit log
                                                        |
                                                        v
                                               Perbarui daftar & angka
                                                        |
                                                        v
                                               Tampilkan notifikasi sukses
```

------------------------------------------------------------------------

## 4. Perilaku Sistem yang Perlu Dipahami Vibe Coder

### Saat modal dibuka

-   Ambil daftar penerima yang terkait dengan akun/usaha pengguna yang
    sedang aktif.
-   Tampilkan data aktual dari database.
-   Hitung Total Penerima dan Akses Aktif berdasarkan data tersebut.
-   Jangan menggunakan data contoh pada desain sebagai data permanen.

### Saat tombol "Cabut Akses" ditekan

-   Buka dialog konfirmasi.
-   Simpan konteks penerima yang dipilih agar tindakan pencabutan tidak
    salah sasaran.
-   Belum ada perubahan akses sebelum pengguna menekan **Ya, Cabut
    Akses**.

### Saat pengguna mengonfirmasi

-   Kirim permintaan pencabutan untuk penerima/tautan yang dipilih.
-   Nonaktifkan tautan unik Paspor SLIKU yang terkait dengan penerima
    tersebut.
-   Simpan status pencabutan (misalnya `REVOKED`) dan waktu pencabutan.
-   Catat aktivitas ke audit log.
-   Setelah server menyatakan berhasil, perbarui tampilan modal.

### Saat modal ditutup

-   Tutup modal dan overlay.
-   Pengguna kembali melihat halaman Beranda seperti sebelum modal
    dibuka.
-   Jangan mengubah menu sidebar atau layout dashboard.

------------------------------------------------------------------------

## 5. Contoh Data untuk Tampilan (Hanya Ilustrasi)

  Penerima        Jenis Data       Masa Akses   Status
  --------------- ---------------- ------------ --------
  BPR Sejahtera   Hanya Skor       7 Hari       Aktif
  Bank Mitra      Ringkasan Data   14 Hari      Aktif

Contoh di atas hanya untuk membantu memahami tampilan. Nama penerima,
jenis data, masa akses, dan status harus menggunakan data yang
benar-benar tersimpan untuk akun pengguna.

------------------------------------------------------------------------

## 6. Aturan dan Catatan Penting

1.  US-24 (2) adalah modal yang dibuka dari menu "Izin Akses Data" pada
    dropdown nama usaha di Beranda.
2.  Jangan membuat halaman sidebar baru bernama "Consent Wallet" atau
    "Izin Akses Data".
3.  Pertahankan desain dashboard SLIKU yang sudah ada: sidebar teal
    gelap, warna putih/krem, aksen hijau-toska, tipografi, ikon, dan
    gaya card.
4.  Modal utama dan dialog konfirmasi harus konsisten dengan desain
    US-21, US-22, dan US-23.
5.  Pencabutan akses berlaku untuk penerima yang dipilih saja, bukan
    seluruh penerima.
6.  Setelah akses dicabut, tautan penerima tersebut tidak boleh lagi
    dapat membuka Paspor SLIKU.
7.  Jangan menghapus riwayat penerima yang sudah dicabut; tampilkan
    status "Dicabut" agar pengguna tetap dapat melihat riwayat akses.
8.  Jika pengguna membatalkan konfirmasi, akses harus tetap aktif dan
    tidak ada perubahan data.
9.  Berikan feedback untuk kondisi berhasil maupun gagal.
10. Angka dan daftar penerima harus dinamis berdasarkan data sistem,
    bukan hard-coded.

------------------------------------------------------------------------

## 7. Kriteria Selesai Implementasi

-   [ ] Menu "Izin Akses Data" dapat dibuka dari dropdown nama usaha di
    Beranda.
-   [ ] Modal menampilkan daftar penerima yang memiliki akses ke Paspor
    SLIKU.
-   [ ] Ringkasan Total Penerima dan Akses Aktif sesuai dengan data
    aktual.
-   [ ] Empty state tampil jika belum ada penerima.
-   [ ] Tombol "Cabut Akses" membuka dialog konfirmasi untuk penerima
    yang dipilih.
-   [ ] Tombol "Batal" menutup dialog tanpa mengubah status akses.
-   [ ] Tombol "Ya, Cabut Akses" menonaktifkan tautan penerima yang
    dipilih jika proses berhasil.
-   [ ] Status penerima berubah menjadi "Dicabut" setelah berhasil.
-   [ ] Ringkasan dan daftar penerima diperbarui setelah pencabutan.
-   [ ] Notifikasi berhasil atau gagal ditampilkan sesuai hasil proses.
-   [ ] Modal dapat ditutup dan pengguna kembali ke Beranda tanpa
    perubahan layout dashboard.
