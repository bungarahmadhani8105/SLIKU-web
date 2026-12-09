"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { StepIndicator } from "./StepIndicator";
import { createClient } from "@/lib/supabase/client";

interface Step3Props {
  method: "phone" | "email";
  contactValue: string;
  isSubmitting?: boolean;
  onBack: () => void;
  onSuccess: () => void;
}

export function Step3VerifyOtp({
  method,
  contactValue,
  isSubmitting = false,
  onBack,
  onSuccess,
}: Step3Props) {
  const [otp, setOtp] = useState<string[]>(["", "", "", "", "", ""]);
  const [timeLeft, setTimeLeft] = useState<number>(179); // 02:59
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [infoMsg, setInfoMsg] = useState<string>("");
  const [isSendingOtp, setIsSendingOtp] = useState<boolean>(false);
  const [isVerifyingOtp, setIsVerifyingOtp] = useState<boolean>(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const hasSentInitialOtpRef = useRef<boolean>(false);

  const sendEmailOtp = async () => {
    if (method !== "email" || !contactValue.trim()) return;
    setIsSendingOtp(true);
    setErrorMsg("");
    setInfoMsg("");

    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithOtp({
        email: contactValue.trim(),
        options: {
          shouldCreateUser: true,
        },
      });

      if (error) {
        setErrorMsg(error.message || "Gagal mengirim kode OTP ke email.");
        return;
      }

      setInfoMsg("Kode OTP 6 digit telah dikirim ke kotak masuk email Anda.");
    } catch {
      setErrorMsg("Terjadi gangguan saat mengirim OTP email. Coba lagi.");
    } finally {
      setIsSendingOtp(false);
    }
  };

  useEffect(() => {
    if (method === "email" && contactValue.trim() && !hasSentInitialOtpRef.current) {
      hasSentInitialOtpRef.current = true;
      sendEmailOtp();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [method, contactValue]);

  useEffect(() => {
    if (timeLeft <= 0) return;
    const interval = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  const handleInputChange = (index: number, value: string) => {
    if (errorMsg) setErrorMsg("");
    const digit = value.replace(/\D/g, "").slice(-1);
    const newOtp = [...otp];
    newOtp[index] = digit;
    setOtp(newOtp);

    if (digit && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 6);
    if (!pasted) return;

    const newOtp = [...otp];
    for (let i = 0; i < 6; i++) {
      newOtp[i] = pasted[i] || "";
    }
    setOtp(newOtp);
    const nextIdx = Math.min(pasted.length, 5);
    inputRefs.current[nextIdx]?.focus();
  };

  const handleResend = async () => {
    setTimeLeft(179);
    setOtp(["", "", "", "", "", ""]);
    setErrorMsg("");
    setInfoMsg("");
    inputRefs.current[0]?.focus();

    if (method === "email") {
      await sendEmailOtp();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting || isVerifyingOtp) return;
    const otpCode = otp.join("");

    if (otpCode.length < 6) {
      setErrorMsg("Masukkan 6 digit kode OTP secara lengkap.");
      return;
    }

    if (method === "email") {
      setIsVerifyingOtp(true);
      setErrorMsg("");

      try {
        const supabase = createClient();
        const { error } = await supabase.auth.verifyOtp({
          email: contactValue.trim(),
          token: otpCode,
          type: "email",
        });

        if (error) {
          setErrorMsg(
            error.message || "Kode OTP email tidak valid atau sudah kedaluwarsa."
          );
          return;
        }

        onSuccess();
      } catch {
        setErrorMsg("Gagal memverifikasi kode OTP email. Silakan coba lagi.");
      } finally {
        setIsVerifyingOtp(false);
      }
      return;
    }

    if (otpCode === "000000" || otpCode.endsWith("99")) {
      setErrorMsg("Kode OTP salah. Silakan coba lagi.");
      return;
    }

    onSuccess();
  };

  const busy = isSubmitting || isVerifyingOtp;

  return (
    <div className="bg-white rounded-3xl border border-[#E8E2D2] shadow-xl overflow-hidden max-w-5xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12">
      <div className="lg:col-span-5 bg-[#FFF8E7] p-8 sm:p-10 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#E8E2D2]">
        <div>
          <h2 className="text-3xl font-black text-[#0D3243] tracking-tight mb-2">
            Verifikasi OTP
          </h2>
          <p className="text-zinc-600 text-sm leading-relaxed">
            Pastikan nomor atau email yang didaftarkan aktif untuk menjaga
            keamanan akun tokomu.
          </p>
        </div>

        <div className="my-8 flex justify-center items-center">
          <div className="relative w-56 h-56 sm:w-64 sm:h-64">
            <Image
              src="/images/ciku-register-otp.png"
              alt="Ciku verifikasi kode OTP"
              fill
              className="object-contain drop-shadow-lg"
              priority
            />
          </div>
        </div>

        <div className="bg-white/80 rounded-2xl p-4 border border-[#E8E2D2]/80 text-xs text-zinc-600 text-center font-medium">
          {method === "email" ? (
            <>
              Cek kotak masuk atau folder <span className="font-bold text-[#0D3243]">Spam</span> pada email Anda untuk kode OTP 6 digit.
            </>
          ) : (
            <>
              Tips demo: Ketik 6 digit apa saja (misal:{" "}
              <span className="font-bold text-[#0D3243]">123456</span>) untuk
              sukses, atau akhiri dengan 99 untuk simulasi error.
            </>
          )}
        </div>
      </div>

      <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between">
        <form onSubmit={handleSubmit} className="space-y-6">
          <StepIndicator currentStep={3} />

          <div>
            <h3 className="text-2xl font-black text-[#0D3243] mb-1">
              Masukkan Kode OTP
            </h3>
            <p className="text-sm text-zinc-600 leading-relaxed">
              {isSendingOtp ? (
                <>
                  Mengirim kode OTP ke{" "}
                  <span className="font-bold text-[#0D3243]">
                    {contactValue || "email Anda"}
                  </span>
                  ...
                </>
              ) : (
                <>
                  Kode OTP telah dikirim ke{" "}
                  <span className="font-bold text-[#0D3243]">
                    {contactValue || "kontak Anda"}
                  </span>
                  . Masukkan 6 digit kode untuk melanjutkan.
                </>
              )}
            </p>
          </div>

          <div>
            <div className="flex items-center justify-between gap-2 sm:gap-3 max-w-md mx-auto">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  ref={(el) => {
                    inputRefs.current[index] = el;
                  }}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleInputChange(index, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  onPaste={handlePaste}
                  className={`w-12 h-14 sm:w-14 sm:h-16 text-center text-xl sm:text-2xl font-black rounded-2xl border-2 outline-none transition-all ${errorMsg
                      ? "border-red-500 bg-red-50/30 text-red-600 ring-2 ring-red-500/20"
                      : digit
                        ? "border-[#0D3243] bg-white text-[#0D3243] shadow-sm"
                        : "border-zinc-300 bg-[#FAF9F5] text-zinc-700 focus:border-[#0D3243] focus:bg-white focus:ring-2 focus:ring-[#0D3243]/20"
                    }`}
                />
              ))}
            </div>

            {infoMsg && !errorMsg ? (
              <p className="mt-4 text-xs sm:text-sm text-[#2D6A4F] font-semibold text-center">
                {infoMsg}
              </p>
            ) : null}

            {errorMsg ? (
              <p className="mt-4 text-xs sm:text-sm text-red-600 font-bold text-center flex items-center justify-center gap-1.5">
                <span>⛔</span>
                <span>{errorMsg}</span>
              </p>
            ) : null}
          </div>

          <div className="text-center text-xs sm:text-sm text-zinc-500 space-y-1">
            <p className="flex items-center justify-center gap-1.5">
              <span>🕒</span>
              <span>
                Kode berlaku dalam{" "}
                <span className="font-bold text-[#0D3243]">
                  {formatTime(timeLeft)}
                </span>
              </span>
            </p>
            <div>
              <button
                type="button"
                onClick={handleResend}
                disabled={isSendingOtp}
                className="text-xs font-bold text-[#2D6A4F] hover:underline disabled:opacity-50"
              >
                {isSendingOtp ? "Mengirim ulang..." : "Kirim ulang kode"}
              </button>
            </div>
          </div>

          <div className="pt-4 border-t border-zinc-100 flex items-center justify-between">
            <button
              type="button"
              onClick={onBack}
              className="min-h-[44px] px-6 py-2.5 rounded-full text-sm font-semibold border border-zinc-300 text-zinc-600 hover:bg-zinc-100 active:scale-95 transition-all"
            >
              {method === "email" ? "Ubah Email" : "Ubah Nomor"}
            </button>
            <button
              type="submit"
              disabled={busy}
              className={`min-h-[48px] px-8 py-3 rounded-full text-base font-bold active:scale-95 transition-all shadow-md inline-flex items-center gap-2 disabled:opacity-60 ${errorMsg
                  ? "bg-[#B4472F] text-white hover:bg-[#973a25]"
                  : "bg-[#0D3243] text-white hover:bg-[#092230]"
                }`}
            >
              <span>
                {isVerifyingOtp
                  ? "Memverifikasi..."
                  : isSubmitting
                    ? "Memproses..."
                    : errorMsg
                      ? "Coba Lagi"
                      : "Lanjut →"}
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}