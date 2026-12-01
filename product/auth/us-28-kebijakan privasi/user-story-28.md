# US-28: Halaman Kebijakan Privasi

**Prioritas:** Must  
**Ukuran (T-Shirt Size):** S

## User Story
Sebagai pengguna (pelaku UMKM) atau pengunjung aplikasi SLIKU, saya ingin membaca dokumen Kebijakan Privasi yang jelas dan transparan mengenai jenis data yang dikumpulkan, tujuan penggunaan, cara penyimpanan, serta hak kontrol saya atas data tersebut, agar saya merasa aman saat mencatat data keuangan usaha dan membagikannya melalui Paspor SLIKU.

## Acceptance Criteria (Skenario Pengujian)
1. **Given** pengguna berada di aplikasi atau web SLIKU (baik di halaman Registrasi/Login, *Footer*, maupun menu Pengaturan/FAQ), **When** pengguna menekan tautan **"Kebijakan Privasi"**, **Then** sistem menampilkan halaman Kebijakan Privasi yang memuat tanggal pembaruan terakhir ("30 November 2026") dan seluruh 9 poin kebijakan secara lengkap.
2. **Given** pengguna membaca poin ke-4 (*Berbagi Data dan Persetujuan*), **When** pengguna mengklik tautan fitur **Consent Wallet** (jika dijadikan tautan interaktif), **Then** sistem mengarahkan pengguna ke halaman Consent Wallet (atau meminta login terlebih dahulu jika pengguna belum masuk ke akun).
3. **Given** pengguna membaca poin ke-9 (*Hubungi Kami*), **When** pengguna mengklik alamat email **sliku@gmail.com**, **Then** sistem membuka aplikasi/klien email bawaan perangkat pengguna dengan alamat tujuan otomatis terisi `sliku@gmail.com`.
4. **Given** halaman Kebijakan Privasi ditampilkan kepada pengguna, **When** bagian poin ke-5 (*Penyimpanan dan Keamanan*) dibaca, **Then** informasi penyedia penyimpanan (server cloud terenkripsi pihak ketiga) dan periode retensi data (30 hari setelah akun dihapus) tampil dengan jelas tanpa placeholder kosong.

## Konten Halaman Kebijakan Privasi

**Judul Halaman:**  
Kebijakan Privasi

**Tanggal Pembaruan:**  
Terakhir diperbarui: 30 November 2026

**Isi Kebijakan:**

1. **Pendahuluan**  
   SLIKU menghargai privasi dan data usahamu. Kebijakan ini menjelaskan data apa yang kami kumpulkan, untuk apa digunakan, dan bagaimana kamu mengendalikannya.

2. **Data yang Kami Kumpulkan**  
   * **Data akun:** nama, email, dan kata sandi (disimpan dalam bentuk terenkripsi).
   * **Data usaha:** identitas dan legalitas usaha, profil usaha, serta logo atau foto profil.
   * **Data keuangan:** angka Daily Closing, riwayat transaksi, dan bukti yang kamu unggah.
   * **Data penggunaan:** aktivitas dasar di aplikasi untuk menjaga dan memperbaiki layanan.

3. **Tujuan Penggunaan Data**  
   * Menyediakan fitur SLIKU, seperti pencatatan, skor, grade, dan Paspor SLIKU.
   * Menampilkan rekomendasi perbaikan usaha.
   * Menjaga keamanan akun dan layanan.
   * Kami tidak menjual datamu kepada pihak mana pun.

4. **Berbagi Data dan Persetujuan (Consent)**  
   Datamu tidak dibagikan kepada pihak lain tanpa persetujuanmu. Saat kamu membagikan Paspor SLIKU, kamu menentukan ruang lingkup data dan memberikan izin secara eksplisit. Semua izin aktif bisa dilihat dan dicabut di Consent Wallet.

5. **Penyimpanan dan Keamanan**  
   Data disimpan di server cloud terenkripsi milik penyedia layanan infrastruktur pihak ketiga selama akunmu aktif dan paling lama 30 hari setelah akun dihapus. Kami menerapkan langkah pengamanan yang wajar untuk melindungi datamu.

6. **Hak Kamu**  
   Kamu berhak mengakses, memperbarui, dan meminta penghapusan datamu, serta mencabut persetujuan berbagi data kapan saja.

7. **Anak di Bawah Umur**  
   SLIKU ditujukan bagi pelaku usaha dewasa. Kami tidak dengan sengaja mengumpulkan data dari anak di bawah umur.

8. **Perubahan Kebijakan**  
   Jika kebijakan ini berubah, kami akan memperbarui tanggal di atas dan memberi tahu pengguna melalui aplikasi.

9. **Hubungi Kami**  
   Pertanyaan tentang data pribadimu bisa dikirim ke **sliku@gmail.com**.

*(Catatan untuk tim: Ini adalah draf awal, bukan nasihat hukum. Review dulu bersama mentor atau pihak yang paham hukum sebelum dipublikasikan).*