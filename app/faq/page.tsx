import type { Metadata } from 'next';
import { FaqPage } from '@/modules/auth/us-25-faq';

export const metadata: Metadata = {
  title: 'SLIKU - Pertanyaan yang Sering Diajukan (FAQ)',
  description:
    'Temukan jawaban atas pertanyaan yang sering diajukan seputar SLIKU, Paspor SLIKU, Daily Closing, Skor Kesehatan Usaha, Data Confidence, dan keamanan data.',
};

export default function Page() {
  return <FaqPage />;
}
