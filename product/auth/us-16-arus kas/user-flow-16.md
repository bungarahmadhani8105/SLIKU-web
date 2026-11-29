# User Flow & Arsitektur Navigasi: US-16 (Lihat Tren Arus Kas 30 Hari)

Dokumen ini memetakan alur kerja sistem dan interaksi pengguna (*User Flow*) pada fitur **US-16: Lihat Tren Arus Kas 30 Hari** saat halaman beranda (**US-05A**) dimuat.

## 1. Diagram Alur Pengguna (Mermaid)

```mermaid
flowchart TD
    Start(["Mulai<br/>(Beranda US-05A Dimuat)"]) --> Query30Days["Sistem Kueri Data Daily Closing (CLOSED)<br/>dalam Rentang 30 Hari Terakhir"]
    Query30Days --> CountRecords{"Jumlah Record Closing<br/>Minimal 2 Hari?"}

    CountRecords -->|Tidak (< 2 Data)| RenderEmpty["Tampilkan Placeholder Edukatif:<br/>'Butuh Min. 2 Data Closing untuk Grafik'"]
    RenderEmpty --> BtnUS09["Tombol Pintasan: Mulai Daily Closing (US-09)"]
    BtnUS09 --> End

    CountRecords -->|Ya (>= 2 Data)| CalcSurplus["Sistem Hitung Surplus Harian<br/>(Total Pemasukan - Total Pengeluaran)<br/>& Urutkan Tanggal (ASC)"]
    CalcSurplus --> RenderChart["Render Grafik Garis (Line Chart)<br/>Tren Surplus Kas 30 Hari di Beranda"]

    RenderChart --> UserInteract{"Pengguna Mengetuk Titik<br/>pada Grafik Garis?"}

    UserInteract -->|Ya, Tap Data Point| ShowTooltip["Tampilkan Tooltip Rincian Tanggal:<br/>Pemasukan, Pengeluaran, & Surplus Kas"]
    ShowTooltip --> RenderChart

    UserInteract -->|Tidak / Lanjut Pantau| End(["Selesai<br/>(Tren Omzet & Kas Terpantau)"])

    style Start fill:#0f172a,stroke:#38bdf8,stroke-width:2px,color:#ffffff
    style CountRecords fill:#1e3a8a,stroke:#60a5fa,stroke-width:2px,color:#ffffff
    style RenderEmpty fill:#b45309,stroke:#fbbf24,stroke-width:2px,color:#ffffff
    style RenderChart fill:#065f46,stroke:#34d399,stroke-width:2px,color:#ffffff
    style UserInteract fill:#1e3a8a,stroke:#60a5fa,stroke-width:2px,color:#ffffff
    style End fill:#0f172a,stroke:#38bdf8,stroke-width:2px,color:#ffffff
```

## 2. Rincian Langkah Alur Kerja (*Step-by-Step Flow*)

1. **Pemicu Pengambilan Data Deret Waktu (*Time-Series Fetch*):**
   Saat **Dashboard Home (US-05A)** dimuat, sistem mengeksekusi permintaan data rekonsiliasi harian yang telah terkunci (`closing_status = 'CLOSED'`) untuk rentang 30 hari kalender terakhir (`CURRENT_DATE - INTERVAL '30 days'`).
2. **Validasi Syarat Minimum Titik Grafik:**
   Sistem menghitung jumlah baris data yang kembali:
   * Jika **jumlah baris $< 2$**, grafik garis tidak dapat dibentuk secara bermakna sehingga sistem merender kartu *empty state* dengan ajakan mengisi *Daily Closing* (**US-09**).
   * Jika **jumlah baris $\ge 2$**, sistem mengurutkan data secara menaik berdasarkan tanggal (`closing_date ASC`) agar sumbu-X bergerak dari kiri (lampau) ke kanan (terbaru).
3. **Rendering Grafik Garis & Interaksi Tooltip:**
   *Frontend* menggambar garis tren nilai surplus kas harian (`net_surplus`) pada sumbu-Y. Pengguna dapat menekan titik-titik harian di sepanjang garis untuk melihat rincian angka pemasukan, pengeluaran, dan surplus pada hari spesifik tersebut.