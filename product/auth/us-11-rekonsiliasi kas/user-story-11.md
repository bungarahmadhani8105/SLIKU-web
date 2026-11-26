# Trello Card: US-11: Simpan & Konfirmasi Rekonsiliasi Kas

**Prioritas:** Must  
**Ukuran:** M  
**Sprint:** Sprint 3  
**Label:** `System Analysis`, `Daily Closing`, `Cash Reconciliation`, `Backend & UI`

---

## Deskripsi Card Trello

### User Story
Sebagai pengguna UMKM, saya ingin melihat halaman konfirmasi yang menampilkan perbandingan antara saldo sistem dan kas fisik aktual (apakah sesuai/*match* atau terdapat selisih) sebelum melakukan penyimpanan akhir, agar data pembukuan harian saya terkunci dengan valid ke dalam basis data dan menjadi rekam jejak yang dapat diaudit.

### Acceptance Criteria
1. **Given** pengguna telah menyelesaikan pengisian angka *Daily Closing* (US-09) dan/atau melampirkan bukti nota (US-10), **When** pengguna menekan tombol lanjut ke tahap konfirmasi, **Then** sistem menampilkan layar ringkasan rekonsiliasi yang memuat Saldo Teoritis Sistem, Saldo Fisik Aktual, nilai Selisih Kas ($\Delta$), dan status kecocokan (`MATCH` atau `DISCREPANCY`).
2. **Given** layar konfirmasi rekonsiliasi ditampilkan kepada pengguna, **When** terdapat selisih kas ($\Delta \neq 0$), **Then** sistem menampilkan peringatan visual beserta kolom catatan alasan selisih (*discrepancy note*) opsional/wajib sebelum tombol penyimpanan final diaktifkan.
3. **Given** pengguna menekan tombol **"Kunci & Simpan Final"** pada layar konfirmasi, **When** sistem memproses penyimpanan ke basis data, **Then** status rekapan harian diubah menjadi `LOCKED / CLOSED`, data tidak dapat diubah lagi secara sembarangan, posisi saldo kas berjalan pada beranda (US-05A/US-14) diperbarui, dan pengguna diarahkan kembali ke Dashboard Home.

---

## Catatan Teknis System Analyst
* **Integritas Data (*Immutability*):** Setelah rekonsiliasi dikunci (`closing_status = 'CLOSED'`), catatan tersebut bertindak sebagai *snapshot* harian tetap untuk mencegah manipulasi historis dalam kalkulasi *Health Score*.
* **Perhitungan Rekonsiliasi:**
  $$\text{Saldo Teoritis} = \text{Kas Awal} + \text{Total Pemasukan} - \text{Total Pengeluaran}$$
  $$\text{Selisih Kas} = \text{Kas Akhir Aktual} - \text{Saldo Teoritis}$$