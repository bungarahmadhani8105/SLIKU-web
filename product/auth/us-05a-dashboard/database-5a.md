# Database Schema - NEW US-05A: Dashboard Home (Beranda Utama Aplikasi)

Halaman Dashboard Home bersifat **Read-Only (Agregasi Ringkasan)** yang menarik data dari tabel profil usaha, transaksi satuan (`transactions`, US-09), dan rekap harian (`daily_closings`, US-11). Tidak ada tabel baru yang perlu dibuat.

## Aksi pada Sistem/Database

### 1. Query Kelengkapan Profil Usaha
Mengambil status kelengkapan identitas & legalitas (`NIB`/`SKU`) dari tabel `business_profiles` (`WHERE user_id = ...`) untuk menentukan persentase *progress bar* dan apakah banner pengingat menuju **US-05B** perlu ditampilkan.

### 2. Query Ringkasan Saldo Kas & Utang Berjalan (Real-Time)
* **Saldo Sisa Kas Usaha:** Dihitung dari `opening_cash` hari ini ditambah seluruh transaksi kas masuk (`TUNAI` / `BANK_EWALLET`) dan dikurangi kas keluar hari ini pada tabel `transactions`.
* **Utang Usaha Berjalan:** Dihitung dari selisih total transaksi pembelian secara tempo (`SUM(amount) WHERE payment_method = 'TEMPO_UTANG'`) dikurangi total pembayaran utang (`SUM(amount) WHERE account_category = 'PEMBAYARAN_UTANG'`).
* **Status Harian:** Mengambil status hari berjalan pada tabel `daily_closings` (`OPEN` / `Belum Tutup Buku` atau `CLOSED`).

### 3. Query Grafik Ringkasan Aktivitas Mingguan
Mengambil agregasi jumlah transaksi atau total nominal harian dalam 7 hari terakhir (Senin–Minggu) dari tabel `transactions` dan `daily_closings` untuk merender grafik batang di Beranda.

## Catatan untuk Vibe Coder
* **Label Navigasi & CTA:** Ubah label menu Sidebar dan kartu *Quick Actions* dari `Daily Closing` menjadi **`Catat Transaksi`** (mengarah ke form US-09), sementara tombol di kartu ringkasan kas dapat mengarahkan ke **`Catat Transaksi`** dengan tab/akses **`Tutup Buku Harian`** (US-11).
* **Sinkronisasi Pasca-Kembali:** Pastikan data ringkasan di Beranda di-*refetch* (atau di-invalidate cache-nya) setiap kali pengguna kembali dari halaman US-09, US-11, atau US-05B.
