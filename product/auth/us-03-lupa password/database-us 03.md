# Database Schema - US-03: Lupa Password

Untuk fitur Lupa Password, kita memerlukan tabel tambahan sementara untuk menyimpan token (kode unik) reset password agar prosesnya aman.

## Tabel Baru: `password_resets`

Tabel ini digunakan untuk mencatat *request* reset password agar token bisa memiliki masa berlaku (kadaluarsa).

| Nama Kolom | Tipe Data | Deskripsi / Aturan | 
| ----- | ----- | ----- | 
| `email_atau_hp` | string | Email atau nomor HP pengguna yang meminta reset password. Berfungsi sebagai indeks pencarian. | 
| `token` | string | Kode unik acak (OTP atau hash token) yang dikirim ke pengguna. | 
| `created_at` | Date | Timestamp kapan token ini dibuat. Digunakan untuk mengecek masa kadaluarsa (misal: token hanya valid 15 menit). | 

## Update pada Tabel `users` (Operasi Update)
Ketika pengguna selesai memasukkan kata sandi baru, sistem akan melakukan operasi *Update* pada tabel `users`:
* Mengubah *value* pada kolom `password` milik *user* tersebut dengan kata sandi baru yang sudah di-hash.

## Catatan untuk Vibe Coder
* Pastikan token di tabel `password_resets` dihapus setelah berhasil digunakan atau setelah melewati batas waktu kadaluarsa (kedaluwarsa).
* Seperti biasa, kata sandi baru **wajib di-hash** sebelum disimpan (di-*update*) ke tabel `users`.