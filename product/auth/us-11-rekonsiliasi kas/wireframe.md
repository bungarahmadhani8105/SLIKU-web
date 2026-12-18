Wireframe NEW US-11 — Simpan & Konfirmasi Rekonsiliasi Kas (Daily Closing Otomatis)Produk: SLIKUModul: Daily ClosingUser Story: US-11 — Simpan & Konfirmasi Rekonsiliasi Kas (Daily Closing Otomatis)Prioritas: MustJenis dokumen: Low-fidelity wireframe dan spesifikasi UI (selaras dengan mockup PNG terbaru & database_us_11.md)1. Tujuan halamanHalaman ini menjadi tahap Konfirmasi Rekonsiliasi Kas / Tutup Buku Harian otomatis yang merekap seluruh baris transaksi hari ini dari tabel transactions (US-09 / US-10) per kelompok akun, menghitung Perkiraan Kas Akhir (expected_cash) di server, menyediakan input Kas Akhir Aktual (actual_cash), menampilkan ringkasan bukti nota (V2 / V1), lalu mengunci buku kas harian beserta seluruh transaksi terkait menjadi CLOSED.2. Struktur halaman (Selaras Mockup PNG Terbaru)┌──────────────────────────────┬──────────────────────────────────────────────────────────────────────────────┐
│                              │  Konfirmasi Rekonsiliasi Kas                 🔔       Warung Maju  ﹀        │
│          LOGO SLIKU           ├──────────────────────────────────────────────────────────────────────────────┤
│                              │                                                                              │
│  🏠  Beranda                 │  Beranda  >  Daily Closing  >  Konfirmasi Rekonsiliasi                       │
│                              │                                                                              │
│  ▦   Daily Closing           │  [✓]  Saldo Sesuai (Match)                           [Ilustrasi maskot SLIKU]│
│      (menu aktif)            │       Perhitungan sesuai dengan kas aktual. Data siap untuk ditutup & dikunci│
│                              │                                                                              │
│  ▣   Profil Usaha            │  ┌────────────────────────────────────────────────────────────────────────┐  │
│                              │  │  🧾 Rekap Transaksi per Kelompok Akun                                  │  │
│  ◷   Riwayat                 │  │  ┌────────────┐ ┌────────────┐ ┌────────────┐ ┌────────────┐          │  │
│                              │  │  │ Kas Awal   │ │ Penjualan  │ │ Belanja    │ │ Beban      │          │  │
│  ▥   Credit Scoring          │  │  │            │ │            │ │ Stok       │ │ Operasional│          │  │
│                              │  │  │ Rp 100.000 │ │ Rp 850.000 │ │ Rp 150.000 │ │ Rp 50.000  │          │  │
│                              │  │  │ Dr CLOSED  │ │ +Kas • T/B │ │ -Kas • T/B │ │ -Kas • T/B │          │  │
│                              │  │  └────────────┘ └────────────┘ └────────────┘ └────────────┘          │  │
│                              │  │  ┌────────────┐ ┌────────────┐ ┌────────────┐ ┌────────────┐          │  │
│                              │  │  │ Utang Baru │ │ Pembayaran │ │ Modal      │ │ Prive /    │          │  │
│                              │  │  │ (Tempo)    │ │ Utang      │ │ Pemilik    │ │ Tarik Prib.│          │  │
│                              │  │  │ Rp 50.000  │ │ Rp 50.000  │ │ Rp 100.000 │ │ Rp 50.000  │          │  │
│                              │  │  │ Non-Kas    │ │ -Kas • T/B │ │ +Kas • T/B │ │ -Kas • T/B │          │  │
│                              │  │  └────────────┘ └────────────┘ └────────────┘ └────────────┘          │  │
│                              │  │                                                                        │  │
│                              │  │  ┌────────────────────────────────────────────────────────────────┐  │  │
│                              │  │  │ ⚖ Perkiraan Kas Akhir  Kas Akhir Aktual *   Selisih Kas  Status│  │  │
│                              │  │  │   Rp 750.000           [Rp | 750.000   ]    Rp 0         ✓ Match│  │  │
│                              │  │  │   (Kas Awal + Masuk) - Keluar = 100.000 + 950.000 - 300.000    │  │  │
│                              │  │  └────────────────────────────────────────────────────────────────┘  │  │
│                              │  │                                                                        │  │
│                              │  │  [Kondisional saat Selisih ≠ 0]                                        │  │
│                              │  │  Catatan Selisih (discrepancy_note)                                    │  │
│                              │  │  ┌────────────────────────────────────────────────────────────────┐  │  │
│                              │  │  │ Contoh: Uang receh kembalian kurang Rp 5.000...                │  │  │
│                              │  │  └────────────────────────────────────────────────────────────────┘  │  │
│                              │  │                                                                        │  │
│                              │  │  ┌────────────────────────────────────────────────────────────────┐  │  │
│                              │  │  │ [Thumb] Ringkasan Bukti Transaksi Hari Ini  [✓ V2 • Dengan...] │  │  │
│                              │  │  │         4 dari 7 transaksi dgn foto nota (V2) • 3 mandiri (V1) │  │  │
│                              │  │  │         4 nota-belanja.jpg • 2.4 MB • 18/12/2026 [Lihat Detail]│  │  │
│                              │  │  └────────────────────────────────────────────────────────────────┘  │  │
│                              │  │                                                                        │  │
│                              │  │              [✎ Ubah Data]  [← Kembali]  [🔒 Tutup Buku & Kunci →]  │  │
│                              │  └────────────────────────────────────────────────────────────────────────┘  │
│                              │                                                                              │
│  ───────────────────────     │                                                                              │
│  ◉ Warung Maju               │                                                                              │
│    UMKM                      │                                                                              │
│  ⇥ Keluar                    │                                                                              │
└──────────────────────────────┴──────────────────────────────────────────────────────────────────────────────┘
3. Kondisi Kosong (Belum Ada Transaksi Hari Ini)Saat transactions pada closing_date masih kosong, tampilkan kartu info Belum Ada Transaksi Tercatat Hari Ini dengan tombol primer + Catat Transaksi Sekarang → menuju /daily-closing (US-09).4. Pemetaan Field UI ke Database (database_us_11.md)Elemen UIKolom daily_closings / SumberKeteranganKas Awalopening_cashactual_cash dari hari sebelumnya yang CLOSEDPenjualantotal_salesAgregasi PENDAPATAN_PENJUALAN (+Kas • Tunai/Bank)Belanja Stoktotal_inventory_purchaseAgregasi PERSEDIAAN_STOK (-Kas • Tunai/Bank)Beban Operasionaltotal_operational_expenseAgregasi BEBAN_OPERASIONAL (-Kas • Tunai/Bank)Utang Baru (Tempo)total_debt_createdAgregasi TEMPO_UTANG (Non-Kas • Kewajiban)Pembayaran Utangtotal_debt_paidAgregasi PEMBAYARAN_UTANG (-Kas • Tunai/Bank)Modal Pemiliktotal_capitalAgregasi MODAL_PEMILIK (+Kas • Tunai/Bank)Prive / Tarik Pribaditotal_priveAgregasi PRIVE (-Kas • Tunai/Bank)Perkiraan Kas Akhirexpected_cash100.000 + 950.000 - 300.000 = 750.000 (Tunai/Bank saja)Kas Akhir Aktualactual_cashInput fisik di laci + saldo rekening usahaSelisih Kasdiscrepancy_amountactual_cash - expected_cashCatatan Selisihdiscrepancy_noteTextarea kondisional (nullable), tampil saat selisih ≠ 0Ringkasan Bukti Notatransactions.receipt_image_urlDihitung otomatis dari jumlah baris berbukti (V2) vs mandiri (V1)Status & Waktu Kuncistatus, closed_atDiubah menjadi CLOSED + batch update transactions.daily_closing_id