export interface TermsClause {
  id: number;
  title: string;
  body: string;
  hasContactEmail?: boolean;
}

export const TERMS_METADATA = {
  title: 'Syarat dan Ketentuan',
  lastUpdated: 'Terakhir diperbarui: 30 November 2026',
  tocLabel: 'DAFTAR ISI',
  ctaPrompt: 'Ada pertanyaan tentang syarat dan ketentuan kami?',
  ctaLabel: 'Hubungi kami',
  contactEmail: 'sliku@gmail.com',
} as const;

export const TERMS_CLAUSES: readonly TermsClause[] = [
  {
    id: 1,
    title: 'Penerimaan Ketentuan',
    body: 'Dengan membuat akun dan menggunakan SLIKU, kamu menyatakan telah membaca dan menyetujui syarat dan ketentuan ini.',
  },
  {
    id: 2,
    title: 'Tentang Layanan',
    body: 'SLIKU membantu pelaku usaha mencatat keuangan, melihat skor kesehatan usaha, dan membuat Paspor SLIKU. SLIKU bukan lembaga keuangan dan tidak memberikan pinjaman.',
  },
  {
    id: 3,
    title: 'Akun Pengguna',
    body: 'Kamu bertanggung jawab menjaga kerahasiaan kata sandi dan seluruh aktivitas di akunmu. Satu akun digunakan untuk satu usaha.',
  },
  {
    id: 4,
    title: 'Keakuratan Data',
    body: 'Skor dan Paspor SLIKU bergantung pada data yang kamu masukkan. Kamu bertanggung jawab memastikan data dan bukti yang diunggah benar dan tidak menyesatkan.',
  },
  {
    id: 5,
    title: 'Batasan Skor dan Paspor',
    body: 'Skor, grade, dan Paspor SLIKU bersifat informatif. Semua itu bukan jaminan persetujuan pembiayaan atau keputusan kredit. Keputusan akhir sepenuhnya ada pada pihak pemberi pembiayaan.',
  },
  {
    id: 6,
    title: 'Berbagi Paspor',
    body: 'Kamu yang menentukan pihak penerima dan ruang lingkup data yang dibagikan. Kamu dapat mencabut izin kapan saja. Setelah dicabut, pihak penerima tidak lagi dapat mengakses Paspormu lewat SLIKU.',
  },
  {
    id: 7,
    title: 'Penggunaan yang Dilarang',
    body: 'Kamu dilarang memasukkan data palsu, menggunakan akun orang lain, atau mengganggu keamanan dan kinerja layanan.',
  },
  {
    id: 8,
    title: 'Penghentian Akun',
    body: 'Kamu dapat menghapus akunmu kapan saja. Kami dapat menangguhkan akun yang melanggar ketentuan ini.',
  },
  {
    id: 9,
    title: 'Perubahan Ketentuan',
    body: 'Ketentuan dapat diperbarui sewaktu-waktu. Penggunaan yang berlanjut setelah perubahan berarti kamu menyetujui versi terbaru.',
  },
  {
    id: 10,
    title: 'Kontak',
    body: 'Pertanyaan tentang ketentuan ini dapat dikirim ke',
    hasContactEmail: true,
  },
];
