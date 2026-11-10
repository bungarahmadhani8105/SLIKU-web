# Database Schema - US-00: Landing Page

Karena halaman Landing Page (Pengenalan Aplikasi) bersifat statis dan hanya berfungsi sebagai gerbang informasi awal (UI/UX) sebelum pengguna melakukan aktivitas input data, fitur ini **tidak memerlukan interaksi langsung dengan database** untuk operasi *Create, Read, Update, Delete* (CRUD).

## Catatan untuk Developer
- **Tabel Terkait:** Tidak ada.
- **Aksi:** Fitur ini hanya melakukan _routing_ (perpindahan halaman) di sisi _frontend_ (tampilan) menuju halaman `/register` atau `/login`.
- **Persiapan:** Pastikan aset gambar atau logo SLIKU dapat dimuat dengan cepat di halaman ini. Tidak perlu menyambungkan API atau Database pada *screen* ini.

