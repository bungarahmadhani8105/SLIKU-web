import React from 'react';
import { PublicFaqHeader } from './PublicFaqHeader';
import { FaqSection } from './FaqSection';
import { PublicFaqFooter } from './PublicFaqFooter';

/**
 * Halaman publik FAQ (US-25) lengkap dengan header publik, konten FAQ, dan footer publik.
 */
export function FaqPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8EF] text-[#10343E] relative overflow-x-hidden">
      <PublicFaqHeader kontakHref="/kontak" />

      <main className="flex-1">
        <FaqSection headingAs="h1" kontakHref="/kontak" />
      </main>

      <PublicFaqFooter kontakHref="/kontak" />
    </div>
  );
}
