import React from "react";
import { GiftIcon, ShieldLockIcon, DocumentShieldIcon } from "./Icons";

export function WhySection() {
  const benefits = [
    {
      id: "gratis",
      title: "Gratis",
      description: "Catat dan buat Paspor SLIKU tanpa biaya.",
      icon: GiftIcon,
    },
    {
      id: "data-aman",
      title: "Data atas persetujuanmu",
      description: "Datamu hanya dibagikan kalau kamu setuju.",
      icon: ShieldLockIcon,
    },
    {
      id: "bukan-pinjol",
      title: "Bukan layanan pinjaman",
      description: "SLIKU membantu menyiapkan laporan, bukan memberi kredit.",
      icon: DocumentShieldIcon,
    },
  ];

  return (
    <section
      id="kenapa-sliku"
      className="bg-[#FBF6EB] text-[#0D3245] pt-10 pb-8 px-4 sm:px-6 scroll-mt-6"
    >
      <div className="w-full max-w-md mx-auto">
        <h2 className="text-2xl font-black text-[#0D3245] mb-5 tracking-tight">
          Kenapa SLIKU?
        </h2>

        <div className="flex flex-col gap-3.5">
          {benefits.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="bg-white rounded-2xl p-4 sm:p-5 flex items-start gap-4 border border-[#E8E2D2] shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-11 h-11 rounded-xl bg-[#B4BD62]/25 text-[#54621E] flex items-center justify-center shrink-0">
                  <Icon className="w-6 h-6 text-[#52601C]" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-base text-[#0D3245] mb-0.5 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-normal">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

