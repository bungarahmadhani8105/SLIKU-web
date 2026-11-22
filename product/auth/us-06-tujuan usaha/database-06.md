# Database Schema - US-06: Tentukan Tujuan Penggunaan

Untuk menyimpan data preferensi tujuan penggunaan, kita bisa menambahkan tabel baru yang berelasi dengan `users`, atau cukup menambahkan kolom baru jika menggunakan tabel `business_profiles` dari US-05. Agar rapi, kita gunakan tabel terpisah untuk preferensi pengguna.

## Tabel Baru: `user_preferences`

Tabel ini menyimpan pengaturan dan preferensi personalisasi akun pengguna.

| Nama Kolom | Tipe Data | Deskripsi / Aturan | 
| ----- | ----- | ----- | 
| `id` | uuid | ID unik preferensi (Primary Key). | 
| `user_id` | uuid | Foreign Key yang terhubung ke `id` di tabel `users`. | 
| `tujuan_penggunaan` | JSON / Array | Menyimpan satu atau lebih pilihan tujuan. Contoh: `["pencatatan_keuangan", "pengajuan_kredit"]`. | 
| `created_at` | Date | Timestamp preferensi dibuat. | 
| `updated_at` | Date | Timestamp preferensi terakhir diperbarui. | 

## Catatan untuk Vibe Coder

* **Format Data:** Karena *user* mungkin bisa memilih lebih dari satu tujuan (berupa *checkbox*), sangat disarankan tipe data `tujuan_penggunaan` menggunakan format JSON atau Array of Strings di database, bukan string biasa.
* **Personalisasi UI:** Nantinya (di US lain), nilai dari tabel ini bisa dipanggil untuk menentukan *widget* atau menu apa yang harus dimunculkan paling atas di halaman Dashboard pengguna.