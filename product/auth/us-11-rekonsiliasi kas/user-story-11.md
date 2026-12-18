# NEW US-11: Simpan & Konfirmasi Rekonsiliasi Kas (Daily Closing Otomatis)

**Prioritas:** Must
**Ukuran (T-Shirt Size):** M

## User Story
Sebagai pemilik UMKM, saya ingin meninjau rekap otomatis transaksi harian yang sudah terkelompok per akun akuntansi serta mencocokkannya dengan kas akhir aktual, agar buku harian terkunci valid (CLOSED) tanpa perlu menghitung ulang secara manual.

## Acceptance Criteria (Skenario Pengujian)
1. **Given** pengguna membuka halaman/tab **Tutup Buku Harian (Daily Closing)**, **When** sudah ada transaksi tercatat pada hari tersebut (US-09/US-10), **Then** sistem menampilkan ringkasan kalkulasi otomatis per kelompok akun (*Total Penjualan*, *Belanja Stok / Persediaan*, *Beban Operasional*, *Utang Usaha Baru / Terbayar*, *Modal / Prive*) beserta **Perkiraan Kas Akhir**.
2. **Given** ringkasan rekap otomatis tampil, **When** pengguna mengisi nominal **Kas Akhir Aktual**, **Then** sistem menampilkan status kesesuaian (*match* atau selisih) antara perkiraan sistem dan kas aktual serta menyediakan kolom catatan selisih bila diperlukan.
3. **Given** data rekonsiliasi telah dikonfirmasi, **When** pengguna menekan **"Tutup Buku & Kunci Hari Ini"**, **Then** sistem menyimpan data penutup harian dan mengunci seluruh transaksi hari tersebut dengan status **`CLOSED`** secara final di database.
