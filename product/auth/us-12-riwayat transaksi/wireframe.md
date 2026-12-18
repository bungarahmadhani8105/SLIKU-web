Wireframe NEW US-12 — Lihat Riwayat Transaksi, Buku Kas & Jurnal HarianProduk: SLIKUModul: Riwayat / Buku Kas & Jurnal HarianUser Story: NEW US-12Prioritas: MustUkuran: MStatus: Read-Only (Query dari transactions, journal_entries, receipt_uploads, daily_closings)1. Tujuan & Perubahan Utama dari US-12 LamaTransaksi satuan per item (bukan hanya rekap harian CLOSED).2 Tab Utama:Buku Kas (Transaksi): Menampilkan daftar transaksi satuan lengkap dengan Nama Item, Tag 6 CoA, Metode Pembayaran (Tunai / Bank/E-Wallet / Tempo/Utang), Nominal, Ikon Bukti OCR (US-10), dan status tutup buku (OPEN / CLOSED).Jurnal Harian: Menampilkan pasangan otomatis Akun Debit & Akun Kredit per transaksi lengkap dengan status OPEN / CLOSED.Filter diperbarui: Rentang Tanggal, Kategori Akun (6 CoA), dan Status/Metode Pembayaran (termasuk filter Utang).Detail Transaksi (Modal/Drawer): Menampilkan info transaksi satuan, pasangan jurnal Debit/Kredit, status tutup buku, dan pratinjau foto nota OCR (US-10) bila tersedia.Empty State: Jika belum ada transaksi sama sekali, tampilkan ajakan dan tombol menuju Catat Transaksi (US-09).2. Wireframe Tab 1 — Buku Kas (Daftar Transaksi Satuan)+--------------------------+----------------------------------------------------------------------------------+
|                          |  Riwayat Transaksi                                 (Bell)   Warung Maju  [v]     |
|        LOGO SLIKU        +----------------------------------------------------------------------------------+
|                          |                                                                                  |
|  [H] Beranda             |  Beranda > Riwayat > Buku Kas                                                    |
|  [C] Daily Closing       |                                                                                  |
|  [S] Profil Usaha        |  Riwayat Transaksi & Jurnal                        [Maskot Ciku SLIKU]           |
|  [*] Riwayat (AKTIF)     |  Pantau transaksi harian, utang usaha, dan jurnal Debit/Kredit otomatis.         |
|  [G] Credit Scoring      |                                                                                  |
|                          |  +---------------------------------+  +-----------------------------------+      |
|                          |  | [*] Buku Kas (Transaksi Satuan) |  | [ ] Jurnal Harian (Debit/Kredit)  |      |
|                          |  +---------------------------------+  +-----------------------------------+      |
|                          |                                                                                  |
|                          |  +----------------------------------------------------------------------------+  |
|                          |  | [Dari - Sampai Tgl]  [Semua Kategori (6 CoA) v]  [Semua Metode v]  [Cari] |  |
|                          |  |                                                          [Terapkan Filter] |  |
|                          |  +----------------------------------------------------------------------------+  |
|                          |                                                                                  |
|                          |  Menampilkan 5 transaksi                         [Ringkasan: 12 Transaksi]       |
|                          |                                                                                  |
|                          |  +-- 18 Des 2026 [STATUS: OPEN] ----------------------------------------------+  |
|                          |  | [Icon] Kopi Susu & Roti (10 porsi)               + Rp 150.000   [Detail >] |  |
|                          |  |        [Penjualan]  [Tunai]  [Nota OCR]                                    |  |
|                          |  +----------------------------------------------------------------------------+  |
|                          |  | [Icon] Belanja Biji Kopi 2kg                     - Rp 320.000   [Detail >] |  |
|                          |  |        [Belanja Stok]  [Tempo / Utang]                                     |  |
|                          |  +----------------------------------------------------------------------------+  |
|                          |                                                                                  |
|                          |  +-- 17 Des 2026 [STATUS: CLOSED] --------------------------------------------+  |
|                          |  | [Icon] Bayar Listrik Bulan Des                   - Rp 250.000   [Detail >] |  |
|                          |  |        [Beban Operasional]  [Bank / E-Wallet]  [Nota OCR]                  |  |
|                          |  +----------------------------------------------------------------------------+  |
|                          |                                                                                  |
|  ----------------------  |                                          [< Sebelumnya]  [1] [2]  [Selanjutnya >]|
|  (U) Warung Maju / UMKM  |                                                                                  |
|  [->] Keluar             |                                                                                  |
+--------------------------+----------------------------------------------------------------------------------+
3. Wireframe Tab 2 — Jurnal Harian (Debit / Kredit Otomatis)+-------------------------------------------------------------------------------------------------------------+
|  [ ] Buku Kas (Transaksi Satuan)        [*] Jurnal Harian (Debit/Kredit)                                    |
+-------------------------------------------------------------------------------------------------------------+
|  [Rentang Tanggal]   [Filter Status: Semua / OPEN / CLOSED]                            [Terapkan Filter]    |
+-------------------------------------------------------------------------------------------------------------+
|  Tanggal     | Keterangan / Item            | Akun Debit            | Akun Kredit        | Nominal   | Status|
|--------------+------------------------------+-----------------------+--------------------+-----------+-------|
|  18 Des 2026 | Kopi Susu & Roti (10 porsi)  | Kas Tunai             | Pendapatan Jual    | Rp150.000 | OPEN  |
|  18 Des 2026 | Belanja Biji Kopi 2kg        | Persediaan / Stok     | Utang Usaha        | Rp320.000 | OPEN  |
|  17 Des 2026 | Bayar Listrik Bulan Des      | Beban Operasional     | Kas Bank/E-Wallet  | Rp250.000 |CLOSED |
+-------------------------------------------------------------------------------------------------------------+
4. Wireframe Modal Detail Transaksi+-----------------------------------------------------------+
|  Detail Transaksi                                    [X]  |
|  18 Desember 2026  •  Status Buku: [OPEN / CLOSED]        |
+-----------------------------------------------------------+
|  Nama Item        : Kopi Susu & Roti (10 porsi)           |
|  Kategori (6 CoA) : [Pendapatan / Penjualan]              |
|  Metode Bayar     : [Tunai]                               |
|  Nominal          : Rp 150.000                            |
+-----------------------------------------------------------+
|  JURNAL OTOMATIS (DOUBLE-ENTRY)                           |
|  • Debit   : Kas Tunai                  Rp 150.000        |
|  • Kredit  : Pendapatan Penjualan       Rp 150.000        |
+-----------------------------------------------------------+
|  BUKTI NOTA OCR (US-10)                                   |
|  [Thumbnail Nota]  Lihat Foto Ukuran Penuh                |
|  (Jika tidak ada: "Catatan Mandiri — Tidak ada foto nota")|
+-----------------------------------------------------------+
|                                                 [Tutup]   |
+-----------------------------------------------------------+
5. Wireframe Empty State (Belum Ada Transaksi Sama Sekali)+-----------------------------------------------------------+
|                                                           |
|                  [Ilustrasi Maskot Ciku]                  |
|                                                           |
|                 Belum Ada Riwayat Transaksi               |
|   Catat pemasukan, pengeluaran, atau unggah foto nota     |
|   harian usahamu agar muncul di Buku Kas & Jurnal.        |
|                                                           |
|              [ + Catat Transaksi (US-09) ]                |
|                                                           |
+-----------------------------------------------------------+
6. Pemetaan Kolom ke Skema Supabase AktifElemen UITabel & Kolom SupabaseTanggal transaksitransactions.transaction_dateNama itemtransactions.item_nameTag Kategori (6 CoA)transactions.account_categoryMetode bayartransactions.payment_method (TUNAI, BANK_EWALLET, TEMPO_UTANG)Nominaltransactions.amountIkon & foto bukti OCRtransactions.receipt_upload_id → receipt_uploads.image_urlStatus tutup bukudaily_closings.status (OPEN / CLOSED)Pasangan Debit / Kreditjournal_entries.debit_account, journal_entries.credit_account, journal_entries.amount, journal_entries.entry_date