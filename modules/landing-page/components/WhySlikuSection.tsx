import React from "react";
import Link from "next/link";
import { ShieldCheckIcon, GiftIcon, CheckCircleIcon } from "./Icons";

export function WhySlikuSection() {
  return (
    <section id="manfaat" className="bg-[#FFF8E7] py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="text-xs font-bold tracking-widest uppercase text-[#54621E] px-3.5 py-1 rounded-full bg-[#B4BD62]/20">
            Komitmen Kami untuk UMKM
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#0D3243] mt-3 tracking-tight">
            Transparan, Aman, dan Tanpa Biaya
          </h2>
          <p className="text-zinc-600 text-sm sm:text-base mt-2">
            SLIKU hadir sebagai mitra pencatatan mandiri. Tidak ada jebakan bunga, pinjol, atau biaya tersembunyi.
          </p>
        </div>

        {/* BENTO GRID (4 COLUMNS / 8 COLUMNS AS DESCRIBED IN WIREFRAME) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* HIGHLIGHT CARD (4 COLUMNS - RHINO DARK) */}
          <div className="lg:col-span-5 bg-[#0D3243] text-white rounded-3xl p-8 sm:p-10 flex flex-col justify-between shadow-xl relative overflow-hidden border border-[#0D3243]">
            <div className="absolute -right-8 -bottom-8 w-48 h-48 bg-[#B4BD62]/10 rounded-full blur-2xl pointer-events-none" />

            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#B4BD62]/20 border border-[#B4BD62]/40 text-[#B4BD62] text-xs font-bold mb-6">
                <ShieldCheckIcon className="w-4 h-4" />
                <span>PENEGASAN RESMI</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-black leading-tight text-white mb-4">
                Bukan Layanan Pinjaman{" "}
                <span className="text-[#B4BD62]">(Bukan Pinjol)</span>
              </h3>
              <p className="text-zinc-300 text-sm sm:text-base leading-relaxed mb-6 font-normal">
                SLIKU <span className="text-[#B4BD62] font-semibold">melengkapi SLIK, bukan pengganti</span>. Kami tidak menyalurkan pinjaman, tidak meminta agunan, dan bukan lembaga pemberi kredit. Kami murni sistem informasi kesehatan usaha untuk merapikan profil keuanganmu.
              </p>
            </div>

            <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <span className="text-xs text-zinc-400">
                Data usahamu tetap milikmu 100%.
              </span>
              <Link
                href="/register"
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-full text-xs font-bold bg-[#B4BD62] text-[#0D3243] hover:bg-[#a3ab52] transition-colors shrink-0"
              >
                Mulai Sekarang →
              </Link>
            </div>
          </div>

          {/* 3 BENEFIT CARDS (7 COLUMNS) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* CARD 1: GRATIS */}
            <div className="bg-[#FFF5D1] rounded-3xl p-7 border border-[#E8E2D2] flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-white text-[#54621E] flex items-center justify-center mb-5 shadow-sm">
                  <GiftIcon className="w-6 h-6" />
                </div>
                <h4 className="font-extrabold text-xl text-[#0D3243] mb-2">
                  100% Gratis Tanpa Biaya
                </h4>
                <p className="text-sm text-zinc-700 leading-relaxed font-normal">
                  Catat arus kas harian dan terbitkan Paspor SLIKU kapan saja secara gratis tanpa biaya langganan bulanan.
                </p>
              </div>
              <div className="mt-6 flex items-center gap-2 text-xs font-semibold text-[#54621E]">
                <CheckCircleIcon className="w-4 h-4 text-[#54621E]" />
                <span>Tanpa Biaya Tersembunyi</span>
              </div>
            </div>

            {/* CARD 2: DATA ATAS PERSETUJUAN */}
            <div className="bg-[#E8F2EB] rounded-3xl p-7 border border-[#C5DACB] flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-white text-[#2D6A4F] flex items-center justify-center mb-5 shadow-sm">
                  <ShieldCheckIcon className="w-6 h-6" />
                </div>
                <h4 className="font-extrabold text-xl text-[#0D3243] mb-2">
                  Data atas Persetujuanmu
                </h4>
                <p className="text-sm text-zinc-700 leading-relaxed font-normal">
                  Data pembukuan tokomu hanya akan dibagikan jika kamu secara sadar memberikan izin persetujuan ke bank mitra.
                </p>
              </div>
              <div className="mt-6 flex items-center gap-2 text-xs font-semibold text-[#2D6A4F]">
                <CheckCircleIcon className="w-4 h-4 text-[#2D6A4F]" />
                <span>Kendali Penuh di Tanganmu</span>
              </div>
            </div>

            {/* CARD 3: BAHASA SEDERHANA & SIAP KE BANK (SPAN FULL) */}
            <div className="sm:col-span-2 bg-[#F0F2E0] rounded-3xl p-7 border border-[#D5DAB7] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="max-w-md">
                <span className="text-xs font-bold text-[#54621E] uppercase tracking-wider">
                  Dampingan Ciku
                </span>
                <h4 className="font-extrabold text-xl text-[#0D3243] mt-1 mb-2">
                  Bahasa Sederhana, Standar Perbankan
                </h4>
                <p className="text-sm text-zinc-700 leading-relaxed font-normal">
                  Tidak perlu latar belakang akuntansi. Masukkan nominal uang masuk dan keluar, SLIKU langsung menyusunnya menjadi ringkasan yang dipahami analis kredit bank.
                </p>
              </div>
              <div className="shrink-0">
                <Link
                  href="/register"
                  className="inline-flex items-center justify-center min-h-[44px] px-6 py-3 rounded-full text-sm font-bold bg-[#0D3243] text-white hover:bg-[#081e28] transition-colors shadow"
                >
                  Coba Sekarang
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

