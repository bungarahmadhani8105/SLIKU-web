# Database Schema - US-05: Input Identitas & Legalitas Usaha

Fitur ini membutuhkan tabel baru untuk menyimpan data profil usaha dari masing-masing pengguna.

## Tabel Baru: `business_profiles`

Tabel ini berelasi *One-to-One* dengan tabel `users` (satu akun pengguna memiliki satu profil usaha).

| Nama Kolom | Tipe Data | Deskripsi / Aturan | 
| ----- | ----- | ----- | 
| `id` | uuid | ID unik profil usaha (Primary Key). | 
| `user_id` | uuid | Foreign Key yang terhubung ke `id` di tabel `users`. | 
| `nama_usaha` | string | Nama bisnis/UMKM. Wajib diisi. | 
| `alamat_usaha` | text | Alamat lengkap operasional bisnis. Wajib diisi. | 
| `nib` | string | Nomor Induk Berusaha. Maksimal 13 digit. | 
| `dokumen_url` | string | Link / Path lokasi penyimpanan file legalitas yang diunggah. | 
| `created_at` | Date | Timestamp profil dibuat. | 
| `updated_at` | Date | Timestamp profil terakhir diperbarui. | 

## Catatan untuk Vibe Coder

* **File Storage:** File dokumen legalitas yang diunggah jangan disimpan langsung ke dalam database (simpan dalam bentuk *Blob* tidak disarankan). Simpan file fisiknya di server / cloud storage (seperti AWS S3 atau storage lokal `public/uploads`), lalu simpan **URL atau path-nya** saja ke dalam kolom `dokumen_url`.
* **Validasi:** Pastikan API melakukan validasi ekstensi file (.pdf, .jpg, .png) dan batasan ukuran maksimal file sebelum memproses unggahan.