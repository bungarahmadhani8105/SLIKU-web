# Wireframe UI/UX: Modal Konfirmasi Keluar (Logout) - SLIKU
**Orientasi:** Landscape (16:9 / Desktop & Tablet View)  
**Tipe Tampilan:** Modal Dialog Overlay (Pop-up di atas halaman Dashboard US-05A)  
**Tema Warna:** Latar Modal Kuning Lembut (`#FAF3D3`), Backdrop Gelap Transparan (`rgba(11, 43, 60, 0.65)`), Teks & Tombol Utama (`#0B2B3C`)

---

## 📋 Konteks User Story & Acceptance Criteria

* **User Story:**  
  Sebagai pengguna (pemilik UMKM), saya ingin keluar (logout) dari aplikasi melalui tombol Keluar di Sidebar Dashboard, agar data keuangan saya aman saat perangkat tidak digunakan.
* **Acceptance Criteria:**  
  **Given** pengguna berada di halaman Dashboard (`US-05A`) dan menekan tombol **"Keluar"** di bagian bawah Sidebar, **When** modal konfirmasi muncul dan pengguna menekan **"Ya, Logout"**, **Then** sesi berakhir dan sistem mengarahkan kembali ke halaman Login (`US-02`).

---

## 🖥️ Struktur Wireframe (Landscape Overlay View)

Tampilan ini menggunakan tata letak *overlay* di mana halaman **Dashboard (`US-05A`)** meredup di latar belakang (*dimmed backdrop*), sementara dialog konfirmasi ditampilkan terpusat (*centered*) di bagian depan.

```text
+---------------------------------------------------------------------------------------------------+
| [Dimmed Sidebar]     | [Dimmed Top Bar: Dashboard                          Notifikasi  Warung Maju] |
|                      |----------------------------------------------------------------------------|
|  [Logo SLIKU]        |                                                                            |
|                      |  Selamat pagi, Bu Rina!                               [Ilustrasi Ciku]   |
|  [⌂] Beranda         |                                                                            |
|  [▦] Daily Closing   |  +-----------------------------+   +------------------------------------+  |
|  [▤] Profil Usaha    |  | Kelengkapan Profil Usaha    |   | Daily Closing Hari Ini             |  |
|  [◷] Riwayat         |  |          +------------------+---+------------------+                 |  |
|  [▥] Credit Scoring  |  |          |             [ Ilustrasi ]               |                 |  |
|                      |  +----------|             [   Ciku    ]               |-----------------+  |
|                      |             +-----------------------------------------+                    |
|                      |  +----------|           Keluar dari SLIKU?            |-----------------+  |
|                      |  | Ringkasan|   Datamu tetap tersimpan aman. Kamu     | Akses Cepat     |  |
|                      |  | Aktivitas|     bisa masuk lagi kapan saja.         |                 |  |
|                      |  |          |                                         |                 |  |
|                      |  |          |     +-----------------------------+     |                 |  |
|  ------------------- |  |          |     |         Ya, Logout          |     |                 |  |
|  (U) Warung Maju     |  |          |     +-----------------------------+     |                 |  |
|      UMKM            |  |          |     +-----------------------------+     |                 |  |
|                      |  |          |     |            Batal            |     |                 |  |
|  [→] Keluar (Klik)   |  +----------|     +-----------------------------+     |-----------------+  |
|                      |             +-----------------------------------------+                    |
+---------------------------------------------------------------------------------------------------+
```

*(Catatan: Kotak dialog krem `#FAF3D3` berada di tengah lapisan depan menutupi bagian tengah layar Dashboard).*

---

## 🧩 Detail Komponen & Spesifikasi

### 1. Lapisan Latar Belakang (*Backdrop Overlay*)
* **Elemen Dasar:** Halaman Dashboard Home (`US-05A`) versi *landscape* (Sidebar navigasi di sisi kiri dengan tombol **Keluar** di bagian bawah, serta kartu ringkasan Dashboard di area utama).
* **Efek Visual:** *Overlay* gelap semi-transparan (`rgba(11, 43, 60, 0.65)`) untuk menonaktifkan interaksi pada elemen di belakang dan memfokuskan perhatian penuh pengguna pada dialog konfirmasi.

### 2. Kontainer Modal (*Dialog Card*)
* **Posisi:** Tepat di tengah layar (*Center-aligned horizontal & vertical*).
* **Bentuk:** Persegi panjang vertikal dengan sudut membulat (*rounded corners* `24px`), warna latar krem lembut (`#FAF3D3`), dan bayangan halus (*drop shadow*).

### 3. Elemen di Dalam Modal (Urutan Atas ke Bawah)
1. **Maskot / Ilustrasi:** Gambar maskot Ciku SLIKU di bagian atas modal dalam bingkai persegi bersudut lembut.
2. **Judul Utama (*Heading*):**  
   * Teks: **"Keluar dari SLIKU?"**
   * Gaya: Tebal (*Bold*), rata tengah (*Center-aligned*), warna biru gelap (`#0B2B3C`).
3. **Teks Deskripsi (*Subtext*):**  
   * Teks: *"Datamu tetap tersimpan aman. Kamu bisa masuk lagi kapan saja."*
   * Gaya: Reguler, rata tengah, 2 baris untuk keterbacaan optimal.
4. **Tombol Aksi Utama (*Primary CTA*):**  
   * Label: **"Ya, Logout"**
   * Gaya: Tombol penuh (*full-width* di dalam modal), latar solid biru gelap (`#0B2B3C`), teks putih tebal, sudut membulat.
   * Aksi: Menghapus sesi/token pengguna saat ini dan mengarahkan ke halaman Login (`US-02`).
5. **Tombol Aksi Sekunder (*Secondary CTA*):**  
   * Label: **"Batal"**
   * Gaya: Tombol penuh (*full-width* di dalam modal), latar transparan/krem dengan garis tepi (*outline*) gelap `1.5px` (`#0B2B3C`), teks biru gelap tebal.
   * Aksi: Menutup modal konfirmasi dan mengembalikan pengguna ke halaman Dashboard (`US-05A`).