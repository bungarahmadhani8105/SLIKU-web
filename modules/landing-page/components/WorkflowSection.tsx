import React from "react";
import Link from "next/link";

export function WorkflowSection() {
  const steps = [
    {
      step: "01",
      title: "Catat Transaksi",
      description: "Catat uang masuk & keluar harian dalam hitungan detik. Cukup 3 ketuk tanpa rumus rumit.",
    },
    {
      step: "02",
      title: "Cek Kesehatan Usaha",
      description: "Sistem mengkalkulasi arus kas dan rasio kesehatan usaha secara otomatis dan objektif.",
    },
    {
      step: "03",
      title: "Terbit Paspor SLIKU",
      description: "Dapatkan dokumen Paspor SLIKU rapi dan terstandar, siap dibagikan ke lembaga perbankan.",
    },
  ];

  return (
    <section id="cara-kerja" className="bg-[#FFF5D1]/40 border-y border-[#E8E2D2] py-14 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 mb-8">
          <div>
            <span className="text-xs font-bold tracking-widest uppercase text-[#54621E] px-3 py-1 rounded-full bg-[#B4BD62]/20">
              Alur Kerja Sederhana
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#0D3243] mt-2">
              Hanya 3 Langkah untuk Menilai Usahamu
            </h2>
          </div>
          <Link
            href="/register"
            className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-full text-sm font-bold bg-[#0D3243] text-white hover:bg-[#081e28] active:scale-95 transition-all shadow-md shrink-0"
          >
            Buat Paspor Sekarang
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
          {steps.map((item, idx) => (
            <div
              key={item.step}
              className="bg-white rounded-2xl p-6 border border-[#E8E2D2] shadow-sm relative overflow-hidden"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="w-10 h-10 rounded-xl bg-[#B4BD62] text-[#0D3243] font-black text-sm flex items-center justify-center shrink-0 shadow-sm">
                  {item.step}
                </span>
                <h3 className="font-bold text-lg text-[#0D3243]">
                  {item.title}
                </h3>
              </div>
              <p className="text-sm text-zinc-600 leading-relaxed font-normal">
                {item.description}
              </p>
              {idx < steps.length - 1 && (
                <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-10 text-[#B4BD62]">
                  →
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

