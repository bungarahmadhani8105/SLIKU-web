# Database Schema - NEW US-12: Lihat Riwayat Transaksi, Buku Kas & Jurnal Harian

Fitur Riwayat & Buku Kas bersifat **Read-Only (Query)** dengan menggabungkan data dari tabel **`transactions`** (US-09), **`journal_entries`** (US-09), **`receipt_uploads`** (US-10), dan **`daily_closings`** (US-11). Tidak ada tabel baru yang perlu dibuat.

## Aksi pada Sistem/Database

### 1. Query Daftar Transaksi Satuan (Tab Buku Kas)
Mengambil riwayat transaksi milik `user_id` diurutkan dari terbaru (`ORDER BY transaction_date DESC`):
* **Kolom yang diambil:** `transactions.id`, `transaction_date`, `item_name`, `account_category` (Tag 6 CoA), `payment_method` (`TUNAI`, `BANK_EWALLET`, `TEMPO_UTANG`), `amount`, `receipt_upload_id`, serta `daily_closings.status` (`OPEN` / `CLOSED`).
* **Dukungan Filter:**
  * Filter rentang tanggal (`WHERE transaction_date BETWEEN ...`).
  * Filter kategori akun (`WHERE account_category = ...`).
  * Filter daftar utang (`WHERE payment_method = 'TEMPO_UTANG'` atau `account_category = 'PEMBAYARAN_UTANG'`).

### 2. Query Jurnal Harian Otomatis (Tab Jurnal Harian)
Melakukan `JOIN` antara `journal_entries` dan `transactions` per tanggal untuk menampilkan pembukuan berpasangan:
* **Kolom yang diambil:** `entry_date`, `transactions.item_name`, `debit_account`, `credit_account`, `amount`, dan `daily_closings.status`.

### 3. Query Detail Transaksi & Bukti Nota
Saat pengguna mengklik satu baris transaksi yang memiliki `receipt_upload_id`, sistem mengambil `receipt_uploads.image_url` untuk menampilkan pratinjau foto nota aslinya (US-10).

## Catatan untuk Vibe Coder
* **Indeks Database:** Pastikan ada indeks komposit pada `(user_id, transaction_date DESC)` di tabel `transactions` dan `(user_id, entry_date DESC)` di tabel `journal_entries` agar halaman tetap cepat saat transaksi harian warung sudah mencapai ratusan baris.
* **Pagination / Lazy Load:** Gunakan *pagination* (misal 20–30 transaksi per halaman atau dikelompokkan per tanggal) agar performa rendering UI tetap ringan di perangkat *mobile*.
