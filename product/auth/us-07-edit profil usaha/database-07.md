# Database Schema - US-07: Edit Detail Profil Usaha

Fitur Edit Detail Profil **tidak membutuhkan tabel baru**. Fitur ini akan menggunakan tabel `business_profiles` yang sudah dibuat pada saat fitur Input Identitas (US-05).

## Operasi Database: `UPDATE`

Sistem akan melakukan operasi pembaruan (*Update*) pada record (baris data) yang sudah ada di tabel `business_profiles` berdasarkan `user_id` dari pengguna yang sedang *login*.

| Kolom yang Terpengaruh | Aksi yang Dilakukan |
| :--- | :--- |
| `nama_usaha`, `alamat_usaha`, `nib` | *Value* lamanya akan ditimpa (*overwrite*) dengan *value* teks baru yang diinputkan pengguna. |
| `dokumen_url` | (Opsional) Hanya akan ditimpa dengan URL baru JIKA pengguna mengunggah file dokumen legalitas yang baru. Jika tidak ada unggahan baru, URL lama tetap dipertahankan. |
| `updated_at` | Kolom ini **wajib** diperbarui dengan *timestamp* (waktu dan tanggal) saat ini ketika tombol simpan berhasil dieksekusi. |

## Catatan untuk Vibe Coder

*   **Pencegahan Data Hilang:** Saat memuat halaman Edit, pastikan API mengembalikan data (*fetch data*) profil saat ini, sehingga form tidak kosong saat pengguna pertama kali menekan tombol Edit.
*   **Efisiensi Penyimpanan:** Jika ada file dokumen legalitas baru yang diunggah, sangat disarankan agar file lama yang tersimpan di *cloud/server storage* dihapus untuk menghemat kapasitas penyimpanan.