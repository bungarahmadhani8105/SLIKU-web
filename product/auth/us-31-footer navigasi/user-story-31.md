# US-31: Footer dan Navigasi

**Prioritas:** Must  
**Ukuran (T-Shirt Size):** S

## User Story
Sebagai pengunjung maupun pengguna aktif aplikasi SLIKU, saya ingin melihat komponen Navigasi dan Footer yang konsisten di seluruh halaman—memuat identitas brand, tagline, tautan cepat ke halaman utama maupun halaman informasi/legal, serta keterangan hak cipta—agar saya dapat berpindah antarhalaman dengan mudah dari mana saja.

## Acceptance Criteria (Skenario Pengujian)
1. **Given** pengguna berada di halaman mana pun pada aplikasi atau web SLIKU (baik sebelum maupun sesudah login), **When** pengguna menggulir ke bagian bawah layar (*Footer*), **Then** sistem menampilkan brand/tagline **"SLIKU: Know Your Limits. Unlock Your Growth"**, seluruh 7 tautan navigasi (*Beranda*, *Cara Kerja*, *FAQ*, *Tentang Kami*, *Kebijakan Privasi*, *Syarat dan Ketentuan*, *Kontak*), dan teks hak cipta **"© 2026 SLIKU. Seluruh hak dilindungi."**.
2. **Given** pengguna melihat komponen **Navigasi Utama (Header/Navbar)**, **When** halaman dimuat pada tampilan desktop maupun mobile (menu hamburger/drawer), **Then** pengguna dapat mengakses tautan menu utama (*Beranda*, *Cara Kerja*, *FAQ*, *Tentang Kami*, *Kontak*) serta tombol aksi akun (*Masuk / Daftar* atau profil pengguna) dengan rapi dan responsif.
3. **Given** pengguna menekan salah satu dari 7 tautan pada **Footer atau Navigasi** (*Beranda*, *Cara Kerja*, *FAQ*, *Tentang Kami*, *Kebijakan Privasi*, *Syarat dan Ketentuan*, atau *Kontak*), **When** tautan diklik, **Then** sistem mengarahkan pengguna ke halaman tujuan masing-masing (US-25 hingga US-30) tanpa *broken link* (error 404).
4. **Given** pengguna mengakses aplikasi melalui perangkat dengan ukuran layar berbeda (mobile, tablet, desktop), **When** komponen Navigasi dan Footer dirender, **Then** susunan tautan dan teks menyesuaikan tata letak layar secara rapi tanpa tumpang tindih atau terpotong.

## Konten Footer dan Navigasi

**Identitas & Tagline:**  
SLIKU: Know Your Limits. Unlock Your Growth

**Daftar Tautan Navigasi (7 Tautan):**
1. **Beranda** *(Halaman Utama / Dashboard)*
2. **Cara Kerja** *(US-27)*
3. **FAQ** *(US-25)*
4. **Tentang Kami** *(US-26)*
5. **Kebijakan Privasi** *(US-28)*
6. **Syarat dan Ketentuan** *(US-29)*
7. **Kontak** *(US-30)*

**Keterangan Hak Cipta (Copyright):**  
© 2026 SLIKU. Seluruh hak dilindungi.