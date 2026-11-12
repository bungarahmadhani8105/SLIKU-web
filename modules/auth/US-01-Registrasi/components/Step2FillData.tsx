import React, { useState } from "react";
import Image from "next/image";
import { StepIndicator } from "./StepIndicator";

interface Step2Props {
  method: "phone" | "email";
  contactValue: string;
  passwordValue: string;
  agreeValue: boolean;
  onUpdateContact: (val: string) => void;
  onUpdatePassword: (val: string) => void;
  onUpdateAgree: (val: boolean) => void;
  onBack: () => void;
  onNext: () => void;
}

export function Step2FillData({
  method,
  contactValue,
  passwordValue,
  agreeValue,
  onUpdateContact,
  onUpdatePassword,
  onUpdateAgree,
  onBack,
  onNext,
}: Step2Props) {
  const [showPassword, setShowPassword] = useState(false);
  const [contactError, setContactError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [agreeError, setAgreeError] = useState("");

  const validateAndProceed = (e: React.FormEvent) => {
    e.preventDefault();
    let isValid = true;

    // Contact validation
    if (method === "phone") {
      const cleanPhone = contactValue.replace(/\D/g, "");
      const isIndoPhone =
        cleanPhone.startsWith("08") ||
        cleanPhone.startsWith("628") ||
        cleanPhone.startsWith("8");
      if (!contactValue.trim() || cleanPhone.length < 10 || cleanPhone.length > 14 || !isIndoPhone) {
        setContactError("Format nomor HP tidak valid. Periksa kembali nomor Anda.");
        isValid = false;
      } else {
        setContactError("");
      }
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(contactValue.trim())) {
        setContactError("Format email tidak valid. Periksa kembali alamat email Anda.");
        isValid = false;
      } else {
        setContactError("");
      }
    }

    // Password validation (min 8 chars, letter + number)
    const hasLetter = /[a-zA-Z]/.test(passwordValue);
    const hasNumber = /[0-9]/.test(passwordValue);
    if (passwordValue.length < 8 || !hasLetter || !hasNumber) {
      setPasswordError(
        "Kata sandi minimal 8 karakter dan harus mengandung huruf serta angka."
      );
      isValid = false;
    } else {
      setPasswordError("");
    }

    // Agree validation
    if (!agreeValue) {
      setAgreeError("Anda wajib menyetujui Ketentuan Layanan dan Kebijakan Privasi.");
      isValid = false;
    } else {
      setAgreeError("");
    }

    if (isValid) {
      onNext();
    }
  };

  return (
    <div className="bg-white rounded-3xl border border-[#E8E2D2] shadow-xl overflow-hidden max-w-5xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12">
      {/* LEFT COLUMN: TITLE & MASCOT CIKU */}
      <div className="lg:col-span-5 bg-[#FFF8E7] p-8 sm:p-10 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#E8E2D2]">
        <div>
          <h2 className="text-3xl font-black text-[#0D3243] tracking-tight mb-2">
            Isi Data Diri
          </h2>
          <p className="text-zinc-600 text-sm leading-relaxed">
            Lengkapi informasi berikut untuk melanjutkan pendaftaran akun SLIKU.
          </p>
        </div>

        <div className="my-8 flex justify-center items-center">
          <div className="relative w-56 h-56 sm:w-64 sm:h-64">
            <Image
              src="/images/ciku-register-laptop.png"
              alt="Ciku mengetik data akun"
              fill
              className="object-contain drop-shadow-lg"
              priority
            />
          </div>
        </div>

        <div className="bg-white/80 rounded-2xl p-4 border border-[#E8E2D2]/80 text-xs text-zinc-600 text-center font-medium">
          🔒 Sandi dienkripsi aman. SLIKU tidak membagikan data tanpa persetujuanmu.
        </div>
      </div>

      {/* RIGHT COLUMN: STEPPER & FORM */}
      <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between">
        <form onSubmit={validateAndProceed} className="space-y-6">
          {/* STEPPER */}
          <StepIndicator currentStep={2} />

          {/* SECTION HEADER */}
          <div>
            <h3 className="text-2xl font-black text-[#0D3243] mb-1">
              Isi Data Diri
            </h3>
            <p className="text-sm text-zinc-500">
              Masukkan data yang akan digunakan untuk akun SLIKU.
            </p>
          </div>

          {/* CONTACT FIELD */}
          <div>
            <label className="flex items-center gap-2 text-xs font-bold text-[#0D3243] uppercase tracking-wider mb-2">
              {method === "phone" ? (
                <>
                  <svg className="w-4 h-4 text-[#2D6A4F]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <rect x="5" y="2" width="14" height="20" rx="3" />
                    <line x1="12" y1="18" x2="12.01" y2="18" strokeWidth="3" />
                  </svg>
                  <span>Nomor HP</span>
                </>
              ) : (
                <>
                  <svg className="w-4 h-4 text-[#2D6A4F]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                  <span>Alamat Email</span>
                </>
              )}
            </label>

            <div className="relative">
              <input
                type={method === "phone" ? "tel" : "email"}
                value={contactValue}
                onChange={(e) => {
                  onUpdateContact(e.target.value);
                  if (contactError) setContactError("");
                }}
                placeholder={
                  method === "phone"
                    ? "0812 3456 7890"
                    : "nama@email.com"
                }
                className={`w-full bg-[#FAF9F5] border rounded-xl px-4 py-3.5 text-sm font-medium text-[#0D3243] outline-none transition-all focus:bg-white ${
                  contactError
                    ? "border-red-500 ring-2 ring-red-500/20"
                    : "border-zinc-300 focus:border-[#0D3243] focus:ring-2 focus:ring-[#0D3243]/20"
                }`}
              />
            </div>
            {contactError && (
              <p className="mt-1.5 text-xs text-red-600 font-semibold flex items-center gap-1">
                <span>⚠️</span>
                <span>{contactError}</span>
              </p>
            )}
          </div>

          {/* PASSWORD FIELD */}
          <div>
            <label className="flex items-center gap-2 text-xs font-bold text-[#0D3243] uppercase tracking-wider mb-2">
              <svg className="w-4 h-4 text-[#2D6A4F]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
              <span>Kata Sandi</span>
            </label>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={passwordValue}
                onChange={(e) => {
                  onUpdatePassword(e.target.value);
                  if (passwordError) setPasswordError("");
                }}
                placeholder="Minimal 8 karakter"
                className={`w-full bg-[#FAF9F5] border rounded-xl px-4 py-3.5 pr-11 text-sm font-medium text-[#0D3243] outline-none transition-all focus:bg-white ${
                  passwordError
                    ? "border-red-500 ring-2 ring-red-500/20"
                    : "border-zinc-300 focus:border-[#0D3243] focus:ring-2 focus:ring-[#0D3243]/20"
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 focus:outline-none"
                aria-label="Lihat kata sandi"
              >
                {showPassword ? (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                    <line x1="1" y1="1" x2="23" y2="23" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                )}
              </button>
            </div>
            {passwordError ? (
              <p className="mt-1.5 text-xs text-red-600 font-semibold flex items-center gap-1">
                <span>⚠️</span>
                <span>{passwordError}</span>
              </p>
            ) : (
              <p className="mt-1.5 text-xs text-zinc-500">
                Minimal 8 karakter, campur huruf dan angka.
              </p>
            )}
          </div>

          {/* TERMS CHECKBOX */}
          <div>
            <label className="flex items-start gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={agreeValue}
                onChange={(e) => {
                  onUpdateAgree(e.target.checked);
                  if (agreeError) setAgreeError("");
                }}
                className="mt-1 w-4 h-4 rounded border-zinc-300 text-[#0D3243] focus:ring-[#B4BD62] cursor-pointer"
              />
              <span className="text-xs text-zinc-600 leading-snug">
                Saya menyetujui{" "}
                <span className="text-[#0D3243] font-bold underline">
                  Syarat dan Ketentuan
                </span>{" "}
                serta{" "}
                <span className="text-[#0D3243] font-bold underline">
                  Kebijakan Privasi
                </span>{" "}
                SLIKU.
              </span>
            </label>
            {agreeError && (
              <p className="mt-1.5 text-xs text-red-600 font-semibold">
                {agreeError}
              </p>
            )}
          </div>

          {/* ACTIONS */}
          <div className="pt-4 border-t border-zinc-100 flex items-center justify-between">
            <button
              type="button"
              onClick={onBack}
              className="min-h-[44px] px-6 py-2.5 rounded-full text-sm font-semibold border border-zinc-300 text-zinc-600 hover:bg-zinc-100 active:scale-95 transition-all"
            >
              Kembali
            </button>
            <button
              type="submit"
              className="min-h-[48px] px-8 py-3 rounded-full text-base font-bold bg-[#0D3243] text-white hover:bg-[#092230] active:scale-95 transition-all shadow-md inline-flex items-center gap-2"
            >
              <span>Lanjut</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

