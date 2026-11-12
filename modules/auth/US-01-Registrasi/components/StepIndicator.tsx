import React from "react";

interface StepIndicatorProps {
  currentStep: number; // 1 | 2 | 3 | 4
}

const STEPS = [
  { id: 1, label: "Pilih Metode Daftar" },
  { id: 2, label: "Isi Data Diri" },
  { id: 3, label: "Masukkan Kode OTP" },
  { id: 4, label: "Akun Berhasil Dibuat!" },
];

export function StepIndicator({ currentStep }: StepIndicatorProps) {
  return (
    <div className="w-full pb-6 mb-6 border-b border-zinc-200/60">
      <div className="flex items-center justify-between relative max-w-xl mx-auto">
        {/* CONNECTING LINE */}
        <div className="absolute top-4 left-6 right-6 h-[2px] bg-zinc-200 -z-0" />
        <div
          className="absolute top-4 left-6 h-[2px] bg-[#B4BD62] transition-all duration-500 -z-0"
          style={{
            width: `${((Math.min(currentStep, 4) - 1) / (STEPS.length - 1)) * 100}%`,
          }}
        />

        {STEPS.map((step) => {
          const isCompleted = step.id < currentStep;
          const isActive = step.id === currentStep;

          return (
            <div
              key={step.id}
              className="flex flex-col items-center relative z-10"
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all shadow-sm ${
                  isCompleted
                    ? "bg-[#2D6A4F] text-white"
                    : isActive
                    ? "bg-[#B4BD62] text-[#0D3243] ring-4 ring-[#B4BD62]/30 font-black"
                    : "bg-white text-zinc-400 border border-zinc-300"
                }`}
              >
                {isCompleted ? (
                  <svg
                    className="w-4 h-4 text-white"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    viewBox="0 0 24 24"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                ) : (
                  step.id
                )}
              </div>
              <span
                className={`text-[10px] sm:text-xs mt-1.5 text-center font-medium max-w-[70px] sm:max-w-[90px] leading-tight ${
                  isActive
                    ? "text-[#0D3243] font-bold"
                    : isCompleted
                    ? "text-[#2D6A4F] font-semibold"
                    : "text-zinc-400 hidden sm:block"
                }`}
              >
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

