# Trello Card: US-24: Manajemen Akses di Consent Wallet

**Prioritas:** Must  
**Ukuran:** M  
**Sprint:** Sprint 4  
**Label:** `System Analysis`, `Consent Wallet`, `Access Revocation`, `Data Privacy`, `UU PDP Compliance`, `Backend & UI`

---

## Deskripsi Card Trello

### User Story
Sebagai pengguna UMKM, saya ingin melihat daftar seluruh pihak yang memiliki akses ke tautan Paspor SLIKU saya melalui menu **Consent Wallet**, agar saya dapat memantau status izin berbagi dan mencabut (*revoke*) akses tautan pihak tertentu secara sepihak kapan saja saya menghendakinya.

### Acceptance Criteria
1. **Given** pengguna membuka menu **Consent Wallet** dari halaman profil atau pengaturan privasi, **When** layar dimuat, **Then** sistem menampilkan daftar riwayat tautan berbagi Paspor SLIKU milik pengguna (US-21 & US-23) yang memuat informasi: nama/kategori penerima, ruang lingkup data (*data scope*), sisa masa berlaku, status tautan (`ACTIVE`, `REVOKED`, atau `EXPIRED`), serta tombol **"Cabut Akses"** pada setiap item yang masih berstatus `ACTIVE`.
2. **Given** daftar penerima aktif ditampilkan pada menu Consent Wallet, **When** pengguna menekan tombol **"Cabut Akses"** pada salah satu penerima (dan mengonfirmasi tindakan pencabutan), **Then** sistem seketika mengubah status tautan tersebut menjadi **`REVOKED`**, mencatat waktu pencabutan (`revoked_at`), dan menghapus tombol "Cabut Akses" pada item tersebut.
3. **Given** akses tautan untuk penerima tertentu telah dicabut (`REVOKED`), **When** pihak penerima tersebut mencoba membuka kembali tautan URL Paspor SLIKU yang sebelumnya dibagikan, **Then** sistem menolak permintaan akses secara *real-time* dan menampilkan halaman informasi **"Akses Tautan Telah Dicabut oleh Pemilik Data"**.

---

## Catatan Teknis System Analyst
* **Kedaulatan Penuh Pemilik Data (*Right to Withdraw Consent*):** Fitur ini melengkapi **US-21** dan **US-22** sesuai ketentuan UU Perlindungan Data Pribadi, memastikan persetujuan berbagi data tidak bersifat permanen dan dapat ditarik kembali seketika tanpa memerlukan persetujuan pihak penerima.
* **Isolasi Pencabutan (*Granular Revocation*):** Pencabutan akses pada satu `share_id` (misalnya tautan untuk *Supplier A*) **tidak memengaruhi** keaktifan tautan berbagi milik penerima lain (misalnya tautan untuk *Bank B*) maupun keabsahan dokumen induk `sliku_passport` (US-20).
* **Pencatatan Jejak Audit (*Immutable Revocation Log*):** Setiap peristiwa pencabutan dicatat pada tabel `consent_revocation_log` untuk menjaga transparansi riwayat keamanan akun pengguna.