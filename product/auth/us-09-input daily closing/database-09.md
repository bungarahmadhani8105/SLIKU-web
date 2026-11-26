# Database Schema - US-09: Input Daily Closing

Fitur ini membutuhkan tabel baru untuk menyimpan riwayat pencatatan harian (arus kas) UMKM. Data ini sangat krusial untuk pelaporan dan *credit scoring* di masa depan.

## Tabel Baru: `daily_closings`

Tabel ini menyimpan rekap keuangan per hari, berelasi *One-to-Many* dari tabel `users` (satu pengguna bisa memiliki banyak catatan harian).

| Nama Kolom | Tipe Data | Deskripsi / Aturan | 
| ----- | ----- | ----- | 
| `id` | uuid | ID unik pencatatan (Primary Key). | 
| `user_id` | uuid | Foreign Key ke tabel `users`. | 
| `tanggal_pencatatan` | Date | Tanggal tutup buku (biasanya `default` ke hari ini). | 
| `kas_awal` | decimal/int | Nominal uang modal di awal hari. | 
| `pemasukan` | decimal/int | Total uang masuk hari tersebut. | 
| `pengeluaran` | decimal/int | Total uang keluar/belanja hari tersebut. | 
| `kas_akhir_aktual` | decimal/int | Nominal uang fisik aktual di akhir hari. | 
| `selisih` | decimal/int | Selisih antara perhitungan sistem dengan aktual. Jika balance = 0. Jika minus/hilang = nilai negatif. | 
| `catatan` | string | (Opsional) Penjelasan pengguna jika terjadi selisih. | 
| `created_at` | Date | Timestamp data direkam ke sistem. | 

## Catatan untuk Vibe Coder

* **Validasi Frontend & Backend:** Pastikan perhitungan matematis selisih dilakukan juga di sisi backend (API) untuk mencegah manipulasi data dari frontend.
* **Tipe Data Mata Uang:** Gunakan `Decimal` atau `BigInt` (bukan Float) untuk nominal uang agar perhitungan tidak mengalami masalah *rounding* (pembulatan).