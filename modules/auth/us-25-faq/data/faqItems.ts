/**
 * US-25: Pertanyaan yang Sering Diajukan (FAQ) — Data & Tipe
 */

export interface FaqItem {
  id: number;
  question: string;
  answerParts: Array<{
    text: string;
    bold?: boolean;
  }>;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 1,
    question: 'Apa itu SLIKU?',
    answerParts: [
      {
        text: 'SLIKU adalah aplikasi yang membantu pelaku UMKM mencatat keuangan usaha setiap hari, lalu mengubahnya menjadi skor kesehatan usaha (0–1.000) dan Paspor SLIKU. Skor ini bisa kamu jadikan bukti kesiapan usaha saat mengajukan pembiayaan ke mitra keuangan.',
      },
    ],
  },
  {
    id: 2,
    question: 'Siapa yang cocok menggunakan SLIKU?',
    answerParts: [
      {
        text: 'Pemilik usaha mikro, kecil, dan menengah (UMKM)—seperti warung sembako, usaha kuliner, kedai kopi, toko ritel, maupun usaha jasa—yang ingin merapikan catatan keuangan dan membangun rekam jejak usaha, termasuk yang belum punya pembukuan formal.',
      },
    ],
  },
  {
    id: 3,
    question: 'Apa itu Paspor SLIKU?',
    answerParts: [
      {
        text: 'Paspor SLIKU adalah ringkasan profil dan kondisi keuangan usahamu dalam format PDF dan tautan verifikasi unik yang merangkum Skor Kesehatan Usaha, level Data Confidence, Grade kelayakan, serta tren arus kas 30 hari. Kamu bisa membagikannya lewat tautan kepada pihak yang kamu pilih, misalnya pemberi pembiayaan, dan kamu sendiri yang menentukan siapa yang boleh melihat serta data apa saja yang ditampilkan.',
      },
    ],
  },
  {
    id: 4,
    question: 'Apa itu Daily Closing dan bagaimana caranya?',
    answerParts: [
      {
        text: 'Daily Closing adalah pencatatan penutup harian untuk empat angka utama usahamu: ',
      },
      { text: 'Kas Awal', bold: true },
      { text: ', ' },
      { text: 'Pemasukan', bold: true },
      { text: ', ' },
      { text: 'Pengeluaran', bold: true },
      { text: ', dan ' },
      { text: 'Kas Akhir Aktual', bold: true },
      {
        text: '. Caranya: buka Beranda, pilih ',
      },
      { text: 'Daily Closing', bold: true },
      {
        text: ', isi keempat angka hari itu, unggah foto bukti nota atau QRIS jika ada, lalu lakukan rekonsiliasi kas, simpan, dan konfirmasi. Cukup beberapa menit setiap hari.',
      },
    ],
  },
  {
    id: 5,
    question: 'Bagaimana skor dan grade dihitung?',
    answerParts: [
      {
        text: 'Skor kesehatan usaha (rentang 0–1.000) dihitung dari lima faktor utama yang mencerminkan kondisi usahamu: Stabilitas Omzet, Profitabilitas, Pertumbuhan Usaha, Kesehatan Arus Kas, serta Kelengkapan Data transaksi. Rincian tiap faktor bisa kamu lihat di halaman Skor (Credit Scoring), sedangkan Grade adalah penilaian ringkas dari skor tersebut supaya mudah dipahami.',
      },
    ],
  },
  {
    id: 6,
    question: 'Apa itu level Data Confidence?',
    answerParts: [
      {
        text: 'Level Data Confidence (V1–V3) menunjukkan seberapa lengkap dan dapat dipercaya data di balik skormu. Semakin rutin kamu mencatat Daily Closing, melampirkan bukti transaksi, dan menghubungkan sumber data digital seperti QRIS atau POS, semakin tinggi tingkat kepercayaannya.',
      },
    ],
  },
  {
    id: 7,
    question: 'Apakah skor SLIKU menjamin pembiayaan disetujui?',
    answerParts: [
      {
        text: 'Tidak. Skor dan Paspor SLIKU membantu menunjukkan kondisi usahamu dengan lebih jelas dan terstruktur, tetapi keputusan persetujuan pembiayaan sepenuhnya ada pada pihak pemberi pembiayaan.',
      },
    ],
  },
  {
    id: 8,
    question: 'Apakah data saya aman?',
    answerParts: [
      {
        text: 'Ya, data usahamu hanya digunakan untuk tujuan yang dijelaskan di Kebijakan Privasi SLIKU. Pihak lain hanya bisa melihat datamu jika kamu memberi izin eksplisit lewat fitur consent, dan izin itu bisa kamu cabut kapan saja.',
      },
    ],
  },
  {
    id: 9,
    question: 'Bagaimana cara membagikan dan mencabut izin akses data?',
    answerParts: [
      { text: 'Untuk membagikan: buka halaman ' },
      { text: 'Credit Scoring → Paspor SLIKU', bold: true },
      { text: ', klik ' },
      { text: 'Bagikan Paspor', bold: true },
      {
        text: ', tentukan penerima, jenis data yang boleh dilihat, dan batas waktu akses, lalu setujui izinnya. Untuk mencabut: buka menu akun usaha di pojok kanan atas Beranda, pilih ',
      },
      { text: 'Izin Akses Data', bold: true },
      { text: ' (Consent Wallet), pilih izin yang aktif, lalu klik ' },
      { text: 'Cabut Akses', bold: true },
      { text: '.', },
    ],
  },
  {
    id: 10,
    question: 'Apa itu Rencana Perbaikan 30 Hari?',
    answerParts: [
      {
        text: 'Rencana Perbaikan 30 Hari adalah panduan langkah praktis untuk meningkatkan skor usahamu selama 30 hari, disusun berdasarkan faktor penilaian yang masih lemah agar perbaikan keuangan usahamu lebih terarah.',
      },
    ],
  },
  {
    id: 11,
    question: 'Saya lupa kata sandi, bagaimana?',
    answerParts: [
      { text: 'Di halaman ' },
      { text: 'Masuk', bold: true },
      { text: ', pilih tautan ' },
      { text: 'Lupa Kata Sandi?', bold: true },
      {
        text: ', masukkan email atau nomor ponsel yang terdaftar pada akun SLIKU kamu, lalu ikuti petunjuk pemulihan kata sandi yang dikirim ke email tersebut.',
      },
    ],
  },
];
