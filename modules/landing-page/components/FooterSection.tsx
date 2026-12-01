import React from "react";
import Link from "next/link";
import Image from "next/image";
import { CheckCircleIcon, ShieldCheckIcon } from "./Icons";

export function FooterSection() {
  return (
    <footer id="kontak" className="bg-[#0D3243] text-white">
      {/* TRUST STRIP (FROM WIREFRAME) */}
      <div className="border-y border-white/10 bg-[#092230]/60 py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <div className="flex items-center justify-center gap-3">
            <CheckCircleIcon className="w-5 h-5 text-[#B4BD62]" />
            <span className="text-sm font-semibold text-zinc-200">
              3 Menit Mulai Catatan Pertama
            </span>
          </div>
          <div className="flex items-center justify-center gap-3">
            <ShieldCheckIcon className="w-5 h-5 text-[#B4BD62]" />
            <span className="text-sm font-semibold text-zinc-200">
              Paspor SLIKU (Laporan Kesiapan Usaha)
            </span>
          </div>
          <div className="flex items-center justify-center gap-3">
            <CheckCircleIcon className="w-5 h-5 text-[#B4BD62]" />
            <span className="text-sm font-semibold text-zinc-200">
              Kendali Penuh Data Oleh Pengguna
            </span>
          </div>
        </div>
      </div>

      {/* FINAL CALL TO ACTION */}
      <div className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight mb-4 leading-snug">
          Siap Mengenali Kesehatan Usahamu?
        </h2>
        <p className="text-zinc-300 text-sm sm:text-base max-w-xl mx-auto mb-8 font-normal leading-relaxed">
          Gratis, data dibagikan hanya atas persetujuanmu, dan bukan layanan pinjaman online. Daftarkan tokomu sekarang bersama SLIKU.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14">
          <Link
            href="/register"
            className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center px-8 py-3.5 rounded-full text-base font-extrabold bg-[#B4BD62] text-[#0D3243] hover:bg-[#a3ab52] active:scale-95 transition-all shadow-lg"
          >
            Mulai Sekarang
          </Link>
          <Link
            href="/login"
            className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center px-8 py-3.5 rounded-full text-base font-bold border-2 border-white/50 text-white hover:bg-white/10 active:scale-95 transition-all"
          >
            Masuk ke Akun
          </Link>
        </div>

        {/* LOGO & LEGAL DISCLAIMER */}
        <div className="flex flex-col items-center pt-8 border-t border-white/10">
          <div className="relative w-12 h-12 mb-4 opacity-90">
            <Image
              src="/images/logo.png"
              alt="Logo SLIKU"
              fill
              className="object-contain"
            />
          </div>
          <p className="text-xs text-zinc-400 max-w-md mx-auto text-center leading-relaxed mb-3">
            SLIKU melengkapi SLIK, bukan pengganti. Bukan layanan pinjaman, bukan rekomendasi atau jaminan kredit.
          </p>
          <p className="text-xs text-zinc-300 text-center mb-4">
            Kontak Bantuan:{" "}
            <a
              href="mailto:bantuan@sliku.id"
              className="font-semibold text-[#B4BD62] underline underline-offset-4 hover:text-white transition-colors"
            >
              bantuan@sliku.id
            </a>
          </p>
          <p className="text-xs text-zinc-500 font-medium">
            &copy; 2026 SLIKU. Seluruh hak cipta dilindungi.
          </p>
        </div>
      </div>
    </footer>
  );
}

