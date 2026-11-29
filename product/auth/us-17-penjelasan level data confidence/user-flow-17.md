# User Flow & Arsitektur Navigasi: US-17 (Penjelasan Level Data Confidence)

Dokumen ini memetakan alur interaksi pengguna (*User Flow*) dan penyajian informasi edukatif pada fitur **US-17: Penjelasan Level Data Confidence** ketika dipicu dari halaman beranda (**US-05A / US-15**).

## 1. Diagram Alur Pengguna (Mermaid)

```mermaid
flowchart TD
    Start(["Mulai<br/>(Beranda US-05A / Widget US-15)"]) --> TapInfo["Pengguna Menekan Label Confidence<br/>atau Ikon Info (C1 - C4)"]
    TapInfo --> LoadMeta["Sistem Ambil Definisi Master C1-C4<br/>& Status Level Aktif Pengguna"]
    LoadMeta --> OpenModal["Tampilkan Pop-Up / Bottom Sheet:<br/>Penjelasan Level Data Confidence"]

    OpenModal --> HighlightCurrent["Sorot Level Aktif Pengguna Saat Ini<br/>& Tampilkan Syarat Naik Level Berikutnya"]
    HighlightCurrent --> UserAction{"Aksi Pengguna di Dalam<br/>Pop-Up Penjelasan?"}

    UserAction -->|Klik Tombol Naikkan Level| NavUpgrade["Arahkan ke Fitur Peningkatan Bukti<br/>(US-10 Unggah Nota / US-13 Integrasi)"]
    UserAction -->|Klik 'Tutup' / Tap Area Luar| CloseModal["Tutup Pop-Up Penjelasan"]

    NavUpgrade --> End(["Selesai<br/>(Menuju Modul Peningkatan Data)"])
    CloseModal --> ReturnHome(["Selesai<br/>(Kembali Fokus di Beranda US-05A)"])

    style Start fill:#0f172a,stroke:#38bdf8,stroke-width:2px,color:#ffffff
    style OpenModal fill:#065f46,stroke:#34d399,stroke-width:2px,color:#ffffff
    style UserAction fill:#1e3a8a,stroke:#60a5fa,stroke-width:2px,color:#ffffff
    style End fill:#0f172a,stroke:#38bdf8,stroke-width:2px,color:#ffffff
    style ReturnHome fill:#0f172a,stroke:#38bdf8,stroke-width:2px,color:#ffffff
```

## 2. Rincian Langkah Alur Kerja (*Step-by-Step Flow*)

1. **Pemicu Interaksi di Beranda:**
   Pengguna mengetuk kartu indikator **Data Confidence** atau ikon tanda seru/informasi (`i`) di samping label `C1`, `C2`, `C3`, atau `C4` pada halaman **Dashboard Home (US-05A)**.
2. **Pemuatan Konteks Level & Master Referensi:**
   Sistem membaca level kepercayaan aktif milik `merchant_id` dari *state* beranda dan mencocokkannya dengan tabel referensi `confidence_level_master`.
3. **Penyajian Pop-Up Edukatif (*Modal / Bottom Sheet*):**
   Layar *pop-up* terbuka menampilkan:
   * Judul dan ringkasan posisi pengguna saat ini (contoh: *"Data Anda saat ini berada di Level C2"*).
   * Penjelasan alasan pencapaian level tersebut beserta daftar seluruh tangga kepercayaan (`C1` hingga `C4`).
   * Panduan aksi konkret untuk mencapai level berikutnya.
4. **Penutupan atau Tindak Lanjut:**
   Pengguna dapat langsung menekan tombol pintasan peningkatan data (jika tersedia) atau menutup *pop-up* untuk kembali memantau beranda.