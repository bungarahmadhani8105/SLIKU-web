# Trello Card: US-17: Penjelasan Level Data Confidence

**Prioritas:** Should  
**Ukuran:** S  
**Sprint:** Sprint 4  
**Label:** `System Analysis`, `Data Confidence`, `UI Modal / Tooltip`, `Frontend & Backend`

---

## Deskripsi Card Trello

### User Story
Sebagai pengguna UMKM, saya ingin menekan label atau ikon informasi pada indikator **Confidence (C1–C4)** di halaman beranda, agar saya dapat melihat pop-up penjelasan mengenai makna masing-masing jenjang kepercayaan data serta alasan mengapa catatan usaha saya berada pada level tersebut.

### Acceptance Criteria
1. **Given** pengguna berada di halaman beranda (US-05A / US-15) dan melihat kotak indikator **Data Confidence** (berisi label `C1`, `C2`, `C3`, atau `C4`), **When** pengguna menekan label Confidence atau ikon informasi (`i`), **Then** sistem membuka layar *pop-up / bottom sheet* yang menampilkan penjelasan lengkap definisi tingkat kepercayaan data saat ini beserta daftar jenjang **SLIKU Data Ladder (C1 hingga C4)**.
2. **Given** layar *pop-up* penjelasan Confidence terbuka, **When** sistem merender rincian status pengguna saat ini, **Then** sistem menyoroti (*highlight*) level aktif milik pengguna (misalnya `C2 - Dengan Bukti Nota`) dan menampilkan kriteria langkah berikutnya yang diperlukan untuk naik ke jenjang lebih tinggi (misalnya mengunggah nota di US-10 atau menghubungkan sumber digital di US-13).
3. **Given** pengguna telah selesai membaca penjelasan pada *pop-up*, **When** pengguna menekan tombol **"Tutup / Mengerti"** atau mengetuk area di luar modal, **Then** *pop-up* tertutup dengan mulus dan pengguna tetap berada pada halaman beranda tanpa memuat ulang halaman.

---

## Catatan Teknis System Analyst
* **Standardisasi Penamaan Level (`C1–C4`):** Dokumen ini menyelaraskan kode tingkat kepercayaan data pada antarmuka sebagai **C1 s.d. C4** (*Confidence Level 1–4*):
  * **C1 (Catatan Mandiri):** Pencatatan manual harian tanpa lampiran bukti eksternal (US-09).
  * **C2 (Dengan Bukti Fisik/OCR):** Pencatatan dilengkapi unggahan foto nota/struk terverifikasi OCR (US-10).
  * **C3 (Terverifikasi Digital):** Terhubung dengan kanal pembayaran digital seperti QRIS Merchant atau POS (US-13).
  * **C4 (Terverifikasi Multi-Sumber):** Kombinasi konsisten antara rekonsiliasi harian, bukti fisik, dan sumber digital aktif dalam siklus bulanan.
* **Efisiensi Data:** Daftar definisi statis `C1–C4` disimpan dalam tabel master referensi (`confidence_level_master`) yang dapat di-*cache* di sisi klien (*client-side caching*) agar *pop-up* terbuka secara instan ($< 100\text{ ms}$).