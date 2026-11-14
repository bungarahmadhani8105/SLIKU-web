# Database Schema - US-04: Logout

Fitur Logout **tidak memerlukan tabel baru**. Proses utamanya berfokus pada penghapusan sesi (session) atau token akses agar pengguna tidak lagi memiliki izin (terautentikasi) untuk masuk ke halaman utama.

## Aksi pada Sistem/Database

* **Penghapusan Token (Client-Side):** Menghapus token JWT atau session id yang tersimpan di perangkat pengguna (*Local Storage*, *Cookies*).
* **Pembaruan Tabel (Opsional - Server-Side):** Jika arsitektur aplikasi menyimpan daftar token aktif (*whitelist/blacklist* token), maka saat logout, sistem akan menjalankan operasi **Delete / Update** untuk menghapus atau mencabut (*revoke*) token akses milik pengguna tersebut dari database.

## Catatan untuk Vibe Coder

* Pastikan fungsi `clear()` atau pembersihan data lokal dieksekusi saat tombol logout ditekan, agar data sensitif pengguna tidak tertinggal di memori aplikasi (misalnya data profil).
* Implementasikan *Route Guard* (penjagaan rute) dengan ketat. Jika sesi sudah dihapus, akses ke URL internal seperti `/dashboard` harus otomatis ditolak dan dialihkan ke `/login`.