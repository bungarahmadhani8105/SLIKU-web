# Wireframe NEW US-18 — Detail 5 Faktor Skor (Berbasis Akuntansi UMKM)

- **Acuan:** `user_story_us_18.md`, `user_flow_us_18 (1).md`, `database_us_18.md`[cite: 16, 17, 18]
- **Navigasi:** Halaman turunan dari **Credit Scoring (US-15)**, tetap memakai **Sidebar utama** (`Sidebar.tsx`) dengan menu **Credit Scoring** aktif dan maskot Ciku dari `public/images/` (`ciku-dashboard.png` / `ciku.png`)[cite: 16, 17, 18].
- **Sumber data:** Agregasi 30 hari `daily_closings` (`status = 'CLOSED'`) dan `transactions` (serta cache opsional `credit_score_snapshots`)[cite: 17, 18].

## 5 Faktor Pembentuk Skor
1. **Stabilitas Omzet** — konsistensi `total_sales` harian/periodik[cite: 17, 18].
2. **Profitabilitas** — margin usaha murni: `total_sales - (total_inventory_purchase + total_operational_expense)` (mengecualikan `PRIVE` & `MODAL_PEMILIK`)[cite: 16, 18].
3. **Disiplin Pencatatan** — ketepatan `CLOSED` (US-11) & kelengkapan bukti nota OCR (US-10)[cite: 16, 17, 18].
4. **Pertumbuhan Usaha** — tren pertumbuhan periode berjalan vs periode sebelumnya[cite: 17, 18].
5. **Kesehatan Arus Kas** — surplus kas bersih operasional vs sisa kewajiban utang berjalan (`debt_created - debt_paid`)[cite: 16, 17, 18].

## State Wajib
- **Belum dinilai / data `CLOSED` kurang:** 5 progress bar kosong (0%) + CTA ke Daily Closing (US-09)[cite: 17].
- **Tersedia:** 5 kartu progress bar, indikator warna status, panel/catatan faktor terlemah, dan CTA ke **Rencana Perbaikan 30 Hari (US-19)**[cite: 17, 18].