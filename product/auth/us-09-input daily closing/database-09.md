# Database Schema - NEW US-09: Catat Transaksi Harian (Berbasis Kategori Akun UMKM)

Fitur pencatatan per transaksi membutuhkan penyimpanan rincian transaksi satuan, pemetaan ke **6 Akun Dasar (Chart of Accounts)**, pencatatan **Jurnal Harian Otomatis (Debit/Kredit)**, serta akumulasi otomatis ke rekap harian (*Daily Closing*).

## Aksi pada Sistem/Database

### 1. Tabel `transactions` (Insert per Transaksi)
Menyimpan setiap transaksi satuan (baik input manual maupun hasil konfirmasi OCR dari US-10):
* `id` (UUID / Primary Key)
* `user_id` (Foreign Key → `users.id`)
* `daily_closing_id` (Foreign Key → `daily_closings.id`, *nullable* hingga tutup buku harian di US-11)
* `transaction_date` (Timestamp / Date)
* `account_category` (Enum: `PENDAPATAN_PENJUALAN`, `PERSEDIAAN_STOK`, `BEBAN_OPERASIONAL`, `PEMBAYARAN_UTANG`, `MODAL_PEMILIK`, `PRIVE`)
* `payment_method` (Enum: `TUNAI`, `BANK_EWALLET`, `TEMPO_UTANG`)
* `item_name` (String — misal: `"Aqua 1 botol"`, `"Plastik kemasan"`)
* `amount` (Numeric / BigInt)
* `receipt_image_url` (String, *nullable* — terisi jika ada bukti nota)
* `created_at` (Timestamp)

### 2. Tabel `journal_entries` (Auto-Insert Double-Entry)
Setiap kali 1 baris `transactions` tersimpan, sistem otomatis membentuk pasangan baris jurnal (*Debit* dan *Kredit*) sesuai aturan akuntansi:
* `id` (UUID / Primary Key)
* `transaction_id` (Foreign Key → `transactions.id`)
* `debit_account` (String — sesuai 6 CoA, misal `Kas & Setara Kas`, `Persediaan Barang Dagang`, `Beban Operasional`, `Utang Usaha`, `Prive`)
* `credit_account` (String — sesuai 6 CoA, misal `Pendapatan Penjualan`, `Kas & Setara Kas`, `Utang Usaha`, `Modal Pemilik`)
* `amount` (Numeric / BigInt)
* `entry_date` (Date)

### 3. Pembaruan Agregasi pada `daily_closings` (Update Otomatis)
Sistem tidak lagi meminta user mengetik 4 angka mentah dari nol. Setiap transaksi baru otomatis memperbarui ringkasan harian pada tanggal aktif (sebelum status dikunci menjadi `CLOSED` di US-11):
* Menambah `total_sales`, `total_inventory_purchase`, `total_operational_expense`, `total_debt_created`, `total_debt_paid`, atau `total_prive`.
* Memperbarui `expected_cash_balance` hanya jika `payment_method` adalah `TUNAI` atau `BANK_EWALLET`.

## Catatan untuk Vibe Coder
* **Pemetaan Auto-Jurnal di Backend:** Buat *helper/service* tunggal untuk memetakan `(account_category, payment_method)` ke `(debit_account, credit_account)` agar pengguna UMKM tidak perlu memilih Debit/Kredit secara manual di UI.
* **Validasi Logis:** Batasi opsi `TEMPO_UTANG` hanya untuk kategori `PERSEDIAAN_STOK` dan `BEBAN_OPERASIONAL` agar tidak muncul utang fiktif pada kategori `PRIVE` atau `PEMBAYARAN_UTANG`.
* **Transaksi Atomik:** Gunakan *database transaction* saat menyimpan ke `transactions`, `journal_entries`, dan memperbarui saldo kas/rekap harian sehingga data tidak pernah tidak sinkron jika terjadi kegagalan jaringan.
