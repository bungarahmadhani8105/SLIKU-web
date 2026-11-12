# US-01: Registrasi Akun Baru

**Prioritas:** Must 
**Ukuran (T-Shirt Size):** M

## User Story
Sebagai pemilik UMKM, saya ingin mendaftar akun menggunakan nomor HP atau email, agar saya memiliki akses aman ke dalam aplikasi SLIKU.

## Acceptance Criteria (Skenario Pengujian)
1. **Given** form registrasi terbuka, **When** format email/nomor HP tidak valid, **Then** muncul pesan error format salah (contoh: kotak input berwarna merah).
2. **Given** data valid diisi dan OTP dimasukkan, **When** tombol "Daftar" ditekan, **Then** akun berhasil dibuat di database dan sistem mengarahkan pengguna ke halaman login.