# Wireframe US-09: Catat Transaksi Harian
**Produk:** SLIKU  
**Prioritas:** Must  
**Ukuran (T-Shirt Size):** M  
**Platform acuan:** Web desktop / landscape  
**Referensi visual:** Catat Transaksi SLIKU Hijau Mint  
**Dokumen acuan:** User Story US-09 dan User Flow US-09

---

## 1. Tujuan Halaman

Halaman **Catat Transaksi** digunakan pemilik UMKM untuk mencatat transaksi pemasukan dan pengeluaran secara satuan. Pengguna mengisi kategori akun, metode pembayaran, nama item/keterangan, dan nominal. Setelah data valid disimpan, sistem membentuk jurnal Debit/Kredit secara otomatis sesuai enam akun dasar di balik layar, memperbarui akumulasi harian, dan memperbarui ringkasan Beranda.

## 2. Struktur Layout

Layout desktop mengikuti referensi visual yang diberikan:

- **Sidebar kiri:** navigasi utama SLIKU dan identitas usaha yang sedang aktif.
- **Header halaman:** judul, deskripsi singkat, notifikasi, dan identitas usaha.
- **Area kontrol atas:** pemilih tanggal serta pilihan metode input.
- **Kolom konten kiri:** form Detail Transaksi.
- **Kolom konten kanan:** Ringkasan Hari Ini dan Transaksi Terbaru.
- **Area informasi bawah:** pemberitahuan bahwa jurnal Debit/Kredit dibuat otomatis setelah transaksi tersimpan.

---

## 3. Wireframe Low-Fidelity

```text
┌──────────────────────┬──────────────────────────────────────────────────────────────────────────────┐
│                      │  Catat Transaksi                                      🔔  Warung Maju ⌄     │
│       SLIKU          │  Catat pemasukan dan pengeluaran usaha Anda.                                  │
│                      │                                                                                │
│  🏠 Beranda          │  ┌──────────────────┐  ┌──────────────────┐  ┌──────────────────────────┐    │
│  ▦  Daily Closing    │  │ 📅 16 Nov 2026 ⌄ │  │ ✎ Input Manual   │  │  ▣ Unggah Foto Nota      │    │
│  ♧  Profil Usaha     │  └──────────────────┘  └──────────────────┘  └──────────────────────────┘    │
│  ◷  Riwayat          │                                                                                │
│  ▥  Credit Scoring   │  ┌─────────────────────────────────────────┐  ┌──────────────────────────┐   │
│                      │  │  ▤  DETAIL TRANSAKSI                    │  │  ▥ RINGKASAN HARI INI    │   │
│                      │  │                                         │  │                          │   │
│                      │  │  Kategori Akun *                        │  │  ↑ Pemasukan             │   │
│                      │  │  ┌───────────────────────────────────┐  │  │             Rp [total]   │   │
│                      │  │  │ Pilih kategori akun             ⌄│  │  │                          │   │
│                      │  │  └───────────────────────────────────┘  │  │  ↓ Pengeluaran           │   │
│                      │  │                                         │  │             Rp [total]   │   │
│                      │  │  Metode Pembayaran *                    │  │                          │   │
│                      │  │  ┌────────────┐ ┌────────────┐ ┌──────┐ │  │  ──────────────────────  │   │
│                      │  │  │ Tunai      │ │ Bank /     │ │Tempo/│ │  │  ☷ Total Transaksi      │   │
│                      │  │  │            │ │ E-Wallet   │ │Utang │ │  │            [jumlah]     │   │
│                      │  │  └────────────┘ └────────────┘ └──────┘ │  └──────────────────────────┘   │
│                      │  │                                         │                                 │
│                      │  │  Nama Item / Keterangan *               │  ┌──────────────────────────┐   │
│                      │  │  ┌───────────────────────────────────┐  │  │  ◷ TRANSAKSI TERBARU     │   │
│                      │  │  │ Masukkan nama item/keterangan     │  │  │                          │   │
│                      │  │  └───────────────────────────────────┘  │  │  [Ikon] [Nama transaksi] │   │
│                      │  │                                         │  │         [Kategori]       │   │
│                      │  │  Nominal (Rp) *                         │  │         Rp [nominal]     │   │
│                      │  │  ┌───────────────────────────────────┐  │  │         [Tanggal/jam]    │   │
│                      │  │  │ Rp │ Masukkan nominal             │  │  │  ──────────────────────  │   │
│                      │  │  └───────────────────────────────────┘  │  │  [Transaksi berikutnya]  │   │
│                      │  │                                         │  │                          │   │
│                      │  │  [i] Informasi kontekstual sesuai       │  │  Lihat Semua →           │   │
│                      │  │      kategori dan metode pembayaran    │  └──────────────────────────┘   │
│                      │  │                                         │                                 │
│                      │  │          ┌──────────┐ ┌────────────────┐│                                 │
│                      │  │          │  Batal   │ │Simpan Transaksi││                                 │
│                      │  │          └──────────┘ └────────────────┘│                                 │
│                      │  └─────────────────────────────────────────┘                                 │
│                      │                                                                                │
│  ──────────────────  │  ✓ Jurnal Debit/Kredit dibuat otomatis setelah transaksi disimpan.             │
│  ◉ Warung Maju       │                                                                                │
│    UMKM              │                                                                                │
│  ⇥ Keluar            │                                                                                │
└──────────────────────┴──────────────────────────────────────────────────────────────────────────────┘
```

> **Catatan:** Wireframe ini menggambarkan susunan komponen dan hierarki informasi, bukan ukuran final atau tampilan visual berwarna.

---

## 4. Detail Komponen dan Perilaku

### A. Sidebar Navigasi

| Komponen | Keterangan / Perilaku |
|---|---|
| Logo SLIKU | Identitas aplikasi. |
| Beranda | Mengarahkan pengguna ke Dashboard Home. |
| Daily Closing | Mengarahkan pengguna ke halaman Daily Closing. |
| Profil Usaha | Mengarahkan pengguna ke halaman Profil Usaha. |
| Riwayat | Mengarahkan pengguna ke riwayat transaksi. |
| Credit Scoring | Mengarahkan pengguna ke halaman Credit Scoring. |
| Identitas usaha | Menampilkan nama usaha aktif, misalnya Warung Maju. |
| Keluar | Menjalankan proses keluar akun. |

### B. Header dan Kontrol Halaman

| Komponen | Keterangan / Perilaku |
|---|---|
| Judul | **Catat Transaksi**. |
| Deskripsi | “Catat pemasukan dan pengeluaran usaha Anda.” |
| Notifikasi | Ikon notifikasi sesuai komponen global aplikasi. |
| Identitas usaha | Menampilkan nama usaha aktif. |
| Pemilih tanggal | Menampilkan tanggal transaksi yang sedang dicatat. Nilai awal mengikuti tanggal berjalan; pengguna dapat memilih tanggal lain jika fitur kalender diaktifkan. |
| Input Manual | Metode input langsung dengan mengisi form secara manual. Menjadi pilihan aktif secara default sesuai referensi. |
| Unggah Foto Nota | Mengarahkan pengguna ke alur unggah nota pada US-10. Setelah ekstraksi OCR, pengguna masuk ke tahap konfirmasi dan melengkapi field transaksi pada form US-09. |

### C. Form Detail Transaksi

| Field | Komponen | Isi / Opsi | Perilaku |
|---|---|---|---|
| Kategori Akun * | Dropdown | 1. Pendapatan Penjualan; 2. Persediaan / Belanja Stok; 3. Beban Operasional Harian; 4. Pembayaran Utang Usaha; 5. Modal Pemilik; 6. Prive | Wajib dipilih sebelum transaksi dapat disimpan. |
| Metode Pembayaran * | Pilihan tombol / segmented buttons | Tunai; Bank / E-Wallet; Tempo / Utang | Wajib dipilih. Hanya satu metode yang dapat aktif dalam satu transaksi. |
| Nama Item / Keterangan * | Text input | Nama barang atau uraian transaksi | Wajib diisi agar transaksi tercatat secara rinci. |
| Nominal (Rp) * | Input nominal | Angka dalam Rupiah | Wajib diisi dan harus lebih dari Rp0. |

**Catatan field:**
- Tanda `*` menunjukkan field wajib.
- Input nominal menggunakan awalan `Rp` dan format angka Rupiah.
- Nama Item / Keterangan berfungsi sebagai uraian transaksi, bukan pengganti kategori akun.
- Setiap penyimpanan merepresentasikan satu transaksi.

### D. Informasi Kontekstual

Informasi pada banner berubah mengikuti kombinasi kategori dan metode pembayaran.

| Kondisi | Pesan / Respons yang ditampilkan |
|---|---|
| Kategori Persediaan / Belanja Stok atau Beban Operasional Harian + metode Tempo / Utang | “Transaksi tempo akan dicatat sebagai Utang Usaha. Saldo kas tidak langsung berkurang.” |
| Metode Tunai atau Bank / E-Wallet | Tidak menampilkan peringatan utang. Setelah transaksi valid disimpan, saldo Kas & Setara Kas diperbarui secara real-time sesuai alur sistem. |
| Kombinasi kategori/metode lainnya | Tidak menampilkan pesan khusus kecuali ada ketentuan sistem lain. Jangan menampilkan informasi akuntansi yang belum ditentukan pada spesifikasi US-09. |

### E. Tombol Aksi

| Tombol | Perilaku |
|---|---|
| Batal | Membatalkan pengisian form dan kembali ke kondisi awal halaman. Jika ada data yang belum disimpan, sistem dapat menampilkan konfirmasi sebelum menghapus isian. |
| Simpan Transaksi | Memvalidasi field wajib. Jika valid, menyimpan satu transaksi, memproses jurnal Debit/Kredit otomatis, memperbarui akumulasi harian dan ringkasan Beranda, lalu menampilkan notifikasi sukses. Jika tidak valid, penyimpanan dicegah dan pesan error ditampilkan pada field terkait. |

### F. Ringkasan Hari Ini

Panel ini menampilkan akumulasi transaksi pada tanggal yang dipilih / periode harian yang sedang ditampilkan.

| Informasi | Keterangan |
|---|---|
| Pemasukan | Total transaksi pemasukan yang tercatat pada hari tersebut. |
| Pengeluaran | Total transaksi pengeluaran yang tercatat pada hari tersebut. |
| Total Transaksi | Jumlah transaksi satuan yang telah tersimpan pada hari tersebut. |

- Jika belum ada transaksi, nilai awal ditampilkan sebagai **Rp0** dan total transaksi **0 Transaksi**.
- Setelah transaksi berhasil disimpan, nilai ringkasan diperbarui.
- Perlakuan transaksi Tempo / Utang mengikuti ketentuan pencatatan kewajiban dan tidak langsung mengurangi Kas & Setara Kas.

### G. Transaksi Terbaru

Menampilkan daftar transaksi terbaru untuk membantu pengguna memeriksa hasil pencatatan.

Informasi minimal setiap baris:
- Ikon atau penanda transaksi.
- Nama Item / Keterangan.
- Kategori Akun.
- Metode Pembayaran.
- Nominal transaksi.
- Tanggal dan waktu pencatatan.

Tautan **Lihat Semua** mengarahkan pengguna ke halaman Riwayat.

### H. Informasi Jurnal Otomatis

Di bagian bawah form tampilkan informasi:

**“Jurnal Debit/Kredit dibuat otomatis setelah transaksi disimpan.”**

Jurnal dibentuk oleh sistem di balik layar sesuai enam akun dasar. Pengguna tidak perlu membuat jurnal secara manual pada halaman ini.

---

## 5. Alur Interaksi Pengguna

```mermaid
flowchart TD
    A([Mulai]) --> B[Buka Halaman Catat Transaksi]
    B --> C{Pilih Metode Input}

    C -->|Input Manual Cepat| E[Isi Kategori Akun, Metode Bayar, Nama Item, dan Nominal]
    C -->|Unggah Foto Nota - US-10| D[Ekstrak Item via OCR]
    D --> E2[Konfirmasi dan Lengkapi Field Transaksi]
    E2 --> E

    E --> F[Klik Simpan Transaksi]
    F --> G{Validasi Field Wajib?}

    G -->|Kosong atau Nominal <= 0| H[Tampilkan Pesan Error pada Field Terkait]
    H --> E

    G -->|Valid| I{Metode Pembayaran Tempo / Utang?}
    I -->|Ya, untuk Persediaan atau Beban Operasional| J[Catat Kewajiban ke Utang Usaha; Saldo Kas Tetap]
    I -->|Tidak - Tunai / Bank / E-Wallet| K[Perbarui Kas & Setara Kas secara Real-Time]

    J --> L[Auto-Generate Jurnal Harian Debit / Kredit]
    K --> L
    L --> M[Perbarui Akumulasi Harian - Pra-Closing US-11]
    M --> N[Tampilkan Notifikasi Sukses dan Perbarui Ringkasan Beranda]
    N --> O([Selesai])
```

### Langkah demi Langkah

1. Pengguna membuka halaman **Catat Transaksi**.
2. Pengguna memilih metode input:
   - **Input Manual Cepat:** langsung mengisi form.
   - **Unggah Foto Nota (US-10):** sistem mengekstrak item melalui OCR, kemudian pengguna mengonfirmasi dan melengkapi field transaksi.
3. Pengguna mengisi kategori akun, metode pembayaran, nama item/keterangan, dan nominal.
4. Pengguna menekan tombol **Simpan Transaksi**.
5. Sistem memvalidasi field wajib.
6. Jika ada field kosong atau nominal tidak valid (kurang dari atau sama dengan Rp0), sistem menampilkan pesan error dan pengguna kembali melengkapi form.
7. Jika data valid, sistem memproses transaksi sesuai metode pembayaran:
   - Untuk transaksi Persediaan / Belanja Stok atau Beban Operasional Harian dengan Tempo / Utang, sistem mencatat kewajiban ke akun Utang Usaha tanpa langsung mengurangi saldo Kas & Setara Kas.
   - Untuk pembayaran Tunai atau Bank / E-Wallet, sistem memperbarui saldo Kas & Setara Kas secara real-time.
8. Sistem membentuk jurnal harian Debit/Kredit secara otomatis.
9. Sistem memperbarui akumulasi harian sebagai data Pra-Closing US-11.
10. Sistem menampilkan notifikasi sukses dan memperbarui ringkasan Beranda.

---

## 6. Kondisi Tampilan (UI States)

| Kondisi | Tampilan yang Diharapkan |
|---|---|
| Halaman pertama kali dibuka | Form kosong, Input Manual aktif, tanggal terisi sesuai tanggal awal yang digunakan sistem. |
| Dropdown kategori dibuka | Menampilkan enam kategori akun yang tersedia. |
| Metode pembayaran dipilih | Tombol pilihan aktif diberi penanda visual yang jelas. |
| Tempo / Utang dipilih pada kategori Persediaan atau Beban Operasional | Banner informasi Utang Usaha ditampilkan. |
| Field wajib kosong | Field terkait diberi border/penanda error dan pesan validasi ditampilkan. |
| Nominal kosong, nol, negatif, atau tidak valid | Penyimpanan dicegah dan pesan validasi nominal ditampilkan. |
| Data valid sedang disimpan | Tombol Simpan Transaksi menunjukkan status proses dan mencegah klik berulang. |
| Transaksi berhasil disimpan | Notifikasi sukses tampil; ringkasan dan daftar transaksi terbaru diperbarui. |
| Belum ada transaksi hari ini | Ringkasan menampilkan Rp0 dan 0 Transaksi; daftar transaksi menampilkan empty state. |
| Metode Unggah Foto Nota dipilih | Pengguna diarahkan ke alur unggah dan ekstraksi OCR US-10, lalu kembali ke form konfirmasi transaksi. |

---

## 7. Validasi dan Pesan Sistem

| Field / Kondisi | Aturan Validasi | Contoh Pesan |
|---|---|---|
| Kategori Akun | Tidak boleh kosong. | “Kategori akun wajib dipilih.” |
| Metode Pembayaran | Tidak boleh kosong. | “Metode pembayaran wajib dipilih.” |
| Nominal | Tidak boleh kosong dan harus lebih dari Rp0. | “Nominal harus diisi dan lebih dari Rp0.” |
| Penyimpanan berhasil | Semua field wajib valid dan transaksi berhasil diproses. | “Transaksi berhasil disimpan.” |

Pesan validasi ditampilkan dekat field yang bermasalah agar pengguna mengetahui bagian yang perlu diperbaiki.

---

## 8. Pemetaan Acceptance Criteria ke UI

| Acceptance Criteria US-09 | Implementasi pada Wireframe |
|---|---|
| AC 1: Tersedia Kategori Akun, Metode Pembayaran, Nama Item / Keterangan, dan Nominal. | Form Detail Transaksi memuat empat field tersebut, termasuk seluruh enam opsi kategori akun dan tiga opsi metode pembayaran. |
| AC 2: Persediaan / Belanja Stok atau Beban Operasional dengan Tempo / Utang dicatat sebagai Utang Usaha tanpa langsung memotong Kas & Setara Kas. | Banner informasi kontekstual ditampilkan pada kombinasi tersebut; sistem mencatat kewajiban dan mempertahankan saldo kas. |
| AC 3: Data valid disimpan sebagai transaksi satuan, jurnal Debit/Kredit dibuat otomatis, dan akumulasi harian diperbarui. | Tombol Simpan Transaksi memicu proses penyimpanan, auto-generate jurnal, pembaruan akumulasi harian, ringkasan, dan notifikasi sukses. |
| AC 4: Field wajib kosong atau tidak valid mencegah penyimpanan dan memunculkan validasi. | UI States error dan pesan validasi pada Kategori Akun, Metode Pembayaran, serta Nominal. |

---

## 9. Catatan Implementasi untuk Developer

1. Simpan setiap transaksi sebagai satu record transaksi; jangan menggabungkan beberapa item menjadi satu transaksi tanpa ketentuan tambahan.
2. Enam kategori akun yang tersedia harus mengikuti label pada User Story US-09.
3. Jurnal Debit/Kredit dibuat otomatis di sisi sistem. Form tidak perlu meminta pengguna mengisi akun Debit dan Kredit secara manual.
4. Untuk kombinasi Persediaan / Belanja Stok atau Beban Operasional Harian dengan Tempo / Utang, catat kewajiban ke Utang Usaha dan jangan mengurangi Kas & Setara Kas pada saat transaksi dicatat.
5. Untuk Tunai atau Bank / E-Wallet, saldo Kas & Setara Kas diperbarui secara real-time sesuai alur US-09.
6. Setelah transaksi tersimpan, data masuk ke akumulasi harian / Pra-Closing US-11 dan memperbarui ringkasan Beranda.
7. Integrasi unggah foto nota merupakan pintu masuk ke alur US-10. Setelah OCR, data tetap perlu dikonfirmasi dan dilengkapi pengguna sebelum disimpan.
8. Rincian pemetaan jurnal untuk setiap kombinasi kategori dan metode pembayaran tidak dijabarkan satu per satu dalam dokumen US-09; implementasinya mengikuti aturan enam akun dasar yang ditetapkan pada spesifikasi akuntansi sistem.

---

## 10. Batasan Cakupan

Wireframe ini hanya merancang halaman pencatatan transaksi US-09 dan interaksi yang disebutkan pada User Story serta User Flow. Detail proses OCR berada pada US-10, sedangkan proses Pra-Closing berada pada US-11. Rincian jurnal per kategori yang tidak disebutkan dalam dokumen sumber tidak ditambahkan sebagai aturan baru pada wireframe ini.
