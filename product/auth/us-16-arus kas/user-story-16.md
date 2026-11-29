# Trello Card: US-16: Lihat Tren Arus Kas 30 Hari

**Prioritas:** Must  
**Ukuran:** M  
**Sprint:** Sprint 4  
**Label:** `System Analysis`, `Data Visualization`, `Cash Flow Trend`, `Frontend & Backend`

---

## Deskripsi Card Trello

### User Story
Sebagai pengguna UMKM, saya ingin melihat grafik tren surplus kas dalam 30 hari terakhir langsung pada halaman beranda (*Dashboard Home*), agar saya dapat memantau kestabilan omzet serta selisih antara pemasukan dan pengeluaran bulanan secara visual dan cepat.

### Acceptance Criteria
1. **Given** halaman beranda (US-05A) dimuat dan pengguna memiliki **minimal 2 data *Daily Closing* berstatus `CLOSED`** dalam rentang 30 hari terakhir, **When** sistem mengagregasi riwayat catatan harian tersebut, **Then** antarmuka merender **grafik garis (*line chart*)** yang memplot nilai surplus kas harian ($\text{Pemasukan} - \text{Pengeluaran}$) secara kronologis dari tanggal terlama ke terbaru dalam periode 30 hari.
2. **Given** grafik garis tren arus kas 30 hari ditampilkan di layar, **When** pengguna mengetuk atau mengarahkan kursor (*hover/tap*) pada salah satu titik data (*data point*), **Then** sistem menampilkan *tooltip* rincian tanggal, total pemasukan, total pengeluaran, serta nominal surplus/defisit kas pada tanggal tersebut.
3. **Given** pengguna hanya memiliki kurang dari 2 data *Daily Closing* (0 atau 1 catatan) dalam 30 hari terakhir, **When** beranda dimuat, **Then** sistem tidak merender grafik garis dan menampilkan kotak *placeholder* edukatif berisi pesan **"Catat minimal 2 hari Daily Closing untuk melihat grafik tren arus kas"** beserta tombol pintasan menuju **US-09**.

---

## Catatan Teknis System Analyst
* **Definisi Surplus Kas Harian (*Net Cash Flow*):** Dihitung per tanggal tutup buku menggunakan rumus:
  $$\text{Surplus Kas Harian} = \text{Total Pemasukan} - \text{Total Pengeluaran}$$
* **Penanganan Tanggal Kosong (*Missing Dates*):** Jika dalam 30 hari terdapat hari libur toko (tidak ada catatan *Daily Closing*), titik pada grafik tetap dihubungkan secara berurutan berdasarkan tanggal tercatat yang tersedia (*connected available points*) agar tren tidak terputus secara visual.