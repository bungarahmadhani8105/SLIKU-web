export interface PrivacyBulletItem {
  lead?: string;
  text: string;
}

export interface PrivacyInfoChip {
  icon: 'cloud' | 'calendar';
  label: string;
}

export interface PrivacyPolicyItem {
  id: number;
  title: string;
  paragraphs?: readonly string[];
  bullets?: readonly PrivacyBulletItem[];
  hasConsentWalletLink?: boolean;
  chips?: readonly PrivacyInfoChip[];
  hasContactEmail?: boolean;
}

export const PRIVACY_POLICY_METADATA = {
  title: 'Kebijakan Privasi',
  lastUpdated: 'Terakhir diperbarui: 30 November 2026',
  instruction: 'Ketuk poin untuk membaca isinya.',
  ctaPrompt: 'Masih ada pertanyaan tentang datamu?',
  ctaLabel: 'Hubungi kami',
  contactEmail: 'sliku@gmail.com',
} as const;

export const PRIVACY_POLICY_ITEMS: readonly PrivacyPolicyItem[] = [
  {
    id: 1,
    title: 'Pendahuluan',
    paragraphs: [
      'SLIKU menghargai privasi dan data usahamu. Kebijakan ini menjelaskan data apa yang kami kumpulkan, untuk apa digunakan, dan bagaimana kamu mengendalikannya.',
    ],
  },
  {
    id: 2,
    title: 'Data yang Kami Kumpulkan',
    bullets: [
      {
        lead: 'Data akun:',
        text: 'nama, email, dan kata sandi (disimpan dalam bentuk terenkripsi).',
      },
      {
        lead: 'Data usaha:',
        text: 'identitas dan legalitas usaha, profil usaha, serta logo atau foto profil.',
      },
      {
        lead: 'Data keuangan:',
        text: 'angka Daily Closing, riwayat transaksi, dan bukti yang kamu unggah.',
      },
      {
        lead: 'Data penggunaan:',
        text: 'aktivitas dasar di aplikasi untuk menjaga dan memperbaiki layanan.',
      },
    ],
  },
  {
    id: 3,
    title: 'Tujuan Penggunaan Data',
    bullets: [
      {
        text: 'Menyediakan fitur SLIKU, seperti pencatatan, skor, grade, dan Paspor SLIKU.',
      },
      {
        text: 'Menampilkan rekomendasi perbaikan usaha.',
      },
      {
        text: 'Menjaga keamanan akun dan layanan.',
      },
      {
        text: 'Kami tidak menjual datamu kepada pihak mana pun.',
      },
    ],
  },
  {
    id: 4,
    title: 'Berbagi Data dan Persetujuan (Consent)',
    paragraphs: [
      'Datamu tidak dibagikan kepada pihak lain tanpa persetujuanmu. Saat kamu membagikan Paspor SLIKU, kamu menentukan ruang lingkup data dan memberikan izin secara eksplisit. Semua izin aktif bisa dilihat dan dicabut di',
    ],
    hasConsentWalletLink: true,
  },
  {
    id: 5,
    title: 'Penyimpanan dan Keamanan',
    paragraphs: [
      'Data disimpan di server cloud terenkripsi milik penyedia layanan infrastruktur pihak ketiga selama akunmu aktif dan paling lama 30 hari setelah akun dihapus. Kami menerapkan langkah pengamanan yang wajar untuk melindungi datamu.',
    ],
    chips: [
      {
        icon: 'cloud',
        label: 'Server cloud terenkripsi (pihak ketiga)',
      },
      {
        icon: 'calendar',
        label: 'Disimpan maks. 30 hari setelah akun dihapus',
      },
    ],
  },
  {
    id: 6,
    title: 'Hak Kamu',
    paragraphs: [
      'Kamu berhak mengakses, memperbarui, dan meminta penghapusan datamu, serta mencabut persetujuan berbagi data kapan saja.',
    ],
  },
  {
    id: 7,
    title: 'Anak di Bawah Umur',
    paragraphs: [
      'SLIKU ditujukan bagi pelaku usaha dewasa. Kami tidak dengan sengaja mengumpulkan data dari anak di bawah umur.',
    ],
  },
  {
    id: 8,
    title: 'Perubahan Kebijakan',
    paragraphs: [
      'Jika kebijakan ini berubah, kami akan memperbarui tanggal di atas dan memberi tahu pengguna melalui aplikasi.',
    ],
  },
  {
    id: 9,
    title: 'Hubungi Kami',
    paragraphs: ['Pertanyaan tentang data pribadimu bisa dikirim ke'],
    hasContactEmail: true,
  },
];
