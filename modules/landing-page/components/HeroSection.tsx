import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronDownIcon } from "./Icons";

export function HeroSection() {
  return (
    <section className="bg-[#0D3245] text-white pt-2 pb-6 px-4 sm:px-6 flex flex-col items-center">
      <div className="w-full max-w-md mx-auto">
        {/* HEADLINE */}
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-[1.2] mt-4 mb-4 text-white">
          Usahamu sehat? Kenali lewat{" "}
          <span className="text-[#B4BD62]">Paspor SLIKU</span>.
        </h1>

        {/* VALUE PROPOSITION PARAGRAPH */}
        <p className="text-zinc-200 text-sm sm:text-base leading-relaxed mb-6 font-normal">
          Catat uang masuk dan keluar dengan mudah. SLIKU mengubahnya jadi
          laporan kesiapan usaha yang rapi untuk kamu bagikan ke bank.
        </p>

        {/* CALL TO ACTION BUTTONS (IN THUMB ZONE) */}
        <div className="flex flex-col gap-3 w-full mb-8">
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

        {/* MASCOT CARD - CIKU */}
        <div className="bg-[#FBF6EB] rounded-2xl pt-6 pb-4 px-4 text-[#0D3245] text-center shadow-lg border border-[#E8E2D2]/60">
          <div className="relative w-28 h-28 mx-auto mb-3">
            <Image
              src="/images/ciku.png"
              alt="Mascot Ciku SLIKU"
              fill
              className="object-contain drop-shadow-md"
              priority
            />
          </div>
          <p className="text-sm font-semibold text-[#0D3245] max-w-xs mx-auto leading-snug">
            Halo, aku Ciku! Aku temani kamu dari catatan pertama.
          </p>

          {/* SCROLL INVITATION */}
          <a
            href="#kenapa-sliku"
            className="inline-flex flex-col items-center justify-center mt-5 text-xs font-semibold text-[#0D3245]/80 hover:text-[#0D3245] transition-colors group focus:outline-none focus:ring-1 focus:ring-[#0D3245] rounded p-1"
          >
            <span>Lihat manfaatnya</span>
            <ChevronDownIcon className="w-4 h-4 mt-0.5 text-[#0D3245] animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
}

