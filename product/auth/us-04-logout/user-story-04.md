# US-04: Logout dari Aplikasi

**Prioritas:** Must
**Ukuran (T-Shirt Size):** S

## User Story
Sebagai pengguna (pemilik UMKM), saya ingin keluar (logout) dari akun saya, agar data toko dan informasi pribadi saya tetap aman ketika aplikasi tidak digunakan atau dipinjam orang lain.

## Acceptance Criteria (Skenario Pengujian)
1. **Given** pengguna sedang login dan berada di dalam aplikasi, **When** pengguna menekan tombol "Logout" (Keluar), **Then** sesi pengguna diakhiri dan sistem mengarahkan kembali ke halaman Login (US-02).
2. **Given** pengguna sudah berhasil logout, **When** pengguna mencoba menekan tombol "Back" (kembali) pada browser atau mencoba mengakses link dashboard secara langsung, **Then** sistem menolak akses dan tetap menampilkan halaman Login.