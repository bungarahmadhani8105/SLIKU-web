# US-07: Edit Detail Profil Usaha

**Prioritas:** Must 
**Ukuran (T-Shirt Size):** S

## User Story
Sebagai pengguna (pemilik UMKM), saya ingin mengubah atau memperbarui detail profil usaha saya (seperti nama, alamat, atau dokumen legalitas), agar data bisnis yang terdaftar di aplikasi SLIKU selalu akurat dan *up-to-date*.

## Acceptance Criteria (Skenario Pengujian)
1. **Given** pengguna berada di halaman Profil Usaha, **When** pengguna menekan tombol "Edit Profil", **Then** sistem menampilkan form yang sudah terisi dengan data usaha saat ini (data yang sudah ada sebelumnya).
2. **Given** pengguna mengubah data, **When** pengguna mengosongkan kolom wajib (misal: Nama Usaha) dan menekan "Simpan", **Then** sistem menolak perubahan dan menampilkan pesan error "Kolom wajib tidak boleh kosong".
3. **Given** pengguna selesai memperbarui data dengan format yang valid, **When** tombol "Simpan Perubahan" ditekan, **Then** data terbaru di-update ke dalam database, sistem menampilkan notifikasi "Profil berhasil diperbarui", dan pengguna diarahkan kembali ke halaman detail Profil.