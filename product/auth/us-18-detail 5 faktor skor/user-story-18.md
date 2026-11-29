# Trello Card: US-18: Lihat Detail 5 Faktor Skor

**Prioritas:** Should  
**Ukuran:** M  
**Sprint:** Sprint 4  
**Label:** `System Analysis`, `Health Score Breakdown`, `Explainable Scoring`, `Backend & UI`

---

## Deskripsi Card Trello

### User Story
Sebagai pemilik usaha UMKM, saya ingin melihat rincian penilaian dari **5 faktor utama** penyusun *Health Score* (seperti Kekuatan Arus Kas, Stabilitas Pendapatan, Kedisiplinan Pencatatan, Kelengkapan Bukti Data, dan Ketahanan Likuiditas) beserta visualisasi capaiannya, agar saya mengetahui secara transparan bagian operasional mana yang menjadi kekuatan maupun kelemahan usaha saya.

### Acceptance Criteria
1. **Given** pengguna berada di halaman beranda (US-05A / US-15) dan menekan tombol atau tautan **"Lihat Detail Skor"**, **When** halaman rincian faktor skor terbuka, **Then** sistem menampilkan **5 kartu/baris faktor penilaian** secara terpisah yang masing-masing dilengkapi dengan nama faktor, bobot persentase, nilai capaian numerik, dan **progress bar** visual.
2. **Given** halaman detail 5 faktor skor dimuat, **When** sistem mengevaluasi nilai masing-masing faktor, **Then** warna *progress bar* menyesuaikan kategori performa faktor tersebut (Hijau untuk kuat/optimal, Kuning/Oranye untuk cukup, dan Merah untuk area kelemahan yang perlu diperbaiki).
3. **Given** pengguna melihat adanya faktor dengan skor rendah pada halaman detail, **When** pengguna menekan tombol pintasan **"Lihat Jalur Perbaikan"** di bagian bawah halaman, **Then** sistem mengarahkan pengguna ke fitur rekomendasi tindak lanjut (**US-22: Ikuti Jalur Perbaikan**) atau kembali ke beranda jika menekan tombol kembali.

---

## Catatan Teknis System Analyst
* **Transparansi Algoritmik (*Explainable AI/Scoring*):** Fitur ini mencegah sistem penilaian dianggap sebagai kotak hitam (*black box*) dengan memecah total *Health Score* ($0 - 1000$) ke dalam 5 dimensi terstandar:
  1. **Kekuatan Arus Kas (*Cash Flow Strength* — Bobot 30%):** Rasio surplus kas bersih terhadap total pemasukan.
  2. **Stabilitas Pendapatan (*Revenue Stability* — Bobot 25%):** Konsistensi omzet harian tanpa fluktuasi ekstrem.
  3. **Kedisiplinan Pencatatan (*Recording Discipline* — Bobot 20%):** Rutinitas melakukan *Daily Closing* tepat waktu dan minim selisih kas (US-09 & US-11).
  4. **Kelengkapan Bukti Data (*Data Evidence Completeness* — Bobot 15%):** Rasio transaksi yang didukung foto nota OCR atau sumber digital (US-10 & US-13).
  5. **Ketahanan Likuiditas (*Liquidity Buffer* — Bobot 10%):** Kecukupan saldo sisa kas (US-14) untuk menutup rata-rata beban operasional harian.