# User Flow & Arsitektur Navigasi: US-12 (Lihat Riwayat Transaksi / Buku Kas)

Dokumen ini memetakan alur interaksi pengguna (*User Flow*) dan logika pengambilan data pada fitur **US-12: Lihat Riwayat Transaksi (Buku Kas)** sejak diakses dari *Dashboard Home* (US-05A).

## 1. Diagram Alur Pengguna (Mermaid)

```mermaid
flowchart TD
    Start(["Mulai<br/>(Dari Dashboard Home US-05A / Bottom Nav)"]) --> OpenHistory["Buka Menu Riwayat Transaksi<br/>(Buku Kas)"]
    OpenHistory --> FetchDB["Sistem Kueri Riwayat Transaksi & Daily Closing<br/>(Urut Tanggal Terbaru DESC)"]

    FetchDB --> CheckData{"Ada Data Riwayat<br/>Tersimpan?"}

    CheckData -->|Tidak / Kosong| EmptyState["Tampilkan Layar Empty State:<br/>'Belum Ada Riwayat Pencatatan'"]
    EmptyState --> RedirectUS09["Tombol Pintasan: Mulai Daily Closing (US-09)"]
    RedirectUS09 --> End

    CheckData -->|Ya, Ada Data| RenderList["Tampilkan Daftar Buku Kas Berurut Tanggal<br/>(Tanggal, Pemasukan, Pengeluaran, Saldo, Badge V1/V2)"]

    RenderList --> UserAction{"Aksi Pengguna<br/>di Halaman Riwayat?"}

    UserAction -->|Gunakan Filter Tanggal| ApplyFilter["Filter Rentang Tanggal / Status Bukti"]
    ApplyFilter --> FetchDB

    UserAction -->|Klik Salah Satu Transaksi| ShowDetail["Tampilkan Rincian Lengkap Harian<br/>(Rekap Kas, Catatan Selisih, & Foto Nota US-10)"]
    ShowDetail --> BackToList["Kembali ke Daftar Riwayat"]
    BackToList --> RenderList

    UserAction -->|Kembali ke Beranda| End(["Selesai<br/>(Kembali ke Dashboard Home US-05A)"])

    style Start fill:#0f172a,stroke:#38bdf8,stroke-width:2px,color:#ffffff
    style CheckData fill:#1e3a8a,stroke:#60a5fa,stroke-width:2px,color:#ffffff
    style EmptyState fill:#b45309,stroke:#fbbf24,stroke-width:2px,color:#ffffff
    style UserAction fill:#1e3a8a,stroke:#60a5fa,stroke-width:2px,color:#ffffff
    style ShowDetail fill:#0f766e,stroke:#5eead4,stroke-width:2px,color:#ffffff
    style End fill:#0f172a,stroke:#38bdf8,stroke-width:2px,color:#ffffff
```

## 2. Rincian Langkah Alur Kerja (*Step-by-Step Flow*)

1. **Akses Halaman Buku Kas:**
   Pengguna menekan tab **"Transaksi / Riwayat"** pada bilah navigasi bawah atau kartu pintasan di **Dashboard Home (US-05A)**.
2. **Pengambilan & Pengecekan Ketersediaan Data:**
   Sistem melakukan permintaan API ke basis data untuk mengambil seluruh catatan rekonsiliasi milik `merchant_id` terkait yang diurutkan dari tanggal paling baru (`DESC`).
   * Jika belum ada data sama sekali, sistem menampilkan *Empty State* disertai tombol ajakan untuk mulai mencatat di **US-09**.
   * Jika data tersedia, sistem merender daftar kartu harian yang memuat ringkasan pemasukan, pengeluaran, saldo akhir aktual, dan badge level kepercayaan data (`V1` atau `V2`).
3. **Interaksi Filter & Pencarian:**
   Pengguna dapat menyaring riwayat berdasarkan rentang tanggal tertentu; setiap perubahan filter memicu kueri ulang yang ringkas ke *backend*.
4. **Penelusuran Rincian Harian (*Drill-Down Detail*):**
   Ketika pengguna mengetuk salah satu baris tanggal, sistem membuka modal atau halaman detail yang menampilkan rincian perhitungan kas (US-09), status kecocokan/catatan selisih (US-11), serta foto bukti nota terlampir (US-10).
5. **Kembali ke Pusat Navigasi:**
   Setelah selesai meninjau catatan historis, pengguna dapat menekan tombol kembali untuk menuju **Dashboard Home (US-05A)**.