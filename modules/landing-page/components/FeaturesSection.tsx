import React from "react";
import {
  InvoiceIcon,
  PassportBadgeIcon,
  GrowthChartIcon,
  BankHandshakeIcon,
} from "./Icons";

export function FeaturesSection() {
  const features = [
    {
      id: "pencatatan",
      title: "Pencatatan Keuangan",
      description: "Catat uang masuk dan keluar dengan mudah.",
      icon: InvoiceIcon,
    },
    {
      id: "paspor",
      title: "Laporan Paspor SLIKU",
      description: "Ubah pencatatan sederhana menjadi laporan kesiapan usaha.",
      icon: PassportBadgeIcon,
    },
    {
      id: "analisis",
      title: "Analisis Kesiapan Usaha",
      description: "Pahami kondisi kesehatan usaha Anda.",
      icon: GrowthChartIcon,
    },
    {
      id: "koneksi",
      title: "Koneksi Lembaga Keuangan",
      description: "Lengkapi SLIK dan mudahkan proses pembiayaan.",
      icon: BankHandshakeIcon,
    },
  ];

  return (
    <section id="fitur" className="bg-[#FFF8E7] text-[#0D3243] py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* SECTION TITLE */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl font-black text-[#0D3243] tracking-tight mb-3">
            Fitur Utama SLIKU
          </h2>
          <p className="text-zinc-600 text-sm sm:text-base">
            Dirancang khusus bagi pemilik usaha mikro agar memiliki catatan terstruktur tanpa beban akuntansi yang membingungkan.
          </p>
        </div>

        {/* 4 CARDS GRID (RESPONSIVE: 1 col on mobile, 2 on tablet, 4 on desktop) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.id}
                className="bg-white rounded-2xl p-6 sm:p-7 border border-[#E8E2D2] shadow-sm hover:shadow-md hover:-translate-y-1 transition-all flex flex-col items-start"
              >
                <div className="w-14 h-14 rounded-2xl bg-[#FFF8E7] flex items-center justify-center mb-5 shrink-0">
                  <Icon className="w-10 h-10" />
                </div>
                <h3 className="font-extrabold text-lg text-[#0D3243] mb-2 leading-snug">
                  {feature.title}
                </h3>
                <p className="text-sm text-zinc-600 leading-relaxed font-normal">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

