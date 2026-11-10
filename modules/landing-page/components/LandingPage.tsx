import React from "react";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { WhySection } from "./WhySection";
import { HowItWorksSection } from "./HowItWorksSection";
import { PassportPreviewSection } from "./PassportPreviewSection";
import { FinalCtaSection } from "./FinalCtaSection";

export function LandingPage() {
  return (
    <div className="min-h-screen bg-[#071E2B] flex flex-col justify-center items-center">
      {/* MOBILE-FIRST CONTAINER */}
      <div className="w-full max-w-md bg-[#0D3245] min-h-screen shadow-2xl flex flex-col relative overflow-hidden">
        {/* TOP NAVBAR */}
        <Navbar variant="dark" />

        {/* HERO SECTION */}
        <HeroSection />

        {/* KENAPA SLIKU SECTION */}
        <WhySection />

        {/* CARA KERJANYA SECTION */}
        <HowItWorksSection />

        {/* PASPOR PREVIEW SECTION */}
        <PassportPreviewSection />

        {/* FINAL CTA & FOOTER SECTION */}
        <FinalCtaSection />
      </div>
    </div>
  );
}

