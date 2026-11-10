import React from "react";
import Link from "next/link";
import Image from "next/image";

export function FinalCtaSection() {
  return (
    <footer className="bg-[#0D3245] text-white pt-6 pb-12 px-4 sm:px-6">
      <div className="w-full max-w-md mx-auto text-left">
        {/* HEADING */}
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-snug mb-2">
          Siap mengenali kesehatan usahamu?
        </h2>

        {/* SUBTITLE */}
        <p className="text-zinc-300 text-sm leading-relaxed mb-8 font-normal">
          Gratis, data dibagikan atas persetujuanmu, dan bukan layanan pinjaman.
        </p>

        {/* ACTION BUTTONS */}
        <div className="flex flex-col gap-3 w-full mb-12">
          <Link
            href="/register"
            className="w-full min-h-[48px] inline-flex items-center justify-center px-6 py-3.5 rounded-full text-base font-bold bg-[#B4BD62] text-[#0D3245] hover:bg-[#a5ae54] active:scale-[0.98] transition-all shadow-md text-center"
          >
            Mulai Sekarang
          </Link>
          <Link
            href="/login"
            className="w-full min-h-[48px] inline-flex items-center justify-center px-6 py-3.5 rounded-full text-base font-semibold border-2 border-white/60 text-white hover:bg-white/10 active:scale-[0.98] transition-all text-center"
          >
            Masuk
          </Link>
        </div>

        {/* BRAND ICON */}
        <div className="flex justify-center mb-4">
          <div className="relative w-12 h-12 opacity-90">
            <Image
              src="/images/logo.png"
              alt="SLIKU Logo Mark"
              fill
              className="object-contain"
            />
          </div>
        </div>

        {/* LEGAL DISCLAIMER */}
        <p className="text-[11px] sm:text-xs text-zinc-400 text-center leading-relaxed max-w-xs mx-auto mb-6">
          SLIKU melengkapi SLIK, bukan pengganti. Bukan layanan pinjaman, bukan
          rekomendasi atau jaminan kredit.
        </p>

        {/* COPYRIGHT */}
        <p className="text-xs text-zinc-500 text-center font-medium">
          &copy; 2026 SLIKU
        </p>
      </div>
    </footer>
  );
}

