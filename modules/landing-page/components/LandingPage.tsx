import React from "react";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { FeaturesSection } from "./FeaturesSection";
import { WhySlikuSection } from "./WhySlikuSection";
import { JourneySection } from "../../auth/us-27-journey";
import { AboutUsView } from "../../auth/us-26-about-us";
import { PrivacyPolicySection } from "../../auth/us-28-kebijakan privasi";
import { TermsAndConditionsSection } from "../../auth/us-29-syarat ketentuan";
import { FaqSection } from "../../auth/us-25-faq";
import { ContactHelpSection } from "../../auth/us-30-kontak bantuan";
import { FooterNavSection } from "../../auth/us-31-footer navigasi";

export function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0D3243] text-white flex flex-col font-sans selection:bg-[#B4BD62] selection:text-[#0D3243]">
      {/* HEADER NAVIGATION */}
      <Navbar />

      <main className="flex-1">
        {/* HERO SECTION WITH HEADLINE, CTA & 3D CIKU MASCOT */}
        <HeroSection />

        {/* 4 CORE FEATURES (MATCHING LANDSCAPE MOCKUP) */}
        <FeaturesSection />

        {/* US-27: CARA KERJA SLIKU (JOURNEY 7 LANGKAH) */}
        <JourneySection />

        {/* BENTO GRID: ANTI-PINJOL, FREE, PERMISSION-BASED DATA */}
        <WhySlikuSection />

        {/* US-26: TENTANG KAMI */}
        <AboutUsView kontakHref="#kontak" />

        {/* US-28: KEBIJAKAN PRIVASI */}
        <PrivacyPolicySection kontakHref="#kontak" />

        {/* US-29: SYARAT DAN KETENTUAN */}
        <TermsAndConditionsSection kontakHref="#kontak" />

        {/* US-25: PERTANYAAN YANG SERING DIAJUKAN (FAQ) */}
        <FaqSection kontakHref="#kontak" />

        {/* US-30: KONTAK & BANTUAN */}
        <ContactHelpSection />
      </main>

      {/* FOOTER & NAVIGASI TERSTRUKTUR (US-31) */}
      <FooterNavSection />
    </div>
  );
}

