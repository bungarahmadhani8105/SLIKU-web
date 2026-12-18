# Database Schema - NEW US-18: Lihat Detail 5 Faktor Skor (Berbasis Akuntansi UMKM)

Fitur Detail 5 Faktor Skor membaca agregasi historis dari tabel **`daily_closings`** (`status = 'CLOSED'`, US-11) dan **`transactions`** (US-09) selama 30 hari terakhir untuk menghitung lima indikator kesehatan usaha secara akurat sesuai teori akuntansi.

## Aksi pada Sistem/Database

### 1. Sumber Data Perhitungan (Read-Only Query)
Sistem mengambil ringkasan 30 hari terakhir dari `daily_closings` (`WHERE user_id = ... AND status = 'CLOSED'`):
* **Profitabilitas (Margin Usaha Murni):**
  * Menggunakan `total_sales` dikurangi (`total_inventory_purchase` + `total_operational_expense`).
  * Kolom `total_prive` (pengambilan pribadi pemilik) dan `total_capital` (setoran modal) **dikecualikan** dari perhitungan laba/rugi agar kinerja operasional warung tidak bias.
* **Kesehatan Arus Kas (Kapasitas Bayar & Rasio Utang):**
  * Menggunakan surplus kas bersih operasional dibandingkan dengan sisa kewajiban utang berjalan (`SUM(total_debt_created) - SUM(total_debt_paid)`).
* **Stabilitas Omzet, Pertumbuhan Usaha, & Disiplin Pencatatan:**
  * Dihitung dari konsistensi `total_sales`, tren pertumbuhan periode berjalan vs periode sebelumnya, serta jumlah hari berstatus `CLOSED` + bukti nota (US-10).

### 2. Tabel `credit_score_snapshots` (Opsional / Cache Hasil Scoring)
* `id` (UUID / Primary Key)
* `user_id` (Foreign Key → `users.id`)
* `total_score` (Integer 0–1000)
* `grade` (String — misal `A`, `B`, `C`)
* `revenue_stability_score` (Integer 0–100)
* `profitability_score` (Integer 0–100)
* `recording_discipline_score` (Integer 0–100)
* `business_growth_score` (Integer 0–100)
* `cashflow_health_score` (Integer 0–100)
* `weakest_factor` (String — memicu rekomendasi di US-19)
* `calculated_at` (Timestamp)

## Catatan untuk Vibe Coder
* **Pemisahan Prive & Modal:** Pastikan fungsi kalkulasi *Profitabilitas* di backend secara eksplisit mengecualikan `account_category IN ('PRIVE', 'MODAL_PEMILIK')` agar penarikan uang pribadi pemilik tidak terbaca sebagai kerugian usaha.
* **Recalculate Trigger:** Jalankan pembaruan kalkulasi 5 faktor secara otomatis setiap kali pengguna menyelesaikan *Daily Closing* (`CLOSED` di US-11) atau melunasi utang usaha, sehingga data di US-15, US-18, dan US-19 selalu sinkron.
