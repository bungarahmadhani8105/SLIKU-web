# NEW US-10: Unggah Bukti Nota & Simulasi OCR Multi-Item

**Prioritas:** Should
**Ukuran (T-Shirt Size):** L

## User Story
Sebagai pengguna (pemilik UMKM), saya ingin mengunggah foto nota transaksi agar sistem OCR dapat membaca seluruh rincian item per baris beserta nominalnya secara otomatis, sehingga mempercepat pencatatan transaksi (US-09) sekaligus menaikkan Data Confidence ke V2 (Dengan Bukti).

## Acceptance Criteria (Skenario Pengujian)
1. **Given** pengguna berada di form **Catat Transaksi (US-09)** dan mengunggah foto nota belanja/penjualan (berisi satu atau banyak baris, misal 5 item dalam 1 struk), **When** sistem OCR selesai memproses gambar, **Then** muncul daftar hasil ekstraksi per baris transaksi (*Nama Item*, *Nominal*, *Tanggal*, serta usulan *Kategori Akun*) untuk dikonfirmasi pengguna.
2. **Given** daftar item hasil OCR tampil di layar pratinjau, **When** pengguna memeriksa data, **Then** pengguna dapat mengubah *Kategori Akun* (6 CoA), *Metode Pembayaran* (*Tunai*, *Bank/E-Wallet*, *Tempo/Utang*), maupun nominal/nama item sebelum menekan **"Simpan ke Pencatatan"**.
3. **Given** transaksi beserta bukti nota dikonfirmasi dan disimpan, **When** data masuk ke database, **Then** seluruh baris item tersimpan sebagai transaksi satuan dan **Data Confidence** tercatat di level **V2 (Dengan Bukti)**.
4. **Given** file yang diunggah tidak sesuai format (.jpg/.png/.pdf) atau hasil OCR gagal membaca tulisan nota, **When** sistem memvalidasi file, **Then** sistem menampilkan notifikasi agar pengguna mengunggah ulang foto yang jelas atau melanjutkannya lewat input manual.
