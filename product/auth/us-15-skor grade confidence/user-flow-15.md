# User Flow & Arsitektur Navigasi: US-15 (Dashboard Skor, Grade, & Confidence)

Dokumen ini memetakan alur kerja sistem dan interaksi pengguna (*User Flow*) pada fitur **US-15: Dashboard Skor, Grade, & Confidence** saat halaman beranda (**US-05A**) dimuat.

## 1. Diagram Alur Pengguna (Mermaid)

```mermaid
flowchart TD
    Start(["Mulai<br/>(Beranda US-05A Dimuat)"]) --> FetchHistory["Sistem Ambil Riwayat Daily Closing (US-11)<br/>& Status Bukti/Sumber Data (US-10, US-13)"]
    FetchHistory --> CheckData{"Tersedia Riwayat<br/>Pencatatan Valid?"}

    CheckData -->|Belum Ada Data| RenderBaseline["Set Nilai Awal (Baseline):<br/>Score: '--' | Grade: '-' | Confidence: 'V1'"]
    RenderBaseline --> RenderThreeCards

    CheckData -->|Ya, Data Tersedia| CalcMetrics["Sistem Hitung & Evaluasi Terpisah:<br/>1. Health Score (0-1000)<br/>2. Grade (A-E)<br/>3. Confidence Level (V1-V4)"]
    CalcMetrics --> RenderThreeCards["Tampilkan 3 Kotak Indikator Terpisah<br/>di Beranda Sesuai Mockup"]

    RenderThreeCards --> UserAction{"Pengguna Klik Salah Satu<br/>Kotak Indikator?"}

    UserAction -->|Tidak / Tetap di Beranda| End(["Selesai<br/>(Indikator Terbaca Jelas di Beranda)"])
    UserAction -->|Klik Kotak Score / Grade| NavUS21["Arahkan ke Rincian 5 Faktor Skor<br/>(US-21)"]
    UserAction -->|Klik Kotak Confidence| NavDataLadder["Tampilkan Info Data Ladder /<br/>Arahkan ke Unggah Bukti (US-10) & Integrasi (US-13)"]

    NavUS21 --> End
    NavDataLadder --> End

    style Start fill:#0f172a,stroke:#38bdf8,stroke-width:2px,color:#ffffff
    style CheckData fill:#1e3a8a,stroke:#60a5fa,stroke-width:2px,color:#ffffff
    style RenderBaseline fill:#b45309,stroke:#fbbf24,stroke-width:2px,color:#ffffff
    style RenderThreeCards fill:#065f46,stroke:#34d399,stroke-width:2px,color:#ffffff
    style UserAction fill:#1e3a8a,stroke:#60a5fa,stroke-width:2px,color:#ffffff
    style End fill:#0f172a,stroke:#38bdf8,stroke-width:2px,color:#ffffff
```

## 2. Rincian Langkah Alur Kerja (*Step-by-Step Flow*)

1. **Inisiasi Pemuatan Widget Skor di Beranda:**
   Saat pengguna membuka **Dashboard Home (US-05A)**, sistem secara paralel meminta hasil evaluasi kelayakan usaha terbaru milik `merchant_id` terkait.
2. **Evaluasi Ketersediaan Riwayat:**
   * Jika pengguna belum memiliki riwayat *Daily Closing* berstatus `CLOSED`, sistem merender kondisi awal (*baseline*) agar pengguna tidak melihat pesan error.
   * Jika riwayat tersedia, mesin *scoring* menarik nilai **Health Score**, **Grade**, dan **Data Confidence** terkini.
3. **Penyajian 3 Kotak Indikator Terpisah (*Visual Separation*):**
   Antarmuka menampilkan tiga kartu berdampingan (atau tersusun sesuai grid *mockup*) dengan identitas visual yang jelas sehingga pengguna langsung memahami bahwa *Grade* mencerminkan performa keuangan, sementara *Confidence* mencerminkan kelengkapan bukti data.
4. **Navigasi Lanjutan (*Drill-Down*):**
   Pengguna dapat mengetuk kotak *Health Score / Grade* untuk membedah komponen penilaian di **US-21**, atau mengetuk kotak *Confidence* untuk meningkatkan level bukti melalui **US-10** atau **US-13**.