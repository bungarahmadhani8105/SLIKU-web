# Trello Card: US-12: Lihat Riwayat Transaksi (Buku Kas)

**Prioritas:** Must  
**Ukuran:** M  
**Sprint:** Sprint 3  
**Label:** `System Analysis`, `Transaction History`, `Cashbook`, `Backend & UI`

---

## Deskripsi Card Trello

### User Story
Sebagai pengguna UMKM, saya ingin melihat daftar riwayat pencatatan *Daily Closing* dan transaksi dari hari-hari sebelumnya dalam format Buku Kas digital yang terurut berdasarkan tanggal, agar saya dapat melacak perputaran arus kas masuk dan keluar serta memeriksa status kelengkapan bukti transaksi saya.

### Acceptance Criteria
1. **Given** pengguna menekan menu **Riwayat / Buku Kas** dari *Dashboard Home* (US-05A) atau bilah navigasi bawah, **When** terdapat catatan transaksi/rekonsiliasi tersimpan di basis data, **Then** sistem menampilkan daftar riwayat transaksi secara kronologis terurut dari tanggal terbaru (`ORDER BY closing_date DESC`), lengkap dengan informasi tanggal, total pemasukan, total pengeluaran, saldo akhir aktual, dan badge tingkat kepercayaan data (`V1` atau `V2`).
2. **Given** pengguna berada pada halaman Riwayat Transaksi, **When** pengguna menerapkan filter rentang tanggal (misalnya: 7 hari terakhir, 30 hari terakhir, atau pilih tanggal tertentu) maupun filter status bukti, **Then** sistem memperbarui daftar tampilan sesuai kriteria filter tanpa memuat ulang seluruh halaman.
3. **Given** pengguna memilih salah satu item riwayat harian pada daftar, **When** pengguna menekan kartu riwayat tersebut, **Then** sistem menampilkan layar rincian (*detail view*) yang memuat rekapan kas lengkap, catatan selisih kas (jika ada), serta pratinjau foto nota bukti transaksi (US-10) apabila tersedia.
4. **Given** pengguna membuka menu Riwayat Transaksi namun belum memiliki catatan pembukuan sama sekali, **When** hasil kueri basis data kosong, **Then** sistem menampilkan ilustrasi *empty state* yang informatif beserta tombol pintasan menuju fitur **Input Daily Closing (US-09)**.

---

## Catatan Teknis System Analyst
* **Sumber Data Utama:** Halaman Buku Kas mengagregasi data yang telah berstatus `CLOSED` dari tabel `daily_closing` (US-11) agar angka yang ditampilkan merupakan angka historis yang valid dan telah direkonsiliasi.
* **Performa Kueri:** Pengambilan data menggunakan teknik *cursor/offset pagination* (maksimal 20 baris per halaman) serta indeks komposit pada kolom `(merchant_id, closing_date DESC)` untuk menjamin waktu muat tetap cepat pada jaringan seluler.