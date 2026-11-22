# US-05: Input Identitas & Legalitas Usaha

**Prioritas:** Must 
**Ukuran (T-Shirt Size):** M

## User Story
Sebagai pengguna (pemilik UMKM) yang sudah login, saya ingin memasukkan informasi identitas usaha (nama, alamat) dan dokumen legalitas (seperti NIB), agar profil usaha saya lengkap dan tervalidasi di sistem SLIKU.

## Acceptance Criteria (Skenario Pengujian)
1. **Given** pengguna berada di halaman Profil Usaha, **When** pengguna membiarkan kolom wajib (seperti Nama Usaha atau NIB) kosong dan menekan "Simpan", **Then** sistem menampilkan pesan error "Kolom wajib tidak boleh kosong".
2. **Given** pengguna mengunggah dokumen legalitas, **When** format file salah (bukan PDF/JPG/PNG) atau ukuran lebih dari 5MB, **Then** sistem menolak unggahan dan menampilkan pesan "Format tidak didukung atau ukuran terlalu besar".
3. **Given** semua data diisi dengan benar dan dokumen valid, **When** tombol "Simpan" ditekan, **Then** data tersimpan ke database, sistem menampilkan notifikasi "Profil Usaha Berhasil Disimpan", dan pengguna diarahkan ke Dashboard.