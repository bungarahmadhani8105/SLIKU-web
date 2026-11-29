# User Flow & Arsitektur Navigasi: US-18 (Lihat Detail 5 Faktor Skor)

Dokumen ini memetakan alur kerja sistem dan interaksi pengguna (*User Flow*) pada fitur **US-18: Lihat Detail 5 Faktor Skor** sejak pengguna menekan tombol detail skor di halaman beranda (**US-05A / US-15**).

## 1. Diagram Alur Pengguna (Mermaid)

```mermaid
flowchart TD
    Start(["Mulai<br/>(Dari Beranda US-05A / Widget Skor US-15)"]) --> ClickDetail["Pengguna Menekan Tombol<br/>'Lihat Detail Skor'"]
    ClickDetail --> FetchFactors["Sistem Kueri Rincian 5 Faktor Skor<br/>dari Snapshot Penilaian Terbaru"]

    FetchFactors --> CheckRated{"Sudah Ada Data Skor<br/>yang Terkalkulasi?"}

    CheckRated -->|Belum Dinilai| ShowEmpty["Tampilkan 5 Progress Bar Kosong (0%)<br/>+ Pesan 'Mulai Daily Closing untuk Membuka Skor'"]
    ShowEmpty --> NavClosing["Tombol Pintasan: Input Daily Closing (US-09)"]
    NavClosing --> End

    CheckRated -->|Ya, Data Tersedia| MapProgress["Hitung Persentase & Warna Indikator<br/>untuk Masing-Masing 5 Faktor"]
    MapProgress --> RenderScreen["Tampilkan Halaman Detail 5 Faktor Skor<br/>(Nama Faktor, Bobot, Nilai, & Progress Bar)"]

    RenderScreen --> UserAction{"Aksi Pengguna di Halaman<br/>Detail 5 Faktor?"}

    UserAction -->|Klik Faktor / Info Penjelasan| ShowHint["Tampilkan Keterangan Singkat<br/>Penyebab Nilai Faktor Tersebut"]
    ShowHint --> RenderScreen

    UserAction -->|Klik 'Lihat Jalur Perbaikan'| NavUS22["Arahkan ke Modul Rekomendasi<br/>(US-22: Ikuti Jalur Perbaikan)"]
    NavUS22 --> End

    UserAction -->|Klik Tombol Kembali| End(["Selesai<br/>(Kembali ke Beranda US-05A)"])

    style Start fill:#0f172a,stroke:#38bdf8,stroke-width:2px,color:#ffffff
    style CheckRated fill:#1e3a8a,stroke:#60a5fa,stroke-width:2px,color:#ffffff
    style ShowEmpty fill:#b45309,stroke:#fbbf24,stroke-width:2px,color:#ffffff
    style RenderScreen fill:#065f46,stroke:#34d399,stroke-width:2px,color:#ffffff
    style UserAction fill:#1e3a8a,stroke:#60a5fa,stroke-width:2px,color:#ffffff
    style End fill:#0f172a,stroke:#38bdf8,stroke-width:2px,color:#ffffff
```

## 2. Rincian Langkah Alur Kerja (*Step-by-Step Flow*)

1. **Inisiasi dari Kartu Skor Beranda:**
   Pengguna menekan tombol **"Lihat Detail Skor"** pada widget *Health Score & Grade* di **Dashboard Home (US-05A / US-15)**.
2. **Pengambilan & Validasi Komponen Penilaian:**
   Sistem mengambil snapshot penilaian terakhir milik `merchant_id` beserta lima anak rekaman (*child records*) faktor penyusunnya:
   * Jika pengguna belum memiliki penilaian aktif, kelima *progress bar* dirender dalam keadaan `0%` disertai ajakan melakukan pencatatan awal (**US-09**).
   * Jika penilaian tersedia, sistem memetakan skor setiap faktor ke skala persentase ($0\% - 100\%$) dan menentukan kode warna status (*Strong*, *Moderate*, *Weak*).
3. **Visualisasi 5 Progress Bar:**
   Halaman menampilkan daftar 5 faktor secara berurutan agar pengguna dapat langsung membandingkan faktor mana yang sudah hijau dan faktor mana yang masih merah/kuning.
4. **Tindak Lanjut Perbaikan atau Kembali:**
   Pengguna dapat mengetuk salah satu faktor untuk membaca alasan teknisnya, melanjutkan ke **US-22 (Jalur Perbaikan)** untuk memperbaiki faktor terlemah, atau menekan tombol kembali menuju beranda.