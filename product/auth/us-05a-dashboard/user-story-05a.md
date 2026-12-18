# Trello Card: US-05A: Dashboard Home (Beranda Utama Aplikasi)

**Prioritas:** Must  
**Ukuran:** M  
**Label:** `UI/UX Design`, `Frontend`, `Sprint 2`

---

## Deskripsi Card Trello

### User Story
Sebagai pengguna UMKM yang baru saja berhasil melakukan login ke dalam aplikasi SLIKU, saya ingin langsung diarahkan ke halaman **Dashboard Home** yang menampilkan sapaan personal, indikator status kelengkapan profil, ringkasan saldo/status *Daily Closing* hari ini, serta akses cepat (*quick actions*) ke seluruh modul utama, agar saya memiliki pusat navigasi yang jelas sebelum dan sesudah menjalankan aktivitas pencatatan keuangan.

### Acceptance Criteria
1. **Given** pengguna telah berhasil melewati proses autentikasi login (US-02), **When** sistem memvalidasi token sesi, **Then** layar utama aplikasi secara otomatis menampilkan halaman **US-05A: Dashboard Home** sebagai *landing screen* utama.
2. **Given** pengguna berada di Dashboard Home, **When** data profil usaha belum diisi lengkap, **Then** sistem menampilkan banner pengingat interaktif yang mengarahkan pengguna ke **US-05B (Input Identitas & Legalitas Usaha)**.
3. **Given** pengguna telah menyelesaikan aktivitas harian (seperti mencatat transaksi atau mengunci laporan rekapan di US-09), **When** pengguna menekan tombol selesai atau kembali, **Then** sistem mengarahkan pengguna kembali ke Dashboard Home (US-05A) dengan pembaruan data saldo dan indikator skor kredit secara *real-time*.
4. **Given** pengguna melihat grid navigasi di Dashboard Home, **When** pengguna memilih salah satu menu (misalnya: Catat Pemasukan, Pengeluaran, atau Daily Closing), **Then** sistem membuka modul terkait dengan mulus tanpa kehilangan konteks sesi pengguna.