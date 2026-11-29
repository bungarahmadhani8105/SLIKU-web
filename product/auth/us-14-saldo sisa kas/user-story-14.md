# Trello Card: US-14: Tampilan Saldo Sisa Kas (Beranda)

**Prioritas:** Must  
**Ukuran:** S  
**Sprint:** Sprint 3  
**Label:** `System Analysis`, `Dashboard Widget`, `Cash Balance`, `Frontend & Backend`

---

## Deskripsi Card Trello

### User Story
Sebagai pemilik UMKM, saya ingin melihat angka sisa uang kas usaha hari ini langsung pada kartu ringkasan di halaman depan (*Dashboard Home*), agar saya dapat memonitor likuiditas dan ketersediaan dana operasional secara cepat tanpa harus membuka halaman laporan atau buku kas terlebih dahulu.

### Acceptance Criteria
1. **Given** pengguna telah menyelesaikan dan mengunci rekonsiliasi *Daily Closing* hari ini (US-11), **When** pengguna membuka atau diarahkan kembali ke halaman beranda (US-05A), **Then** kartu **Saldo Sisa Kas** menampilkan nominal `actual_closing_balance` terbaru secara akurat dengan format mata uang Rupiah (`Rp X.XXX.XXX`) beserta stempel waktu pembaruan terakhir.
2. **Given** pengguna belum melakukan *Daily Closing* untuk tanggal hari ini, **When** halaman beranda dimuat, **Then** sistem menampilkan saldo sisa kas terakhir dari rekonsiliasi hari sebelumnya (atau `Rp 0` bagi pengguna baru) disertai label indikator status **"Belum Tutup Buku Hari Ini"** dan tombol pintasan menuju **US-09**.
3. **Given** pengguna berada di halaman beranda dan menginginkan privasi saat membuka aplikasi di tempat umum, **When** pengguna menekan ikon mata (*hide/show balance toggle*) pada kartu Saldo Sisa Kas, **Then** sistem menyembunyikan atau menampilkan kembali nominal angka kas (`Rp •••••••`) tanpa mengubah data di basis data.

---

## Catatan Teknis System Analyst
* **Sumber Kebenaran Tunggal (*Single Source of Truth*):** Komponen kartu saldo pada beranda tidak menghitung ulang transaksi mentah setiap kali halaman dimuat, melainkan langsung membaca nilai `current_cash_balance` pada tabel `merchant` yang sudah tersinkronisasi saat penguncian rekonsiliasi (US-11).
* **Keterkaitan Modul:** Merupakan komponen visual utama di dalam **US-05A (Dashboard Home)** yang menjadi titik akhir siklus pencatatan harian **US-09 $\rightarrow$ US-10 $\rightarrow$ US-11 $\rightarrow$ US-14**.