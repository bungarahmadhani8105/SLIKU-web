# Database Schema - US-01: Registrasi

Skema tabel untuk menyimpan data pendaftaran UMKM. Ini adalah fondasi awal untuk menyimpan identitas pengguna.

## Tabel: `users`
Tabel utama untuk autentikasi dan identitas dasar pengguna.

| Nama Kolom | Tipe Data | Deskripsi / Aturan |
| --- | --- | --- |
| `id` | uuid | ID unik acak (Primary Key). Dibuat otomatis saat registrasi sukses. |
| `nomor_hp` | string | Nomor HP pendaftar. Wajib diisi jika mendaftar dengan nomor HP. |
| `email` | string | Email pendaftar. Wajib diisi jika mendaftar dengan email. |
| `password` | string | Kata sandi yang wajib di-hash (dienkripsi) untuk keamanan. |
| `created_at` | Date | Timestamp (Waktu dan Tanggal) saat tombol daftar berhasil dieksekusi. |
| `status_akun` | string | Default "Aktif". Untuk mengetahui apakah akun diblokir atau sedang aktif. |

## Catatan untuk Vibe Coder
* Pastikan field `email` dan `nomor_hp` bersifat unik (tidak boleh ada dua akun dengan email/nomor yang sama persis).
* Jangan pernah menyimpan password dalam bentuk *plain text*.