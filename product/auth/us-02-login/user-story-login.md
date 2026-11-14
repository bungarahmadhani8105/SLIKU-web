# US-02: Login ke Aplikasi

**Prioritas:** Must 
**Ukuran (T-Shirt Size):** S

## User Story
Sebagai pengguna (pemilik UMKM) yang sudah memiliki akun, saya ingin masuk ke dalam aplikasi menggunakan email/nomor HP dan kata sandi, agar saya bisa mengakses menu utama dan fitur-fitur SLIKU.

## Acceptance Criteria (Skenario Pengujian)
1. **Given** pengguna berada di halaman login, **When** pengguna memasukkan kredensial (email/nomor HP atau password) yang salah dan menekan "Masuk", **Then** sistem menolak akses dan menampilkan pesan error merah "Kredensial tidak cocok".
2. **Given** pengguna berada di halaman login, **When** pengguna memasukkan kredensial yang benar dan menekan "Masuk", **Then** sistem memvalidasi data dan mengarahkan pengguna ke halaman Beranda (Dashboard) utama aplikasi.
3. **Given** pengguna lupa kata sandi, **When** pengguna mengklik teks "Lupa Password?", **Then** pengguna diarahkan ke halaman Lupa Password (US-03).