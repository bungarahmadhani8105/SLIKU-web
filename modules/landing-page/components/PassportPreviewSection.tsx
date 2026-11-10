import React from "react";

export function PassportPreviewSection() {
  return (
    <section className="bg-[#0D3245] text-white pt-10 pb-6 px-4 sm:px-6">
      <div className="w-full max-w-md mx-auto">
        {/* PREVIEW PASPOR CARD */}
        <div className="bg-white text-[#0D3245] rounded-3xl p-6 shadow-xl border border-white/20">
          {/* BADGE */}
          <div className="mb-4">
            <span className="inline-block bg-[#B4BD62] text-[#0D3245] font-bold text-xs px-3.5 py-1 rounded-full">
              Paspor SLIKU
            </span>
          </div>

          {/* LABEL */}
          <div className="text-sm font-semibold text-zinc-600 mb-1">
            Skor Kesehatan Usaha
          </div>

          {/* SCORE */}
          <div className="text-4xl sm:text-5xl font-black text-[#0D3245] tracking-tight mb-4">
            78 <span className="text-2xl text-zinc-400 font-bold">/ 100</span>
          </div>

          {/* PROGRESS BAR */}
          <div className="w-full bg-[#E5EBD8] rounded-full h-3 mb-6 overflow-hidden">
            <div
              className="bg-[#B4BD62] h-full rounded-full transition-all duration-1000 ease-out"
              style={{ width: "78%" }}
            />
          </div>

          {/* METRIC ROWS */}
          <div className="space-y-3 pt-2 border-t border-zinc-100 mb-5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-zinc-600 font-medium">
                Tingkat Kepercayaan Data
              </span>
              <span className="bg-[#EAF2EC] text-[#1E4E38] font-bold text-xs px-3 py-1 rounded-full">
                Sedang
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-zinc-600 font-medium">
                Konsistensi catat
              </span>
              <span className="font-bold text-[#0D3245]">18 dari 30 hari</span>
            </div>
          </div>

          {/* CAPTION */}
          <p className="text-xs text-zinc-400 text-left font-normal italic">
            Contoh tampilan. Angka hanya ilustrasi.
          </p>
        </div>
      </div>
    </section>
  );
}

