# Database Schema - NEW US-10: Unggah Bukti Nota & Simulasi OCR Multi-Item

Fitur OCR multi-item menyimpan arsip foto nota beserta hasil ekstraksi mentahnya, lalu menghubungkan satu bukti nota ke banyak baris transaksi (*one-to-many*) pada tabel `transactions` (US-09), serta memperbarui level **Data Confidence** ke **V2 (Dengan Bukti)**.

## Aksi pada Sistem/Database

### 1. Tabel `receipt_uploads` (Insert Bukti Nota & Log OCR)
Menyimpan file foto nota dan status pembacaan OCR:
* `id` (UUID / Primary Key)
* `user_id` (Foreign Key → `users.id`)
* `image_url` (String — lokasi file di cloud storage)
* `receipt_date` (Date — tanggal yang terdeteksi dari nota)
* `ocr_status` (Enum: `PROCESSING`, `EXTRACTED`, `FAILED`, `CONFIRMED`)
* `raw_ocr_items` (JSONB — array item mentah hasil ekstraksi, misal `[{"item": "Aqua 1 dus", "amount": 45000}, ...]`)
* `created_at` (Timestamp)

### 2. Batch Insert ke Tabel `transactions` & `journal_entries` (US-09)
Setelah pengguna mengonfirmasi daftar item di layar pratinjau:
* Sistem melakukan **Batch Insert** ke tabel `transactions` untuk setiap baris item yang disetujui (misal 1 nota berisi 5 item → 5 baris di `transactions` dengan `receipt_upload_id` yang sama).
* Sistem otomatis memicu pembuatan pasangan baris Debit/Kredit di tabel `journal_entries` untuk masing-masing baris transaksi.

### 3. Pembaruan Level Data Confidence (`V2`)
* Memperbarui indikator `has_receipt_evidence = true` pada rekap harian (`daily_closings`) terkait.
* Menghitung ulang skor **Data Confidence** pengguna ke level **V2 (Dengan Bukti)** selama bukti transaksi aktif terlampir (kecuali jika sudah terhubung ke QRIS/POS di level V3 pada US-13).

## Catatan untuk Vibe Coder
* **Relasi One-to-Many:** Jangan menyalin URL gambar yang sama tanpa referensi ID; gunakan `receipt_upload_id` pada `transactions` agar saat melihat detail transaksi di Buku Kas (US-12), seluruh 5 item dari nota yang sama tetap merujuk ke satu foto struk asli.
* **Editable Preview State:** Simpan hasil ekstraksi OCR di *client state* (atau status `EXTRACTED`) terlebih dahulu; baru lakukan *commit* ke tabel `transactions` dan `journal_entries` setelah pengguna menekan tombol **"Simpan ke Pencatatan"**.
* **Batch Atomicity:** Pastikan *batch insert* untuk 5 item berjalan dalam satu *database transaction* agar tidak terjadi kondisi sebagian item tersimpan dan sebagian gagal.
