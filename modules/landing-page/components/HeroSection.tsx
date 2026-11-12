import React from "react";
import Link from "next/link";
import Image from "next/image";
import { SparklesIcon, ShieldCheckIcon } from "./Icons";

export function HeroSection() {
  return (
    <section
      id="beranda"
      className="relative bg-[#0D3243] text-white pt-10 pb-16 lg:pt-16 lg:pb-24 overflow-hidden"
    >
      {/* BACKGROUND AMBIENT GLOW */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#8EBD9D]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-[#B4BD62]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* LEFT COLUMN: HEADLINE, COPY & CTA */}
          <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left z-10">
            {/* EYEBROW BADGE */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF5D1]/10 border border-[#B4BD62]/30 text-[#FFF5D1] text-xs sm:text-sm font-semibold mb-6 shadow-sm">
              <SparklesIcon className="w-4 h-4 text-[#B4BD62]" />
              <span>Know Your Limits. Unlock Your Growth.</span>
            </div>

            {/* HEADLINE */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.15] text-white mb-6">
              Usahamu sehat?{" "}
              <span className="block mt-1 sm:inline sm:mt-0">
                Kenali lewat{" "}
                <span className="text-[#B4BD62] underline decoration-[#B4BD62]/40 decoration-wavy decoration-2">
                  Paspor SLIKU.
                </span>
              </span>
            </h1>

            {/* SUB-HEADLINE */}
            <p className="text-zinc-200 text-base sm:text-lg leading-relaxed max-w-xl mb-8 font-normal">
              Pencatatan keuangan yang mudah dan laporan Paspor SLIKU yang dipahami lembaga keuangan. Ubah pencatatan sederhana jadi laporan kesiapan usaha yang rapi untuk dibagikan ke bank.
            </p>

            {/* CTA BUTTONS (MATCHING MOCKUP: Mulai Sekarang / or / Masuk) */}
            <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 w-full sm:w-auto mb-8">
              <Link
                href="/register"
                className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center px-8 py-3.5 rounded-full text-base font-extrabold bg-[#B4BD62] text-[#0D3243] hover:bg-[#a3ab52] active:scale-95 transition-all shadow-lg hover:shadow-[#B4BD62]/20"
              >
                Mulai Sekarang
              </Link>
              <span className="text-zinc-400 text-sm font-medium hidden sm:inline">
                or
              </span>
              <Link
                href="/login"
                className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center px-8 py-3.5 rounded-full text-base font-bold border-2 border-white/50 text-white hover:bg-white/10 active:scale-95 transition-all"
              >
                Masuk
              </Link>
            </div>

            {/* ASSURANCE PILLS */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs text-zinc-300">
              <div className="flex items-center gap-1.5">
                <ShieldCheckIcon className="w-4 h-4 text-[#B4BD62]" />
                <span>Bukan Pinjol / Bebas Biaya</span>
              </div>
              <span className="text-zinc-500">•</span>
              <div className="flex items-center gap-1.5">
                <span>Data Aman Atas Persetujuanmu</span>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: 3D MASCOT CIKU & GUIDE CARD */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center relative">
            <div className="relative w-full max-w-md aspect-square flex items-center justify-center">
              {/* BACKDROP CIRCLE */}
              <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-[#FFF5D1]/10 via-[#8EBD9D]/20 to-transparent blur-xl" />

              {/* MASCOT CIKU IMAGE */}
              <div className="relative w-72 h-72 sm:w-80 sm:h-80 z-10 transition-transform hover:scale-105 duration-300">
                <Image
                  src="/images/ciku-hero.png"
                  alt="Maskot Ciku SLIKU"
                  fill
                  className="object-contain drop-shadow-2xl"
                  priority
                />
              </div>

              {/* FLOATING CIKU SPEECH / GUIDE CARD */}
              <div className="absolute -bottom-4 sm:bottom-2 bg-white/95 backdrop-blur-md text-[#0D3243] rounded-2xl p-4 shadow-xl border border-[#E8E2D2] max-w-xs z-20 text-center animate-fade-in">
                <div className="flex items-center justify-center gap-2 mb-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#B4BD62] animate-ping" />
                  <span className="text-xs font-bold text-[#2D6A4F] uppercase tracking-wider">
                    Pemandu Usahamu
                  </span>
                </div>
                <p className="text-xs sm:text-sm font-semibold leading-snug">
                  &ldquo;Halo, aku Ciku! Aku temani kamu dari catatan pertama sampai Paspor SLIKU siap.&rdquo;
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

