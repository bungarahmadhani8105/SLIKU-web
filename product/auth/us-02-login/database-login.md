# Database Schema - US-02: Login ke Aplikasi

Fitur Login pada dasarnya **tidak membuat tabel baru**, melainkan melakukan operasi *Read* (membaca) dan mencocokkan data dari tabel `users` yang sudah dibuat pada saat Registrasi (US-01).

## Tabel Terkait: `users`

Sistem akan memanggil tabel ini untuk memvalidasi *request* login dari pengguna.

| Kolom yang Dicek | Aksi / Validasi |
| ----- | ----- |
| `email` atau `nomor_hp` | Sistem mencari apakah email atau nomor HP yang diinputkan ada di dalam database. |
| `password` | Sistem melakukan *compare* (pencocokan) antara password yang diinput (plain text) dengan password yang sudah di-hash di database. |
| `status_akun` | Sistem memastikan status akun adalah "Aktif" sebelum mengizinkan masuk. |

## Catatan untuk Vibe Coder

* **Autentikasi:** Gunakan JWT (JSON Web Token) atau mekanisme Session untuk menyimpan status login pengguna setelah kredensial divalidasi.
* **Keamanan:** Jangan mengembalikan pesan *error* yang spesifik seperti "Email tidak ditemukan" atau "Password salah". Cukup gunakan pesan general seperti "Kredensial tidak cocok" agar terhindar dari *User Enumeration Attack*.
* **Routing:** Jika token berhasil di-*generate*, arahkan (*redirect*) *user* ke `/home` atau `/dashboard`.