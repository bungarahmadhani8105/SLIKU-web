'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';

type StepState = 1 | 2 | 3; // 1: Input Kontak, 2: OTP & Sandi Baru, 3: Sukses

export function ForgotPasswordForm() {
    const [step, setStep] = useState<StepState>(1);
    const [method, setMethod] = useState<'phone' | 'email'>('phone');
    const [contactValue, setContactValue] = useState('');

    // State Langkah 1
    const [step1Error, setStep1Error] = useState('');
    const [isSending, setIsSending] = useState(false);

    // State Langkah 2 (OTP + Sandi Baru)
    const [otp, setOtp] = useState<string[]>(['', '', '', '', '', '']);
    const [newPassword, setNewPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [step2Error, setStep2Error] = useState('');
    const [timeLeft, setTimeLeft] = useState<number>(59);
    const [isSaving, setIsSaving] = useState(false);
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

    // Countdown timer saat berada di Langkah 2
    useEffect(() => {
        if (step !== 2 || timeLeft <= 0) return;
        const timer = setInterval(() => {
            setTimeLeft((prev) => prev - 1);
        }, 1000);
        return () => clearInterval(timer);
    }, [step, timeLeft]);

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs
            .toString()
            .padStart(2, '0')}`;
    };

    const formattedTargetContact =
        method === 'phone'
            ? `+62 ${contactValue.trim().replace(/^0+/, '')}`
            : contactValue.trim();

    // Ganti metode Nomor HP / Email
    const handleSwitchMethod = (selected: 'phone' | 'email') => {
        setMethod(selected);
        setContactValue('');
        setStep1Error('');
    };

    // Submit Langkah 1: Cek akun terdaftar di Supabase
    const handleSendResetCode = async (e: React.FormEvent) => {
        e.preventDefault();
        if (isSending) return;
        setStep1Error('');

        const trimmed = contactValue.trim();
        if (!trimmed) {
            setStep1Error('Akun tidak ditemukan. Periksa nomor HP atau email-mu.');
            return;
        }

        setIsSending(true);

        try {
            const res = await fetch('/api/auth/forgot-password', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    action: 'verify',
                    method,
                    contactValue: trimmed,
                }),
            });

            const data = await res.json();
            setIsSending(false);

            if (!res.ok) {
                setStep1Error(
                    data?.error || 'Akun tidak ditemukan. Periksa nomor HP atau email-mu.'
                );
                return;
            }

            // Lanjut ke Langkah 2 dari 2
            setOtp(['', '', '', '', '', '']);
            setNewPassword('');
            setStep2Error('');
            setTimeLeft(59);
            setStep(2);
        } catch {
            setIsSending(false);
            setStep1Error('Gangguan jaringan saat mengecek akun. Coba lagi.');
        }
    };

    // Handler 6 kotak OTP
    const handleOtpChange = (index: number, value: string) => {
        if (step2Error) setStep2Error('');
        const digit = value.replace(/\D/g, '').slice(-1);
        const updated = [...otp];
        updated[index] = digit;
        setOtp(updated);

        if (digit && index < 5) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handleOtpKeyDown = (
        index: number,
        e: React.KeyboardEvent<HTMLInputElement>
    ) => {
        if (e.key === 'Backspace' && !otp[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    const handleOtpPaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
        e.preventDefault();
        const pasted = e.clipboardData
            .getData('text')
            .replace(/\D/g, '')
            .slice(0, 6);
        if (!pasted) return;

        const updated = [...otp];
        for (let i = 0; i < 6; i++) {
            updated[i] = pasted[i] || '';
        }
        setOtp(updated);
        const focusIdx = Math.min(pasted.length, 5);
        inputRefs.current[focusIdx]?.focus();
    };

    const handleResendOtp = () => {
        setTimeLeft(59);
        setOtp(['', '', '', '', '', '']);
        setStep2Error('');
        inputRefs.current[0]?.focus();
    };

    // Submit Langkah 2: Validasi OTP & Simpan Kata Sandi Baru ke Supabase
    const handleSaveNewPassword = async (e: React.FormEvent) => {
        e.preventDefault();
        if (isSaving) return;
        setStep2Error('');

        const otpCode = otp.join('');
        const hasLetter = /[a-zA-Z]/.test(newPassword);
        const hasNumber = /[0-9]/.test(newPassword);
        const isPasswordValid = newPassword.length >= 8 && hasLetter && hasNumber;

        // OTP valid untuk simulasi = 123456
        if (otpCode.length < 6 || otpCode !== '123456' || !isPasswordValid) {
            setStep2Error(
                'OTP atau kata sandi tidak valid. Periksa kode dan syarat sandi.'
            );
            return;
        }

        setIsSaving(true);

        try {
            const res = await fetch('/api/auth/forgot-password', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    action: 'reset',
                    method,
                    contactValue: contactValue.trim(),
                    otp: otpCode,
                    newPassword,
                }),
            });

            const data = await res.json();
            setIsSaving(false);

            if (!res.ok) {
                setStep2Error(
                    data?.error ||
                    'OTP atau kata sandi tidak valid. Periksa kode dan syarat sandi.'
                );
                return;
            }

            setStep(3);
        } catch {
            setIsSaving(false);
            setStep2Error('Gangguan jaringan saat menyimpan kata sandi. Coba lagi.');
        }
    };

    // Teks speech bubble & maskot dinamis di kolom kiri sesuai Wireframe US-03
    const getLeftPanelState = () => {
        if (step === 1 && step1Error) {
            return {
                subtitle: 'Masuk ke akun Anda untuk mulai mencatat keuangan usaha Anda.',
                bubble: 'Akunnya belum ketemu. Cek lagi ya.',
                isError: true,
                primaryImg: '/images/ciku-forgot-error.png',
                fallbackImg: '/images/ciku-login.png',
            };
        }
        if (step === 1) {
            return {
                subtitle: 'Masuk ke akun Anda untuk mulai mencatat keuangan usaha Anda.',
                bubble: 'Tenang, kita pulihkan akunmu bersama.',
                isError: false,
                primaryImg: '/images/ciku-forgot-normal.png',
                fallbackImg: '/images/ciku-login.png',
            };
        }
        if (step === 2 && step2Error) {
            return {
                subtitle: 'Masuk ke akun Anda dan buat sandi barumu.',
                bubble: 'Hampir! Cek lagi kode dan sandinya ya.',
                isError: true,
                primaryImg: '/images/ciku-forgot-otp-error.png',
                fallbackImg: '/images/ciku-register-otp.png',
            };
        }
        if (step === 2) {
            return {
                subtitle: 'Masuk ke akun Anda dan buat sandi barumu.',
                bubble: 'Masukkan kode dan buat sandi barumu.',
                isError: false,
                primaryImg: '/images/ciku-forgot-otp.png',
                fallbackImg: '/images/ciku-register-otp.png',
            };
        }
        return {
            subtitle: 'Masuk ke akun Anda untuk mulai mencatat keuangan usaha Anda.',
            bubble: '',
            isError: false,
            primaryImg: '/images/ciku-forgot-success.png',
            fallbackImg: '/images/ciku-login.png',
        };
    };

    const leftState = getLeftPanelState();

    return (
        <div className="min-h-screen bg-[#FFF5D1] flex flex-col relative overflow-hidden">
            {/* HEADER BAR */}
            <header className="w-full bg-[#0D3243] text-white px-6 sm:px-12 py-4 flex items-center justify-between relative overflow-hidden z-10">
                <div className="flex items-center gap-4">
                    <Link href="/" className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center font-black text-lg tracking-tighter text-white">
                            S
                        </div>
                        <span className="text-xl sm:text-2xl font-black tracking-wide">
                            SLIKU
                        </span>
                    </Link>
                    <div className="h-6 w-[1px] bg-white/30" />
                    <p className="text-xs sm:text-sm italic text-white/90 font-light">
                        Know Your Limits. Unlock your growth.
                    </p>
                </div>

                {/* Dekorasi organik kanan atas */}
                <div className="hidden sm:block pointer-events-none">
                    <div className="w-40 h-20 bg-[#8EBD9D]/40 rounded-tl-full absolute -bottom-6 right-16" />
                    <div className="w-32 h-24 bg-[#B4BD62]/50 rounded-tl-full absolute -bottom-4 -right-4" />
                </div>
            </header>

            {/* KONTEN UTAMA (2 KOLOM DESKTOP) */}
            <main className="flex-1 w-full max-w-6xl mx-auto px-6 sm:px-10 py-8 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
                {/* KOLOM KIRI: BRANDING, SPEECH BUBBLE & MASKOT CIKU */}
                <div className="lg:col-span-5 flex flex-col justify-between">
                    <div className="max-w-sm">
                        <h1 className="text-3xl sm:text-4xl font-black text-[#0D3243] tracking-tight leading-tight mb-3">
                            Selamat Datang <br />
                            di SLIKU
                        </h1>
                        <p className="text-zinc-600 text-sm sm:text-base leading-relaxed">
                            {leftState.subtitle}
                        </p>
                    </div>

                    {/* Speech Bubble + Ilustrasi Ciku */}
                    <div className="my-6 flex flex-col items-center lg:items-start">
                        {leftState.bubble && (
                            <div className="relative bg-white border border-[#E8E2D2] rounded-2xl px-4 py-2.5 shadow-sm mb-3 ml-10 sm:ml-16 max-w-[230px]">
                                <p className="text-xs sm:text-sm font-medium text-[#0D3243] leading-snug">
                                    {leftState.bubble}
                                </p>
                                <div className="w-3 h-3 bg-white border-r border-b border-[#E8E2D2] rotate-45 absolute -bottom-1.5 left-6" />
                            </div>
                        )}

                        <div className="relative w-56 h-56 sm:w-64 sm:h-64">
                            {leftState.isError && (
                                <div className="absolute top-2 left-2 z-10 w-8 h-8 rounded-full bg-[#B4BD62] text-white font-black text-lg flex items-center justify-center shadow-md">
                                    ?
                                </div>
                            )}
                            <img
                                key={leftState.primaryImg}
                                src={leftState.primaryImg}
                                alt="Maskot Ciku SLIKU"
                                onError={(e) => {
                                    if (
                                        e.currentTarget.src !==
                                        window.location.origin + leftState.fallbackImg
                                    ) {
                                        e.currentTarget.src = leftState.fallbackImg;
                                    }
                                }}
                                className="w-full h-full object-contain drop-shadow-xl"
                            />
                        </div>
                    </div>

                    {/* Panduan cepat demo sprint */}
                    <div className="bg-white/75 backdrop-blur-sm border border-[#E8E2D2] rounded-2xl p-3.5 text-xs text-zinc-600 max-w-sm">
                        <p className="font-bold text-[#0D3243] mb-1">💡 Panduan Demo US-03:</p>
                        <p>
                            Masukkan{' '}
                            <span className="font-semibold text-[#0D3243]">
                                nomor HP atau email terdaftar
                            </span>{' '}
                            di SLIKU
                        </p>
                        <p>
                            Kode OTP valid:{' '}
                            <span className="font-semibold text-[#0D3243]">123456</span> |
                            Sandi: huruf + angka (min. 8 karakter)
                        </p>
                    </div>
                </div>

                {/* KOLOM KANAN: AREA FORM / FEEDBACK */}
                <div className="lg:col-span-7 w-full">
                    {/* ========================================================= */}
                    {/* LANGKAH 1 DARI 2: INPUT NOMOR HP / EMAIL TERDAFTAR         */}
                    {/* ========================================================= */}
                    {step === 1 && (
                        <div className="max-w-lg mx-auto">
                            <div className="flex justify-center mb-4">
                                <span className="px-4 py-1 rounded-full bg-white/80 border border-[#E8E2D2] text-xs font-bold text-[#0D3243]">
                                    Langkah 1 dari 2
                                </span>
                            </div>

                            <div className="bg-white rounded-3xl shadow-xl border border-[#E8E2D2]/80 p-6 sm:p-10">
                                <h2 className="text-2xl sm:text-3xl font-black text-[#0D3243] mb-2">
                                    Lupa kata sandi?
                                </h2>
                                <p className="text-sm text-zinc-500 leading-relaxed mb-6">
                                    Masukkan nomor HP atau email yang terdaftar. Kami kirim kode
                                    untuk mengatur ulang kata sandi.
                                </p>

                                {/* TAB PILIH METODE */}
                                <div className="grid grid-cols-2 gap-3 mb-6">
                                    <button
                                        type="button"
                                        onClick={() => handleSwitchMethod('phone')}
                                        className={`py-2.5 px-4 rounded-full text-sm font-bold transition-all cursor-pointer ${method === 'phone'
                                            ? 'bg-[#0D3243] text-white shadow-sm'
                                            : 'bg-white text-[#0D3243] border border-[#0D3243]/40 hover:bg-zinc-50'
                                            }`}
                                    >
                                        Nomor HP
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => handleSwitchMethod('email')}
                                        className={`py-2.5 px-4 rounded-full text-sm font-bold transition-all cursor-pointer ${method === 'email'
                                            ? 'bg-[#0D3243] text-white shadow-sm'
                                            : 'bg-white text-[#0D3243] border border-[#0D3243]/40 hover:bg-zinc-50'
                                            }`}
                                    >
                                        Email
                                    </button>
                                </div>

                                <form onSubmit={handleSendResetCode} className="space-y-5" noValidate>
                                    <div>
                                        <label
                                            htmlFor="reset-contact"
                                            className="block text-sm font-bold text-[#0D3243] mb-2"
                                        >
                                            {method === 'phone' ? 'Nomor HP' : 'Email'}
                                        </label>

                                        {method === 'phone' ? (
                                            <div
                                                className={`flex items-center rounded-full border bg-white px-4 py-3 transition-all ${step1Error
                                                    ? 'border-[#B4472F] ring-2 ring-[#B4472F]/15'
                                                    : 'border-zinc-300 focus-within:border-[#0D3243] focus-within:ring-2 focus-within:ring-[#0D3243]/15'
                                                    }`}
                                            >
                                                <span className="text-sm font-bold text-[#0D3243] pr-3 border-r border-zinc-300 select-none">
                                                    +62
                                                </span>
                                                <input
                                                    id="reset-contact"
                                                    type="tel"
                                                    inputMode="numeric"
                                                    value={contactValue}
                                                    onChange={(e) => {
                                                        setContactValue(e.target.value);
                                                        if (step1Error) setStep1Error('');
                                                    }}
                                                    placeholder="812 3456 7890"
                                                    className="w-full pl-3 text-sm text-zinc-800 placeholder:text-zinc-400 outline-none bg-transparent"
                                                />
                                            </div>
                                        ) : (
                                            <input
                                                id="reset-contact"
                                                type="email"
                                                value={contactValue}
                                                onChange={(e) => {
                                                    setContactValue(e.target.value);
                                                    if (step1Error) setStep1Error('');
                                                }}
                                                placeholder="nama@email.com"
                                                className={`w-full rounded-full border bg-white px-5 py-3 text-sm text-zinc-800 placeholder:text-zinc-400 outline-none transition-all ${step1Error
                                                    ? 'border-[#B4472F] ring-2 ring-[#B4472F]/15'
                                                    : 'border-zinc-300 focus:border-[#0D3243] focus:ring-2 focus:ring-[#0D3243]/15'
                                                    }`}
                                            />
                                        )}

                                        {/* STATE 2: PESAN ERROR AKUN TIDAK DITEMUKAN */}
                                        {step1Error && (
                                            <p
                                                role="alert"
                                                className="mt-2.5 text-xs sm:text-sm text-[#B4472F] font-semibold flex items-center gap-1.5"
                                            >
                                                <span>ⓘ</span>
                                                <span>{step1Error}</span>
                                            </p>
                                        )}
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={isSending}
                                        className="w-full min-h-[48px] px-8 py-3 rounded-full text-sm sm:text-base font-bold bg-[#0D3243] text-white hover:bg-[#092230] active:scale-95 disabled:opacity-60 transition-all shadow-md cursor-pointer"
                                    >
                                        {isSending ? 'Mengecek Akun...' : 'Kirim Kode Reset'}
                                    </button>
                                </form>

                                <div className="mt-5 text-center">
                                    <Link
                                        href="/login"
                                        className="text-xs sm:text-sm font-bold text-[#0D3243] hover:underline"
                                    >
                                        Kembali ke Masuk
                                    </Link>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* ========================================================= */}
                    {/* LANGKAH 2 DARI 2: VERIFIKASI OTP & ATUR KATA SANDI BARU    */}
                    {/* ========================================================= */}
                    {step === 2 && (
                        <div className="max-w-lg mx-auto">
                            <div className="flex justify-center mb-4">
                                <span className="px-4 py-1 rounded-full bg-white/80 border border-[#E8E2D2] text-xs font-bold text-[#0D3243]">
                                    Langkah 2 dari 2
                                </span>
                            </div>

                            <div className="bg-white rounded-3xl shadow-xl border border-[#E8E2D2]/80 p-6 sm:p-10">
                                <h2 className="text-2xl sm:text-3xl font-black text-[#0D3243] mb-1">
                                    Atur kata sandi baru
                                </h2>
                                <p className="text-xs sm:text-sm text-zinc-500 mb-6">
                                    Kode 6 angka dikirim ke{' '}
                                    <span className="font-bold text-[#0D3243]">
                                        {formattedTargetContact}
                                    </span>
                                    .
                                </p>

                                <form
                                    onSubmit={handleSaveNewPassword}
                                    className="space-y-5"
                                    noValidate
                                >
                                    {/* 6 KOTAK OTP */}
                                    <div>
                                        <div className="grid grid-cols-6 gap-2 sm:gap-2.5">
                                            {otp.map((digit, idx) => (
                                                <input
                                                    key={idx}
                                                    ref={(el) => {
                                                        inputRefs.current[idx] = el;
                                                    }}
                                                    type="text"
                                                    inputMode="numeric"
                                                    maxLength={1}
                                                    value={digit}
                                                    onChange={(e) => handleOtpChange(idx, e.target.value)}
                                                    onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                                                    onPaste={handleOtpPaste}
                                                    className={`h-12 sm:h-14 text-center text-lg sm:text-xl font-black rounded-xl border outline-none transition-all ${step2Error
                                                        ? 'border-[#B4472F] bg-[#FDF2F0] text-[#B4472F]'
                                                        : digit
                                                            ? 'border-[#0D3243] bg-white text-[#0D3243]'
                                                            : 'border-zinc-300 bg-[#FAF9F5] text-zinc-700 focus:border-[#0D3243] focus:bg-white'
                                                        }`}
                                                />
                                            ))}
                                        </div>

                                        {/* STATE 4: ERROR OTP ATAU SANDI TIDAK VALID */}
                                        {step2Error ? (
                                            <p
                                                role="alert"
                                                className="mt-3 text-xs sm:text-sm text-[#B4472F] font-semibold flex items-center gap-1.5"
                                            >
                                                <span>⛔</span>
                                                <span>{step2Error}</span>
                                            </p>
                                        ) : (
                                            <div className="mt-2.5 flex items-center justify-between text-xs text-zinc-500">
                                                <span>
                                                    Kirim ulang kode dalam{' '}
                                                    <span className="font-bold text-[#0D3243]">
                                                        {formatTime(timeLeft)}
                                                    </span>
                                                </span>
                                                <button
                                                    type="button"
                                                    onClick={handleResendOtp}
                                                    className="font-bold text-[#2D6A4F] hover:underline cursor-pointer"
                                                >
                                                    Kirim ulang
                                                </button>
                                            </div>
                                        )}
                                    </div>

                                    {/* INPUT KATA SANDI BARU */}
                                    <div>
                                        <label
                                            htmlFor="new-password"
                                            className="block text-sm font-bold text-[#0D3243] mb-2"
                                        >
                                            Kata sandi baru
                                        </label>
                                        <div className="flex items-center rounded-full border border-zinc-300 bg-white px-5 py-3 focus-within:border-[#0D3243] focus-within:ring-2 focus-within:ring-[#0D3243]/15 transition-all">
                                            <input
                                                id="new-password"
                                                type={showPassword ? 'text' : 'password'}
                                                value={newPassword}
                                                onChange={(e) => {
                                                    setNewPassword(e.target.value);
                                                    if (step2Error) setStep2Error('');
                                                }}
                                                placeholder="••••••••"
                                                className="w-full text-sm text-zinc-800 placeholder:text-zinc-400 outline-none bg-transparent"
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setShowPassword((prev) => !prev)}
                                                aria-label={
                                                    showPassword
                                                        ? 'Sembunyikan kata sandi'
                                                        : 'Lihat kata sandi'
                                                }
                                                className="text-zinc-500 hover:text-[#0D3243] ml-2 cursor-pointer"
                                            >
                                                {showPassword ? (
                                                    <svg
                                                        className="w-5 h-5"
                                                        fill="none"
                                                        stroke="currentColor"
                                                        strokeWidth="2"
                                                        viewBox="0 0 24 24"
                                                    >
                                                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                                                        <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                                                        <line x1="1" y1="1" x2="23" y2="23" />
                                                    </svg>
                                                ) : (
                                                    <svg
                                                        className="w-5 h-5"
                                                        fill="none"
                                                        stroke="currentColor"
                                                        strokeWidth="2"
                                                        viewBox="0 0 24 24"
                                                    >
                                                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                                                        <circle cx="12" cy="12" r="3" />
                                                    </svg>
                                                )}
                                            </button>
                                        </div>
                                        <p className="mt-1.5 text-xs text-zinc-500">
                                            Minimal 8 karakter, campur huruf dan angka.
                                        </p>
                                    </div>

                                    {/* TOMBOL SIMPAN SANDI BARU */}
                                    <button
                                        type="submit"
                                        disabled={isSaving}
                                        className="w-full min-h-[48px] px-8 py-3 rounded-full text-sm sm:text-base font-bold bg-[#0D3243] text-white hover:bg-[#092230] active:scale-95 disabled:opacity-60 transition-all shadow-md cursor-pointer"
                                    >
                                        {isSaving ? 'Menyimpan...' : 'Simpan Sandi Baru'}
                                    </button>
                                </form>

                                {/* INFO MODE SIMULASI */}
                                <div className="mt-5 rounded-2xl bg-[#FAF8F2] border border-[#E8E2D2] px-4 py-2.5 flex items-center gap-2 text-xs text-zinc-600">
                                    <span>ⓘ</span>
                                    <span>Mode simulasi: kode OTP tidak dikirim sungguhan.</span>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* ========================================================= */}
                    {/* STATE 5: SUKSES (SANDI BARUMU AKTIF!)                      */}
                    {/* ========================================================= */}
                    {step === 3 && (
                        <div className="max-w-lg mx-auto bg-white rounded-3xl shadow-xl border border-[#E8E2D2]/80 p-8 sm:p-10 text-center">
                            <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#B4BD62]/25 text-[#0D3243] text-xs font-bold mb-6">
                                <span>✓</span>
                                <span>Kata sandi diperbarui</span>
                            </div>

                            <div className="w-44 h-44 mx-auto mb-5">
                                <img
                                    src="/images/ciku-forgot-success.png"
                                    alt="Ciku senang kata sandi berhasil diperbarui"
                                    onError={(e) => {
                                        if (
                                            e.currentTarget.src !==
                                            window.location.origin + '/images/ciku-login.png'
                                        ) {
                                            e.currentTarget.src = '/images/ciku-login.png';
                                        }
                                    }}
                                    className="w-full h-full object-contain drop-shadow-lg"
                                />
                            </div>

                            <h2 className="text-2xl sm:text-3xl font-black text-[#0D3243] mb-2">
                                Sandi barumu aktif!
                            </h2>
                            <p className="text-sm text-zinc-600 max-w-xs mx-auto mb-8 leading-relaxed">
                                Yuk masuk lagi dengan kata sandi baru dan lanjut mencatat.
                            </p>

                            <Link
                                href="/login"
                                className="w-full min-h-[48px] px-8 py-3.5 rounded-full text-sm sm:text-base font-bold bg-[#0D3243] text-white hover:bg-[#092230] active:scale-95 transition-all shadow-md inline-flex items-center justify-center"
                            >
                                Kembali ke Halaman Masuk
                            </Link>
                        </div>
                    )}
                </div>
            </main>

            {/* DEKORASI ORGANIK BAWAH */}
            <div className="pointer-events-none fixed bottom-0 left-0 w-48 h-24 bg-[#8EBD9D]/25 rounded-tr-full -z-0" />
            <div className="pointer-events-none fixed bottom-0 right-0 w-56 h-28 bg-[#8EBD9D]/25 rounded-tl-full -z-0" />
        </div>
    );
}