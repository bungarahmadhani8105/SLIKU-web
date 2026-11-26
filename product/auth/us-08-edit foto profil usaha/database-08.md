# Database Schema - US-08: Update Foto Profil / Logo Usaha

Fitur ini akan menambahkan atau memperbarui satu kolom pada tabel `business_profiles` (atau bisa juga di tabel `users`, tergantung struktur yang disepakati tim). Kita akan menggunakan `business_profiles` agar menyatu dengan identitas UMKM.

## Pembaruan Skema Tabel: `business_profiles`

Jika kolom logo belum ada saat pembuatan US-05, maka perlu ditambahkan kolom baru.

| Nama Kolom Baru | Tipe Data | Deskripsi / Aturan | 
| ----- | ----- | ----- | 
| `logo_url` | string | (Opsional / Nullable) Link atau path lokasi penyimpanan file foto/logo. Jika kosong (null), tampilkan avatar bawaan. | 

## Operasi Database yang Terjadi

1. **Ubah/Unggah Logo (`UPDATE`):** Sistem akan menyimpan file gambar di *Object Storage* (seperti AWS S3 atau storage lokal), lalu meng-*update* nilai pada kolom `logo_url` dengan *link* gambar yang baru tersebut.
2. **Hapus Logo (`UPDATE` menjadi NULL):** Jika pengguna memilih hapus foto, sistem akan mengubah nilai pada kolom `logo_url` menjadi `NULL` atau string kosong.

## Catatan untuk Vibe Coder

* Jangan pernah menyimpan file gambar mentah (*Base64 / Blob*) di dalam database karena akan membebani server. Selalu simpan URL/path-nya saja.
* Saat pengguna memperbarui logo, biasakan untuk menghapus (*delete*) file logo lama yang ada di server storage agar tidak menumpuk menjadi sampah digital.