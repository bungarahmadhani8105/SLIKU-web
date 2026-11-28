# Spesifikasi Struktur Data & Skema Database: US-13 (Hubungkan Sumber Data Digital - Simulasi)

Dokumen ini mendefinisikan entitas penyimpanan status koneksi kanal pembayaran digital (QRIS/POS), log simulasi persetujuan akses, serta dampaknya terhadap pembaruan level kepercayaan data (**V3**) pada profil usaha SLIKU.

## 1. Entity Relationship Diagram (ERD)

```mermaid
erDiagram
    MERCHANT ||--o{ DIGITAL_DATA_SOURCE : menghubungkan
    DIGITAL_DATA_SOURCE ||--o{ INTEGRATION_SYNC_LOG : mencatat_aktivitas

    MERCHANT {
        string merchant_id PK
        string store_name
        string highest_confidence_level "V1 / V2 / V3 / V4"
        timestamp updated_at
    }

    DIGITAL_DATA_SOURCE {
        string source_id PK
        string merchant_id FK
        string provider_type "QRIS / POS / BANK_MUTATION"
        string provider_name
        string connection_status "INACTIVE / ACTIVE / REVOKED"
        string dummy_merchant_nmid
        boolean is_simulation
        timestamp connected_at
        timestamp disconnected_at
    }

    INTEGRATION_SYNC_LOG {
        string sync_id PK
        string source_id FK
        string action_type "CONNECT_APPROVED / DISCONNECTED"
        string granted_confidence_level "V3"
        timestamp action_timestamp
    }
```

## 2. Spesifikasi Tabel & Field Utama

### A. Tabel `digital_data_source` (Status Koneksi Kanal Digital)
Menyimpan daftar sumber data digital yang dihubungkan oleh pelaku UMKM beserta status aktifnya.
* `source_id` (VARCHAR(36), Primary Key): Identifier unik koneksi sumber data.
* `merchant_id` (VARCHAR(36), Foreign Key): Referensi pemilik usaha dari tabel `merchant`.
* `provider_type` (VARCHAR(20)): Kategori sumber data (`'QRIS'`, `'POS'`, atau `'BANK_MUTATION'`).
* `provider_name` (VARCHAR(50)): Nama penyedia layanan simulasi (contoh: `'QRIS Merchant Nasional'`, `'Aplikasi Kasir POS'`).
* `connection_status` (VARCHAR(15)): Status koneksi saat ini (`'INACTIVE'`, `'ACTIVE'`, atau `'REVOKED'`).
* `dummy_merchant_nmid` (VARCHAR(30), Nullable): Nomor identifikasi merchant simulasi (contoh: `'ID1020304050607'`) yang digenerate otomatis saat aktivasi.
* `is_simulation` (BOOLEAN): Bernilai `true` untuk menandakan bahwa koneksi berjalan pada mode simulasi MVP.
* `connected_at` (TIMESTAMP, Nullable): Stempel waktu saat pengguna menyetujui koneksi.
* `disconnected_at` (TIMESTAMP, Nullable): Stempel waktu apabila pengguna memutus koneksi.

### B. Tabel `integration_sync_log` (Riwayat Aktivasi & Audit Persetujuan)
Mencatat setiap peristiwa persetujuan atau pemutusan akses sumber data digital.
* `sync_id` (VARCHAR(36), Primary Key): Identifier unik log aktivitas.
* `source_id` (VARCHAR(36), Foreign Key): Referensi ke tabel `digital_data_source`.
* `action_type` (VARCHAR(25)): Jenis aksi (`'CONNECT_APPROVED'` atau `'DISCONNECTED'`).
* `granted_confidence_level` (VARCHAR(10)): Level kepercayaan yang diberikan oleh sumber data ini (`'V3'`).
* `action_timestamp` (TIMESTAMP): Waktu terjadinya aksi.

### C. Pembaruan pada Tabel `merchant` (Integrasi SLIKU Data Ladder)
* `highest_confidence_level` (VARCHAR(10)): Ketika minimal satu record pada `digital_data_source` milik `merchant_id` terkait berubah menjadi `connection_status = 'ACTIVE'`, sistem memperbarui nilai kolom ini menjadi `'V3'` (Terverifikasi).

## 3. Contoh Payload API Aktivasi Simulasi QRIS (JSON)
Saat pengguna menekan tombol **"Setujui & Hubungkan"** pada layar simulasi US-13, *frontend* mengirimkan payload berikut ke *backend*:

```json
{
  "merchant_id": "mrc-10045",
  "provider_type": "QRIS",
  "provider_name": "QRIS Merchant (Simulasi)",
  "consent_approved": true,
  "simulation_mode": true,
  "response_result": {
    "source_id": "src-qris-9901",
    "connection_status": "ACTIVE",
    "dummy_merchant_nmid": "ID2026112000188",
    "new_confidence_level": "V3",
    "confidence_label": "Terverifikasi (Sumber Digital Aktif)"
  }
}
```