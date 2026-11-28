# User Flow & Arsitektur Navigasi: US-13 (Hubungkan Sumber Data Digital - Simulasi)

Dokumen ini memetakan alur interaksi pengguna (*User Flow*) dan logika aktivasi simulasi kanal digital pada fitur **US-13: Hubungkan Sumber Data Digital (Simulasi)** untuk pencapaian *Data Confidence* level **V3**.

## 1. Diagram Alur Pengguna (Mermaid)

```mermaid
flowchart TD
    Start(["Mulai<br/>(Dari Dashboard Home US-05A / Menu Integrasi)"]) --> OpenMenu["Buka Menu Sumber Data Digital<br/>(QRIS / POS / Rekening)"]
    OpenMenu --> SelectChannel["Pilih Kanal Digital yang Ingin Dihubungkan<br/>(Contoh: QRIS Merchant)"]
    SelectChannel --> ShowConsent["Tampilkan Layar Simulasi Persetujuan Akses<br/>(Informasi Izin Baca Transaksi & Level V3)"]

    ShowConsent --> UserApprove{"Pengguna Menyetujui<br/>Akses Koneksi (Dummy)?"}

    UserApprove -->|Batal / Tolak| CancelConnect["Batalkan Koneksi &<br/>Tetap pada Status 'Tidak Aktif'"]
    CancelConnect --> OpenMenu

    UserApprove -->|Ya, Setujui| SimConnect["Sistem Proses Simulasi Koneksi<br/>& Simpan Status 'AKTIF' ke Database"]
    SimConnect --> UpgradeV3["Perbarui Status Data Confidence<br/>ke Level V3 (Terverifikasi)"]
    UpgradeV3 --> ShowSuccess["Tampilkan Notifikasi Berhasil &<br/>Badge 'Aktif' pada Kanal QRIS"]
    ShowSuccess --> End(["Selesai<br/>(Kembali ke Dashboard Home US-05A)"])

    style Start fill:#0f172a,stroke:#38bdf8,stroke-width:2px,color:#ffffff
    style UserApprove fill:#1e3a8a,stroke:#60a5fa,stroke-width:2px,color:#ffffff
    style CancelConnect fill:#991b1b,stroke:#f87171,stroke-width:2px,color:#ffffff
    style UpgradeV3 fill:#065f46,stroke:#34d399,stroke-width:2px,color:#ffffff
    style End fill:#0f172a,stroke:#38bdf8,stroke-width:2px,color:#ffffff
```

## 2. Rincian Langkah Alur Kerja (*Step-by-Step Flow*)

1. **Akses Menu Integrasi Sumber Data:**
   Pengguna masuk ke halaman **Sumber Data Digital** dari pintasan *Data Ladder* di **Dashboard Home (US-05A)** untuk melihat kanal pembayaran yang dapat disinkronkan.
2. **Pemilihan Kanal Digital (QRIS / POS):**
   Pengguna memilih kartu integrasi **QRIS Merchant** (atau POS) yang masih berstatus **"Tidak Aktif"** dan menekan tombol **"Hubungkan"**.
3. **Layar Persetujuan Simulasi (*Dummy Consent*):**
   Sistem menampilkan pop-up atau halaman otorisasi yang menjelaskan cakupan data yang akan disinkronkan (nominal dan waktu transaksi masuk secara *read-only*) serta pratinjau kenaikan level menuju **V3 (Terverifikasi)**.
4. **Aktivasi & Pembaruan Jenjang V3:**
   * Jika pengguna menekan **Batal**, sistem menutup layar persetujuan tanpa mengubah status.
   * Jika pengguna menekan **Setujui & Hubungkan**, sistem menyimpan token simulasi ke tabel integrasi, mengubah status kanal menjadi **"Aktif"**, dan menaikkan status *Data Confidence* usaha ke level **V3 (Terverifikasi)**.
5. **Kembali ke Beranda:**
   Pengguna melihat indikator **"Aktif"** berwarna hijau pada daftar kanal digital dan dapat kembali ke **Dashboard Home (US-05A)** dengan pembaruan badge V3.