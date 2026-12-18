# NEW US-12: Lihat Riwayat Transaksi, Buku Kas & Jurnal Harian

**Prioritas:** Must
**Ukuran (T-Shirt Size):** M

## User Story
Sebagai pemilik UMKM, saya ingin melihat daftar riwayat transaksi satuan lengkap dengan kategori akun, nama item, status pembayaran, serta ringkasan Jurnal Harian (Debit/Kredit) otomatis, agar saya bisa melacak perputaran kas, stok barang, dan utang usaha secara jelas.

## Acceptance Criteria (Skenario Pengujian)
1. **Given** menu **Riwayat / Buku Kas** dibuka, **When** terdapat data transaksi tersimpan, **Then** sistem menampilkan daftar transaksi satuan berurut tanggal (terbaru ke terlama) lengkap dengan **Nama Item / Keterangan**, **Tag Kategori Akun (6 CoA)**, **Status / Metode Pembayaran** (*Tunai*, *Bank/E-Wallet*, *Tempo/Utang*), **Nominal**, serta ikon bukti nota OCR (US-10) bila ada.
2. **Given** daftar riwayat tampil, **When** pengguna memilih filter berdasarkan tanggal, kategori akun, atau status pembayaran (*Tunai* / *Utang*), **Then** daftar transaksi tersaring secara akurat sesuai pilihan pengguna.
3. **Given** pengguna membuka tab/tampilan **Jurnal Harian**, **When** transaksi sudah tercatat, **Then** sistem menampilkan pasangan **Akun Debit** dan **Akun Kredit** beserta nominalnya yang tergenerate otomatis di balik layar, lengkap dengan status tutup buku harian (`OPEN` / `CLOSED`).
4. **Given** belum ada transaksi yang tercatat, **When** menu Riwayat dibuka, **Then** sistem menampilkan *empty state* yang informatif beserta tombol ajakan menuju halaman **Catat Transaksi (US-09)**.
