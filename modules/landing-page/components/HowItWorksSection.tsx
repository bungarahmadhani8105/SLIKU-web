import React from "react";
import Link from "next/link";

export function HowItWorksSection() {
  const steps = [
    {
      number: 1,
      title: "Catat",
      description: "Tulis uang masuk dan keluar. Maksimal 3 ketuk.",
    },
    {
      number: 2,
      title: "Lihat skor",
      description: "Dapat Skor Kesehatan Usaha yang mudah dipahami.",
    },
    {
      number: 3,
      title: "Bagikan Paspor",
      description: "Salin ringkasan untuk bank, hanya kalau kamu setuju.",
    },
  ];

  return (
    <section className="bg-[#FBF6EB] text-[#0D3245] pt-4 pb-12 px-4 sm:px-6">
      <div className="w-full max-w-md mx-auto">
        <h2 className="text-2xl font-black text-[#0D3245] mb-6 tracking-tight">
          Cara kerjanya
        </h2>

        {/* VERTICAL TIMELINE */}
        <div className="relative pl-2 mb-8">
          {/* Vertical connecting line */}
          <div className="absolute left-[26px] top-4 bottom-10 w-[2px] bg-[#B4BD62]" />

          <div className="space-y-6 relative">
            {steps.map((step) => (
              <div key={step.number} className="flex items-start gap-4">
                {/* Step badge */}
                <div className="w-9 h-9 rounded-full bg-[#B4BD62] text-[#0D3245] font-black text-sm flex items-center justify-center shrink-0 z-10 shadow-sm">
                  {step.number}
                </div>
                {/* Step content */}
                <div className="pt-0.5">
                  <h3 className="font-bold text-base text-[#0D3245] mb-0.5 leading-tight">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-normal">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA BUTTON */}
        <Link
          href="/register"
          className="w-full min-h-[48px] inline-flex items-center justify-center px-6 py-3.5 rounded-full text-base font-bold bg-[#0D3245] text-white hover:bg-[#092230] active:scale-[0.98] transition-all shadow-md text-center"
        >
          Mulai Sekarang
        </Link>
      </div>
    </section>
  );
}

