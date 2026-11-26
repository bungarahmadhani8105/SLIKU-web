# US-08: Update Foto Profil / Logo Usaha

**Prioritas:** Should 
**Ukuran (T-Shirt Size):** S

## User Story
Sebagai pengguna (pemilik UMKM), saya ingin mengunggah atau mengubah foto profil/logo usaha saya, agar tampilan akun saya lebih personal, profesional, dan mudah dikenali di dalam aplikasi SLIKU.

## Acceptance Criteria (Skenario Pengujian)
1. **Given** pengguna berada di menu Profil, **When** pengguna mengunggah file foto dengan format tidak valid (misal: .gif atau .pdf) atau ukuran melebihi 2MB, **Then** sistem menolak unggahan dan menampilkan pesan error "Format foto harus JPG/PNG dan maksimal 2MB".
2. **Given** pengguna memilih foto yang valid, **When** proses unggah (upload) selesai, **Then** sistem menyimpan foto tersebut dan langsung memperbarui tampilan foto profil di layar tanpa perlu me-refresh halaman.
3. **Given** pengguna sudah memiliki foto profil, **When** pengguna menekan tombol "Hapus Foto", **Then** foto profil dihapus dari sistem dan tampilan kembali menggunakan avatar/logo default (bawaan).