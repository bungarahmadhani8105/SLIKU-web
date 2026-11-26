# Wireframe US-11 — Simpan & Konfirmasi Rekonsiliasi Kas

**Produk:** SLIKU  
**Modul:** Daily Closing  
**User Story:** US-11 — Simpan & Konfirmasi Rekonsiliasi Kas  
**Prioritas:** Must  
**Ukuran:** M  
**Jenis dokumen:** Low-fidelity wireframe dan spesifikasi UI

---

## 1. Tujuan halaman

Halaman ini menjadi tahap pemeriksaan akhir sebelum pengguna menyimpan pencatatan Daily Closing secara final. Pengguna melihat ringkasan empat angka utama, hasil perhitungan saldo teoritis, nominal selisih, status rekonsiliasi, serta bukti nota jika tersedia.

Setelah pengguna menekan **Kunci & Simpan Final**, sistem menyimpan pencatatan ke database secara final dan mengunci data harian.

### User Story

Sebagai pengguna, saya ingin melihat halaman konfirmasi apakah saldo saya sesuai (*match*), agar data harian terkunci dengan valid.

### Acceptance Criteria

1. **Given** form disubmit, **When** layar konfirmasi muncul, **Then** pengguna bisa menyimpan pencatatan ke database secara final.

### Konteks alur

- Halaman ini merupakan lanjutan dari input Daily Closing US-09.
- Bukti nota dari US-10 ditampilkan apabila pengguna telah mengunggahnya.
- Halaman ini bukan dashboard baru; gunakan kerangka dashboard SLIKU yang sama.
- Aksi **Ubah Data** mengembalikan pengguna ke form sebelumnya agar dapat memperbaiki angka.
- Aksi **Kunci & Simpan Final** menjadi konfirmasi akhir penyimpanan.

---

## 2. Struktur halaman

```text
┌──────────────────────────────┬──────────────────────────────────────────────────────────────────────────────┐
│                              │  Konfirmasi Rekonsiliasi Kas                 🔔       Warung Maju  ﹀        │
│          LOGO SLIKU           ├──────────────────────────────────────────────────────────────────────────────┤
│                              │                                                                              │
│  🏠  Beranda                 │  Beranda  >  Daily Closing  >  Konfirmasi Rekonsiliasi                       │
│                              │                                                                              │
│  ▦   Daily Closing           │  Rekapitulasi Daily Closing                         [Ilustrasi maskot SLIKU] │
│      (menu aktif)            │  Pastikan data berikut sudah sesuai sebelum disimpan secara final.          │
│                              │                                                                              │
│  ▣   Profil Usaha            │  ┌────────────────────────────────────────────────────────────────────────┐  │
│                              │  │  [✓]  Saldo Sesuai (Match)                                              │  │
│  ◷   Riwayat                 │  │       Perhitungan sesuai dengan kas aktual. Data siap untuk dikunci.    │  │
│                              │  │                                                                        │  │
│  ▥   Credit Scoring          │  │  RINGKASAN ANGKA                                                       │  │
│                              │  │  ┌────────────┐ ┌────────────┐ ┌────────────┐ ┌────────────────┐    │  │
│                              │  │  │ Kas Awal   │ │ Pemasukan  │ │ Pengeluaran│ │ Kas Akhir      │    │  │
│                              │  │  │ Rp 100.000 │ │ Rp 850.000 │ │ Rp 200.000 │ │ Aktual         │    │  │
│                              │  │  │            │ │            │ │            │ │ Rp 750.000     │    │  │
│                              │  │  └────────────┘ └────────────┘ └────────────┘ └────────────────┘    │  │
│                              │  │                                                                        │  │
│                              │  │  ┌────────────────────────────────────────────────────────────────┐  │  │
│                              │  │  │ Saldo Teoritis       Selisih Kas          Status               │  │  │
│                              │  │  │ Rp 750.000           Rp 0                 ✓ Match              │  │  │
│                              │  │  │ (Kas Awal + Pemasukan) - Pengeluaran                           │  │  │
│                              │  │  └────────────────────────────────────────────────────────────────┘  │  │
│                              │  │                                                                        │  │
│                              │  │  BUKTI NOTA                                                           │  │
│                              │  │  ┌──────────────┐  nota-belanja.jpg       [V2 • Dengan Bukti]         │  │
│                              │  │  │  Thumbnail   │  2,4 MB • 22/11/2026, 17:24       [Lihat Detail]   │  │
│                              │  │  │  nota        │                                                   │  │
│                              │  │  └──────────────┘                                                   │  │
│                              │  │                                                                        │  │
│                              │  │  [Ubah Data]                [Kembali]       [🔒 Kunci & Simpan Final →] │  │
│                              │  └────────────────────────────────────────────────────────────────────────┘  │
│                              │                                                                              │
│  ───────────────────────     │                                                                              │
│  ◉ Warung Maju               │                                                                              │
│    UMKM                      │                                                                              │
│  ⇥ Keluar                    │                                                                              │
└──────────────────────────────┴──────────────────────────────────────────────────────────────────────────────┘
```

*Nilai nominal, nama file, ukuran, dan waktu pada contoh merupakan data ilustrasi untuk menjelaskan tata letak.*

---

## 3. Anatomi dan komponen UI

### A. Sidebar dan header

| Elemen | Tipe | Keterangan |
|---|---|---|
| Logo SLIKU | Brand | Tetap di bagian atas sidebar. |
| Beranda | Menu navigasi | Menu menuju dashboard utama. |
| Daily Closing | Menu aktif | Menandai pengguna sedang berada pada alur Daily Closing. |
| Profil Usaha | Menu navigasi | Menu menuju profil usaha. |
| Riwayat | Menu navigasi | Menu menuju riwayat pencatatan. |
| Credit Scoring | Menu navigasi | Menu menuju fitur Credit Scoring. |
| Profil akun | Area akun | Menampilkan nama usaha dan kategori UMKM. |
| Keluar | Aksi | Mengakhiri sesi pengguna. |
| Header global | Header | Judul halaman, notifikasi, dan pemilih akun. |
| Breadcrumb | Navigasi lokasi | Beranda > Daily Closing > Konfirmasi Rekonsiliasi. |

### B. Judul dan pengantar

- **Judul halaman:** Rekapitulasi Daily Closing.
- **Deskripsi:** Pastikan data berikut sudah sesuai sebelum disimpan secara final.
- **Ilustrasi:** Gunakan maskot/ilustrasi SLIKU yang sama dengan halaman sebelumnya.
- **Tujuan:** Menjelaskan bahwa pengguna sedang memeriksa data sebelum penguncian final.

### C. Status rekonsiliasi

| Elemen | Komponen | Fungsi |
|---|---|---|
| Ikon status | Status icon | Menunjukkan hasil rekonsiliasi. |
| Judul status | Heading | Menampilkan “Saldo Sesuai (Match)” atau status selisih. |
| Deskripsi status | Helper text | Menjelaskan apakah data siap dikunci atau perlu diperiksa. |

### D. Ringkasan empat angka utama

Empat angka ditampilkan dalam empat kartu sejajar pada desktop.

| Urutan | Label | Sumber data |
|---|---|---|
| 1 | Kas Awal | Nilai Kas Awal dari US-09. |
| 2 | Pemasukan | Nilai Pemasukan dari US-09. |
| 3 | Pengeluaran | Nilai Pengeluaran dari US-09. |
| 4 | Kas Akhir Aktual | Nilai Kas Akhir Aktual dari US-09. |

Nilai harus ditampilkan dalam format Rupiah dan bersifat read-only pada halaman konfirmasi.

### E. Ringkasan perhitungan

**Saldo Teoritis**

`Kas Awal + Pemasukan - Pengeluaran`

**Selisih Kas**

`Kas Akhir Aktual - Saldo Teoritis`

| Elemen | Fungsi |
|---|---|
| Saldo Teoritis | Menampilkan hasil perhitungan sistem. |
| Selisih Kas | Menampilkan selisih nominal antara kas aktual dan saldo teoritis. |
| Status | Menampilkan Match atau Discrepancy berdasarkan hasil perhitungan. |

### F. Bukti nota

Bagian bukti nota ditampilkan apabila pengguna melampirkan bukti melalui US-10.

| Elemen | Fungsi |
|---|---|
| Thumbnail | Pratinjau foto nota. |
| Nama file | Nama berkas yang diunggah. |
| Metadata | Ukuran file serta tanggal/waktu unggah jika tersedia. |
| Badge Data Confidence | Menampilkan V2 • Dengan Bukti jika bukti telah berhasil disimpan. |
| Lihat Detail | Membuka pratinjau bukti dengan ukuran lebih besar. |

Jika pengguna tidak mengunggah bukti, tampilkan keterangan **V1 • Catatan Mandiri** atau informasi tanpa bukti sesuai status data yang tersedia. Jangan menampilkan thumbnail atau nama file palsu.

### G. Aksi halaman

| Tombol | Tipe | Perilaku |
|---|---|---|
| Ubah Data | Secondary / outline | Kembali ke form US-09 untuk mengubah angka. |
| Kembali | Secondary / outline | Kembali ke langkah sebelumnya sesuai alur aplikasi. |
| Kunci & Simpan Final | Primary | Meminta konfirmasi akhir, menyimpan pencatatan ke database, lalu mengunci data harian. |

---

## 4. Kondisi tampilan

### A. Saldo Sesuai (MATCH)

Ditampilkan saat:

`Kas Akhir Aktual = Saldo Teoritis`

```text
┌──────────────────────────────────────────────────────────────────────────────┐
│  [✓ HIJAU]  Saldo Sesuai (Match)                                             │
│             Perhitungan sesuai dengan kas aktual. Data siap untuk dikunci.   │
│                                                                              │
│  Saldo Teoritis       Rp 750.000                                             │
│  Selisih Kas          Rp 0                                                   │
│  Status               ✓ Match                                                │
│                                                                              │
│  [Ubah Data]                         [Kunci & Simpan Final →]                │
└──────────────────────────────────────────────────────────────────────────────┘
```

**Perilaku:**
- Gunakan indikator hijau.
- Tampilkan selisih Rp 0.
- Pengguna dapat mengubah data sebelum penyimpanan final.
- Pengguna dapat melanjutkan ke proses penguncian final.

### B. Terdapat Selisih (DISCREPANCY)

Ditampilkan saat:

`Kas Akhir Aktual ≠ Saldo Teoritis`

```text
┌──────────────────────────────────────────────────────────────────────────────┐
│  [!] ORANYE  Terdapat Selisih Kas                                            │
│               Kas akhir aktual belum sesuai dengan saldo teoritis.          │
│                                                                              │
│  Saldo Teoritis       Rp 750.000                                             │
│  Kas Akhir Aktual     Rp 730.000                                             │
│  Selisih Kas          -Rp 20.000                                             │
│                                                                              │
│  Catatan Selisih (sesuai aturan validasi yang ditetapkan)                    │
│  ┌────────────────────────────────────────────────────────────────────────┐  │
│  │ Contoh: Ada pembelian kecil yang belum tercatat...                     │  │
│  └────────────────────────────────────────────────────────────────────────┘  │
│                                                                              │
│  [Ubah Data]                         [Kunci & Simpan Final →]                │
└──────────────────────────────────────────────────────────────────────────────┘
```

**Perilaku:**
- Gunakan indikator oranye untuk menandai selisih.
- Tampilkan nominal selisih secara jelas, termasuk tanda positif atau negatif.
- Sediakan area catatan selisih sesuai ketentuan validasi final.
- Jangan mengubah nilai input secara otomatis.
- Tetap tampilkan ringkasan empat angka utama.

---

## 5. Dialog konfirmasi sebelum penguncian

Saat pengguna menekan **Kunci & Simpan Final**, tampilkan dialog konfirmasi agar tindakan penguncian tidak terjadi secara tidak sengaja.

```text
┌──────────────────────────────────────────────────────────────┐
│                                                              │
│                  [ikon gembok]                               │
│                                                              │
│              Simpan Daily Closing Final?                     │
│                                                              │
│  Pastikan seluruh angka dan hasil rekonsiliasi sudah benar.  │
│  Setelah disimpan, pencatatan harian akan dikunci.            │
│                                                              │
│           [Periksa Kembali]  [Ya, Kunci & Simpan]             │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

**Interaksi:**
- **Periksa Kembali:** Menutup dialog dan tetap berada di halaman konfirmasi.
- **Ya, Kunci & Simpan:** Menjalankan penyimpanan final.
- Selama penyimpanan berlangsung, tampilkan loading dan cegah klik berulang.

---

## 6. Kondisi setelah berhasil disimpan

Setelah database mengonfirmasi penyimpanan berhasil, tampilkan feedback sukses.

```text
┌──────────────────────────────────────────────────────────────┐
│                                                              │
│                     [✓ BERHASIL]                             │
│                                                              │
│            Daily Closing Berhasil Disimpan                   │
│                                                              │
│       Pencatatan harian telah dikunci dan tersimpan.          │
│                                                              │
│                   Status: CLOSED / LOCKED                    │
│                                                              │
│                  [Kembali ke Dashboard]                      │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

**Perilaku:**
- Tampilkan notifikasi sukses hanya setelah penyimpanan berhasil.
- Status pencatatan menjadi `CLOSED / LOCKED`.
- Data harian tidak lagi dapat diedit melalui alur input biasa.
- Dashboard menampilkan saldo/rekap terbaru.
- Pengguna diarahkan kembali ke Dashboard Home sesuai alur.

---

## 7. Validasi dan state sistem

| State | Kondisi | Perilaku UI |
|---|---|---|
| Memuat konfirmasi | Data Daily Closing sedang diambil | Tampilkan skeleton/loading. |
| Match | Kas akhir aktual sama dengan saldo teoritis | Tampilkan status hijau dan selisih Rp 0. |
| Discrepancy | Kas akhir aktual berbeda dari saldo teoritis | Tampilkan status oranye dan nominal selisih. |
| Bukti tersedia | Bukti US-10 tersimpan | Tampilkan thumbnail, metadata, dan V2. |
| Tanpa bukti | Tidak ada bukti yang tersimpan | Tampilkan status V1/tanpa bukti; jangan tampilkan file dummy. |
| Dialog konfirmasi | Pengguna menekan Kunci & Simpan Final | Tampilkan dialog persetujuan. |
| Menyimpan | Pengguna menyetujui dialog | Tampilkan loading dan nonaktifkan aksi ganda. |
| Berhasil | Database mengonfirmasi penyimpanan | Tampilkan sukses dan status CLOSED / LOCKED. |
| Gagal | Penyimpanan gagal | Tampilkan pesan gagal; jangan mengunci data atau mengklaim berhasil. |

### Contoh microcopy

**Match:**

> Saldo Sesuai (Match). Perhitungan sesuai dengan kas aktual. Data siap untuk dikunci.

**Discrepancy:**

> Terdapat Selisih Kas. Kas akhir aktual belum sesuai dengan saldo teoritis. Periksa kembali data atau tambahkan catatan.

**Dialog final:**

> Pastikan seluruh angka dan hasil rekonsiliasi sudah benar. Setelah disimpan, pencatatan harian akan dikunci.

**Berhasil:**

> Daily Closing berhasil disimpan. Pencatatan harian telah dikunci dan tersimpan.

**Gagal:**

> Daily Closing belum berhasil disimpan. Silakan coba kembali. Data belum dikunci.

---

## 8. Spesifikasi visual — konsistensi dashboard SLIKU

| Elemen | Acuan |
|---|---|
| Sidebar | Teal gelap, struktur dan lebar sama dengan halaman SLIKU sebelumnya. |
| Menu aktif | Daily Closing dengan highlight hijau-teal lembut. |
| Header | Latar cream, judul halaman, notifikasi, dan nama usaha. |
| Background | Cream hangat dengan dekorasi tanaman lembut. |
| Maskot | Gunakan maskot SLIKU yang sama, bukan karakter baru. |
| Card utama | Putih, rounded corner, shadow lembut. |
| Status Match | Hijau untuk status sesuai. |
| Status Discrepancy | Oranye untuk kondisi selisih/perlu perhatian. |
| Angka ringkasan | Empat kartu dengan ikon sederhana dan nominal yang mudah dipindai. |
| Panel perhitungan | Card atau strip terpisah untuk saldo teoritis, selisih, dan status. |
| Bukti nota | Thumbnail, nama file, metadata, badge Data Confidence, dan aksi lihat detail. |
| Tombol primer | Teal gelap, teks putih, ikon gembok dan panah. |
| Tombol sekunder | Outline teal dengan latar terang. |
| Tipografi | Pertahankan keluarga font, ukuran, dan hierarki dari dashboard sebelumnya. |

**Prinsip konsistensi:** US-11 adalah halaman lanjutan Daily Closing. Jangan membuat sidebar, header, warna, bentuk card, radius, tipografi, atau gaya tombol baru. Perubahan hanya pada isi konten untuk kebutuhan pemeriksaan dan konfirmasi rekonsiliasi.

---

## 9. Responsive behavior

| Perangkat | Susunan |
|---|---|
| Desktop | Sidebar penuh; empat kartu angka sejajar; panel perhitungan dan bukti menggunakan lebar konten utama. |
| Tablet | Sidebar dapat dipadatkan; empat kartu angka menjadi grid 2 × 2. |
| Mobile | Sidebar menjadi navigasi ringkas; seluruh kartu dan panel disusun vertikal; tombol aksi dibuat mudah dijangkau. |

Urutan konten mobile:
1. Header.
2. Breadcrumb.
3. Judul dan deskripsi.
4. Status rekonsiliasi.
5. Ringkasan empat angka.
6. Saldo teoritis dan selisih.
7. Bukti nota/Data Confidence jika tersedia.
8. Tombol Ubah Data dan Kunci & Simpan Final.

Dialog konfirmasi harus tetap terbaca pada layar kecil dan tombol tidak boleh terpotong.

---

## 10. Handoff untuk vibe coder / developer

### Data yang dibutuhkan

```text
opening_balance
cash_in
cash_out
actual_closing_balance
theoretical_balance
cash_difference
reconciliation_status
receipt_file
data_confidence
closing_status
```

### Perhitungan

```text
theoretical_balance = opening_balance + cash_in - cash_out
cash_difference = actual_closing_balance - theoretical_balance

if cash_difference == 0:
    reconciliation_status = "MATCH"
else:
    reconciliation_status = "DISCREPANCY"
```

### Perilaku penting

1. Ambil nilai empat angka utama dari hasil input US-09; jangan meminta pengguna mengisi ulang di halaman konfirmasi.
2. Semua nominal pada halaman ini bersifat read-only.
3. Hitung saldo teoritis dan selisih menggunakan nilai yang tersimpan/terkirim dari form.
4. Pastikan aturan pembulatan dan format Rupiah konsisten.
5. Tampilkan bukti US-10 hanya jika file benar-benar tersedia.
6. Status Data Confidence V2 hanya jika bukti berhasil disimpan; selain itu pertahankan V1.
7. Aksi Ubah Data mengembalikan pengguna ke form US-09 dengan nilai sebelumnya tetap terisi.
8. Aksi Kunci & Simpan Final memerlukan konfirmasi eksplisit.
9. Cegah double submit ketika proses penyimpanan berlangsung.
10. Ubah status menjadi `CLOSED / LOCKED` hanya setelah server/database mengonfirmasi transaksi berhasil.
11. Jika penyimpanan gagal, tampilkan error dan pertahankan data agar pengguna dapat mencoba kembali.
12. Setelah sukses, perbarui ringkasan saldo pada Dashboard Home dan arahkan pengguna kembali ke dashboard.

### Catatan aturan bisnis yang perlu dipastikan

- Apakah catatan selisih wajib diisi saat status `DISCREPANCY` atau tetap opsional? Pastikan mengikuti keputusan final user flow/Trello sebelum membuat validasi.
- Apakah pencatatan yang sudah `CLOSED / LOCKED` dapat dibuka kembali melalui proses khusus? Jika belum ada ketentuan, jangan menambahkan aksi buka kunci pada desain ini.
- Definisi status `MATCH` pada wireframe menggunakan selisih tepat Rp 0. Toleransi pembulatan, jika ada, harus ditetapkan oleh aturan bisnis.

---

**Dokumen:** Wireframe US-11 — Simpan & Konfirmasi Rekonsiliasi Kas  
**Acuan visual:** Screenshot desain Konfirmasi Rekonsiliasi Kas yang diberikan pengguna.  
**Acuan alur:** Kelanjutan Daily Closing US-09 dan bukti transaksi US-10.
