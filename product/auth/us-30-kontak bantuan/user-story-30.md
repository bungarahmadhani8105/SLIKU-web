# US-30: Halaman Kontak / Bantuan

**Prioritas:** Should  
**Ukuran (T-Shirt Size):** S

## User Story
Sebagai pengguna (pelaku UMKM) atau pengunjung aplikasi SLIKU yang mengalami kendala atau memiliki pertanyaan yang belum terjawab di halaman FAQ, saya ingin menghubungi tim SLIKU melalui formulir pesan atau email langsung serta mengetahui estimasi waktu balasannya, agar saya bisa mendapatkan bantuan dengan jelas dan terarah.

## Acceptance Criteria (Skenario Pengujian)
1. **Given** pengguna berada di aplikasi atau web SLIKU (melalui menu navigasi, *footer*, atau tautan dari halaman FAQ), **When** pengguna mengakses halaman **Kontak / Bantuan**, **Then** sistem menampilkan judul **"Butuh Bantuan?"**, teks pengantar dengan tautan ke halaman **Pertanyaan yang Sering Diajukan (FAQ)**, alamat email **sliku@gmail.com**, informasi perkiraan waktu balasan (**1 x 24 jam kerja**), serta formulir kontak (*Nama*, *Email*, dan *Pesan*).
2. **Given** pengguna berada di halaman Kontak / Bantuan, **When** pengguna mengklik tautan **"Pertanyaan yang Sering Diajukan"** pada teks pengantar, **Then** sistem mengarahkan pengguna ke halaman FAQ (US-25).
3. **Given** pengguna mengisi formulir kontak dengan kolom *Nama*, *Email*, atau *Pesan* yang masih kosong atau format email tidak valid, **When** pengguna menekan tombol kirim, **Then** sistem menampilkan pesan validasi error pada kolom terkait dan mencegah pengiriman formulir.
4. **Given** pengguna mengisi seluruh kolom (*Nama*, *Email*, dan *Pesan*) dengan valid, **When** pengguna menekan tombol kirim, **Then** sistem memproses pengiriman pesan, mengosongkan kembali form, dan menampilkan notifikasi sukses: **"Terima kasih! Pesanmu sudah kami terima dan akan segera kami balas."**

## Konten Halaman Kontak / Bantuan

**Judul Halaman:**  
Butuh Bantuan?

**Teks Pengantar:**  
Tim kami siap membantu. Cek dulu halaman [Pertanyaan yang Sering Diajukan](#), siapa tahu jawabannya sudah ada di sana. Kalau belum, kirim pesan ke kami dan kami akan membalas secepatnya.

**Informasi Kontak & SLA:**
* **Email Resmi:** sliku@gmail.com
* **Perkiraan Waktu Balasan:** 1 x 24 jam kerja

**Komponen Formulir Kontak:**
1. **Nama** *(Input teks — Wajib diisi)*
2. **Email** *(Input email — Wajib diisi & valid)*
3. **Pesan** *(Textarea — Wajib diisi)*
4. **Tombol Aksi:** Kirim Pesan

**Pesan Setelah Kirim (Success State):**  
"Terima kasih! Pesanmu sudah kami terima dan akan segera kami balas."