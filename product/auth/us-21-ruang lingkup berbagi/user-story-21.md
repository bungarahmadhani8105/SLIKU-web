# Trello Card: US-21: Tentukan Ruang Lingkup Berbagi

**Prioritas:** Must  
**Ukuran:** M  
**Sprint:** Sprint 4  
**Label:** `System Analysis`, `Data Privacy & Consent`, `Granular Sharing`, `Security`, `Backend & UI`

---

## Deskripsi Card Trello

### User Story
Sebagai pemilik usaha UMKM, saya ingin menentukan identitas/kategori penerima, memilih jenis informasi yang boleh dilihat (*data scope*), serta mengatur batas waktu kedaluwarsa tautan (*expiration duration*) saat membagikan Paspor SLIKU, agar saya memegang kendali penuh atas kerahasiaan dan privasi data finansial usaha saya.

### Acceptance Criteria
1. **Given** pengguna berada pada layar pratinjau Paspor SLIKU (US-20) dan menekan tombol **"Bagikan"**, **When** pop-up/modal konfigurasi berbagi terbuka, **Then** sistem menampilkan formulir pengaturan privasi yang mencakup:
   * **Identitas/Kategori Penerima** (misalnya: Bank/Lembaga Pembiayaan, Pemasok/Distributor, atau Nama Instansi spesifik).
   * **Ruang Lingkup Data (*Data Scope*)** (pilihan: `"Hanya Skor & Confidence"`, `"Skor + Ringkasan 5 Faktor"`, atau `"Laporan Lengkap Paspor SLIKU"`).
   * **Batas Waktu Akses (*Expiration Duration*)** (pilihan: `"24 Jam"`, `"7 Hari"`, atau `"30 Hari"`).
2. **Given** pengguna telah memilih kombinasi opsi berbagi pada pop-up (misalnya penerima `"Bank Partner"`, ruang lingkup `"Hanya Skor"`, dan durasi `"7 Hari"`), **When** pengguna menekan tombol **"Buat & Simpan Tautan Berbagi"**, **Then** sistem menyimpan konfigurasi izin tersebut di database, menghasilkan tautan berbagi unik (`share_url`) beserta kode QR, dan menampilkan ringkasan masa berlaku akses.
3. **Given** pihak ketiga membuka tautan berbagi setelah melewati batas waktu akses (`expires_at`) atau setelah dicabut oleh pemilik usaha, **When** sistem memvalidasi token tautan, **Then** akses ditolak otomatis dengan pesan **"Tautan Berbagi Telah Kedaluwarsa atau Dicabut"** tanpa menampilkan data finansial pengguna.

---

## Catatan Teknis System Analyst
* **Prinsip *Privacy-by-Design*:** Satu dokumen Paspor SLIKU (`passport_id`) dapat memiliki lebih dari satu tautan berbagi (`passport_share_link`) dengan izin berbeda-beda—misalnya tautan A hanya menampilkan skor untuk survei awal pemasok (berlaku 24 jam), sementara tautan B menampilkan laporan penuh untuk pengajuan KUR perbankan (berlaku 7 hari).
* **Pembatasan Tampilan (*Server-Side Filtering*):** Penyaringan data berdasarkan `data_scope` wajib dieksekusi di sisi *backend* sebelum mengirim payload ke halaman penampil eksternal, bukan sekadar disembunyikan di CSS *frontend*.