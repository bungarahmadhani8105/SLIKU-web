# Wireframe US-12 — Lihat Riwayat Transaksi (Buku Kas)

**Produk:** SLIKU  
**Modul:** Riwayat / Buku Kas  
**User Story:** US-12 — Lihat Riwayat Transaksi (Buku Kas)  
**Prioritas:** Must  
**Ukuran:** M  
**Sprint:** Sprint 3  
**Jenis dokumen:** Low-fidelity wireframe dan spesifikasi UI

---

## 1. Tujuan halaman

Halaman Buku Kas menampilkan riwayat pencatatan Daily Closing dan transaksi dari hari-hari sebelumnya. Pengguna dapat melacak arus kas masuk dan keluar serta memeriksa kelengkapan bukti transaksi.

Halaman hanya mengambil catatan Daily Closing yang sudah berstatus `CLOSED` agar data historis yang ditampilkan merupakan data yang telah direkonsiliasi.

### User Story

Sebagai pengguna UMKM, saya ingin melihat daftar riwayat pencatatan Daily Closing dan transaksi dari hari-hari sebelumnya dalam format Buku Kas digital yang terurut berdasarkan tanggal, agar saya dapat melacak perputaran arus kas masuk dan keluar serta memeriksa status kelengkapan bukti transaksi saya.

### Acceptance Criteria

1. **Daftar riwayat:** Ketika menu Riwayat / Buku Kas dibuka dan terdapat catatan tersimpan, tampilkan daftar kronologis dari tanggal terbaru (`ORDER BY closing_date DESC`) dengan tanggal, total pemasukan, total pengeluaran, saldo akhir aktual, serta badge tingkat kepercayaan data (`V1` atau `V2`).
2. **Filter:** Pengguna dapat memfilter rentang tanggal (misalnya 7 hari terakhir, 30 hari terakhir, atau tanggal tertentu) dan status bukti. Daftar diperbarui tanpa memuat ulang seluruh halaman.
3. **Detail:** Ketika item riwayat dipilih, tampilkan rincian harian yang berisi rekap kas lengkap, catatan selisih kas jika ada, serta pratinjau foto nota US-10 apabila tersedia.
4. **Empty state:** Jika belum ada catatan pembukuan, tampilkan ilustrasi dan pesan informatif beserta tombol pintasan menuju Input Daily Closing US-09.

---

## 2. Konteks alur dan batasan implementasi

- Akses dari Dashboard Home US-05A atau bilah navigasi bawah melalui menu Riwayat / Buku Kas.
- Ambil data berdasarkan `merchant_id` pengguna yang sedang aktif.
- Sumber data utama adalah catatan pada tabel `daily_closing` yang telah berstatus `CLOSED`.
- Urutkan dari tanggal terbaru ke terlama.
- Gunakan cursor atau offset pagination, maksimal 20 baris per halaman.
- Filter tanggal dan status bukti memperbarui hasil daftar melalui kueri ulang yang ringkas; tidak perlu reload seluruh halaman.
- Memilih kartu membuka detail harian. Detail dapat ditampilkan sebagai halaman detail atau modal sesuai pola implementasi aplikasi, tetapi informasi yang ditampilkan harus sama.
- Setelah selesai melihat detail, pengguna dapat kembali ke daftar riwayat.
- Jangan menampilkan catatan yang belum berstatus `CLOSED` sebagai riwayat final.

---

## 3. Struktur halaman utama — Daftar Buku Kas

```text
┌──────────────────────────────┬──────────────────────────────────────────────────────────────────────────────┐
│                              │  Riwayat Transaksi                         🔔       Warung Maju  ﹀          │
│          LOGO SLIKU           ├──────────────────────────────────────────────────────────────────────────────┤
│                              │                                                                              │
│  🏠  Beranda                 │  Beranda  >  Riwayat  >  Buku Kas                                           │
│                              │                                                                              │
│  ▦   Daily Closing           │  Buku Kas                                        [Ilustrasi maskot SLIKU]  │
│                              │  Pantau riwayat pemasukan dan pengeluaran usahamu.                          │
│  ▣   Profil Usaha            │                                                                              │
│                              │  ┌────────────────────────────────────────────────────────────────────────┐  │
│  ◷   Riwayat                 │  │ [7 Hari Terakhir ▼] [Rentang tanggal / kalender] [Semua Bukti ▼]       │  │
│      (menu aktif)            │  │                                           [Terapkan Filter]              │  │
│                              │  └────────────────────────────────────────────────────────────────────────┘  │
│  ▥   Credit Scoring          │                                                                              │
│                              │  Menampilkan 5 dari 20 transaksi                                            │
│                              │                                                                              │
│                              │  ┌────────────────────────────────────────────────────────────────────────┐  │
│                              │  │ [Kalender] 22 November 2026 │ ↑ Pemasukan │ ↓ Pengeluaran │ Saldo Akhir │
│                              │  │            Minggu           │ Rp 850.000  │ Rp 200.000    │ Rp 750.000  │
│                              │  │                                                    [V2 • Dengan Bukti] │
│                              │  │                                                        [Lihat Detail >] │
│                              │  └────────────────────────────────────────────────────────────────────────┘  │
│                              │                                                                              │
│                              │  ┌────────────────────────────────────────────────────────────────────────┐  │
│                              │  │ [Kalender] 21 November 2026 │ ↑ Pemasukan │ ↓ Pengeluaran │ Saldo Akhir │
│                              │  │            Sabtu             │ Rp 1.200.000│ Rp 350.000    │ Rp 850.000  │
│                              │  │                                                    [V1 • Tanpa Bukti]  │
│                              │  │                                                        [Lihat Detail >] │
│                              │  └────────────────────────────────────────────────────────────────────────┘  │
│                              │                                                                              │
│                              │  ... daftar tanggal berikutnya, urutan terbaru ke terlama ...              │
│                              │                                                                              │
│                              │  [< Sebelumnya]                    [1] [2] [3]                 [Selanjutnya >]│
│                              │                                                                              │
│  ───────────────────────     │                                                                              │
│  ◉ Warung Maju               │                                                                              │
│    UMKM                      │                                                                              │
│  ⇥ Keluar                    │                                                                              │
└──────────────────────────────┴──────────────────────────────────────────────────────────────────────────────┘
```

*Data tanggal dan nominal pada contoh wireframe hanya ilustrasi. Implementasi harus menampilkan data aktual dari database.*

### Anatomi halaman utama

| Elemen | Tipe | Keterangan |
|---|---|---|
| Sidebar | Navigasi utama | Gunakan sidebar SLIKU yang sama dengan US-09 sampai US-11. |
| Riwayat | Menu aktif | Highlight menu Riwayat pada sidebar. |
| Header | Header global | Judul halaman, notifikasi, dan pemilih akun/usaha. |
| Breadcrumb | Navigasi lokasi | Beranda > Riwayat > Buku Kas. |
| Judul | Heading | “Buku Kas”. |
| Deskripsi | Helper text | “Pantau riwayat pemasukan dan pengeluaran usahamu.” |
| Ilustrasi | Dekorasi | Gunakan maskot SLIKU yang sama dengan halaman sebelumnya. |
| Filter | Kontrol filter | Rentang tanggal dan status bukti. |
| Ringkasan jumlah | Informasi | Jumlah data yang sedang ditampilkan dari total hasil filter. |
| Daftar kartu | Daftar riwayat | Satu kartu untuk satu tanggal pencatatan yang berstatus CLOSED. |
| Pagination | Navigasi data | Maksimal 20 baris per halaman. |

---

## 4. Komponen filter

### Wireframe filter

```text
┌──────────────────────────────────────────────────────────────────────────────┐
│                                                                              │
│  [▦ 7 Hari Terakhir ▼]  [▦ 15/11/2026 — 22/11/2026 ▦]                       │
│                                                                              │
│  [◇ Semua Bukti ▼]                                      [↻ Terapkan Filter] │
│                                                                              │
└──────────────────────────────────────────────────────────────────────────────┘
```

### Rincian kontrol

| Kontrol | Opsi / perilaku |
|---|---|
| Filter rentang cepat | 7 Hari Terakhir, 30 Hari Terakhir. |
| Pilih tanggal | Memungkinkan pengguna memilih rentang tanggal tertentu. |
| Filter status bukti | Semua Bukti, V1 / Tanpa Bukti, V2 / Dengan Bukti. |
| Terapkan Filter | Memperbarui daftar berdasarkan seluruh filter yang dipilih. |

**Perilaku filter:**

1. Pengguna memilih rentang tanggal atau preset tanggal.
2. Pengguna memilih status bukti jika ingin mempersempit hasil.
3. Pengguna menekan Terapkan Filter.
4. Sistem mengambil ulang data sesuai filter tanpa reload seluruh halaman.
5. Daftar dan informasi jumlah hasil diperbarui.
6. Pagination kembali ke halaman pertama ketika filter berubah.

Catatan: Preset 7 hari dan 30 hari merupakan contoh rentang yang disebutkan pada acceptance criteria. Jangan menambahkan preset lain tanpa kebutuhan produk.

---

## 5. Kartu riwayat harian

Setiap kartu merepresentasikan satu pencatatan Daily Closing yang telah berstatus `CLOSED`.

### Struktur kartu

```text
┌──────────────────────────────────────────────────────────────────────────────┐
│                                                                              │
│  [▦]  22 November 2026   │  ↑ Pemasukan   │  ↓ Pengeluaran │ Saldo Akhir     │
│       Minggu             │  Rp 850.000    │  Rp 200.000    │ Aktual          │
│                          │                │                │ Rp 750.000      │
│  [V2 • Dengan Bukti]                                         [Lihat Detail >]│
│                                                                              │
└──────────────────────────────────────────────────────────────────────────────┘
```

### Informasi wajib per kartu

| Informasi | Sumber |
|---|---|
| Tanggal pencatatan | `closing_date` |
| Total pemasukan | Total `cash_in` |
| Total pengeluaran | Total `cash_out` |
| Saldo akhir aktual | `actual_closing_balance` |
| Badge Data Confidence | `V1` atau `V2` berdasarkan status bukti |

**Aturan tampilan:**

- Urutkan tanggal menurun (`DESC`), terbaru di atas.
- Format nominal menggunakan Rupiah.
- `V1` berarti catatan tanpa bukti.
- `V2` berarti catatan dengan bukti.
- Seluruh kartu dapat dipilih untuk membuka detail harian.
- Jangan tampilkan data dummy pada implementasi produksi.
- Jika data lebih dari 20 baris, gunakan pagination.

---

## 6. Detail transaksi harian

Detail terbuka saat pengguna memilih salah satu kartu riwayat. Gunakan pola visual SLIKU yang sama, dengan breadcrumb atau tombol kembali ke Buku Kas.

### Wireframe detail

```text
┌──────────────────────────────┬──────────────────────────────────────────────────────────────────────────────┐
│                              │  Detail Riwayat Transaksi                         🔔      Warung Maju  ﹀   │
│          LOGO SLIKU           ├──────────────────────────────────────────────────────────────────────────────┤
│                              │                                                                              │
│  🏠  Beranda                 │  Beranda  >  Riwayat  >  Detail Transaksi                                   │
│                              │                                                                              │
│  ▦   Daily Closing           │  Detail Daily Closing                                                       │
│                              │  Rincian pencatatan kas pada 22 November 2026.                              │
│  ▣   Profil Usaha            │                                                                              │
│                              │  ┌────────────────────────────────────────────────────────────────────────┐  │
│  ◷   Riwayat                 │  │  22 November 2026                                      [V2 • Bukti]   │  │
│      (menu aktif)            │  │  Status: CLOSED / LOCKED                                                 │  │
│                              │  └────────────────────────────────────────────────────────────────────────┘  │
│  ▥   Credit Scoring          │                                                                              │
│                              │  RINGKASAN KAS                                                             │
│                              │  ┌──────────────────┐ ┌──────────────────┐                                 │
│                              │  │ Kas Awal         │ │ Pemasukan        │                                 │
│                              │  │ Rp 100.000       │ │ Rp 850.000       │                                 │
│                              │  └──────────────────┘ └──────────────────┘                                 │
│                              │  ┌──────────────────┐ ┌──────────────────┐                                 │
│                              │  │ Pengeluaran      │ │ Kas Akhir Aktual │                                 │
│                              │  │ Rp 200.000       │ │ Rp 750.000       │                                 │
│                              │  └──────────────────┘ └──────────────────┘                                 │
│                              │                                                                              │
│                              │  REKONSILIASI                                                              │
│                              │  ┌────────────────────────────────────────────────────────────────────────┐  │
│                              │  │ Saldo Teoritis     Rp 750.000                                           │  │
│                              │  │ Selisih Kas        Rp 0                                                 │  │
│                              │  │ Status             ✓ Match                                              │  │
│                              │  └────────────────────────────────────────────────────────────────────────┘  │
│                              │                                                                              │
│                              │  CATATAN SELISIH                                                            │
│                              │  Tidak ada catatan selisih / [Tampilkan catatan jika tersedia]              │
│                              │                                                                              │
│                              │  BUKTI NOTA                                                                │
│                              │  ┌──────────────┐  nota-belanja.jpg                                         │
│                              │  │  Thumbnail   │  [Lihat Foto Bukti]                                      │
│                              │  │  nota        │  Jika bukti tersedia                                     │
│                              │  └──────────────┘                                                           │
│                              │                                                                              │
│                              │                                            [← Kembali ke Buku Kas]         │
│                              │                                                                              │
└──────────────────────────────┴──────────────────────────────────────────────────────────────────────────────┘
```

*Nominal dan nama file di atas hanya ilustrasi. Detail harus menggunakan data dari transaksi yang dipilih.*

### Informasi detail

| Bagian | Data yang ditampilkan |
|---|---|
| Identitas pencatatan | Tanggal dan status `CLOSED / LOCKED`. |
| Badge bukti | V1 atau V2 sesuai status bukti. |
| Ringkasan kas | Kas Awal, Pemasukan, Pengeluaran, Kas Akhir Aktual. |
| Rekonsiliasi | Saldo Teoritis, Selisih Kas, status Match/Discrepancy. |
| Catatan selisih | Tampilkan jika tersedia. |
| Bukti nota | Pratinjau foto nota US-10 jika tersedia. |
| Navigasi kembali | Kembali ke daftar Buku Kas dengan filter dan posisi halaman sebelumnya tetap terjaga jika memungkinkan. |

### Perilaku detail

- Detail bersifat read-only karena catatan yang ditampilkan sudah `CLOSED`.
- Jangan tampilkan tombol edit atau hapus pada cakupan US-12.
- Jika tidak ada catatan selisih, tampilkan keterangan bahwa tidak ada catatan.
- Jika tidak ada bukti, tampilkan status V1 dan keterangan “Tidak ada bukti nota”.
- Jika bukti tersedia, pengguna dapat membuka pratinjau foto.
- Tombol kembali mengarahkan pengguna ke daftar riwayat.

---

## 7. Empty state — belum ada riwayat

Ditampilkan ketika hasil kueri tidak memiliki catatan pembukuan sama sekali.

### Wireframe empty state

```text
┌──────────────────────────────┬──────────────────────────────────────────────────────────────────────────────┐
│                              │  Riwayat Transaksi                         🔔       Warung Maju  ﹀          │
│          LOGO SLIKU           ├──────────────────────────────────────────────────────────────────────────────┤
│                              │                                                                              │
│  🏠  Beranda                 │  Beranda  >  Riwayat  >  Buku Kas                                           │
│                              │                                                                              │
│  ▦   Daily Closing           │  Buku Kas                                                                  │
│                              │  Pantau riwayat pemasukan dan pengeluaran usahamu.                          │
│  ▣   Profil Usaha            │                                                                              │
│                              │                                                                              │
│  ◷   Riwayat                 │                  ┌────────────────────────────────────┐                      │
│      (menu aktif)            │                  │                                    │                      │
│                              │                  │        [Ilustrasi maskot SLIKU]    │                      │
│  ▥   Credit Scoring          │                  │                                    │                      │
│                              │                  │   Belum Ada Riwayat Pencatatan     │                      │
│                              │                  │                                    │                      │
│                              │                  │   Kamu belum memiliki catatan      │                      │
│                              │                  │   Daily Closing. Mulai catat kas   │                      │
│                              │                  │   harian usahamu sekarang.         │                      │
│                              │                  │                                    │                      │
│                              │                  │       [Mulai Daily Closing]        │                      │
│                              │                  │                                    │                      │
│                              │                  └────────────────────────────────────┘                      │
│                              │                                                                              │
└──────────────────────────────┴──────────────────────────────────────────────────────────────────────────────┘
```

**Copywriting:**

- Judul: **Belum Ada Riwayat Pencatatan**
- Deskripsi: “Kamu belum memiliki catatan Daily Closing. Mulai catat kas harian usahamu sekarang.”
- Tombol: **Mulai Daily Closing**
- Aksi tombol: Arahkan pengguna ke Input Daily Closing US-09.

**Penting:** Bedakan kondisi belum memiliki data sama sekali dengan kondisi filter tidak menemukan hasil. Jika data sebenarnya ada tetapi tidak cocok dengan filter, tampilkan empty result filter dengan opsi untuk menghapus atau mengatur ulang filter, bukan pesan “belum ada riwayat pencatatan”.

---

## 8. State dan feedback sistem

| State | Kondisi | Tampilan / perilaku |
|---|---|---|
| Loading daftar | Sistem mengambil data riwayat | Skeleton kartu atau indikator loading. |
| Daftar tersedia | Ada data CLOSED yang cocok | Render kartu dari tanggal terbaru. |
| Filter aktif | Pengguna menerapkan filter | Perbarui daftar tanpa reload halaman penuh. |
| Hasil filter kosong | Tidak ada data yang cocok dengan filter | Pesan “Tidak ada transaksi pada rentang/filter ini” dan opsi reset filter. |
| Empty state awal | Pengguna belum memiliki catatan sama sekali | Ilustrasi, pesan belum ada riwayat, tombol ke US-09. |
| Loading detail | Detail transaksi sedang diambil | Tampilkan skeleton detail. |
| Detail tersedia | Data detail ditemukan | Tampilkan ringkasan kas, rekonsiliasi, catatan, dan bukti jika ada. |
| Detail tidak ditemukan | Data sudah tidak tersedia atau tidak dapat diakses | Tampilkan pesan bahwa detail tidak dapat dimuat dan tombol kembali. |
| Gagal mengambil data | API/database bermasalah | Tampilkan pesan gagal dan tombol coba lagi. |

---

## 9. Spesifikasi visual — konsistensi dashboard SLIKU

| Elemen | Acuan desain |
|---|---|
| Sidebar | Teal gelap, struktur dan lebar konsisten dengan US-09, US-10, US-11. |
| Menu aktif | Riwayat dengan highlight hijau-teal lembut. |
| Header | Cream hangat, judul halaman, notifikasi, nama usaha. |
| Background | Cream hangat dengan dekorasi tanaman lembut. |
| Maskot | Gunakan maskot SLIKU yang sama dengan halaman sebelumnya. |
| Card | Putih, rounded corner, shadow lembut. |
| Filter | Kontrol input/select dengan border tipis dan ikon sederhana. |
| Pemasukan | Ikon panah masuk dan penanda hijau. |
| Pengeluaran | Ikon panah keluar dan penanda merah lembut. |
| Saldo akhir | Nominal dengan penekanan tipografi. |
| Badge V1 | Badge netral/teal lembut dengan label “Tanpa Bukti”. |
| Badge V2 | Badge hijau lembut dengan label “Dengan Bukti”. |
| Tombol utama | Teal gelap, teks putih. |
| Tombol sekunder | Outline teal, latar terang. |
| Tipografi | Pertahankan keluarga font dan hierarki halaman SLIKU sebelumnya. |

**Prinsip konsistensi:** US-12 tetap bagian dari web SLIKU yang sama. Jangan membuat sidebar, header, palet warna, radius card, tipografi, gaya tombol, atau karakter ilustrasi baru. Penyesuaian hanya pada komponen konten Buku Kas.

---

## 10. Responsive behavior

| Perangkat | Susunan |
|---|---|
| Desktop | Sidebar penuh; filter dalam satu baris; kartu riwayat horizontal dengan tanggal, pemasukan, pengeluaran, saldo, badge, dan aksi detail. |
| Tablet | Sidebar dapat dipadatkan; filter boleh membungkus menjadi dua baris; kartu tetap mudah dipindai. |
| Mobile | Navigasi mengikuti pola mobile SLIKU; filter ditumpuk; informasi kartu disusun vertikal; detail dibuka sebagai halaman atau panel penuh. |

Urutan konten mobile:

1. Header dan navigasi.
2. Breadcrumb.
3. Judul Buku Kas dan deskripsi.
4. Filter tanggal.
5. Filter status bukti.
6. Tombol Terapkan Filter.
7. Jumlah transaksi.
8. Kartu riwayat (tanggal, pemasukan, pengeluaran, saldo akhir, badge).
9. Pagination.

Pada mobile, pastikan nominal tidak terpotong dan tombol detail memiliki area sentuh yang memadai.

---

## 11. Handoff teknis untuk vibe coder / developer

### Data utama

Data daftar diambil dari tabel `daily_closing` dengan status `CLOSED` dan cakupan merchant pengguna aktif.

Field konseptual yang dibutuhkan:

```text
merchant_id
closing_date
closing_status
opening_balance
cash_in
cash_out
actual_closing_balance
theoretical_balance
cash_difference
reconciliation_status
data_confidence
receipt_file
discrepancy_note
```

Nama field final harus mengikuti skema database/backend proyek. Daftar di atas adalah kebutuhan data UI, bukan instruksi untuk membuat kolom baru tanpa memeriksa skema yang sudah ada.

### Logika daftar

```sql
SELECT
  closing_date,
  cash_in,
  cash_out,
  actual_closing_balance,
  data_confidence
FROM daily_closing
WHERE merchant_id = :active_merchant_id
  AND closing_status = 'CLOSED'
ORDER BY closing_date DESC
LIMIT 20;
```

Query di atas adalah ilustrasi kebutuhan data; implementasi pagination dapat memakai cursor atau offset sesuai arsitektur backend.

### Filter

Filter perlu mendukung:

```text
date_range:
  - last_7_days
  - last_30_days
  - custom_range

evidence_status:
  - all
  - V1
  - V2
```

Filter tanggal dan status bukti harus diterapkan pada query data, bukan hanya menyembunyikan kartu di frontend. Perubahan filter memicu pengambilan data baru tanpa reload seluruh halaman.

### Pagination

- Maksimal 20 baris per halaman.
- Mendukung cursor atau offset pagination.
- Urutan tetap `closing_date DESC`.
- Saat filter berubah, mulai dari halaman pertama.
- Pertahankan filter ketika pengguna membuka detail dan kembali ke daftar jika memungkinkan.

### Logika detail

Ketika pengguna memilih item riwayat, ambil detail berdasarkan ID pencatatan dan pastikan catatan tersebut milik `merchant_id` aktif serta berstatus `CLOSED`.

Detail minimal:

```text
closing_date
closing_status
opening_balance
cash_in
cash_out
actual_closing_balance
theoretical_balance
cash_difference
reconciliation_status
discrepancy_note
data_confidence
receipt_file
```

Tampilkan `discrepancy_note` jika tersedia dan pratinjau `receipt_file` jika tersedia.

### Performa

- Gunakan pagination maksimal 20 baris.
- Catatan teknis Trello menyebut indeks komposit pada `(merchant_id, closing_date DESC)`.
- Hindari mengambil seluruh riwayat sekaligus.
- Hindari request ulang seluruh halaman untuk perubahan filter.

### Checklist implementasi

- [ ] Menu Riwayat dapat dibuka dari navigasi Dashboard Home / navigasi bawah.
- [ ] Sidebar menandai menu Riwayat sebagai aktif.
- [ ] Data hanya berasal dari Daily Closing berstatus `CLOSED`.
- [ ] Data dibatasi pada merchant pengguna aktif.
- [ ] Urutan tanggal terbaru ke terlama.
- [ ] Kartu menampilkan tanggal, pemasukan, pengeluaran, saldo akhir aktual, dan badge V1/V2.
- [ ] Filter 7 hari terakhir berfungsi.
- [ ] Filter 30 hari terakhir berfungsi.
- [ ] Filter rentang tanggal khusus berfungsi.
- [ ] Filter status bukti V1/V2 berfungsi.
- [ ] Perubahan filter tidak memuat ulang seluruh halaman.
- [ ] Pagination maksimal 20 baris.
- [ ] Klik kartu membuka detail transaksi.
- [ ] Detail menampilkan empat angka utama dan hasil rekonsiliasi.
- [ ] Catatan selisih ditampilkan jika ada.
- [ ] Foto nota ditampilkan jika tersedia.
- [ ] Tombol kembali membawa pengguna ke daftar riwayat.
- [ ] Empty state menampilkan tombol menuju US-09.
- [ ] Empty result akibat filter dibedakan dari empty state akun baru.
- [ ] Loading dan error state tersedia.

---

## 12. Catatan keputusan desain

1. **Satu halaman utama, beberapa state:** Daftar, detail, empty state, loading, dan error adalah kondisi dalam fitur US-12; bukan dashboard yang berbeda.
2. **Tidak ada aksi edit/hapus:** Scope US-12 adalah melihat riwayat. Jangan menambahkan aksi edit atau hapus yang tidak disebutkan dalam user story dan acceptance criteria.
3. **Data historis final:** Hanya tampilkan catatan `CLOSED` dari US-11.
4. **Bukti opsional:** V1 tetap dapat tampil di daftar meskipun tidak memiliki bukti; V2 ditampilkan jika bukti tersedia dan tersimpan.
5. **Detail read-only:** Data historis ditampilkan untuk pemeriksaan, bukan diubah dari halaman ini.
6. **Angka harus bersumber dari database:** Nominal contoh pada wireframe bukan nilai default atau data yang boleh di-hardcode.

---

**Dokumen:** Wireframe US-12 — Lihat Riwayat Transaksi (Buku Kas)  
**Acuan kebutuhan:** `trello_card_us_12.md`  
**Acuan alur:** `user_flow_us_12.md`  
**Acuan visual:** Desain dashboard SLIKU US-09, US-10, dan US-11 serta desain visual Buku Kas yang telah disepakati.
