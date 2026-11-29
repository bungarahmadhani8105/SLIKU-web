# Wireframe US-19 — Jalur Perbaikan (Rencana 30 Hari)

> **Konteks fitur:** US-19 adalah fitur lanjutan dari **US-18 — Detail 5 Faktor Skor**.  
> US-19 **bukan halaman baru di sidebar** dan bukan bagian dari Beranda. Pengguna masuk ke US-19 dari halaman US-18 melalui tombol **“Jalur Perbaikan”**.  
> Alur: **Dashboard US-05A → Credit Scoring (US-17) → Detail 5 Faktor Skor (US-18) → Jalur Perbaikan (US-19)**.

---

## 1. Tujuan halaman

Membantu pemilik UMKM menjalankan tiga rekomendasi utama selama rencana 30 hari untuk meningkatkan kesehatan usaha dan kelengkapan data yang mendukung Credit Scoring.

### User Story

Sebagai pemilik UMKM, saya ingin melihat dan menjalankan tiga rekomendasi tindakan utama agar saya dapat memperbaiki skor kesehatan usaha saya.

### Prinsip desain dan navigasi

- Pertahankan **shell/layout SLIKU yang sama** dengan dashboard dan halaman Credit Scoring yang sudah ada.
- Gunakan brand guideline SLIKU: Rhino `#0D3243`, Barley `#FFF5D1`, Neptune `#8EBD9D`, Light Olive `#B4BD62`; font utama **Plus Jakarta Sans**.
- Gunakan Ciku sebagai pemandu dengan nada ramah dan tidak menggurui. Maksimal satu ilustrasi Ciku pada halaman dan jangan menutupi konten/tombol.
- Sidebar tetap menggunakan menu yang sudah ada: **Beranda, Daily Closing, Profil Usaha, Riwayat, Credit Scoring**.
- Pada halaman US-19, item **Credit Scoring** harus menjadi menu aktif/highlight.
- Jangan menambahkan menu/sidebar baru bernama “Jalur Perbaikan”.
- Tombol kembali membawa pengguna ke halaman **US-18 — Detail 5 Faktor Skor**.

---

## 2. Entry point dan user flow

### Entry point dari US-18

Di halaman US-18, pengguna menekan tombol **“Jalur Perbaikan”**.

```text
US-18 — Detail 5 Faktor Skor
        |
        | Klik tombol “Jalur Perbaikan”
        v
US-19 — Jalur Perbaikan (Rencana 30 Hari)
        |
        | Klik “Kembali ke Detail Skor”
        v
Kembali ke US-18 — Detail 5 Faktor Skor
```

**Catatan implementasi untuk Vibe Code:**
- Buat US-19 sebagai halaman lanjutan yang dibuka dari CTA di US-18.
- Pertahankan konteks navigasi dan desain Credit Scoring yang sudah ada.
- Jangan mengubah struktur US-18 dan jangan membuat item sidebar baru.
- Jika pengguna menekan tombol kembali, arahkan kembali ke US-18, bukan ke Beranda.

---

## 3. Wireframe low-fidelity

```text
┌──────────────────────┬───────────────────────────────────────────────────────────────┐
│ LOGO SLIKU           │  ← Kembali ke Detail Skor                🔔   Warung Maju  ▾  │
│                      ├───────────────────────────────────────────────────────────────┤
│  Beranda             │                                                               │
│  Daily Closing       │  Jalur Perbaikan (Rencana 30 Hari)                            │
│  Profil Usaha        │  Ikuti langkah berikut untuk meningkatkan kesehatan usaha     │
│  Riwayat             │  dan kualitas data Anda.                                      │
│  [Credit Scoring]    │                                                               │
│                      │  ┌─────────────────────────────────────────────────────────┐  │
│                      │  │ 🗓 Rencana 30 Hari       │  ◷ 30 hari tersisa           │  │
│                      │  │   Hari ke-1 dari 30      │                              │  │
│                      │  └─────────────────────────────────────────────────────────┘  │
│                      │                                                               │
│                      │  ┌─────────────────────────────────────────────────────────┐  │
│                      │  │  🎯  Progress Keseluruhan                               │  │
│                      │  │      0 / 3 Misi                          Belum dimulai   │  │
│                      │  │  ────────────────────────────────────────────────────   │  │
│                      │  │  Selesaikan ketiga misi untuk meningkatkan kesiapan     │  │
│                      │  │  data usaha Anda.                                       │  │
│                      │  └─────────────────────────────────────────────────────────┘  │
│                      │                                                               │
│                      │  Rekomendasi Tindakan Utama                                  │
│                      │  Selesaikan tiga misi berikut sesuai kondisi usaha Anda.     │
│                      │                                                               │
│                      │  ┌─────────────────────────────────────────────────────────┐  │
│                      │  │ [ikon]  Lengkapi Bukti Nota            [Belum selesai]   │  │
│                      │  │         Unggah bukti transaksi agar data penjualan      │  │
│                      │  │         lebih lengkap dan akurat.                       │  │
│                      │  │         Target pilihan Anda: 50 nota  [Atur target]     │  │
│                      │  │         Progress: 0 / 50                                 │  │
│                      │  │         ───────────────────────────────                 │  │
│                      │  │                                  [Kerjakan Sekarang →]  │  │
│                      │  └─────────────────────────────────────────────────────────┘  │
│                      │                                                               │
│                      │  ┌─────────────────────────────────────────────────────────┐  │
│                      │  │ [ikon]  Rutin Daily Closing            [Belum selesai]   │  │
│                      │  │         Lakukan pencatatan dan penutupan kas secara     │  │
│                      │  │         konsisten.                                      │  │
│                      │  │         Target: 7 hari  •  Progress: 0 / 7               │  │
│                      │  │         ───────────────────────────────                 │  │
│                      │  │                                  [Kerjakan Sekarang →]  │  │
│                      │  └─────────────────────────────────────────────────────────┘  │
│                      │                                                               │
│                      │  ┌─────────────────────────────────────────────────────────┐  │
│                      │  │ [ikon]  Hubungkan QRIS                 [Belum selesai]   │  │
│                      │  │         Sambungkan akun QRIS untuk melengkapi sumber    │  │
│                      │  │         data transaksi.                                 │  │
│                      │  │         Target: 1 koneksi aktif • Progress: 0 / 1       │  │
│                      │  │         ───────────────────────────────                 │  │
│                      │  │                                  [Kerjakan Sekarang →]  │  │
│                      │  └─────────────────────────────────────────────────────────┘  │
└──────────────────────┴───────────────────────────────────────────────────────────────┘
```

*Wireframe bersifat low-fidelity. Ikon, ilustrasi, ukuran, jarak, warna, komponen, dan gaya visual final harus mengikuti dashboard SLIKU yang telah disetujui.*

---

## 4. Detail komponen dan perilaku

### A. Header dan navigasi

| Elemen | Perilaku |
|---|---|
| Tombol “Kembali ke Detail Skor” | Kembali ke halaman US-18 — Detail 5 Faktor Skor. |
| Notifikasi | Gunakan komponen notifikasi yang sama dengan halaman SLIKU lainnya. |
| Nama usaha / dropdown akun | Gunakan komponen header yang sudah ada. |
| Sidebar | Sama dengan dashboard; **Credit Scoring aktif**. Tidak menambah menu baru. |

### B. Ringkasan rencana 30 hari

Tampilkan:
- Label **Rencana 30 Hari**.
- Hari ke berapa dari 30 hari, dihitung dari tanggal mulai rencana.
- Sisa hari, dihitung dinamis dari tanggal mulai dan tanggal akhir rencana.

Tanggal mulai dan akhir tidak boleh ditulis permanen di desain/kode. Ambil dari data rencana pengguna.

### C. Progress keseluruhan

Tampilkan:
- Jumlah misi yang sudah selesai dari total 3 misi, contoh awal **0 / 3 Misi**.
- Progress bar berdasarkan jumlah misi selesai.
- Status keseluruhan:
  - `Belum dimulai` jika belum ada misi yang mulai/selesai.
  - `Dalam proses` jika minimal satu misi sudah berjalan tetapi belum semua selesai.
  - `Selesai` jika ketiga misi sudah memenuhi kriterianya.

**Penting:** progress keseluruhan dihitung dari **jumlah misi selesai (0–3)**, bukan menjumlahkan nota + hari Daily Closing + koneksi QRIS. Satuan tiap target berbeda, sehingga tidak tepat dijadikan satu total seperti 0/58.

### D. Misi 1 — Lengkapi Bukti Nota

Tampilkan:
- Judul: **Lengkapi Bukti Nota**.
- Deskripsi: “Unggah bukti transaksi agar data penjualan lebih lengkap dan akurat.”
- Target nota pilihan pengguna.
- Tombol **Atur target**.
- Progress aktual, misalnya `0 / 50`.
- Progress bar dan status misi.
- CTA **Kerjakan Sekarang**.

#### Atur target nota

Target nota ditentukan oleh pemilik UMKM sesuai perkiraan volume transaksi/penjualan selama periode 30 hari.

- Sediakan kontrol untuk memasukkan atau memilih jumlah target nota.
- Contoh nilai awal pada mockup: **50 nota**. Ini hanya contoh, bukan target wajib semua UMKM.
- Target dapat disesuaikan oleh pengguna.
- Setelah disimpan, target baru digunakan sebagai denominator progress misi.
- Jumlah nota aktual harus berasal dari bukti nota yang berhasil diunggah dan tervalidasi sesuai aturan sistem.

Contoh tampilan saat target terlampaui:
- Target: `50 nota`
- Aktual: `65 nota`
- Progress: `65 / 50`
- Status: **Target tercapai**
- Persentase: `130%`

Progress bar boleh terisi penuh pada 100%, tetapi angka aktual dan persentase di teks tetap menunjukkan pencapaian di atas target. Jangan membatasi angka aktual menjadi 50.

CTA **Kerjakan Sekarang** mengarahkan pengguna ke alur unggah bukti nota yang sudah tersedia (fitur terkait, misalnya US-10). Jangan membuat ulang fitur unggah nota di dalam US-19.

### E. Misi 2 — Rutin Daily Closing

Tampilkan:
- Judul: **Rutin Daily Closing**.
- Deskripsi: “Lakukan pencatatan dan penutupan kas secara konsisten.”
- Target: **7 hari**.
- Progress awal: `0 / 7`.
- Progress bar, status, dan CTA **Kerjakan Sekarang**.

Progress dihitung dari aktivitas Daily Closing yang berhasil tercatat/tersimpan sesuai aturan sistem. CTA mengarahkan ke fitur Daily Closing yang sudah ada (misalnya US-09/US-11 sesuai implementasi proyek), bukan membuat halaman Daily Closing baru.

### F. Misi 3 — Hubungkan QRIS

Tampilkan:
- Judul: **Hubungkan QRIS**.
- Deskripsi: “Sambungkan akun QRIS untuk melengkapi sumber data transaksi.”
- Target: **1 koneksi aktif**.
- Progress awal: `0 / 1`.
- Progress bar, status, dan CTA **Kerjakan Sekarang**.

Progress menjadi `1 / 1` hanya jika koneksi QRIS berhasil dan berstatus aktif/terverifikasi sesuai aturan integrasi. CTA mengarahkan ke fitur integrasi data yang sudah tersedia (bukan membuat modul integrasi baru di US-19).

---

## 5. Status misi dan aturan progress

Gunakan status berikut pada masing-masing kartu:
- **Belum selesai** — target belum tercapai.
- **Target tercapai** — target misi sudah terpenuhi.
- Jika dibutuhkan untuk membedakan aktivitas, gunakan **Dalam proses** ketika ada progress tetapi target belum tercapai.

Kriteria selesai:
1. **Bukti Nota:** jumlah nota valid yang berhasil diunggah mencapai atau melampaui target pilihan pengguna.
2. **Daily Closing:** pengguna menyelesaikan 7 hari Daily Closing yang memenuhi kriteria pencatatan sistem.
3. **QRIS:** akun QRIS berhasil terhubung dan aktif/terverifikasi.

Satu misi dihitung selesai ketika kriterianya terpenuhi. Perubahan progress harus mengikuti data aktivitas sebenarnya, bukan checkbox manual.

---

## 6. Acceptance Criteria (AC)

1. **Given** pengguna berada di halaman US-18, **when** pengguna menekan tombol “Jalur Perbaikan”, **then** sistem membuka halaman US-19.
2. **Given** pengguna berada di US-19, **when** pengguna menekan “Kembali ke Detail Skor”, **then** sistem mengembalikan pengguna ke US-18.
3. **Given** pengguna membuka US-19, **then** sidebar tetap sama seperti dashboard dan menu Credit Scoring ditandai aktif.
4. **Given** belum ada aktivitas pada ketiga misi, **then** progress keseluruhan menampilkan `0 / 3 Misi`.
5. **Given** pengguna belum menyelesaikan misi, **then** progress misi menampilkan kondisi awal sesuai targetnya.
6. **Given** pengguna mengubah target nota, **when** target disimpan, **then** denominator progress nota menggunakan target yang baru.
7. **Given** jumlah nota valid melebihi target, **then** sistem tetap menampilkan jumlah aktual (misalnya `65 / 50`) dan status `Target tercapai`.
8. **Given** pengguna berhasil menyelesaikan kriteria sebuah misi, **then** status misi berubah otomatis menjadi `Target tercapai` dan progress keseluruhan bertambah satu.
9. **Given** aktivitas Daily Closing berhasil tercatat, **then** progress misi Daily Closing diperbarui berdasarkan aktivitas tersebut.
10. **Given** QRIS telah terhubung dan aktif/terverifikasi, **then** progress misi QRIS menjadi `1 / 1`.
11. **Given** seluruh tiga misi telah selesai, **then** progress keseluruhan menjadi `3 / 3 Misi` dan status menjadi `Selesai`.

---

## 7. Catatan implementasi untuk Vibe Code

**Jangan membangun US-19 sebagai halaman yang berdiri sendiri tanpa hubungan ke US-18.** Ini merupakan kelanjutan dari alur Credit Scoring.

1. Tambahkan navigasi ke US-19 dari tombol **“Jalur Perbaikan”** pada US-18.
2. Gunakan layout global, sidebar, header, font, palet warna, dan komponen yang sama dengan dashboard/halaman Credit Scoring yang sudah ada.
3. Set sidebar aktif ke **Credit Scoring**.
4. Sediakan tombol kembali yang mengarah ke **US-18 — Detail 5 Faktor Skor**.
5. Jangan mengubah isi/struktur US-18 dan jangan menambahkan item sidebar.
6. Tampilkan tiga misi dalam kartu rekomendasi pada satu halaman US-19.
7. Target nota harus bisa diatur pengguna dan disimpan; angka 50 hanya nilai contoh pada mockup.
8. Progress tiap misi harus membaca status aktivitas dari fitur yang sudah ada. Hindari membuat data progress palsu atau checkbox manual.
9. CTA tiap misi harus menautkan ke fitur terkait yang sudah tersedia: unggah nota, Daily Closing, dan integrasi QRIS.
10. Tanggal rencana, hari ke berapa, sisa hari, jumlah aktual, dan persentase harus dinamis.
11. Jika data integrasi/aktivitas belum tersedia, tampilkan status awal yang jujur; jangan menandai misi selesai secara otomatis tanpa bukti dari sistem.

---

## 8. Ringkasan keputusan desain

- US-19 = halaman **Jalur Perbaikan (Rencana 30 Hari)**.
- Parent/halaman asal = **US-18 — Detail 5 Faktor Skor**.
- Entry point = tombol **Jalur Perbaikan** pada US-18.
- Back navigation = kembali ke US-18.
- Sidebar aktif = **Credit Scoring**.
- Tidak ada menu sidebar baru.
- Total misi = 3.
- Progress keseluruhan = jumlah misi selesai dari 3.
- Target nota = ditentukan sendiri oleh UMKM.
- Target Daily Closing = 7 hari.
- Target QRIS = 1 koneksi aktif.
- Progress misi diperbarui otomatis berdasarkan aktivitas valid pada fitur terkait.
