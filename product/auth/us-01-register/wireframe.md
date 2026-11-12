# Wireframe Website SLIKU — Registrasi Akun

**Format:** Website desktop / landscape  
**Tujuan:** Membantu pemilik UMKM membuat akun SLIKU menggunakan nomor HP atau email.  
**Brand direction:** Ramah, membimbing, sederhana, dan tidak menggurui.

## Acuan visual SLIKU

| Elemen | Ketentuan |
|---|---|
| Warna primer — Rhino | `#0D3243` |
| Latar utama — Barley | `#FFF5D1` |
| Aksen — Neptune | `#8EBD9D` |
| Aksen — Light Olive | `#B4BD62` |
| Warna error | `#B4472F` |
| Font utama | Plus Jakarta Sans |
| Font cadangan | Helvetica / Arial |
| Maskot | Ciku; satu Ciku per layar, tidak menutupi tombol utama |

Gunakan logo SLIKU sesuai file asli dan jaga ruang bebas di sekeliling logo. Untuk area kecil, gunakan ikon S. Jangan mengubah proporsi atau warna logo.

---

# Halaman 1 — Pilih Metode Daftar

**Tujuan halaman:** Pengguna menentukan apakah akan mendaftar menggunakan nomor HP atau email.

```text
┌──────────────────────────────────────────────────────────────────────────────────────────────┐
│  [LOGO SLIKU]     Know Your Limits. Unlock your growth.                                       │
├──────────────────────────────────────────────────────────────────────────────────────────────┤
│                                                                                              │
│  ┌──────────────────────────────┐   ┌─────────────────────────────────────────────────────┐ │
│  │                              │   │  ① Pilih Metode   ─── ② Data Diri ─── ③ OTP ─── ④ ✓ │ │
│  │  Daftar Akun SLIKU            │   │                                                     │ │
│  │                              │   │  Pilih Metode Daftar                                │ │
│  │  Pakai nomor HP atau email,   │   │  Gunakan nomor HP atau email untuk mendaftar.      │ │
│  │  dengan mudah.                │   │                                                     │ │
│  │                              │   │  ┌────────────────────┐  ┌────────────────────┐     │ │
│  │       [Ilustrasi Ciku]        │   │  │ ○  Nomor HP        │  │ ○  Email           │     │ │
│  │                              │   │  │                    │  │                    │     │ │
│  │                              │   │  │ Daftar dengan      │  │ Daftar dengan      │     │ │
│  │                              │   │  │ nomor HP aktif.    │  │ alamat email.      │     │ │
│  │                              │   │  └────────────────────┘  └────────────────────┘     │ │
│  │                              │   │                                                     │ │
│  │                              │   │                   [ Lanjut → ]                      │ │
│  └──────────────────────────────┘   └─────────────────────────────────────────────────────┘ │
│                                                                                              │
└──────────────────────────────────────────────────────────────────────────────────────────────┘
```

### Komponen dan perilaku
- Header menampilkan logo SLIKU dan tagline.
- Panel kiri berisi judul, deskripsi singkat, dan ilustrasi Ciku.
- Panel kanan menampilkan indikator empat tahap registrasi.
- Dua pilihan metode dibuat sebagai selectable card: **Nomor HP** dan **Email**.
- Pilihan aktif diberi border Light Olive dan radio terpilih.
- Tombol **Lanjut** membawa pengguna ke Halaman 2.
- Tombol Lanjut nonaktif sampai salah satu metode dipilih.

---

# Halaman 2 — Isi Data Diri

**Tujuan halaman:** Pengguna memasukkan kontak dan membuat kata sandi akun.

```text
┌──────────────────────────────────────────────────────────────────────────────────────────────┐
│  [LOGO SLIKU]     Know Your Limits. Unlock your growth.                                       │
├──────────────────────────────────────────────────────────────────────────────────────────────┤
│                                                                                              │
│  ┌──────────────────────────────┐   ┌─────────────────────────────────────────────────────┐ │
│  │                              │   │  ✓ Pilih Metode  ─── ② Data Diri ─── ③ OTP ─── ④ ✓  │ │
│  │  Lengkapi Data Akun           │   │                                                     │ │
│  │                              │   │  Isi Data Diri                                      │ │
│  │  Sedikit lagi!                │   │  Masukkan data yang akan digunakan untuk akun SLIKU.│ │
│  │  Lengkapi data agar akun      │   │                                                     │ │
│  │  SLIKU kamu bisa dibuat.       │   │  Nomor HP                                         │ │
│  │                              │   │  ┌───────────────────────────────────────────────┐  │ │
│  │       [Ilustrasi Ciku]        │   │  │ +62  │ 08xx xxxx xxxx                         │  │ │
│  │                              │   │  └───────────────────────────────────────────────┘  │ │
│  │                              │   │                                                     │ │
│  │                              │   │  Kata Sandi                                       │ │
│  │                              │   │  ┌───────────────────────────────────────────────┐  │ │
│  │                              │   │  │ •••••••••                           [Lihat]   │  │ │
│  │                              │   │  └───────────────────────────────────────────────┘  │ │
│  │                              │   │  Minimal 8 karakter, campur huruf dan angka.       │ │
│  │                              │   │                                                     │ │
│  │                              │   │  ☑ Saya menyetujui Ketentuan Layanan dan           │ │
│  │                              │   │    Kebijakan Privasi.                              │ │
│  │                              │   │                                                     │ │
│  │                              │   │  [ Kembali ]                   [ Kirim Kode OTP ]  │ │
│  └──────────────────────────────┘   └─────────────────────────────────────────────────────┘ │
│                                                                                              │
└──────────────────────────────────────────────────────────────────────────────────────────────┘
```

### Variasi form berdasarkan metode
- Jika pengguna memilih **Nomor HP**, tampilkan field nomor HP dengan kode negara `+62`.
- Jika pengguna memilih **Email**, ganti field nomor HP menjadi field email.
- Field kata sandi tetap ditampilkan untuk kedua metode.
- Tampilkan checkbox persetujuan Ketentuan Layanan dan Kebijakan Privasi.

### Validasi dan pesan error
- Nomor HP tidak sesuai format: **“Format nomor HP tidak valid. Periksa kembali nomor Anda.”**
- Email tidak sesuai format: **“Format email tidak valid. Periksa kembali alamat email Anda.”**
- Kata sandi belum memenuhi ketentuan: **“Kata sandi minimal 8 karakter dan harus mengandung huruf serta angka.”**
- Persetujuan belum dicentang: tombol **Kirim Kode OTP** tidak dapat dilanjutkan.
- Jika seluruh data valid, sistem mengirim OTP ke nomor HP atau email yang didaftarkan dan membuka Halaman 3.

---

# Halaman 3 — Masukkan Kode OTP

**Tujuan halaman:** Memastikan kontak yang digunakan untuk mendaftar dapat diverifikasi.

```text
┌──────────────────────────────────────────────────────────────────────────────────────────────┐
│  [LOGO SLIKU]     Know Your Limits. Unlock your growth.                                       │
├──────────────────────────────────────────────────────────────────────────────────────────────┤
│                                                                                              │
│  ┌──────────────────────────────┐   ┌─────────────────────────────────────────────────────┐ │
│  │                              │   │  ✓ Pilih Metode  ─── ✓ Data Diri ─── ③ OTP ─── ④ ✓  │ │
│  │  Verifikasi Akun              │   │                                                     │ │
│  │                              │   │  Masukkan Kode OTP                                  │ │
│  │  Cek pesan masuk kamu.        │   │  Kami mengirim kode 6 angka ke kontak kamu:        │ │
│  │  Masukkan kode untuk          │   │  08xx xxxx xxxx / nama@email.com                    │ │
│  │  melanjutkan pendaftaran.     │   │                                                     │ │
│  │                              │   │       ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐    │ │
│  │       [Ilustrasi Ciku]        │   │       │ 4  │ │ 8  │ │ 2  │ │ 9  │ │    │ │ │    │ │
│  │                              │   │       └────┘ └────┘ └────┘ └────┘ └────┘ └────┘    │ │
│  │                              │   │                                                     │ │
│  │                              │   │  Kode berlaku selama 00:42                          │ │
│  │                              │   │  Belum menerima kode? Kirim ulang                  │ │
│  │                              │   │                                                     │ │
│  │                              │   │  [ Kembali ]                         [ Daftar ]    │ │
│  └──────────────────────────────┘   └─────────────────────────────────────────────────────┘ │
│                                                                                              │
└──────────────────────────────────────────────────────────────────────────────────────────────┘
```

### Variasi state OTP
1. **Default:** Enam kotak OTP kosong dan pengguna dapat mengetik kode.
2. **Terisi:** Enam digit telah dimasukkan; tombol Daftar dapat digunakan.
3. **OTP salah:** Border kotak berubah menjadi warna error dan tampil pesan:
   **“Kode OTP salah. Periksa lagi atau kirim ulang kode.”**
4. **OTP kedaluwarsa:** Tampilkan pesan bahwa kode sudah tidak berlaku dan sediakan aksi kirim ulang.
5. **Kirim ulang:** Pengguna dapat meminta kode baru setelah masa tunggu selesai.
6. **Ganti kontak:** Sediakan tautan untuk kembali dan mengganti nomor HP atau email.

### Perilaku tombol Daftar
- Sistem memeriksa apakah OTP terdiri dari enam digit dan sesuai dengan kode yang dikirim.
- Jika OTP salah atau kedaluwarsa, akun belum dibuat dan pesan error ditampilkan.
- Jika OTP benar, sistem membuat akun dan mengarahkan pengguna ke Halaman 4.

---

# Halaman 4 — Akun Berhasil Dibuat

**Tujuan halaman:** Memberi konfirmasi bahwa proses registrasi telah selesai.

```text
┌──────────────────────────────────────────────────────────────────────────────────────────────┐
│  [LOGO SLIKU]     Know Your Limits. Unlock your growth.                                       │
├──────────────────────────────────────────────────────────────────────────────────────────────┤
│                                                                                              │
│                                                                                              │
│                   ┌──────────────────────────────────────────────────────┐                   │
│                   │                                                      │                   │
│                   │                 [ Ikon Centang ]                     │                   │
│                   │                                                      │                   │
│                   │             Akunmu sudah jadi!                       │                   │
│                   │                                                      │                   │
│                   │        Selamat datang di SLIKU.                      │                   │
│                   │        Yuk masuk dan mulai mencatat                  │                   │
│                   │        uang masuk dan keluar usahamu.                │                   │
│                   │                                                      │                   │
│                   │              [Ilustrasi Ciku]                        │                   │
│                   │                                                      │                   │
│                   │          [ Lanjut ke Halaman Masuk ]                 │                   │
│                   │                                                      │                   │
│                   └──────────────────────────────────────────────────────┘                   │
│                                                                                              │
└──────────────────────────────────────────────────────────────────────────────────────────────┘
```

### Komponen dan perilaku
- Tampilkan ikon centang sebagai penanda keberhasilan.
- Gunakan satu ilustrasi Ciku dengan ekspresi sukses.
- Tampilkan judul **“Akunmu sudah jadi!”**.
- Berikan penjelasan singkat bahwa akun berhasil dibuat.
- Tombol **Lanjut ke Halaman Masuk** mengarahkan pengguna ke halaman login.

---

# Ringkasan alur dan acceptance criteria

| Tahap | Aksi pengguna | Respons sistem |
|---|---|---|
| Pilih metode | Memilih Nomor HP atau Email | Menyimpan metode yang dipilih |
| Isi data diri | Mengisi kontak, kata sandi, dan persetujuan | Memvalidasi format dan kelengkapan data |
| Validasi kontak | Mengisi format email/nomor HP tidak valid | Menampilkan pesan error format salah |
| Kirim OTP | Menekan Kirim Kode OTP setelah data valid | Mengirim OTP ke kontak pengguna |
| Verifikasi OTP | Memasukkan kode OTP | Memeriksa kesesuaian kode |
| OTP salah | Menekan Daftar dengan kode yang salah | Menampilkan pesan error OTP |
| OTP benar | Menekan Daftar dengan kode yang benar | Membuat akun pengguna |
| Sukses | Melihat halaman berhasil | Menampilkan tombol menuju halaman masuk |

## Catatan untuk implementasi UI/UX

- Empat halaman di atas merupakan **empat desain landscape yang terpisah**, bukan satu halaman panjang.
- Gunakan grid desktop dua kolom untuk Halaman 1–3: area ilustrasi di kiri dan area form di kanan.
- Halaman 4 menggunakan layout terpusat agar keberhasilan registrasi menjadi fokus utama.
- Pertahankan posisi header, warna, tipografi, radius kartu, dan gaya tombol agar seluruh halaman terasa sebagai satu rangkaian.
- Pada ukuran layar lebih kecil, susun panel menjadi satu kolom dan pastikan form tetap mudah digunakan.
- Wireframe ini berfokus pada struktur, hierarki informasi, komponen, dan perilaku. Detail visual akhir dapat dikembangkan pada tahap mockup/high-fidelity.
