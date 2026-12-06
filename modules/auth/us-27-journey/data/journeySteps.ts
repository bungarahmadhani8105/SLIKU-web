export type JourneyIconName =
  | 'user-plus'
  | 'store'
  | 'calendar-days'
  | 'trending-up'
  | 'file-check-2'
  | 'id-card'
  | 'share-2';

export interface JourneyStep {
  stepNumber: number;
  title: string;
  description: string;
  icon: JourneyIconName;
}

export interface JourneyContent {
  heroTitle: string;
  heroSubtitle: string;
  sectionTitle: string;
  sectionSubtitle: string;
  steps: readonly JourneyStep[];
  ctaBannerTitle: string;
  ctaBannerSubtitle: string;
  ctaLabel: string;
}

export const JOURNEY_CONTENT: JourneyContent = {
  heroTitle: 'Cara Kerja SLIKU',
  heroSubtitle:
    'Dari catatan harian sampai bukti usaha yang bisa dipercaya, begini perjalananmu bersama SLIKU.',
  sectionTitle: 'Perjalananmu Bersama SLIKU',
  sectionSubtitle:
    'Ikuti 7 langkah mudah untuk membangun rekam jejak keuangan usahamu.',
  steps: [
    {
      stepNumber: 1,
      title: 'Daftar',
      description:
        'Buat akun dalam hitungan menit. Kamu cukup menyiapkan email dan kata sandi.',
      icon: 'user-plus',
    },
    {
      stepNumber: 2,
      title: 'Kenalkan Usahamu',
      description:
        'Isi identitas dan legalitas usaha, lalu pilih tujuan penggunaanmu. Ini membantu SLIKU memahami usahamu.',
      icon: 'store',
    },
    {
      stepNumber: 3,
      title: 'Catat Setiap Hari',
      description:
        'Lakukan Daily Closing di akhir hari dan unggah bukti transaksi bila ada. Cukup beberapa menit, tetapi dampaknya besar dalam jangka panjang.',
      icon: 'calendar-days',
    },
    {
      stepNumber: 4,
      title: 'Lihat Skor dan Grade',
      description:
        'Setelah data terkumpul, kamu bisa melihat skor, grade, dan tren arus kas 30 harimu.',
      icon: 'trending-up',
    },
    {
      stepNumber: 5,
      title: 'Perbaiki dengan Rencana 30 Hari',
      description:
        'Ikuti langkah-langkah praktis untuk menaikkan skor, mulai dari faktor yang paling perlu diperbaiki.',
      icon: 'file-check-2',
    },
    {
      stepNumber: 6,
      title: 'Buat Paspor SLIKU',
      description:
        'Rangkum profil dan kondisi usahamu dalam satu Paspor yang rapi dan siap dibagikan.',
      icon: 'id-card',
    },
    {
      stepNumber: 7,
      title: 'Bagikan dengan Izinmu',
      description:
        'Pilih siapa yang boleh melihat, tentukan data apa saja, dan cabut aksesnya kapan pun kamu mau.',
      icon: 'share-2',
    },
  ],
  ctaBannerTitle: 'Siap memulai perjalananmu?',
  ctaBannerSubtitle:
    'Mulai bangun rekam jejak keuangan usahamu bersama SLIKU.',
  ctaLabel: 'Mulai Sekarang',
};
