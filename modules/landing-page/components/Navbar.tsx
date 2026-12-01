import React from "react";
import Link from "next/link";
import Image from "next/image";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-[#0D3243]/90 border-b border-white/10 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* BRAND LOGO */}
        <Link
          href="/"
          className="flex items-center gap-3 focus:outline-none focus:ring-2 focus:ring-[#B4BD62] rounded-lg p-1 -m-1 group"
        >
          <div className="relative w-10 h-10 rounded-xl bg-white/10 p-1 flex items-center justify-center transition-transform group-hover:scale-105">
            <Image
              src="/images/logo.png"
              alt="SLIKU Logo"
              width={36}
              height={36}
              className="object-contain"
              priority
            />
          </div>
          <div className="flex flex-col">
            <span className="font-black text-2xl tracking-wider text-white">
              SLIKU
            </span>
            <span className="text-[10px] text-zinc-300 font-medium tracking-wide -mt-1 hidden sm:block">
              Sistem Informasi Kesehatan Usaha
            </span>
          </div>
        </Link>

        {/* NAVIGATION LINKS (DESKTOP) */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-zinc-200">
          <a href="#beranda" className="hover:text-[#B4BD62] transition-colors">
            Beranda
          </a>
          <a href="#fitur" className="hover:text-[#B4BD62] transition-colors">
            Fitur Utama
          </a>
          <a href="#cara-kerja" className="hover:text-[#B4BD62] transition-colors">
            Cara Kerja
          </a>
          <a href="#manfaat" className="hover:text-[#B4BD62] transition-colors">
            Manfaat UMKM
          </a>
          <a href="#faq" className="hover:text-[#B4BD62] transition-colors">
            FAQ
          </a>
        </nav>

        {/* ACTIONS */}
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="inline-flex items-center justify-center min-h-[44px] px-5 py-2 rounded-full text-sm font-bold border border-white/40 text-white hover:bg-white/10 active:scale-95 transition-all"
          >
            Masuk
          </Link>
          <Link
            href="/register"
            className="hidden sm:inline-flex items-center justify-center min-h-[44px] px-5 py-2 rounded-full text-sm font-bold bg-[#B4BD62] text-[#0D3243] hover:bg-[#a3ab52] active:scale-95 transition-all shadow-md"
          >
            Mulai Sekarang
          </Link>
        </div>
      </div>
    </header>
  );
}

