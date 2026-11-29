# Trello Card: US-15: Dashboard Skor, Grade, & Confidence

**Prioritas:** Must  
**Ukuran:** L  
**Sprint:** Sprint 4  
**Label:** `System Analysis`, `Health Score`, `Data Confidence`, `Dashboard UI & Backend`

---

## Deskripsi Card Trello

### User Story
Sebagai pemilik UMKM, saya ingin melihat indikator **Health Score**, **Grade**, dan **Data Confidence** ditampilkan dalam tiga kotak terpisah di halaman beranda (*Dashboard Home*), agar saya dapat membedakan antara performa kesehatan arus kas usaha saya dengan tingkat kelengkapan bukti data yang mendasarinya tanpa salah menafsirkan status kelayakan usaha.

### Acceptance Criteria
1. **Given** pengguna berada di halaman beranda (US-05A) dan halaman selesai dimuat, **When** sistem membaca serta mengolah riwayat pencatatan *Daily Closing* (US-09 s.d. US-11) dan status integrasi bukti/sumber data (US-10 & US-13), **Then** antarmuka menampilkan **3 kotak indikator terpisah** sesuai desain *mockup*:
   * **Kotak 1 — Health Score:** Nilai numerik kesehatan usaha (rentang $0 - 1000$).
   * **Kotak 2 — Grade Kelayakan:** Klasifikasi peringkat huruf (`Grade A` hingga `Grade E`) beserta label statusnya.
   * **Kotak 3 — Data Confidence:** Jenjang kekuatan bukti data (`V1` hingga `V4`) yang memvalidasi skor tersebut.
2. **Given** pengguna baru belum memiliki riwayat *Daily Closing* yang cukup untuk dikalkulasi oleh mesin penilaian, **When** beranda dimuat, **Then** ketiga kotak indikator menampilkan status awal (*baseline / unrated*, misalnya skor `--`, Grade `-`, dan Confidence `V1`) disertai pesan panduan singkat untuk mulai mencatat agar skor dapat terbentuk.
3. **Given** pengguna mengetuk salah satu dari ketiga kotak indikator di beranda, **When** interaksi klik terjadi, **Then** sistem menampilkan *tooltip* penjelasan singkat atau mengarahkan pengguna ke halaman rincian faktor skor (US-21) maupun jalur perbaikan (US-22).

---

## Catatan Teknis System Analyst
* **Pemisahan Metrik (*Orthogonal Scoring Design*):** *Health Score* & *Grade* mengukur **performa arus kas** (profitabilitas, kestabilan omzet, disiplin pencatatan), sedangkan *Confidence Level* mengukur **kredibilitas sumber data** (`V1` catatan mandiri, `V2` bukti nota OCR, `V3` sumber digital QRIS/POS, `V4` terverifikasi multi-sumber). Pemisahan ini mencegah bias penilaian ketika UMKM memiliki omzet tinggi namun belum melampirkan bukti transaksi.
* **Pemetaan Grade Standar:**
  * `Grade A`: $800 - 1000$ (Sangat Sehat)
  * `Grade B`: $650 - 799$ (Sehat)
  * `Grade C`: $500 - 649$ (Cukup Sehat)
  * `Grade D`: $350 - 499$ (Perlu Perhatian)
  * `Grade E`: $< 350$ (Rentan)