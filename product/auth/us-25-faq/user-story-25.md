# US-25: Halaman FAQ (Pertanyaan yang Sering Diajukan)

**Prioritas:** Could  
**Ukuran (T-Shirt Size):** S

## User Story
Sebagai pengguna (pelaku UMKM maupun pengunjung umum), saya ingin mengakses halaman Pertanyaan yang Sering Diajukan (FAQ) yang terstruktur, agar saya bisa menemukan jawaban mandiri terkait cara kerja SLIKU (seperti Paspor SLIKU, Daily Closing, Skor, dan Keamanan Data) tanpa harus menunggu balasan dari tim dukungan.

## Acceptance Criteria (Skenario Pengujian)
1. **Given** pengguna berada di aplikasi atau web SLIKU (baik sebelum maupun sesudah login), **When** pengguna menekan menu/tautan FAQ, **Then** sistem menampilkan halaman dengan judul "Pertanyaan yang Sering Diajukan", teks pengantar beserta tautan ke halaman Kontak, dan 11 daftar pertanyaan utama dalam kondisi tertutup (*collapsed*).
2. **Given** pengguna berada di halaman FAQ, **When** pengguna mengklik salah satu item pertanyaan, **Then** sistem membuka bagian *accordion* dan menampilkan detail jawaban yang sesuai untuk pertanyaan tersebut.
3. **Given** pengguna membaca jawaban yang memuat tautan internal (seperti halaman *Kontak*, *Daily Closing*, *Skor*, *Kebijakan Privasi*, *Consent Wallet*, atau *Lupa Kata Sandi*), **When** pengguna mengklik tautan tersebut, **Then** sistem mengarahkan pengguna ke halaman tujuan (atau meminta login terlebih dahulu jika halaman tersebut membutuhkan akses akun).
4. **Given** pengguna belum menemukan jawaban yang dicari pada daftar pertanyaan, **When** pengguna mengklik tautan "halaman Kontak" pada teks pengantar, **Then** sistem mengarahkan pengguna ke halaman Kontak.

## Konten Halaman FAQ

**Judul Halaman:**  
Pertanyaan yang Sering Diajukan

**Pengantar:**  
Belum menemukan jawaban yang kamu cari? Cek di sini dulu. Kalau masih bingung, hubungi kami lewat halaman Kontak.

**Daftar Pertanyaan & Jawaban:**
1. **Apa itu SLIKU?** SLIKU adalah aplikasi yang membantu pelaku UMKM mencatat keuangan usaha setiap hari, lalu mengubahnya menjadi skor kesehatan usaha. Skor ini bisa kamu jadikan bukti saat mengajukan pembiayaan.
2. **Siapa yang cocok menggunakan SLIKU?** Pemilik usaha kecil dan menengah yang ingin merapikan catatan keuangan dan membangun rekam jejak usaha, termasuk yang belum punya pembukuan formal.
3. **Apa itu Paspor SLIKU?** Paspor SLIKU adalah ringkasan profil dan kondisi keuangan usahamu. Kamu bisa membagikannya lewat tautan kepada pihak yang kamu pilih, misalnya pemberi pembiayaan. Kamu yang menentukan siapa yang boleh melihat dan data apa saja yang ditampilkan.
4. **Apa itu Daily Closing dan bagaimana caranya?** Daily Closing adalah pencatatan penutup harian untuk empat angka utama usahamu: **[isi keempat angka sesuai aplikasi]**. Caranya: buka Beranda, pilih Daily Closing, isi angka hari itu, unggah bukti jika ada, lalu simpan dan konfirmasi. Cukup beberapa menit setiap hari.
5. **Bagaimana skor dan grade dihitung?** Skor dihitung dari lima faktor yang mencerminkan kondisi usahamu. Rincian tiap faktor bisa kamu lihat di halaman Skor. Grade adalah penilaian ringkas dari skor tersebut supaya mudah dipahami.
6. **Apa itu level Data Confidence?** Level ini menunjukkan seberapa lengkap dan dapat dipercaya data di balik skormu. Semakin rutin kamu mencatat dan melampirkan bukti, semakin tinggi tingkat kepercayaannya.
7. **Apakah skor SLIKU menjamin pembiayaan disetujui?** Tidak. Skor dan Paspor SLIKU membantu menunjukkan kondisi usahamu dengan lebih jelas, tetapi keputusan pembiayaan sepenuhnya ada pada pihak pemberi pembiayaan.
8. **Apakah data saya aman?** Data usahamu hanya digunakan untuk tujuan yang dijelaskan di Kebijakan Privasi. Pihak lain hanya bisa melihat datamu jika kamu memberi izin lewat fitur consent, dan izin itu bisa kamu cabut kapan saja.
9. **Bagaimana cara membagikan dan mencabut izin akses data?** Untuk membagikan: buat tautan Paspor, tentukan data apa yang boleh dilihat, lalu setujui izinnya. Untuk mencabut: buka Consent Wallet, pilih izin yang aktif, lalu cabut aksesnya.
10. **Apa itu Rencana Perbaikan 30 Hari?** Panduan langkah praktis untuk meningkatkan skor usahamu selama 30 hari, disusun berdasarkan faktor yang masih lemah.
11. **Saya lupa kata sandi, bagaimana?** Di halaman Masuk, pilih Lupa Kata Sandi, masukkan email yang terdaftar, lalu ikuti petunjuk yang dikirim ke email tersebut.

*(Catatan: Pastikan bagian `[isi keempat angka sesuai aplikasi]` pada poin ke-4 sudah dilengkapi sesuai metrik di aplikasi sebelum rilis).*