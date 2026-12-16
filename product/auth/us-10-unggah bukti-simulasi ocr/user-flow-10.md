# User Flow - NEW US-10: Unggah Bukti Nota & Simulasi OCR Multi-Item

Dokumen alur pengguna untuk mengunggah foto nota dan mengekstrak banyak item transaksi sekaligus via OCR. Diagram di bawah ini menggunakan sintaks Mermaid `flowchart TD`.

```mermaid
flowchart TD
    A(["Mulai"]) --> B["Buka Form Catat Transaksi (US-09)"]
    B --> C["Klik Tombol 'Unggah Foto Nota (OCR)'"]
    C --> D["Pilih / Ambil Foto Nota (.jpg / .png / .pdf)"]
    D --> E{"Format & Ukuran File Valid?"}
    E -- "Tidak" --> F["Tampilkan Pesan Error Format / Ukuran"]
    F --> D
    E -- "Ya" --> G["Sistem Memproses Ekstraksi OCR Multi-Item"]
    G --> H{"Nota Berhasil Terbaca?"}
    H -- "Gagal / Blur" --> I["Tampilkan Pesan Upload Ulang atau Input Manual"]
    I --> B
    H -- "Berhasil" --> J["Tampilkan Daftar Item per Baris (Nama Item, Nominal, Tanggal, Saran Kategori)"]
    J --> K["Pengguna Review, Edit Kategori 6 CoA / Metode Bayar, atau Hapus Baris"]
    K --> L["Klik 'Simpan ke Pencatatan'"]
    L --> M["Simpan Batch Transaksi (US-09), Auto-Jurnal, & Simpan Bukti Nota"]
    M --> N["Naikkan Status Data Confidence ke Level V2 (Dengan Bukti)"]
    N --> O(["Selesai"])
```
