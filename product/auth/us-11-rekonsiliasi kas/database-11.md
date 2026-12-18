# Database Schema - NEW US-11: Simpan & Konfirmasi Rekonsiliasi Kas (Daily Closing Otomatis)

Fitur Tutup Buku Harian (*Daily Closing*) tidak lagi menerima input 4 angka mentah dari user, melainkan **mengagregasi baris-baris pada tabel `transactions` (US-09)** pada tanggal terkait, menyimpan hasil rekonsiliasi kas aktual, dan mengunci statusnya menjadi **`CLOSED`**.

## Aksi pada Sistem/Database

### 1. Tabel `daily_closings` (Upsert & Lock `CLOSED`)
Menyimpan rekapitulasi harian per kelompok akun dan hasil rekonsiliasi fisik:
* `id` (UUID / Primary Key)
* `user_id` (Foreign Key → `users.id`)
* `closing_date` (Date — *unique* per `user_id`)
* `opening_cash` (Numeric — diambil dari `actual_cash` hari sebelumnya yang berstatus `CLOSED`)
* `total_sales` (Numeric — agregasi kategori `PENDAPATAN_PENJUALAN`)
* `total_inventory_purchase` (Numeric — agregasi kategori `PERSEDIAAN_STOK`)
* `total_operational_expense` (Numeric — agregasi kategori `BEBAN_OPERASIONAL`)
* `total_debt_created` (Numeric — agregasi transaksi `TEMPO_UTANG`)
* `total_debt_paid` (Numeric — agregasi kategori `PEMBAYARAN_UTANG`)
* `total_capital` (Numeric — agregasi kategori `MODAL_PEMILIK`)
* `total_prive` (Numeric — agregasi kategori `PRIVE`)
* `expected_cash` (Numeric — kalkulasi kas masuk tunai/bank dikurangi kas keluar tunai/bank)
* `actual_cash` (Numeric — input fisik & saldo rekening dari pengguna)
* `discrepancy_amount` (Numeric — `actual_cash - expected_cash`)
* `discrepancy_note` (Text, *nullable*)
* `status` (Enum: `OPEN`, `CLOSED`)
* `closed_at` (Timestamp, *nullable*)

### 2. Penguncian Relasi pada Tabel `transactions` (Batch Update)
Saat tombol **"Tutup Buku & Kunci Hari Ini"** ditekan:
* Seluruh baris pada tabel `transactions` milik `user_id` pada `closing_date` tersebut di-update kolom `daily_closing_id = daily_closings.id`.
* Transaksi yang sudah terhubung ke `daily_closing_id` berstatus `CLOSED` tidak dapat diubah atau dihapus sembarangan demi menjaga integritas data *Credit Scoring*.

## Catatan untuk Vibe Coder
* **Server-Side Aggregation:** Jangan mempercayai angka total dari *client-side*; hitung seluruh `total_*` dan `expected_cash` langsung dari query `SUM()` tabel `transactions` di backend saat konfirmasi tutup buku dijalankan.
* **Integrasi ke Credit Scoring:** Mesin *Credit Scoring* (US-15 & US-18) dan grafik tren 30 hari (US-16) tetap membaca tabel `daily_closings` dengan filter `status = 'CLOSED'`, sehingga tidak perlu mengubah struktur kueri utama *scoring*.
