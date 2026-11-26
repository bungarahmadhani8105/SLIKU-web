# Trello Card: US-10: Unggah Bukti & Simulasi OCR

**Prioritas:** Should  
**Ukuran:** L  
**Sprint:** Sprint 3  
**Label:** `System Analysis`, `OCR Simulation`, `Data Confidence`, `Backend & UI`

---

## Deskripsi Card Trello

### User Story
Sebagai pengguna UMKM, saya ingin mengunggah foto nota atau struk transaksi agar sistem OCR dapat membaca serta mengekstrak informasinya secara otomatis dan menaikkan status *Data Confidence* catatan saya ke level **V2 (Dengan Bukti)**, sehingga rekam jejak keuangan usaha saya memiliki kredibilitas lebih tinggi untuk penilaian kelayakan pembiayaan.

### Acceptance Criteria
1. **Given** pengguna berada pada tahap input transaksi atau rekonsiliasi *Daily Closing* (lanjutan US-09) dan memilih opsi unggah bukti, **When** pengguna mengunggah foto nota dalam format yang valid (JPG/PNG, maksimal 5 MB), **Then** sistem menampilkan indikator pemrosesan dan memunculkan layar pratinjau hasil ekstraksi simulasi OCR berupa **Nominal Transaksi** dan **Tanggal Nota** untuk dikonfirmasi pengguna.
2. **Given** layar konfirmasi hasil pembacaan OCR ditampilkan kepada pengguna, **When** pengguna memverifikasi kesesuaian data atau melakukan koreksi manual pada angka/tanggal yang terbaca lalu menekan tombol **"Konfirmasi & Simpan Bukti"**, **Then** sistem menyimpan file gambar beserta metadata hasil OCR ke basis data dan memperbarui atribut *Data Confidence* dari **V1 (Catatan Mandiri)** menjadi **V2 (Dengan Bukti)**.
3. **Given** pengguna mengunggah berkas dengan format yang tidak didukung, ukuran melebihi batas, atau foto tidak terbaca oleh modul simulasi OCR, **When** sistem memvalidasi berkas, **Then** sistem menampilkan pesan peringatan yang jelas dan memberikan opsi bagi pengguna untuk mengunggah ulang foto nota atau melanjutkan pencatatan pada level **V1 (Tanpa Bukti)**.

---

## Catatan Teknis System Analyst
* **Keterkaitan dengan US-09:** Pada alur US-09 (*Input Daily Closing*), pencatatan dasar menghasilkan tingkat kepercayaan data **V1**. US-10 bertindak sebagai modul pengayaan bukti (*evidence attachment*) sebelum atau saat finalisasi penyimpanan rekonsiliasi kas (US-11).
* **Batasan MVP:** Ekstraksi *Optical Character Recognition* (OCR) pada tahap MVP dirancang menggunakan *rule-based mock parser* yang menyimulasikan pembacaan field `extracted_amount` dan `extracted_date`, dengan tetap mewajibkan konfirmasi eksplisit dari pengguna (*human-in-the-loop*) untuk mencegah kesalahan pencatatan otomatis.