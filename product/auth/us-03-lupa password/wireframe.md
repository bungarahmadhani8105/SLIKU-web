# Wireframe UI: Lupa Password - SLIKU

**User Story:** 
Sebagai pengguna yang lupa kata sandi, saya ingin mereset password melalui email/nomor HP, agar saya bisa memulihkan akses ke akun saya.

**Acceptance Criteria:** 
Given pengguna menekan "Lupa Password", When memasukkan data terdaftar, Then sistem mengirimkan OTP/instruksi reset (simulasi).

---

## Struktur Layout Umum (Desktop/Tablet)
Layar dibagi menjadi dua kolom utama:
*   **Kolom Kiri:** Branding, ucapan selamat datang, maskot Tupai, dan *speech bubble* yang dinamis mengikuti *state*.
*   **Kolom Kanan:** Area form interaktif (Input nomor/email, OTP, kata sandi baru, dan status sukses).

---

## 📱 State 1: Input Data (Normal)
**Langkah 1 dari 2**

```text
+-------------------------------------------------------------+
| [Kolom Kiri - Branding]      | [Kolom Kanan - Form]         |
|                              |                              |
| Selamat Datang               | (Langkah 1 dari 2)           |
| di SLIKU                     |                              |
|                              | Lupa kata sandi?             |
|                              | Masukkan nomor HP atau email |
|      .-----------------.     | yang terdaftar. Kami kirim   |
|      | Tenang, kita    |     | kode untuk mengatur ulang.   |
|      | pulihkan akunmu |     |                              |
|      | bersama.        |     | [====Nomor HP====][  Email ] |
|      '-----------------'     |                              |
|          \                   | Nomor HP                     |
|        [Maskot Tupai]        | +--------------------------+ |
|                              | | +62 | 812 3456 7890      | |
|                              | +--------------------------+ |
|                              |                              |
|                              | [    Kirim Kode Reset      ] |
|                              |                              |
|                              |      Kembali ke Masuk        |
+-------------------------------------------------------------+
```

---

## 📱 State 2: Input Data (Error)
**Langkah 1 dari 2**

```text
+-------------------------------------------------------------+
| [Kolom Kiri - Branding]      | [Kolom Kanan - Form]         |
|                              |                              |
| Selamat Datang               | (Langkah 1 dari 2)           |
| di SLIKU                     |                              |
|                              | Lupa kata sandi?             |
|                              | Masukkan nomor HP atau email |
|      .-----------------.     | yang terdaftar...            |
|      | Akunnya belum   |     |                              |
|      | ketemu. Cek     |     | [====Nomor HP====][  Email ] |
|      | lagi ya.        |     |                              |
|      '-----------------'     | Nomor HP                     |
|          \                   | +--------------------------+ |
|        [Maskot Tupai]        | | +62 | 899 1234 5678      | |
|         (Bingung)            | +--------------------------+ |
|                              | (!) Akun tidak ditemukan.    |
|                              |     Periksa nomor HP/email.  |
|                              |                              |
|                              | [    Kirim Kode Reset      ] |
|                              |                              |
|                              |      Kembali ke Masuk        |
+-------------------------------------------------------------+
```

---

## 📱 State 3: Atur Sandi Baru (Normal)
**Langkah 2 dari 2**

```text
+-------------------------------------------------------------+
| [Kolom Kiri - Branding]      | [Kolom Kanan - Form]         |
|                              |                              |
| Selamat Datang               | (Langkah 2 dari 2)           |
| di SLIKU                     |                              |
|                              | Atur kata sandi baru         |
|                              | Kode 6 angka dikirim ke...   |
|      .-----------------.     |                              |
|      | Masukkan kode   |     | [4] [8] [2] [9] [ ] [ ]      |
|      | dan buat sandi  |     | Kirim ulang kode dalam 00:42 |
|      | barumu.         |     |                              |
|      '-----------------'     | Kata sandi baru              |
|          \                   | +--------------------------+ |
|        [Maskot Tupai]        | | ********               O | |
|                              | +--------------------------+ |
|                              | Minimal 8 karakter...        |
|                              |                              |
|                              | [    Simpan Sandi Baru     ] |
|                              |                              |
|                              | (i) Mode simulasi: kode OTP..|
+-------------------------------------------------------------+
```

---

## 📱 State 4: Atur Sandi Baru (Error)
**Langkah 2 dari 2**

```text
+-------------------------------------------------------------+
| [Kolom Kiri - Branding]      | [Kolom Kanan - Form]         |
|                              |                              |
| Selamat Datang               | (Langkah 2 dari 2)           |
| di SLIKU                     |                              |
|                              | Atur kata sandi baru         |
|                              | Kode 6 angka dikirim ke...   |
|      .-----------------.     |                              |
|      | Hampir! Cek     |     | [4] [8] [2] [9] [1] [7]      |
|      | lagi kode dan   |     | (!) OTP atau kata sandi tidak|
|      | sandinya ya.    |     |     valid. Periksa kode...   |
|      '-----------------'     |                              |
|          \                   | Kata sandi baru              |
|        [Maskot Tupai]        | +--------------------------+ |
|         (Kaget/Oops)         | | ********               O | |
|                              | +--------------------------+ |
|                              |                              |
|                              | [    Simpan Sandi Baru     ] |
|                              |                              |
|                              | (i) Mode simulasi: kode OTP..|
+-------------------------------------------------------------+
```

---

## 📱 State 5: Sukses (Berhasil Reset)

```text
+-------------------------------------------------------------+
| [Kolom Kiri - Branding]      | [Kolom Kanan - Feedback]     |
|                              |                              |
| Selamat Datang               |                              |
| di SLIKU                     |  [ V Kata sandi diperbarui ] |
|                              |                              |
|                              |                              |
|                              |        [ Maskot Tupai ]      |
|                              |         (Senang/Yey!)        |
|                              |                              |
|          \                   |  Sandi barumu aktif!         |
|        [Maskot Tupai]        |  Yuk masuk lagi dengan kata  |
|         (Tersenyum)          |  sandi baru dan lanjut...    |
|                              |                              |
|                              |                              |
|                              | [  Kembali ke Halaman Masuk ]|
|                              |                              |
+-------------------------------------------------------------+
```