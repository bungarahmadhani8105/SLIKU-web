# US-06: Tentukan Tujuan Penggunaan

**Prioritas:** Must 
**Ukuran (T-Shirt Size):** S

## User Story
Sebagai pengguna (pemilik UMKM), saya ingin memilih tujuan utama saya menggunakan aplikasi SLIKU (misalnya: untuk pencatatan keuangan harian, pengajuan kredit, atau manajemen stok), agar tampilan dan rekomendasi fitur yang saya dapatkan lebih relevan dengan kebutuhan bisnis saya.

## Acceptance Criteria (Skenario Pengujian)
1. **Given** pengguna berada di halaman "Tujuan Penggunaan", **When** pengguna menekan tombol "Lanjut" tanpa memilih satu pun opsi yang tersedia, **Then** sistem menampilkan pesan error "Silakan pilih minimal satu tujuan penggunaan".
2. **Given** pengguna memilih satu atau lebih opsi tujuan penggunaan (contoh: "Pencatatan Harian" dan "Pengajuan Kredit"), **When** tombol "Lanjut" ditekan, **Then** preferensi pengguna tersimpan di database.
3. **Given** preferensi berhasil disimpan, **When** proses selesai, **Then** pengguna otomatis diarahkan ke halaman Dashboard utama atau langkah *onboarding* selanjutnya.