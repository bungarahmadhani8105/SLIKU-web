# NEW US-18: Lihat Detail 5 Faktor Skor (Berbasis Akuntansi UMKM)

**Prioritas:** Should
**Ukuran (T-Shirt Size):** M

## User Story
Sebagai pemilik UMKM, saya ingin melihat rincian 5 faktor pembentuk skor kesehatan usaha (*Stabilitas Omzet*, *Profitabilitas*, *Disiplin Pencatatan*, *Pertumbuhan Usaha*, dan *Kesehatan Arus Kas*) yang dihitung secara akurat dari pemisahan akun stok, beban operasional, utang usaha, dan prive, agar saya mengetahui kondisi keuangan serta area kelemahan usaha saya secara tepat.

## Acceptance Criteria (Skenario Pengujian)
1. **Given** pengguna berada di halaman **Credit Scoring (US-15)** dan menekan **"Lihat detail skor"**, **When** halaman detail terbuka, **Then** sistem menampilkan *progress bar* beserta nilai dan penjelasan untuk masing-masing dari 5 faktor penilaian.
2. **Given** sistem menghitung faktor **Profitabilitas**, **When** data transaksi dan *Daily Closing* berstatus `CLOSED` (US-11) tersedia, **Then** sistem menghitung margin usaha murni dengan memisahkan **Pendapatan Penjualan** terhadap **Persediaan / Belanja Stok** dan **Beban Operasional**, tanpa mencampurkan **Prive** atau **Modal Pemilik** ke dalam perhitungan laba/rugi.
3. **Given** sistem menghitung faktor **Kesehatan Arus Kas**, **When** terdapat catatan **Utang Usaha** (US-09), **Then** sistem memperhitungkan rasio surplus kas bersih terhadap kewajiban utang jangka pendek sehingga skor mencerminkan kapasitas bayar cicilan yang realistis dan menyoroti area yang perlu diperbaiki.
