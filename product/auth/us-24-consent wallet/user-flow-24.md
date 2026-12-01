# User Flow & Arsitektur Navigasi: US-24 (Manajemen Akses di Consent Wallet)

Dokumen ini memetakan alur kerja sistem (*Access Monitoring & Instant Revocation*) dan interaksi pengguna (*User Flow*) pada fitur **US-24: Manajemen Akses di Consent Wallet**.

## 1. Diagram Alur Pengguna (Mermaid)

```mermaid
flowchart TD
    Start(["Mulai<br/>(Dari Menu Profil / Pengaturan Privasi)"]) --> OpenWallet["Pengguna Membuka Menu 'Consent Wallet'"]
    OpenWallet --> FetchLinks["Sistem Kueri Daftar Tautan Berbagi Paspor<br/>(Status ACTIVE, REVOKED, & EXPIRED)"]

    FetchLinks --> CheckEmpty{"Ada Riwayat Tautan<br/>Berbagi Paspor?"}

    CheckEmpty -->|Tidak Ada Data| ShowEmpty["Tampilkan Empty State:<br/>'Belum Ada Tautan Paspor yang Dibagikan'"]
    ShowEmpty --> End

    CheckEmpty -->|Ya, Data Tersedia| RenderList["Tampilkan Daftar Penerima Akses,<br/>Scope Data, Masa Berlaku, & Tombol 'Cabut Akses'"]
    RenderList --> ClickRevoke{"Pengguna Menekan Tombol<br/>'Cabut Akses' pada Satu Penerima?"}

    ClickRevoke -->|Tidak / Hanya Memantau| End(["Selesai<br/>(Daftar Izin Terpantau)"])

    ClickRevoke -->|Ya, Pilih Penerima| ConfirmDialog["Tampilkan Dialog Konfirmasi:<br/>'Yakin ingin mencabut akses pihak ini?'"]
    ConfirmDialog --> IsConfirmed{"Pengguna Konfirmasi<br/>Pencabutan Akses?"}

    IsConfirmed -->|Batal| RenderList

    IsConfirmed -->|Ya, Konfirmasi| UpdateDB["Sistem Ubah Status Tautan Menjadi 'REVOKED',<br/>Isi Timestamp revoked_at, & Simpan Log Audit"]
    UpdateDB --> CheckUpdate{"Proses Pembaruan<br/>Berhasil?"}

    CheckUpdate -->|Gagal / Error Jaringan| ShowError["Tampilkan Pesan Gagal Mencabut Akses<br/>& Tombol 'Coba Lagi'"]
    ShowError --> UpdateDB

    CheckUpdate -->|Berhasil| RefreshUI["Perbarui Tampilan Kartu Menjadi 'Dicabut',<br/>Tampilkan Toast Sukses, & Matikan Akses URL Secara Real-Time"]
    RefreshUI --> End

    style Start fill:#0f172a,stroke:#38bdf8,stroke-width:2px,color:#ffffff
    style CheckEmpty fill:#1e3a8a,stroke:#60a5fa,stroke-width:2px,color:#ffffff
    style ShowEmpty fill:#b45309,stroke:#fbbf24,stroke-width:2px,color:#ffffff
    style RenderList fill:#1e3a8a,stroke:#60a5fa,stroke-width:2px,color:#ffffff
    style ClickRevoke fill:#1e3a8a,stroke:#60a5fa,stroke-width:2px,color:#ffffff
    style IsConfirmed fill:#1e3a8a,stroke:#60a5fa,stroke-width:2px,color:#ffffff
    style CheckUpdate fill:#1e3a8a,stroke:#60a5fa,stroke-width:2px,color:#ffffff
    style ShowError fill:#991b1b,stroke:#f87171,stroke-width:2px,color:#ffffff
    style RefreshUI fill:#065f46,stroke:#34d399,stroke-width:2px,color:#ffffff
    style End fill:#0f172a,stroke:#38bdf8,stroke-width:2px,color:#ffffff
```

## 2. Rincian Langkah Alur Kerja (*Step-by-Step Flow*)

1. **Akses Menu Consent Wallet:**
   Pengguna membuka menu **Consent Wallet** untuk meninjau siapa saja pihak eksternal yang pernah atau sedang diberikan akses ke Paspor SLIKU miliknya (**US-21 & US-23**).
2. **Penyajian Daftar Penerima & Status Izin:**
   Sistem menampilkan daftar tautan berbagi yang dikelompokkan atau diurutkan berdasarkan status keaktifannya (`ACTIVE` di urutan teratas, diikuti riwayat `REVOKED` dan `EXPIRED`). Pada setiap kartu penerima berstatus `ACTIVE`, tersedia tombol **"Cabut Akses"**.
3. **Konfirmasi & Eksekusi Pencabutan Sepihak (Acceptance Criteria 1):**
   * Ketika pengguna menekan **"Cabut Akses"** pada salah satu penerima dan menyetujui dialog konfirmasi, *backend* memperbarui `link_status` menjadi `'REVOKED'` dan mencatat waktu pencabutan pada kolom `revoked_at`.
   * Sejak detik status berubah menjadi `'REVOKED'`, setiap upaya pembukaan URL tautan tersebut oleh pihak penerima langsung ditolak oleh *gateway* validasi publik (**US-21**).
4. **Pembaruan Status UI Secara Instan:**
   Kartu penerima pada **Consent Wallet** berubah status menjadi **"Akses Dicabut"** lengkap dengan stempel waktu pencabutan, dan notifikasi konfirmasi muncul di layar.