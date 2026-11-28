# Trello Card: US-13: Hubungkan Sumber Data Digital (Simulasi)

**Prioritas:** Could  
**Ukuran:** M  
**Sprint:** Sprint 3  
**Label:** `System Analysis`, `Data Integration`, `Data Ladder V3`, `Backend & UI`

---

## Deskripsi Card Trello

### User Story
Sebagai pengguna UMKM, saya ingin menyimulasikan penghubungan akun pembayaran digital milik usaha saya (seperti Merchant QRIS atau aplikasi kasir/POS), agar saya dapat memahami bagaimana sinkronisasi sumber data eksternal mampu menaikkan tingkat kepercayaan data (*Data Confidence*) saya ke level **V3 (Terverifikasi)**.

### Acceptance Criteria
1. **Given** pengguna membuka menu **Sumber Data Digital / Integrasi** dari Dashboard Home (US-05A) atau menu Profil/Lainnya, **When** halaman dimuat, **Then** sistem menampilkan daftar opsi kanal digital yang tersedia (misalnya: *QRIS Merchant*, *Aplikasi Kasir / POS*, dan *Mutasi Rekening*) beserta informasi manfaat kenaikan level kepercayaan data menuju **V3 (Terverifikasi)**.
2. **Given** pengguna memilih salah satu kanal integrasi (misalnya **QRIS Merchant**) dan menekan tombol **"Hubungkan"**, **When** sistem menampilkan layar pratinjau persetujuan akses data transaksi (*dummy OAuth/consent screen*) dan pengguna menekan tombol **"Setujui & Hubungkan"**, **Then** sistem memproses simulasi koneksi, mengubah status kanal tersebut menjadi **"Aktif"**, dan memperbarui indikator jenjang kepercayaan data usaha ke level **V3**.
3. **Given** status koneksi sumber data digital telah berstatus **"Aktif"**, **When** pengguna menekan tombol **"Putuskan Koneksi"**, **Then** sistem mengubah status kembali menjadi **"Tidak Aktif"** dan menyesuaikan kembali perhitungan tingkat kepercayaan data sesuai bukti fisik/manual yang tersisa (`V1` atau `V2`).

---

## Catatan Teknis System Analyst
* **Batasan Simulasi MVP:** Pada tahap MVP, integrasi QRIS/POS tidak memanggil API perbankan atau *payment gateway* secara langsung, melainkan menggunakan *mock connector* yang menyimulasikan alur otorisasi izin baca transaksi (*read-only transaction feed*) dan mencatat timestamp aktivasi di basis data.
* **Dampak pada SLIKU Data Ladder:**
  * **V1:** Catatan manual mandiri (US-09).
  * **V2:** Catatan manual dilengkapi unggah bukti nota/OCR (US-10).
  * **V3:** Terhubung dengan minimal satu sumber data transaksi digital aktif (US-13).