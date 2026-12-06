export interface TeamMember {
  id: string;
  name: string;
  role: string;
  initials: string;
  imageSrc: string;
}

export interface AboutUsContent {
  heroTitle: string;
  heroSubtitle: string;
  stories: readonly string[];
  vision: string;
  missions: readonly string[];
  teamMembers: readonly TeamMember[];
  ctaPrompt: string;
  ctaLabel: string;
}

export const ABOUT_US_CONTENT: AboutUsContent = {
  heroTitle: 'Tentang Kami',
  heroSubtitle: 'Mengenal lebih dekat SLIKU dan orang-orang di baliknya.',
  stories: [
    'Banyak pelaku UMKM menjalankan usaha yang sehat, tetapi sulit membuktikannya. Catatan keuangan tersebar di buku tulis, struk, atau hanya tersimpan di ingatan. Saat butuh modal, lembaga pembiayaan meminta bukti yang rapi, dan di situlah banyak usaha kecil tersandung.',
    'Kami adalah Mahasiswa Universitas Indonesia yang melihat masalah ini di lingkungan sekitar kami. Dari sanalah SLIKU lahir: aplikasi sederhana yang mengajak pemilik usaha mencatat sedikit setiap hari, lalu mengubahnya menjadi skor, grade, dan Paspor SLIKU yang bisa dibagikan dengan aman.',
    'Kami percaya kamu tidak perlu menjadi akuntan untuk punya rekam jejak keuangan yang kuat. Kamu hanya perlu konsisten, dan SLIKU membantu sisanya.',
  ],
  vision:
    'Membuat setiap usaha kecil punya bukti kelayakan yang mudah dibuat dan dapat dipercaya.',
  missions: [
    'Memudahkan pencatatan keuangan harian bagi pelaku UMKM.',
    'Mengubah catatan sederhana menjadi penilaian usaha yang mudah dipahami.',
    'Menjaga kendali penuh atas data tetap di tangan pemilik usaha.',
  ],
  teamMembers: [
    {
      id: 'bunga-rahmadhani',
      name: 'Bunga Rahmadhani',
      role: 'Vibe Coder',
      initials: 'BR',
      imageSrc: '/images/team/bunga-rahmadhani.jpeg',
    },
    {
      id: 'natasya-nurul-aini',
      name: 'Natasya Nurul Aini',
      role: 'System Analyst',
      initials: 'NN',
      imageSrc: '/images/team/natasya-nurul-aini.jpeg',
    },
    {
      id: 'amira-meutia-dewi',
      name: 'Amira Meutia Dewi',
      role: 'UI/UX',
      initials: 'AM',
      imageSrc: '/images/team/amira-meutia-dewi.jpeg',
    },
    {
      id: 'fathia-kurnia-yasmin',
      name: 'Fathia Kurnia Yasmin',
      role: 'Scrum Master',
      initials: 'FK',
      imageSrc: '/images/team/fathia-kurnia-yasmin.jpeg',
    },
    {
      id: 'nurul-nayla-rahmadani',
      name: 'Nurul Nayla Rahmadani',
      role: 'QA Tester',
      initials: 'NR',
      imageSrc: '/images/team/nurul-nayla-rahmadani.jpeg',
    },
  ],
  ctaPrompt: 'Masih ingin mengenal kami lebih jauh?',
  ctaLabel: 'Hubungi kami',
};
