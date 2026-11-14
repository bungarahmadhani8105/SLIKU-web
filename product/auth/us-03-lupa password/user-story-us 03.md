# US-03: Lupa Password

**Prioritas:** Must 
**Ukuran (T-Shirt Size):** S

## User Story
Sebagai pengguna (pemilik UMKM) yang lupa kata sandi, saya ingin melakukan permintaan reset password menggunakan email atau nomor HP yang terdaftar, agar saya bisa mendapatkan kembali akses ke akun SLIKU saya.

## Acceptance Criteria (Skenario Pengujian)
1. **Given** pengguna berada di halaman Lupa Password, **When** pengguna memasukkan email/nomor HP yang *tidak terdaftar* dan menekan tombol kirim, **Then** sistem menampilkan pesan error "Email/Nomor HP tidak ditemukan".
2. **Given** pengguna memasukkan email/nomor HP yang *sudah terdaftar*, **When** tombol kirim ditekan, **Then** sistem menampilkan notifikasi sukses "Instruksi pemulihan telah dikirim" dan mengirimkan tautan/OTP reset ke kontak tersebut.
3. **Given** pengguna menerima tautan/OTP reset, **When** pengguna memasukkan kata sandi baru dan menyimpannya, **Then** kata sandi di database diperbarui dan pengguna diarahkan ke halaman Login (US-02) dengan pesan sukses.