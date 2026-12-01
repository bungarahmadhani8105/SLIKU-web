# US-27: Halaman Cara Kerja SLIKU (Alur / Journey)

**Prioritas:** Could  
**Ukuran (T-Shirt Size):** S

## User Story
Sebagai pengunjung atau calon pengguna SLIKU (pelaku UMKM), saya ingin melihat panduan langkah demi langkah mengenai cara kerja SLIKU dari awal pendaftaran hingga membagikan Paspor SLIKU, agar saya memahami alur penggunaan dan manfaat aplikasi ini sebelum mulai mendaftar.

## Acceptance Criteria (Skenario Pengujian)
1. **Given** pengguna berada di aplikasi atau web SLIKU (baik sebelum maupun sesudah login), **When** pengguna mengakses menu/tautan "Cara Kerja SLIKU" (Alur/Journey), **Then** sistem menampilkan halaman dengan judul **"Cara Kerja SLIKU"**, teks pengantar, 7 tahapan perjalanan pengguna secara berurutan, dan tombol ajakan (CTA) **"Mulai Sekarang"**.
2. **Given** pengguna menggulir halaman ke bawah untuk membaca tahapan, **When** setiap langkah ditampilkan, **Then** nomor urut (Langkah 1 hingga Langkah 7), judul langkah, dan deskripsi penjelasannya terlihat jelas, berurutan, serta responsif di layar mobile maupun desktop.
3. **Given** pengguna yang *belum login* berada di halaman Cara Kerja SLIKU, **When** pengguna menekan tombol CTA **"Mulai Sekarang"**, **Then** sistem mengarahkan pengguna ke halaman Pendaftaran/Registrasi akun SLIKU.
4. **Given** pengguna yang *sudah login* berada di halaman Cara Kerja SLIKU, **When** pengguna menekan tombol CTA **"Mulai Sekarang"**, **Then** sistem mengarahkan pengguna langsung ke halaman Beranda / Dashboard aplikasi.

## Konten Halaman Cara Kerja SLIKU

**Judul Halaman:**  
Cara Kerja SLIKU

**Pengantar:**  
Dari catatan harian sampai bukti usaha yang bisa dipercaya, begini perjalananmu bersama SLIKU.

**Tahapan Perjalanan (Langkah 1 – 7):**
1. **Langkah 1: Daftar**  
   Buat akun dalam hitungan menit. Kamu cukup menyiapkan email dan kata sandi.
2. **Langkah 2: Kenalkan Usahamu**  
   Isi identitas dan legalitas usaha, lalu pilih tujuan penggunaanmu. Ini membantu SLIKU memahami usahamu.
3. **Langkah 3: Catat Setiap Hari**  
   Lakukan Daily Closing di akhir hari dan unggah bukti transaksi bila ada. Cukup beberapa menit, tetapi dampaknya besar dalam jangka panjang.
4. **Langkah 4: Lihat Skor dan Grade**  
   Setelah data terkumpul, kamu bisa melihat skor, grade, dan tren arus kas 30 harimu.
5. **Langkah 5: Perbaiki dengan Rencana 30 Hari**  
   Ikuti langkah-langkah praktis untuk menaikkan skor, mulai dari faktor yang paling perlu diperbaiki.
6. **Langkah 6: Buat Paspor SLIKU**  
   Rangkum profil dan kondisi usahamu dalam satu Paspor yang rapi dan siap dibagikan.
7. **Langkah 7: Bagikan dengan Izinmu**  
   Pilih siapa yang boleh melihat, tentukan data apa saja, dan cabut aksesnya kapan pun kamu mau.

**Tombol Ajakan (CTA):**  
`Mulai Sekarang`