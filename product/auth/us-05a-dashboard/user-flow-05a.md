# User Flow & Arsitektur Navigasi: US-05A (Dashboard Home)

Dokumen ini memetakan alur interaksi pengguna (*User Flow*) sejak pengguna berhasil masuk ke aplikasi hingga bernavigasi dari dan menuju **US-05A: Dashboard Home**.

## 1. Diagram Alur Pengguna (Mermaid)

```mermaid
flowchart TD
    Start([Pengguna Membuka Aplikasi]) --> Login[US-02: Autentikasi / Login]
    Login -->|Kredensial Valid| Home{{"<b>US-05A: Dashboard Home</b><br/>(Pusat Kendali / Landing Screen)"}}

    %% Pengecekan Profil Awal
    Home -->|Profil Belum Lengkap| US05B["<b>US-05B: Input Identitas & Legalitas</b><br/>Isi Nama Toko, Kategori, NIB"]
    US05B -->|Simpan Profil| Home

    %% Cabang Aktivitas Utama
    Home -->|Klik Menu Pencatatan| CashFlow["<b>US-06 s.d. US-08</b><br/>Catat Pemasukan / Pengeluaran / Penarikan"]
    Home -->|Klik Tombol Daily Closing| Closing["<b>US-09: Ringkasan Daily Closing</b><br/>Validasi Kas & Hitung Credit Scoring"]
    Home -->|Klik Menu Analisis| Scoring["<b>Modul Credit Scoring</b><br/>Lihat Kelayakan Pembiayaan Bank"]

    %% Siklus Kembali ke Home (Closed-Loop)
    CashFlow -->|Selesai & Simpan| UpdateHome1[(Perbarui Saldo di Home)] --> Home
    Closing -->|Kunci Tutup Buku| UpdateHome2[(Perbarui Skor & Status Closing)] --> Home
    Scoring -->|Kembali| Home

    style Home fill:#0f172a,stroke:#0d9488,stroke-width:3px,color:#ffffff
    style US05B fill:#1e3a8a,stroke:#60a5fa,stroke-width:2px,color:#ffffff
    style Closing fill:#0f766e,stroke:#5eead4,stroke-width:2px,color:#ffffff
```

## 2. Penjelasan Alur Navigasi (*Closed-Loop Experience*)
* **Titik Masuk Universal:** Setelah login, pengguna tidak dihadapkan pada layar kosong atau menu acak, melainkan disambut oleh **US-05A** yang merangkum kesehatan usaha hari ini.
* **Jembatan Kontekstual:** Jika sistem mendeteksi legalitas usaha belum diisi, banner di Dashboard Home secara otomatis memprioritaskan akses ke **US-05B**.
* **Kembali ke Beranda:** Setiap kali aksi pencatatan harian atau *Daily Closing* diselesaikan, alur aplikasi selalu bermuara kembali ke **US-05A**, memberikan kepuasan visual berupa peningkatan skor kredit dan saldo kas yang akurat.