# Trello Card: US-22: Setujui Izin Berbagi Data (Consent)

**Prioritas:** Must  
**Ukuran:** S  
**Sprint:** Sprint 4  
**Label:** `System Analysis`, `Data Privacy & Legal`, `Explicit Consent`, `UU PDP Compliance`, `Frontend & Backend`

---

## Deskripsi Card Trello

### User Story
Sebagai pengguna UMKM, saya ingin memberikan persetujuan (*consent*) secara eksplisit sebelum Paspor SLIKU dibuat atau tautan berbagi diaktifkan, agar pemrosesan dan pembagian ringkasan data finansial usaha saya mematuhi regulasi perlindungan data pribadi dan saya memahami sepenuhnya konsekuensi privasinya.

### Acceptance Criteria
1. **Given** pengguna berada pada tahap konfirmasi pembuatan atau pembagian Paspor SLIKU (US-20 / US-21) dan formulir konfirmasi *consent* muncul di layar, **When** kotak centang persetujuan (*checkbox consent*) dalam keadaan **tidak dicentang (`unchecked`)**, **Then** tombol aksi utama (**"Setujui & Buat Paspor"** / **"Bagikan"**) tetap dalam keadaan **non-aktif (`disabled`)** dan tidak dapat diklik.
2. **Given** kotak centang persetujuan dalam keadaan tidak dicentang, **When** pengguna membaca teks pernyataan *consent* dan mengetuk kotak persetujuan hingga tercentang (`checked`), **Then** tombol aksi utama berubah menjadi **aktif (`enabled`)** sehingga pengguna dapat melanjutkan proses pembuatan/pembagian Paspor SLIKU.
3. **Given** pengguna menekan tombol aksi setelah mencentang kotak persetujuan, **When** permintaan diproses oleh *backend*, **Then** sistem wajib menyimpan catatan jejak audit persetujuan (*immutable consent audit log*) yang mencakup ID pengguna, versi teks kebijakan privasi, waktu persetujuan (*timestamp*), dan informasi perangkat (*IP Address / User-Agent*).

---

## Catatan Teknis System Analyst
* **Kepatuhan Regulasi (UU No. 27 Tahun 2022 tentang Perlindungan Data Pribadi):**
  * Kotak persetujuan **wajib** berstatus default **tidak tercentang (*unchecked by default*)**—dilarang keras menggunakan *pre-ticked checkbox* agar memenuhi syarat persetujuan yang sah dan eksplisit.
  * Teks pernyataan *consent* harus ditulis dengan bahasa yang lugas, mencantumkan tujuan pemrosesan data (pembuatan resume finansial Paspor SLIKU), cakupan data yang diproses, serta hak pemilik data untuk mencabut akses sewaktu-waktu.
* **Validasi Ganda (*Client-Side & Server-Side*):** Selain menonaktifkan tombol di sisi *frontend* (`disabled={isConsented === false}`), API *backend* wajib menolak (*HTTP 400 / 403*) setiap permintaan pembuatan paspor atau tautan berbagi apabila parameter `is_consented` tidak bernilai `true`.