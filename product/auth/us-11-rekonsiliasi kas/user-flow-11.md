# User Flow & Arsitektur Navigasi: US-11 (Simpan & Konfirmasi Rekonsiliasi Kas)

Dokumen ini memetakan alur interaksi pengguna (*User Flow*) dan logika penguncian rekonsiliasi kas harian pada fitur **US-11: Simpan & Konfirmasi Rekonsiliasi Kas**, sebagai tahap finalisasi setelah **US-09** dan **US-10**.

## 1. Diagram Alur Pengguna (Mermaid)

```mermaid
flowchart TD
    Start(["Mulai<br/>(Dari Form US-09 / Hasil OCR US-10)"]) --> CalcDiff["Sistem Hitung Perbandingan:<br/>Saldo Teoritis vs Kas Akhir Aktual"]
    CalcDiff --> ShowSummary["Tampilkan Layar Konfirmasi Rekonsiliasi<br/>(Rincian Kas, Bukti V1/V2, & Status Match)"]

    ShowSummary --> CheckMatch{"Saldo Teoritis ==<br/>Kas Akhir Aktual?"}

    CheckMatch -->|Ya / Match| StatusMatch["Tampilkan Badge Hijau:<br/>'Saldo Sesuai (Match)'"]
    CheckMatch -->|Tidak / Selisih| StatusDiff["Tampilkan Peringatan Oranye:<br/>'Terdapat Selisih Kas'"]
    StatusDiff --> InputNote["Pengguna Isi Catatan Penjelasan Selisih<br/>(Opsional / Keterangan)"]

    StatusMatch --> ConfirmBtn
    InputNote --> ConfirmBtn{"Pengguna Klik<br/>'Kunci & Simpan Final'?"}

    ConfirmBtn -->|Kembali Edit| BackEdit["Kembali ke Form US-09<br/>untuk Koreksi Angka"]
    ConfirmBtn -->|Ya, Simpan Final| LockDB["Simpan Final & Kunci Record di Database<br/>(Status: CLOSED / LOCKED)"]

    LockDB --> UpdateDash["Perbarui Saldo Kas Berjalan &<br/>Indikator Dashboard Home (US-05A)"]
    UpdateDash --> End(["Selesai<br/>(Kembali ke Dashboard Home)"])

    style Start fill:#0f172a,stroke:#38bdf8,stroke-width:2px,color:#ffffff
    style CheckMatch fill:#1e3a8a,stroke:#60a5fa,stroke-width:2px,color:#ffffff
    style StatusMatch fill:#065f46,stroke:#34d399,stroke-width:2px,color:#ffffff
    style StatusDiff fill:#b45309,stroke:#fbbf24,stroke-width:2px,color:#ffffff
    style ConfirmBtn fill:#1e3a8a,stroke:#60a5fa,stroke-width:2px,color:#ffffff
    style LockDB fill:#0f766e,stroke:#5eead4,stroke-width:2px,color:#ffffff
    style End fill:#0f172a,stroke:#38bdf8,stroke-width:2px,color:#ffffff
```

## 2. Rincian Langkah Alur Kerja (*Step-by-Step Flow*)

1. **Kompilasi Data Rekonsiliasi:**
   Sistem menarik data angka kas dari **US-09** serta status lampiran bukti (`V1` atau `V2`) dari **US-10** untuk dihitung selisihnya secara otomatis.
2. **Evaluasi Kecocokan Saldo (*Match Check*):**
   * Jika $\text{Selisih} = 0$, layar menampilkan indikator hijau **"Saldo Sesuai (Match)"**.
   * Jika $\text{Selisih} \neq 0$, layar menampilkan indikator peringatan **"Ada Selisih Kas"** beserta nominal selisih (kurang atau lebih) dan kolom isian keterangan untuk keperluan audit.
3. **Verifikasi Pengguna (*Review & Action*):**
   Pengguna meninjau seluruh ringkasan. Jika ditemukan kesalahan ketik pada input sebelumnya, pengguna dapat menekan tombol **"Ubah Data"** untuk kembali ke US-09.
4. **Penguncian & Penyimpanan Final (*Commit & Lock*):**
   Saat pengguna menekan **"Kunci & Simpan Final"**, sistem menulis data secara permanen ke tabel `daily_closing` dan `reconciliation_audit`, mengubah status menjadi `CLOSED`, memperbarui saldo terkini pada **US-05A (Dashboard Home)**, dan mengarahkan pengguna kembali ke beranda.