import React from "react";
import Link from "next/link";
import Image from "next/image";

interface NavbarProps {
  variant?: "dark" | "light";
}

export function Navbar({ variant = "dark" }: NavbarProps) {
  const isLight = variant === "light";

  return (
    <header
      className={`w-full py-4 px-4 sm:px-6 flex items-center justify-between transition-colors duration-200 ${
        isLight ? "bg-[#FBF6EB] text-[#0D3245]" : "bg-[#0D3245] text-white"
      }`}
    >
      {/* BRAND LOGO */}
      <Link
        href="/"
        className="flex items-center gap-2.5 focus:outline-none focus:ring-2 focus:ring-[#B4BD62] rounded-lg p-1 -m-1"
      >
        <div className="relative w-9 h-9 rounded-md overflow-hidden bg-white/10 p-0.5 flex items-center justify-center">
          <Image
            src="/images/logo.png"
            alt="SLIKU Logo"
            width={36}
            height={36}
            className="object-contain"
            priority
          />
        </div>
        <span
          className={`font-black text-xl tracking-wider ${
            isLight ? "text-[#0D3245]" : "text-white"
          }`}
        >
          SLIKU
        </span>
      </Link>

      {/* MASUK ACTION BUTTON */}
      <Link
        href="/login"
        className={`inline-flex items-center justify-center min-h-[44px] px-5 py-2 rounded-full text-sm font-semibold border transition-all active:scale-95 ${
          isLight
            ? "border-[#0D3245] text-[#0D3245] hover:bg-[#0D3245]/5"
            : "border-white/50 text-white hover:bg-white/10"
        }`}
      >
        Masuk
      </Link>
    </header>
  );
}

