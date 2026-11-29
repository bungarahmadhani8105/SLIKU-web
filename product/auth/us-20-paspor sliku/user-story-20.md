# Trello Card: US-20: Generate Paspor SLIKU

**Prioritas:** Must  
**Ukuran:** L  
**Sprint:** Sprint 4  
**Label:** `System Analysis`, `SLIKU Passport`, `PDF Generator`, `Financial Resume`, `Backend & UI`

---

## Deskripsi Card Trello

### User Story
Sebagai pengguna UMKM, saya ingin menghasilkan laporan **Paspor SLIKU** yang berisi ringkasan profil usaha, *Health Score* & *Grade*, tingkat kepercayaan data (*Data Confidence*), rincian 5 faktor penilaian, serta grafik tren arus kas, agar saya memiliki dokumen resume finansial yang kredibel untuk diajukan kepada mitra pembiayaan maupun perbankan.

### Acceptance Criteria
1. **Given** pengguna membuka menu **Paspor SLIKU** dan syarat minimal pencatatan hari kerja terpenuhi (misalnya minimal 7 hari *Daily Closing* berstatus `CLOSED`), **When** pengguna menekan tombol **"Buat Paspor"**, **Then** sistem menggabungkan seluruh metrik finansial terkini, menghasilkan dokumen laporan berformat **PDF** dengan kode verifikasi unik (*Passport ID & QR Verification*), dan memuat **pratinjau (*preview*) dokumen PDF** langsung di layar.
2. **Given** syarat minimal hari pencatatan belum terpenuhi (kurang dari batas minimum hari kerja yang ditetapkan), **When** pengguna membuka halaman Paspor SLIKU atau menekan tombol **"Buat Paspor"**, **Then** sistem menahan pembuatan dokumen dan menampilkan indikator progres sisa hari yang harus dicatat (misalnya *"Lengkapi 3 hari Daily Closing lagi untuk membuka Paspor SLIKU"*) beserta pintasan menuju **US-09**.
3. **Given** pratinjau dokumen PDF Paspor SLIKU berhasil dimuat di layar, **When** pengguna meninjau isi dokumen, **Then** tersedia tombol aksi lanjutan untuk **Mengunduh PDF** ke perangkat lokal atau **Membagikan Tautan Verifikasi (US-21)** kepada pihak ketiga.

---

## Catatan Teknis System Analyst
* **Struktur Konten Paspor SLIKU (*Standardized Financial Resume*):**
  1. **Header & Identitas Usaha:** Nama toko, kategori usaha, lokasi, status legalitas NIB/NPWP (US-05B), tanggal penerbitan, dan masa berlaku paspor (berlaku 30 hari sejak tanggal terbit).
  2. **Ringkasan Skor & Kredibilitas:** Nilai *Health Score* ($0-1000$), *Grade* (`A–E`), dan lencana *Data Confidence* (`C1–C4`).
  3. **Komposisi 5 Faktor Skor:** Ringkasan capaian Kekuatan Arus Kas, Stabilitas Pendapatan, Kedisiplinan Pencatatan, Kelengkapan Bukti Data, dan Ketahanan Likuiditas (US-18).
  4. **Ringkasan Arus Kas & Tren 30 Hari:** Total pemasukan, total pengeluaran, rata-rata surplus harian, serta grafik tren arus kas 30 hari (US-16).
  5. **Kode Keaslian Dokumen:** Nomor seri Paspor SLIKU (`SLK-YYYYMM-XXXXX`) dan *QR Code* untuk validasi keaslian dokumen oleh lembaga keuangan.
* **Immutable Snapshot:** Setiap dokumen Paspor SLIKU yang terbit mengunci (*freeze*) data skor dan arus kas pada saat `generated_at`, sehingga perubahan transaksi di hari berikutnya tidak mengubah isi dokumen PDF yang sudah telanjur diterbitkan.