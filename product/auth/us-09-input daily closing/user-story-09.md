# NEW US-09: Catat Transaksi Harian (Berbasis Kategori Akun UMKM)

**Prioritas:** Must
**Ukuran (T-Shirt Size):** M

## User Story
Sebagai pemilik UMKM, saya ingin mencatat setiap transaksi masuk dan keluar secara langsung dengan memilih kategori akun, metode pembayaran, serta nama item/keterangan (sebagai pengganti buku tulis), agar pembukuan usaha tercatat rinci dan otomatis terkelompok sesuai standar akuntansi.

## Acceptance Criteria (Skenario Pengujian)
1. **Given** halaman **Catat Transaksi** terbuka, **When** pengguna mengisi form pencatatan, **Then** tersedia field **Kategori Akun** (*Pendapatan Penjualan*, *Persediaan / Belanja Stok*, *Beban Operasional Harian*, *Pembayaran Utang Usaha*, *Modal Pemilik*, *Prive*), **Metode Pembayaran** (*Tunai*, *Bank / E-Wallet*, *Tempo / Utang*), **Nama Item / Keterangan**, dan **Nominal (Rp)**.
2. **Given** pengguna memilih kategori *Persediaan / Belanja Stok* atau *Beban Operasional* dengan metode pembayaran *Tempo / Utang*, **When** transaksi disimpan, **Then** sistem mencatatnya ke akun **Utang Usaha / Kewajiban Jangka Pendek** tanpa langsung memotong saldo **Kas & Setara Kas**.
3. **Given** pengguna mengisi seluruh field wajib dengan data valid, **When** tombol **"Simpan Transaksi"** ditekan, **Then** sistem menyimpan transaksi satuan, otomatis membentuk pola jurnal berpasangan (*Debit/Kredit*) sesuai 6 akun dasar di balik layar, dan memperbarui akumulasi harian.
4. **Given** field wajib (*Kategori Akun*, *Metode Pembayaran*, atau *Nominal*) kosong atau bernilai tidak valid, **When** tombol **"Simpan Transaksi"** ditekan, **Then** sistem mencegah penyimpanan dan menampilkan pesan validasi pada kolom terkait.
