# NEW US-05A: Dashboard Home (Beranda Utama Aplikasi)

**Prioritas:** Must
**Ukuran (T-Shirt Size):** M

## User Story
Sebagai pengguna UMKM yang sudah berhasil login, saya ingin langsung diarahkan ke halaman Dashboard Home yang menampilkan ringkasan saldo kas, utang berjalan, status tutup buku harian, serta akses cepat ke seluruh menu utama (**Catat Transaksi**, Profil Usaha, Riwayat, dan Credit Scoring), agar saya memiliki pusat navigasi yang jelas sebelum dan sesudah menjalankan aktivitas pencatatan transaksi.

## Acceptance Criteria (Skenario Pengujian)
1. **Given** pengguna berhasil melakukan login (US-02), **When** sistem memvalidasi sesi masuk, **Then** pengguna langsung diarahkan ke halaman Dashboard Home (US-05A) sebagai tampilan awal.
2. **Given** pengguna berada di Dashboard Home, **When** halaman dimuat, **Then** sistem menampilkan kartu status kelengkapan profil (mengarahkan ke US-05B jika belum lengkap), kartu ringkasan **Saldo Sisa Kas**, **Utang Usaha Berjalan**, serta status *Daily Closing* hari ini, dan tombol pintasan (*Quick Actions* & Sidebar) menuju **Catat Transaksi (US-09)**, **Profil Usaha**, **Riwayat**, dan **Credit Scoring**.
3. **Given** pengguna telah menyelesaikan aktivitas di fitur lain (misalnya mencatat transaksi di US-09, menutup buku di US-11, atau memperbarui profil), **When** pengguna menekan tombol **"Simpan"** atau **"Kembali ke Beranda"**, **Then** sistem mengarahkan pengguna kembali ke Dashboard Home (US-05A) dengan data ringkasan kas dan utang yang sudah terbarui.
