'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Step1ChooseMethod } from './components/Step1ChooseMethod';
import { Step2FillData } from './components/Step2FillData';
import { Step3VerifyOtp } from './components/Step3VerifyOtp';

export default function RegisterForm() {
  const [currentStep, setCurrentStep] = useState(1);
  const [method, setMethod] = useState<'phone' | 'email'>('phone');
  const [contactValue, setContactValue] = useState('');
  const [passwordValue, setPasswordValue] = useState('');
  const [agreeValue, setAgreeValue] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [registerError, setRegisterError] = useState('');

  const handleSelectMethod = (selectedMethod: 'phone' | 'email') => {
    setMethod(selectedMethod);
    setContactValue('');
    setRegisterError('');
  };

  const handleNext = () => {
    setRegisterError('');
    setCurrentStep((prev) => prev + 1);
  };

  const handleBack = () => {
    setRegisterError('');
    setCurrentStep((prev) => Math.max(1, prev - 1));
  };

  const handleRegisterSubmit = async () => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    setRegisterError('');

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          method,
          contactValue,
          password: passwordValue,
          agree: agreeValue,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setRegisterError(data?.error || 'Registrasi gagal. Silakan coba lagi.');
        setCurrentStep(2);
        return;
      }

      if (typeof window !== 'undefined') {
        localStorage.removeItem('sliku_logged_out');
        localStorage.setItem(
          'sliku_session_token',
          data?.user?.user_id || 'sliku-active-session'
        );
        if (data?.user) {
          localStorage.setItem('sliku_user', JSON.stringify(data.user));
        }
      }

      setCurrentStep(4);
    } catch {
      setRegisterError('Gangguan jaringan saat mendaftarkan akun. Coba lagi.');
      setCurrentStep(2);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF5D1] flex items-center justify-center p-4 sm:p-8">
      <div className="w-full">
        {registerError && currentStep === 2 && (
          <div className="max-w-5xl mx-auto mb-4 rounded-2xl border border-red-300 bg-red-50 px-5 py-3.5 text-sm font-semibold text-red-700">
            ⚠️ {registerError}
          </div>
        )}

        {currentStep === 1 && (
          <Step1ChooseMethod
            method={method}
            onSelectMethod={handleSelectMethod}
            onNext={handleNext}
          />
        )}

        {currentStep === 2 && (
          <Step2FillData
            method={method}
            contactValue={contactValue}
            passwordValue={passwordValue}
            agreeValue={agreeValue}
            onUpdateContact={setContactValue}
            onUpdatePassword={setPasswordValue}
            onUpdateAgree={setAgreeValue}
            onNext={handleNext}
            onBack={handleBack}
          />
        )}

        {currentStep === 3 && (
          <Step3VerifyOtp
            method={method}
            contactValue={contactValue}
            isSubmitting={isSubmitting}
            onSuccess={handleRegisterSubmit}
            onBack={handleBack}
          />
        )}

        {currentStep === 4 && (
          <div className="bg-white rounded-3xl border border-[#E8E2D2] shadow-xl overflow-hidden max-w-3xl mx-auto w-full p-8 sm:p-12 text-center">
            <div className="w-20 h-20 rounded-full bg-[#2D6A4F] text-white flex items-center justify-center mx-auto mb-6 shadow-lg">
              <svg
                className="w-10 h-10"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                viewBox="0 0 24 24"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>

            <h2 className="text-3xl font-black text-[#0D3243] tracking-tight mb-3">
              Akun Berhasil Dibuat!
            </h2>
            <p className="text-zinc-600 text-base max-w-md mx-auto mb-8 leading-relaxed">
              Selamat! Akun SLIKU Anda sudah berhasil dibuat dan siap digunakan
              untuk mulai mencatat keuangan usaha.
            </p>

            <Link
              href="/dashboard"
              className="min-h-[48px] px-8 py-3.5 rounded-full text-base font-bold bg-[#0D3243] text-white hover:bg-[#092230] active:scale-95 transition-all shadow-md inline-flex items-center justify-center gap-2"
            >
              <span>Mulai Menggunakan SLIKU</span>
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
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}