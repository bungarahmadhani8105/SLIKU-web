import React from 'react';
import { PublicAboutHeader } from './PublicAboutHeader';
import { AboutUsSection } from './AboutUsSection';

/**
 * Halaman publik Tentang Kami (US-26) tanpa auth guard.
 */
export function AboutUsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8EF] text-[#10343E] relative overflow-x-hidden">
      <PublicAboutHeader kontakHref="/kontak" />
      <AboutUsSection kontakHref="/kontak" />
    </div>
  );
}
