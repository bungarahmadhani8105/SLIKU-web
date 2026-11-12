import React from "react";
import Link from "next/link";
import Image from "next/image";

export function RegisterHeader() {
  return (
    <header className="w-full bg-[#0D3243] text-white py-3.5 px-4 sm:px-8 border-b border-white/10 shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-[#B4BD62] rounded-lg p-1 -m-1"
        >
          <div className="relative w-8 h-8 rounded-lg bg-white/10 p-1 flex items-center justify-center transition-transform group-hover:scale-105">
            <Image
              src="/images/logo.png"
              alt="Logo SLIKU"
              width={30}
              height={30}
              className="object-contain"
              priority
            />
          </div>
          <div className="flex items-center gap-3">
            <span className="font-black text-xl tracking-wider text-white">
              SLIKU
            </span>
            <span className="hidden sm:inline-block text-zinc-400">|</span>
            <span className="hidden sm:inline-block text-xs sm:text-sm text-zinc-300 font-medium">
              Know Your Limits. Unlock your growth.
            </span>
          </div>
        </Link>

        <div className="text-xs sm:text-sm text-zinc-300">
          Sudah punya akun?{" "}
          <Link
            href="/login"
            className="text-[#B4BD62] hover:underline font-bold"
          >
            Masuk
          </Link>
        </div>
      </div>
    </header>
  );
}

