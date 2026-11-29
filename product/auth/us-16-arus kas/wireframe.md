# Wireframe US-16 — Lihat Tren Arus Kas 30 Hari

## 1. Informasi Fitur
- **User Story:** Sebagai pengguna, saya ingin melihat grafik tren surplus kas 30 hari terakhir, agar saya dapat memantau stabilitas omzet bulanan.
- **Prioritas:** Must
- **Ukuran:** M
- **Halaman:** Ringkasan Aktivitas
- **Akses:** Beranda / Dashboard US-05A → klik card **Ringkasan Aktivitas**.

## 2. Hubungan dengan Dashboard US-05A

US-16 adalah halaman turunan dari card **Ringkasan Aktivitas** yang sudah ada pada Dashboard US-05A.

Alur:
1. Pengguna membuka Beranda.
2. Pengguna memilih card Ringkasan Aktivitas.
3. Sistem membuka halaman khusus Ringkasan Aktivitas (US-16).
4. Pengguna melihat tren surplus kas dan dapat memilih periode 7 atau 30 hari.
5. Pengguna menekan **Kembali ke Beranda** untuk kembali ke Dashboard US-05A.

**Batasan desain:** Tidak menambah menu/section sidebar, tidak mengubah susunan Dashboard US-05A, dan tetap menggunakan sidebar, header akun, notifikasi, warna, tipografi, ikon, serta gaya card SLIKU yang sudah ada. Halaman US-16 adalah halaman konten, bukan menu sidebar baru.

## 3. Struktur Wireframe (Desktop)

```text
┌──────────────────────────┬──────────────────────────────────────────────────────────────┐
│       LOGO SLIKU         │  ← Kembali ke Beranda          🔔       Warung Maju  ▾       │
├──────────────────────────┼──────────────────────────────────────────────────────────────┤
│ 🏠 Beranda               │                                                              │
│ ▦  Daily Closing         │  [Ikon] Ringkasan Aktivitas                  [7 Hari] [30 Hari]│
│ ▤  Profil Usaha          │        Pantau tren arus kas usaha dalam periode terpilih     │
│ ◷  Riwayat               │                                                              │
│ ▥  Credit Scoring        │  ┌────────────────┐ ┌────────────────┐ ┌────────────────┐    │
│                          │  │ Total          │ │ Total          │ │ Surplus Kas    │    │
│                          │  │ Pemasukan      │ │ Pengeluaran    │ │                │    │
│                          │  │ Rp xx.xxx.xxx  │ │ Rp xx.xxx.xxx  │ │ Rp xx.xxx.xxx  │    │
│                          │  │ perubahan %    │ │ perubahan %    │ │ perubahan %    │    │
│                          │  └────────────────┘ └────────────────┘ └────────────────┘    │
│                          │                                                              │
│                          │  ┌──────────────────────────────────────────────────────┐    │
│                          │  │ Tren Surplus Kas 30 Hari Terakhir                   │    │
│                          │  │                                                      │    │
│                          │  │ Rp6 jt ┤                         ╭──●                │    │
│                          │  │ Rp4 jt ┤       ╭──╮    ╭────╮  ╭─╯                   │    │
│                          │  │ Rp2 jt ┤  ╭────╯  ╰────╯    ╰──╯                     │    │
│                          │  │   Rp0 ┼──────────────────────────────────────       │    │
│                          │  │       1 Nov   7 Nov   14 Nov   21 Nov   30 Nov       │    │
│                          │  └──────────────────────────────────────────────────────┘    │
│                          │                                                              │
│                          │  ┌──────────────────────────────────────────────────────┐    │
│                          │  │ 💡 Insight Hari Ini                                 │    │
│                          │  │ Tren surplus kas ... dibanding periode sebelumnya.  │    │
│                          │  │                                                      │    │
│                          │  │ Surplus Tertinggi       │ Surplus Terendah            │    │
│                          │  │ Rp x.xxx.xxx            │ Rp x.xxx.xxx               │    │
│                          │  │ (tanggal)               │ (tanggal)                  │    │
│                          │  └──────────────────────────────────────────────────────┘    │
│                          │                                                              │
│ ──────────────────────── │                                                              │
│ 👤 Warung Maju / UMKM    │                                                              │
│ ↪ Keluar                 │                                                              │
└──────────────────────────┴──────────────────────────────────────────────────────────────┘
```

## 4. Detail Komponen

### A. Header
- Tombol **← Kembali ke Beranda**.
- Ikon notifikasi dan dropdown nama usaha tetap mengikuti header aplikasi.
- Judul: **Ringkasan Aktivitas**.
- Deskripsi: **Pantau tren arus kas usaha Anda dalam 30 hari terakhir.**

### B. Filter Periode
Segmented control:
- **7 Hari**
- **30 Hari** — default saat halaman pertama kali dibuka.

Perilaku:
- Memilih 7 Hari memperbarui seluruh ringkasan, grafik, dan insight berdasarkan tujuh hari terakhir.
- Memilih 30 Hari memperbarui seluruh ringkasan, grafik, dan insight berdasarkan tiga puluh hari terakhir.
- Periode aktif diberi tampilan teal gelap.

### C. Kartu Ringkasan Angka
Tampilkan tiga kartu sejajar:
1. **Total Pemasukan:** jumlah pemasukan dari Daily Closing pada periode terpilih.
2. **Total Pengeluaran:** jumlah pengeluaran dari Daily Closing pada periode terpilih.
3. **Surplus Kas:** nilai surplus kas periode terpilih sesuai definisi perhitungan produk.

Persentase perubahan dibandingkan periode sebelumnya boleh ditampilkan jika data pembanding tersedia. Jangan menampilkan persentase yang tidak dapat dihitung.

### D. Grafik Tren Surplus Kas
- Jenis: **line chart**.
- Judul: **Tren Surplus Kas 30 Hari Terakhir** (judul menyesuaikan periode terpilih).
- Sumbu X: tanggal dalam periode.
- Sumbu Y: nilai surplus dalam Rupiah.
- Sumber titik data: Daily Closing tersimpan.
- Hover/klik titik menampilkan tanggal dan nilai surplus.
- Label tanggal diringkas agar tidak bertumpuk.
- Jangan membuat data simulasi terlihat sebagai data riil pengguna.

### E. Panel Insight Hari Ini
Tampilkan:
- Ringkasan tren (meningkat, menurun, atau relatif stabil) dibandingkan periode sebelumnya, jika data pembanding cukup.
- **Surplus Tertinggi:** nilai dan tanggal.
- **Surplus Terendah:** nilai dan tanggal.

Insight harus berdasarkan data aktual. Jika data tidak cukup untuk perbandingan, tampilkan keterangan bahwa insight belum tersedia.

## 5. State / Kondisi Halaman

### Data tersedia (minimal 2 Daily Closing)
- Grafik garis dirender.
- Ringkasan angka dihitung dari data periode.
- Insight ditampilkan jika data yang diperlukan tersedia.

### Data closing kurang dari 2
Acceptance Criteria menyatakan grafik dirender jika minimal ada 2 data closing. Jika belum terpenuhi:
- Tampilkan empty state pada area grafik.
- Judul: **Belum cukup data untuk menampilkan tren**.
- Keterangan: **Selesaikan minimal 2 Daily Closing agar tren arus kas dapat ditampilkan.**
- Tombol **Mulai Daily Closing** mengarah ke fitur Daily Closing.
- Jangan menggambar grafik seolah-olah data sudah cukup.

### Tidak ada data pada periode terpilih
- Tampilkan empty state: **Belum ada data Daily Closing pada periode ini.**
- Pengguna tetap dapat mengganti periode atau kembali ke Beranda.

### Loading / Error
- Loading: gunakan skeleton pada kartu angka dan grafik.
- Error: tampilkan pesan data gagal dimuat dan tombol **Coba Lagi**.
- Jangan mengganti kegagalan pengambilan data dengan angka nol.

## 6. Aturan Data dan Perhitungan
- Gunakan data Daily Closing yang sudah tersimpan.
- Total pemasukan periode = jumlah pemasukan harian pada periode.
- Total pengeluaran periode = jumlah pengeluaran harian pada periode.
- Surplus kas harian/periode harus mengikuti definisi dan rumus yang sudah ditetapkan pada produk.
- Titik grafik mewakili tanggal yang memiliki data closing.
- Nilai tertinggi/terendah dihitung dari surplus harian pada periode terpilih.

**Penting:** Bedakan surplus kas dari saldo akhir aktual. Saldo akhir aktual adalah jumlah uang riil saat penutupan, sedangkan surplus adalah metrik arus kas sesuai rumus produk. Jangan membuat rumus baru di frontend. Jika tanggal tidak memiliki data, jangan mengarang nilai.

## 7. Interaksi Pengguna

| Aksi | Respons |
|---|---|
| Klik card Ringkasan Aktivitas di Beranda | Buka halaman US-16 |
| Klik 7 Hari | Perbarui semua data untuk 7 hari terakhir |
| Klik 30 Hari | Perbarui semua data untuk 30 hari terakhir |
| Hover/klik titik grafik | Tampilkan tanggal dan nilai surplus |
| Klik Kembali ke Beranda | Kembali ke Dashboard US-05A |
| Klik Mulai Daily Closing | Arahkan ke fitur Daily Closing |
| Klik Coba Lagi | Ambil ulang data halaman |

## 8. Pemetaan Acceptance Criteria

| Acceptance Criteria | Implementasi |
|---|---|
| Given beranda dimuat | Card Ringkasan Aktivitas tersedia di Dashboard US-05A sebagai pintu masuk |
| When ada minimal 2 data closing | Halaman US-16 menampilkan grafik dari data Daily Closing |
| Then grafik garis dirender | Grafik tampil pada halaman Ringkasan Aktivitas setelah card dibuka |

**Catatan requirement:** AC menyebut grafik dirender ketika Beranda dimuat, sedangkan konsep navigasi yang disepakati menampilkan grafik lengkap setelah card Ringkasan Aktivitas diklik. Agar implementasi tidak ambigu, card di Beranda dapat tetap menampilkan ringkasan singkat dan halaman US-16 menampilkan grafik lengkap. Jika pengujian AC mengharuskan grafik lengkap sudah dirender langsung di Beranda, hal ini perlu dikonfirmasi dengan pemilik requirement.

## 9. Catatan Implementasi untuk Vibe Coder
1. Gunakan layout, sidebar, dan header yang sama dengan halaman SLIKU lainnya.
2. Buat halaman/route konten **Ringkasan Aktivitas** yang dibuka dari card di Beranda. Jangan menambah item sidebar.
3. Pertahankan card Ringkasan Aktivitas di Dashboard US-05A sebagai entry point.
4. Gunakan satu state periode aktif (`7 Hari` atau `30 Hari`) untuk memperbarui seluruh kartu, grafik, dan insight.
5. Ambil data dari sumber Daily Closing yang sama; jangan membuat dataset terpisah yang tidak tersinkron.
6. Format nilai uang secara konsisten dalam Rupiah, misalnya `Rp4.300.000`.
7. Pastikan grafik responsif dan label sumbu tidak bertumpuk.
8. Data contoh untuk development harus dibedakan dari data pengguna sebenarnya.

## 10. Di Luar Cakupan
- Tidak menambah menu sidebar.
- Tidak mengubah struktur global Dashboard US-05A.
- Tidak membuat integrasi sumber data baru.
- Tidak mengubah atau menyimpan ulang transaksi Daily Closing.
- Tidak menambahkan prediksi atau rekomendasi finansial yang tidak diminta.
- Tidak mengubah fitur Credit Scoring.

---

**Hasil yang diharapkan:** Pengguna membuka Beranda US-05A, memilih card Ringkasan Aktivitas, lalu masuk ke halaman khusus yang menampilkan ringkasan pemasukan/pengeluaran/surplus, grafik tren surplus kas 7 atau 30 hari, serta insight berdasarkan data Daily Closing yang tersimpan.
