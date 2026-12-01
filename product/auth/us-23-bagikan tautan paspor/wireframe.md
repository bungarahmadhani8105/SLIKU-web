# Wireframe US-23 --- Bagikan Tautan Paspor SLIKU

**Prioritas:** Should\
**Ukuran:** S\
**Jenis tampilan:** Pop-up/modal pada halaman Credit Scoring

## 1. Ringkasan fitur

US-23 memungkinkan pengguna menyalin tautan unik Paspor SLIKU atau
membagikannya melalui aplikasi lain setelah Paspor berhasil dibuat dan
persetujuan berbagi pada US-22 selesai.

**US-23 bukan halaman baru dan bukan menu sidebar baru.** Fitur ini
berupa modal di atas halaman **Credit Scoring**, mengikuti desain Paspor
SLIKU sebelumnya.

## 2. User story

Sebagai pengguna, saya ingin menyalin *link* Paspor SLIKU, agar saya
bisa mengirimkannya ke BPR/Bank via WhatsApp.

## 3. Acceptance criteria

**Given** Paspor ter-generate, **When** tombol **Copy Link** ditekan,
**Then** tautan unik tersalin ke *clipboard*.

User flow juga mencakup pilihan **Bagikan** yang membuka *native share
sheet* Android/iOS. Karena itu, wireframe menyediakan dua aksi: **Copy
Link** dan **Bagikan Lainnya**.

## 4. Hubungan dengan user flow sebelumnya

Alur fitur harus tersambung sebagai berikut:

1.  **US-20 --- Generate Paspor SLIKU:** Paspor berhasil dibuat dan
    preview tersedia.
2.  **US-21 --- Tentukan Ruang Lingkup Berbagi:** Pengguna memilih
    penerima, jenis data, dan batas waktu akses.
3.  **US-22 --- Setujui Izin Berbagi Data (Consent):** Pengguna
    menyetujui pernyataan persetujuan. Jika dibatalkan, proses berbagi
    tidak dilanjutkan.
4.  **US-23 --- Bagikan Tautan Paspor:** Setelah consent berhasil
    disimpan dan tautan berbagi tersedia, sistem menampilkan modal
    tautan Paspor.

**Titik masuk US-23:** proses berbagi yang dilanjutkan setelah US-22
berhasil. Modal ditampilkan pada konteks halaman Credit Scoring/Paspor
SLIKU.

**Titik keluar:** setelah pengguna menyalin tautan atau menyelesaikan
aksi berbagi melalui aplikasi pilihan, pengguna dapat menutup modal dan
kembali ke halaman sebelumnya.

## 5. Struktur halaman dan modal

### 5.1 Latar belakang

-   Gunakan halaman **Credit Scoring** sebagai halaman induk.
-   Item **Credit Scoring** pada sidebar berada dalam keadaan aktif.
-   Pertahankan sidebar, header, identitas usaha, ilustrasi/mascot,
    warna, tipografi, dan elemen halaman Credit Scoring sesuai desain
    SLIKU yang telah disetujui.
-   Jangan mengaktifkan menu **Beranda** atau **Profil Usaha** sebagai
    konteks fitur ini.
-   Beri latar belakang overlay gelap/transparan ketika modal terbuka.
-   Jangan membuat halaman baru atau menambahkan item navigasi baru.

### 5.2 Wireframe modal

``` text
┌──────────────────────────────────────────────────────────────┐
│                                                              │
│  [Ikon Share]  Bagikan Tautan Paspor                    [ X ]│
│                Paspor SLIKU Anda siap dibagikan.             │
│                Salin tautan atau bagikan melalui             │
│                aplikasi pilihan Anda.                        │
│                                                              │
│  Tautan Unik Paspor                                          │
│  ┌──────────────────────────────────────────────────────┐    │
│  │ https://.../s/{token}                         [Copy]  │    │
│  └──────────────────────────────────────────────────────┘    │
│                                                              │
│  [✓] Tautan aktif                                            │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐    │
│  │                 [Ikon Copy] Copy Link                 │    │
│  └──────────────────────────────────────────────────────┘    │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐    │
│  │              [Ikon Share] Bagikan Lainnya             │    │
│  └──────────────────────────────────────────────────────┘    │
│                                                              │
│  Tautan dapat dibagikan melalui WhatsApp, Email,             │
│  Telegram, dan aplikasi lainnya.                             │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

### 5.3 Komponen modal

  -----------------------------------------------------------------------
  Komponen                            Isi/perilaku
  ----------------------------------- -----------------------------------
  Ikon header                         Ikon berbagi (*share*)

  Judul                               **Bagikan Tautan Paspor**

  Deskripsi                           "Paspor SLIKU Anda siap dibagikan.
                                      Salin tautan atau bagikan melalui
                                      aplikasi pilihan Anda."

  Tombol tutup                        Ikon **X** di kanan atas untuk
                                      menutup modal

  Label tautan                        **Tautan Unik Paspor**

  Field tautan                        Menampilkan URL unik dari sistem;
                                      dapat diseleksi untuk disalin
                                      manual

  Status tautan                       Menampilkan status aktif jika
                                      tautan masih berlaku

  Tombol utama                        **Copy Link**

  Tombol sekunder                     **Bagikan Lainnya**

  Helper text                         "Tautan dapat dibagikan melalui
                                      WhatsApp, Email, Telegram, dan
                                      aplikasi lainnya."
  -----------------------------------------------------------------------

URL pada wireframe hanya contoh struktur. Jangan gunakan URL contoh
sebagai tautan produksi. URL harus berasal dari token tautan berbagi
yang dibuat sistem.

## 6. Interaksi dan state

### 6.1 Saat modal pertama kali terbuka

-   Sistem menampilkan URL unik yang terkait dengan konfigurasi berbagi
    dari US-21 dan persetujuan US-22.
-   Kedua tombol aksi tersedia selama tautan aktif dan proses pembuatan
    tautan berhasil.
-   Tampilkan status tautan sesuai masa akses yang dipilih pengguna pada
    US-21.
-   Jangan membuat konfigurasi penerima, jenis data, atau masa akses
    baru di US-23. Konfigurasi tersebut berasal dari US-21.

### 6.2 Aksi Copy Link

1.  Pengguna menekan **Copy Link**.
2.  Sistem menyalin URL unik Paspor ke clipboard perangkat.
3.  Jika berhasil:
    -   Tampilkan toast: **"Tautan Paspor berhasil disalin."**
    -   Tombol dapat berubah sementara menjadi **"Tersalin ✓"**.
    -   Catat aktivitas penyalinan tautan sesuai user flow.
4.  Jika gagal:
    -   Tampilkan pesan: **"Tautan belum berhasil disalin. Silakan salin
        tautan secara manual."**
    -   Pastikan URL tetap terlihat dan dapat diseleksi pengguna.

**Catatan implementasi:** aksi salin harus benar-benar menggunakan
kemampuan clipboard perangkat/browser. Jangan hanya mengubah label
tombol tanpa menyalin URL.

### 6.3 Aksi Bagikan Lainnya

1.  Pengguna menekan **Bagikan Lainnya**.
2.  Sistem memanggil *native share sheet* perangkat (Android/iOS) jika
    didukung.
3.  Pengguna memilih aplikasi, misalnya WhatsApp, Email, atau Telegram.
4.  Sistem meneruskan tautan Paspor ke aplikasi yang dipilih.
5.  Catat aktivitas berbagi sesuai user flow.

Jika *native share sheet* tidak didukung, sediakan fallback yang
memungkinkan pengguna menyalin tautan melalui **Copy Link**. Jangan
menampilkan klaim bahwa tautan sudah terkirim jika sistem hanya berhasil
membuka menu berbagi.

### 6.4 Menutup modal

-   Tombol **X** menutup modal.
-   Setelah modal ditutup, pengguna kembali ke halaman induk pada
    konteks Credit Scoring/Paspor SLIKU.
-   Menutup modal tidak menghapus tautan yang sudah dibuat dan tidak
    membatalkan consent yang telah disimpan.

## 7. Validasi dan kondisi sistem

  -----------------------------------------------------------------------
  Kondisi                             Perilaku yang diharapkan
  ----------------------------------- -----------------------------------
  Tautan berhasil dibuat dan masih    Tampilkan URL dan kedua opsi
  aktif                               berbagi

  Copy Link berhasil                  Tampilkan toast berhasil dan state
                                      tombol "Tersalin"

  Copy Link gagal                     Tampilkan pesan gagal dan izinkan
                                      salin manual

  Native Share Sheet tersedia         Buka menu berbagi bawaan perangkat

  Native Share Sheet tidak tersedia   Berikan fallback Copy Link

  Tautan kedaluwarsa/tidak aktif      Jangan tampilkan status aktif; beri
                                      informasi bahwa tautan tidak lagi
                                      berlaku dan arahkan pengguna
                                      mengikuti proses pembuatan tautan
                                      yang sesuai

  Data tautan gagal dimuat            Tampilkan pesan gagal memuat dan
                                      opsi coba lagi; jangan menampilkan
                                      URL palsu
  -----------------------------------------------------------------------

## 8. Aturan data dan keamanan

-   Gunakan tautan unik yang dihasilkan backend untuk sesi berbagi
    Paspor yang sudah disetujui.
-   Jangan menaruh data finansial atau informasi pribadi secara langsung
    di dalam URL.
-   URL harus mengarah ke halaman akses Paspor yang menerapkan
    konfigurasi penerima, jenis data, dan batas waktu dari US-21.
-   Jangan membuat token statis atau menggunakan URL dummy pada
    implementasi produksi.
-   Jangan mengubah ruang lingkup berbagi dari modal US-23.
-   Catat aktivitas Copy Link dan Bagikan sesuai mekanisme pencatatan
    aktivitas pada user flow.
-   Beri umpan balik bahwa tautan tersalin atau menu berbagi terbuka;
    jangan mengasumsikan penerima sudah membuka tautan.

## 9. Panduan visual SLIKU

Pertahankan konsistensi dengan desain US-21 dan US-22:

-   **Konteks halaman:** Credit Scoring, bukan Beranda atau Profil
    Usaha.
-   **Modal:** panel putih, sudut membulat, bayangan lembut, dan overlay
    pada latar.
-   **Warna utama:** dark teal untuk tombol utama dan teks penting;
    teal/mint untuk ikon, aksen, dan status.
-   **Tipografi:** gunakan keluarga dan hierarki tipografi yang sama
    dengan halaman Credit Scoring serta modal sebelumnya.
-   **Ikon:** gunakan ikon sederhana dan konsisten untuk tautan, salin,
    berbagi, dan tutup.
-   **Tombol:** Copy Link menjadi aksi utama; Bagikan Lainnya menjadi
    aksi sekunder.
-   **Layout:** modal ringkas sesuai ukuran fitur S; utamakan
    keterbacaan URL dan kejelasan dua aksi.

Jangan mengubah struktur sidebar, header, atau komponen halaman Credit
Scoring yang sudah ada.

## 10. Batasan implementasi untuk Vibe Code

1.  Implementasikan US-23 sebagai **modal/popup**, bukan halaman baru.
2.  Modal muncul setelah proses US-22 berhasil dan tautan berbagi
    tersedia.
3.  Tempatkan modal di atas halaman **Credit Scoring** dengan sidebar
    Credit Scoring aktif.
4.  Jangan membuat menu sidebar baru atau memindahkan fitur ke Profil
    Usaha.
5.  Ambil URL dari data tautan berbagi yang dibuat sistem; jangan
    hardcode URL contoh.
6.  Implementasikan Copy Link dengan clipboard API yang sesuai dan
    tampilkan state berhasil/gagal.
7.  Implementasikan Bagikan Lainnya dengan native share sheet jika
    tersedia, beserta fallback.
8.  Pertahankan konfigurasi penerima, jenis data, dan masa akses dari
    US-21.
9.  Jangan menyatakan tautan telah dikirim kepada penerima hanya karena
    pengguna membuka native share sheet.
10. Pertahankan seluruh gaya visual SLIKU dan konsistensi dengan US-21
    serta US-22.

------------------------------------------------------------------------

**Ringkasan untuk Vibe Code:** US-23 adalah modal lanjutan dari alur
Paspor SLIKU (US-20 → US-21 → US-22 → US-23). Modal **Bagikan Tautan
Paspor** muncul di atas halaman **Credit Scoring** setelah consent
berhasil. Pengguna dapat menyalin URL unik melalui **Copy Link** atau
membuka *native share sheet* melalui **Bagikan Lainnya**. Tidak ada
halaman atau menu sidebar baru.
