import type { Metadata } from 'next';
import { AboutUsPage } from '@/modules/auth/us-26-about-us';

export const metadata: Metadata = {
  title: 'SLIKU - Tentang Kami',
  description:
    'Mengenal lebih dekat SLIKU, cerita latar belakang, visi, misi, serta tim pembuat platform kesehatan usaha mikro untuk UMKM Indonesia.',
};

export default function Page() {
  return <AboutUsPage />;
}
