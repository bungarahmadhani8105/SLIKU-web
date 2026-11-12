import React from "react";
import Image from "next/image";
import { StepIndicator } from "./StepIndicator";

interface Step1Props {
  method: "phone" | "email";
  onSelectMethod: (method: "phone" | "email") => void;
  onNext: () => void;
}

export function Step1ChooseMethod({
  method,
  onSelectMethod,
  onNext,
}: Step1Props) {
  return (
    <div className="bg-white rounded-3xl border border-[#E8E2D2] shadow-xl overflow-hidden max-w-5xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12">
      {/* LEFT COLUMN: TITLE & MASCOT CIKU */}
      <div className="lg:col-span-5 bg-[#FFF8E7] p-8 sm:p-10 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#E8E2D2]">
        <div>
          <h2 className="text-3xl font-black text-[#0D3243] tracking-tight mb-2">
            Daftar Akun SLIKU
          </h2>
          <p className="text-zinc-600 text-sm leading-relaxed">
            Pakai nomor HP atau email, dengan mudah.
          </p>
        </div>

        <div className="my-8 flex justify-center items-center">
          <div className="relative w-56 h-56 sm:w-64 sm:h-64">
            <Image
              src="/images/ciku-register-phone.png"
              alt="Ciku mendaftar akun SLIKU"
              fill
              className="object-contain drop-shadow-lg"
              priority
            />
          </div>
        </div>

        <div className="bg-white/80 rounded-2xl p-4 border border-[#E8E2D2]/80 text-xs text-zinc-600 text-center font-medium">
          💡 Catatan keuangan tokomu aman dan siap diolah menjadi Paspor SLIKU.
        </div>
      </div>

      {/* RIGHT COLUMN: STEPPER & METHOD SELECTION */}
      <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between">
        <div>
          {/* STEPPER */}
          <StepIndicator currentStep={1} />

          {/* SECTION HEADER */}
          <div className="mb-6">
            <h3 className="text-2xl font-black text-[#0D3243] mb-1">
              Pilih Metode Daftar
            </h3>
            <p className="text-sm text-zinc-500">
              Gunakan nomor HP atau email untuk melanjutkan pendaftaran.
            </p>
          </div>

          {/* RADIO CARDS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            {/* NOMOR HP */}
            <button
              type="button"
              onClick={() => onSelectMethod("phone")}
              className={`p-5 rounded-2xl border-2 text-left flex flex-col justify-between transition-all cursor-pointer relative ${
                method === "phone"
                  ? "bg-[#FFF8E7] border-[#B4BD62] shadow-md ring-2 ring-[#B4BD62]/30"
                  : "bg-white border-zinc-200 hover:border-zinc-300"
              }`}
            >
              <div className="flex items-center justify-between w-full mb-3">
                <div className="w-10 h-10 rounded-xl bg-[#E8F2EB] text-[#2D6A4F] flex items-center justify-center">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <rect x="5" y="2" width="14" height="20" rx="3" />
                    <line x1="12" y1="18" x2="12.01" y2="18" strokeWidth="3" />
                  </svg>
                </div>
                {/* Radio Indicator */}
                <div
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    method === "phone"
                      ? "border-[#0D3243] bg-white"
                      : "border-zinc-300"
                  }`}
                >
                  {method === "phone" && (
                    <div className="w-2.5 h-2.5 rounded-full bg-[#0D3243]" />
                  )}
                </div>
              </div>

              <div>
                <h4 className="font-bold text-base text-[#0D3243] mb-1">
                  Nomor HP
                </h4>
                <p className="text-xs text-zinc-500 leading-relaxed">
                  Daftar menggunakan nomor HP aktif Anda.
                </p>
              </div>
            </button>

            {/* EMAIL */}
            <button
              type="button"
              onClick={() => onSelectMethod("email")}
              className={`p-5 rounded-2xl border-2 text-left flex flex-col justify-between transition-all cursor-pointer relative ${
                method === "email"
                  ? "bg-[#FFF8E7] border-[#B4BD62] shadow-md ring-2 ring-[#B4BD62]/30"
                  : "bg-white border-zinc-200 hover:border-zinc-300"
              }`}
            >
              <div className="flex items-center justify-between w-full mb-3">
                <div className="w-10 h-10 rounded-xl bg-[#E8F2EB] text-[#2D6A4F] flex items-center justify-center">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </div>
                {/* Radio Indicator */}
                <div
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    method === "email"
                      ? "border-[#0D3243] bg-white"
                      : "border-zinc-300"
                  }`}
                >
                  {method === "email" && (
                    <div className="w-2.5 h-2.5 rounded-full bg-[#0D3243]" />
                  )}
                </div>
              </div>

              <div>
                <h4 className="font-bold text-base text-[#0D3243] mb-1">
                  Email
                </h4>
                <p className="text-xs text-zinc-500 leading-relaxed">
                  Daftar menggunakan alamat email Anda.
                </p>
              </div>
            </button>
          </div>
        </div>

        {/* ACTION BUTTON */}
        <div className="pt-4 border-t border-zinc-100 flex justify-end">
          <button
            type="button"
            onClick={onNext}
            className="w-full sm:w-auto min-h-[48px] px-8 py-3 rounded-full text-base font-bold bg-[#0D3243] text-white hover:bg-[#092230] active:scale-95 transition-all shadow-md inline-flex items-center justify-center gap-2"
          >
            <span>Lanjut</span>
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              viewBox="0 0 24 24"
            >
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

