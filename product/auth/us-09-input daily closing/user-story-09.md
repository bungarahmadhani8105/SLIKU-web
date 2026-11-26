# US-09: Input Daily Closing (4 Angka Utama)

**Prioritas:** Must 
**Ukuran (T-Shirt Size):** M

## User Story
Sebagai pengguna (pemilik UMKM), saya ingin memasukkan 4 angka utama keuangan harian saya (kas awal, pemasukan, pengeluaran, dan kas akhir) pada saat tutup toko, agar saya bisa melacak arus kas harian tanpa harus mengerti akuntansi yang rumit.

## Acceptance Criteria (Skenario Pengujian)
1. **Given** pengguna membuka form Daily Closing, **When** pengguna menginput karakter selain angka (huruf/simbol) pada kolom nominal, **Then** sistem menolak inputan tersebut (hanya menerima format angka).
2. **Given** pengguna telah mengisi keempat angka utama, **When** tombol "Hitung/Simpan" ditekan, **Then** sistem menghitung rumus `(Kas Awal + Pemasukan) - Pengeluaran`.
3. **Given** sistem selesai menghitung, **When** hasil hitungan *sama* dengan Kas Akhir Aktual yang diinput, **Then** sistem menampilkan pesan "Saldo Balance/Sesuai" dan menyimpan data.
4. **Given** sistem selesai menghitung, **When** hasil hitungan *berbeda* dengan Kas Akhir Aktual, **Then** sistem menampilkan peringatan "Ada Selisih RpX" dan meminta pengguna memberikan catatan opsional sebelum data diizinkan untuk disimpan.