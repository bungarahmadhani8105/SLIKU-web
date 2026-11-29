# Wireframe & Spesifikasi UI — US-14: Update Saldo Otomatis

**Modul:** Dashboard Home (Komponen Ringkasan Saldo / Daily Closing Hari Ini)  
**Entry Point:** Otomatis diperbarui setelah pengguna menyelesaikan & mengunci Daily Closing (US-09 s.d. US-11)

## 1. User Story & Acceptance Criteria
- **User Story:** Sebagai pengguna UMKM, saya ingin saldo dan ringkasan kas usaha di halaman Beranda (Dashboard) otomatis ter-update setelah saya menyimpan pencatatan Daily Closing, agar saya langsung mengetahui posisi kas terkini tanpa menghitung manual.
- **Acceptance Criteria:**
  1. **Given** pengguna telah menyelesaikan dan mengunci pencatatan Daily Closing (`CLOSED`), **When** pengguna membuka atau kembali ke halaman Beranda (US-05A), **Then** nominal Pemasukan, Pengeluaran, dan Saldo Akhir pada kartu ringkasan di Dashboard otomatis berubah mengikuti data transaksi terbaru.
  2. **Given** belum ada pencatatan Daily Closing hari ini, **When** pengguna membuka Beranda, **Then** sistem menampilkan saldo terakhir dari catatan `CLOSED` sebelumnya (atau `Rp 0` jika pengguna baru) beserta status *"Belum diselesaikan"*.

## 2. Wireframe Komponen (Fokus Area Dashboard)

```text
┌──────────────────────────────────────────────────────────────────────┐
│  [📅] Daily Closing Hari Ini    📅 20 Nov 2026  │ [✓ Selesai / CLOSED]│
│                                                                      │
│  Total Pemasukan          Pengeluaran            Saldo Akhir         │
│  Rp 1.250.000             Rp 450.000             Rp 800.000          │
│  ▲ Otomatis ter-update dari data Daily Closing terbaru (US-11/US-12) │
│                                                                      │
│  [                    Lihat Detail / Mulai Daily Closing →       ] │
└──────────────────────────────────────────────────────────────────────┘