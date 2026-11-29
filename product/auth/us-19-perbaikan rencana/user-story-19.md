# Trello Card: US-19: Ikuti Jalur Perbaikan (Rencana 30 Hari)

**Prioritas:** Must  
**Ukuran:** L  
**Sprint:** Sprint 4  
**Label:** `System Analysis`, `Actionable Insights`, `30-Day Improvement Plan`, `Auto-Tracking`, `Backend & UI`

---

## Deskripsi Card Trello

### User Story
Sebagai pemilik UMKM, saya ingin mendapatkan **3 rekomendasi tindakan utama** dalam siklus rencana 30 hari (misalnya: *"Lengkapi bukti nota pengeluaran"*, *"Rutin tutup kas harian 7 hari berturut-turut"*, atau *"Hubungkan akun QRIS Merchant"*), agar saya dapat memperbaiki *Health Score* dan level *Data Confidence* usaha saya secara terarah.

### Acceptance Criteria
1. **Given** pengguna membuka halaman **Jalur Perbaikan (Rencana 30 Hari)** dari beranda (US-05A) atau halaman detail faktor skor (US-18), **When** tugas rekomendasi belum diselesaikan oleh pengguna, **Then** sistem menampilkan 3 kartu misi tindakan utama dengan indikator progres awal **`0/X`** (misalnya `0/5` unggahan nota) serta status belum tercentang.
2. **Given** pengguna telah menjalankan aktivitas operasional di fitur terkait (seperti mengunggah foto nota di US-10, menyelesaikan *Daily Closing* di US-09/US-11, atau menghubungkan sumber data di US-13), **When** pengguna kembali membuka atau menyegarkan halaman **Jalur Perbaikan**, **Then** sistem menghitung progres secara otomatis (`current_count/target_count`) dan **otomatis mencentang (`COMPLETED`)** misi yang telah mencapai target `X/X`.
3. **Given** pengguna mengetuk salah satu dari 3 kartu rekomendasi tindakan yang masih berstatus belum selesai, **When** tombol aksi **"Kerjakan Sekarang"** ditekan, **Then** sistem mengarahkan pengguna langsung ke layar fitur terkait (US-09, US-10, US-13, atau US-05B) untuk menyelesaikan tugas tersebut.

---

## Catatan Teknis System Analyst
* **Penentuan 3 Rekomendasi Prioritas (*Rule-Based Recommendation Engine*):** Sistem memilih 3 misi paling berdampak berdasarkan faktor terlemah pada `score_factor_breakdown` (US-18) dan tingkat `current_confidence_code` pengguna saat ini.
* **Pelacakan Otomatis (*Event-Driven Auto-Check*):** Pengguna tidak perlu mencentang tugas secara manual (*self-claim*), sehingga integritas data tetap terjaga. Sistem melakukan sinkronisasi jumlah capaian (`current_count`) setiap kali terjadi aktivitas transaksi/dokumen baru atau saat halaman US-19 dimuat.
* **Siklus 30 Hari:** Setiap paket rencana perbaikan berlaku selama 30 hari kalender sejak tanggal pembuatan (`start_date` s.d. `end_date`) agar perkembangan skor dapat dievaluasi secara periodik.